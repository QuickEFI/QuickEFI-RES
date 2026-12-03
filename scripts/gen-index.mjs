#!/usr/bin/env node
/**
 * 生成资源站索引。
 *
 * 数据源（人工维护）：
 *   data/pkg.json    离线安装包（pkg / 旧版 dmg）
 *   data/rec.json    在线恢复参数（macrecovery board-id / MLB）
 *   data/rdr.json    恢复版 RAR 分卷
 *   data/themes.json 主题资源
 *
 * 产出：
 *   docs/public/data/{pkg,rec,rdr,themes}.json  客户端与站点直接读取
 *   docs/public/data/releases.json              兼容旧客户端的合并视图
 *   docs/data/*.json                            VitePress 构建时导入
 *
 * 用法：
 *   node scripts/gen-index.mjs            # 使用 data/sizes.json 缓存
 *   node scripts/gen-index.mjs --refresh  # 重新探测所有直链大小
 */
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const resourceBase = "https://efires.opkg.cn"
const sizesPath = join(root, "data", "sizes.json")
const publicDir = join(root, "docs", "public", "data")
const importDir = join(root, "docs", "data")
const refresh = process.argv.includes("--refresh")

async function readJson(path, fallback = null) {
  try {
    return JSON.parse(await readFile(path, "utf8"))
  } catch {
    return fallback
  }
}

const pkg = (await readJson(join(root, "data", "pkg.json"), { schema: 1, catalog: [] })) ?? {}
const rec = (await readJson(join(root, "data", "rec.json"), { schema: 1, entries: [] })) ?? {}
const rdr = (await readJson(join(root, "data", "rdr.json"), { schema: 1, catalog: [] })) ?? {}
const themes =
  (await readJson(join(root, "data", "themes.json"), { schema: 1, themes: [] })) ?? {}

let sizes = (await readJson(sizesPath, {})) ?? {}

function withHttps(url) {
  return url.startsWith("http://") ? "https://" + url.slice(7) : url
}

async function headSize(url) {
  if (!refresh && Object.hasOwn(sizes, url) && sizes[url]) return sizes[url]
  const candidates = url.startsWith("http://") ? [withHttps(url), url] : [url]
  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, { method: "HEAD", redirect: "follow" })
      const type = res.headers.get("content-type") ?? ""
      const length = Number(res.headers.get("content-length") ?? 0)
      if (res.ok && !type.startsWith("text/html") && Number.isFinite(length) && length > 0) {
        sizes[url] = length
        return length
      }
    } catch {
      // try next candidate
    }
    try {
      // 部分站点（如 pika/OpenList）不响应 HEAD，用 1 字节 Range 探测总大小
      const res = await fetch(candidate, {
        headers: { Range: "bytes=0-0" },
        redirect: "follow",
      })
      const range = res.headers.get("content-range") ?? ""
      const total = Number(range.split("/")[1] ?? 0)
      if (res.ok && Number.isFinite(total) && total > 0) {
        sizes[url] = total
        return total
      }
    } catch {
      // ignore
    }
  }
  sizes[url] = null
  return null
}

const tasks = []

// 统一按 release/version 重新生成资源站下载地址，避免人工维护的 URL 漂移。
for (const entry of pkg.catalog ?? []) {
  for (const version of entry.versions ?? []) {
    version.url = `${resourceBase}/dl/pkg/${entry.release}/${version.id}`
    if (version.origin && !version.size) {
      tasks.push(headSize(version.origin).then((size) => (version.size = size)))
    }
  }
}

for (const entry of rdr.catalog ?? []) {
  for (const version of entry.versions ?? []) {
    for (const [index, part] of (version.parts ?? []).entries()) {
      part.url = `${resourceBase}/dl/rdr/${entry.release}/${version.id}/${index + 1}`
      if (part.origin && !part.size) {
        tasks.push(headSize(part.origin).then((size) => (part.size = size)))
      }
    }
    version.total =
      (version.parts ?? []).reduce((sum, part) => sum + (part.size ?? 0), 0) || null
  }
}

const concurrency = 4
let cursor = 0
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (cursor < tasks.length) {
      const index = cursor++
      await tasks[index]
    }
  }),
)

await writeFile(sizesPath, JSON.stringify(sizes, null, 2) + "\n")

const updated = new Date().toISOString()
pkg.schema ??= 1
rec.schema ??= 1
rdr.schema ??= 1
themes.schema ??= 1
pkg.updated = updated
rec.updated = updated
rdr.updated = updated
themes.updated = updated

// 合并视图：旧客户端仍按 releases[].versions[].offline / recovery 读取。
const merged = { schema: 1, updated, releases: [] }
const byId = new Map()

for (const entry of rec.entries ?? []) {
  const release = {
    id: entry.release,
    name: entry.name,
    major: entry.major,
    accent: entry.accent ?? "",
    legacyRecovery: entry.legacyRecovery === true,
    online: {
      boardId: entry.boardId,
      mlb: entry.mlb,
      osType: entry.osType ?? "default",
    },
    versions: [],
  }
  for (const version of entry.versions ?? []) {
    release.versions.push({
      id: version.id,
      version: version.version ?? version.id,
      build: version.build ?? "",
      date: version.date ?? "",
      latest: version.latest === true,
      note: version.note ?? "",
    })
  }
  byId.set(entry.release, release)
  merged.releases.push(release)
}

function releaseOf(entry) {
  if (byId.has(entry.release)) return byId.get(entry.release)
  const release = {
    id: entry.release,
    name: entry.name,
    major: entry.major,
    accent: entry.accent ?? "",
    versions: [],
  }
  byId.set(entry.release, release)
  merged.releases.push(release)
  return release
}

function versionOf(release, id) {
  let version = release.versions.find((item) => item.id === id)
  if (!version) {
    version = { id, version: "", build: "", date: "", latest: false, note: "" }
    release.versions.push(version)
  }
  return version
}

for (const entry of pkg.catalog ?? []) {
  const release = releaseOf(entry)
  release.name ||= entry.name
  release.major ||= entry.major
  release.accent ||= entry.accent
  for (const version of entry.versions ?? []) {
    const target = versionOf(release, version.id)
    Object.assign(target, {
      version: version.version,
      build: version.build ?? "",
      date: version.date ?? "",
      latest: target.latest || version.latest === true,
      note: version.note || target.note,
      offline: {
        kind: version.kind ?? "pkg",
        url: version.origin ?? version.url,
        size: version.size ?? 0,
      },
    })
  }
}

for (const entry of rdr.catalog ?? []) {
  const release = releaseOf(entry)
  release.name ||= entry.name
  release.major ||= entry.major
  release.accent ||= entry.accent
  for (const version of entry.versions ?? []) {
    const target = versionOf(release, version.id)
    Object.assign(target, {
      version: version.version,
      build: version.build ?? "",
      date: version.date ?? "",
      latest: target.latest || version.latest === true,
      note: version.note || target.note,
      recovery: {
        kind: "rdr-rar",
        parts: (version.parts ?? []).map((part) => ({
          name: part.name,
          url: part.origin ?? part.url,
          size: part.size ?? 0,
        })),
      },
    })
  }
}

for (const release of merged.releases) {
  for (const version of release.versions) {
    if (!version.version) version.version = version.id
  }
  release.versions.sort((a, b) =>
    String(b.version).localeCompare(String(a.version), "en", { numeric: true })
  )
}

const outputs = {
  "pkg.json": pkg,
  "rec.json": rec,
  "rdr.json": rdr,
  "themes.json": themes,
  "releases.json": merged,
}

await mkdir(publicDir, { recursive: true })
await mkdir(importDir, { recursive: true })
for (const [name, data] of Object.entries(outputs)) {
  const text = JSON.stringify(data, null, 2) + "\n"
  await writeFile(join(publicDir, name), text)
  if (name === "releases.json" || name === "themes.json") {
    await writeFile(join(importDir, name), text)
  }
}

const pkgCount = (pkg.catalog ?? []).flatMap((entry) => entry.versions ?? []).length
const rdrCount = (rdr.catalog ?? []).flatMap((entry) => entry.versions ?? []).length
console.log(
  `releases: ${merged.releases.length}, pkg: ${pkgCount}, rec: ${(rec.entries ?? []).length}, ` +
    `rdr: ${rdrCount}, themes: ${(themes.themes ?? []).length}`
)
console.log(`written: ${publicDir}`)
