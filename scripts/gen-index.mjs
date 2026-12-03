#!/usr/bin/env node
/**
 * 生成 docs/public/data/releases.json。
 *
 * 数据源：data/sources.json（人工维护的直链清单）
 * 产出：docs/public/data/releases.json（App 与站点共用）
 *
 * 用法：
 *   node scripts/gen-index.mjs            # 使用 data/sizes.json 缓存
 *   node scripts/gen-index.mjs --refresh  # 重新请求所有直链的 Content-Length
 */
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const sourcesPath = join(root, "data", "sources.json")
const sizesPath = join(root, "data", "sizes.json")
const outPath = join(root, "docs", "public", "data", "releases.json")
const importPath = join(root, "docs", "data", "releases.json")
const refresh = process.argv.includes("--refresh")

const sources = JSON.parse(await readFile(sourcesPath, "utf8"))

let sizes = {}
try {
  sizes = JSON.parse(await readFile(sizesPath, "utf8"))
} catch {}

function withHttps(url) {
  return url.startsWith("http://") ? "https://" + url.slice(7) : url
}

function pikaUrl(dir, name) {
  return `${sources.pikaBase}/${encodeURIComponent(dir)}/${encodeURIComponent(name)}`
}

async function headSize(url) {
  if (!refresh && Object.hasOwn(sizes, url)) return sizes[url]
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
for (const release of sources.releases) {
  for (const version of release.versions) {
    if (version.offline?.url) {
      tasks.push(
        headSize(version.offline.url).then((size) => {
          version.offline.size = size
        }),
      )
    }
    if (version.recovery) {
      version.recovery.kind = "rdr-rar"
      version.recovery.parts = version.recovery.parts.map((name) => ({
        name,
        url: pikaUrl(version.recovery.dir, name),
        size: null,
      }))
      delete version.recovery.dir
      for (const part of version.recovery.parts) {
        tasks.push(
          headSize(part.url).then((size) => {
            part.size = size
          }),
        )
      }
    }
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

const out = {
  schema: 1,
  updated: new Date().toISOString(),
  releases: sources.releases,
}

await mkdir(dirname(outPath), { recursive: true })
await mkdir(dirname(importPath), { recursive: true })
await writeFile(outPath, JSON.stringify(out, null, 2) + "\n")
await writeFile(importPath, JSON.stringify(out, null, 2) + "\n")

const offline = sources.releases.flatMap((r) => r.versions).filter((v) => v.offline).length
const recovery = sources.releases.flatMap((r) => r.versions).filter((v) => v.recovery).length
console.log(`releases: ${sources.releases.length}, offline: ${offline}, recovery: ${recovery}`)
console.log(`written: ${outPath}`)
