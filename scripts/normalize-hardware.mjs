#!/usr/bin/env node
/**
 * 整理并校对硬件数据。
 *
 * 输入（OpenCoreEFIs 仓库）：
 *   efidata.json    EFI 配置目录（原样发布）
 *   iigpufb.json    核显 platform-id 数据
 *   mbconfs.json    主板配置库
 *
 * 输出：
 *   data/hardware/{efidata,iigpufb,mbconfs.names}.json
 *   docs/public/data/hardware/*.json
 *
 * 用法：node scripts/normalize-hardware.mjs [--source ../OpenCoreEFIs]
 */
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const sourceArg = process.argv.indexOf("--source")
const source =
  sourceArg > -1 ? resolve(process.argv[sourceArg + 1]) : resolve(root, "..", "OpenCoreEFIs")

const outputDirs = [join(root, "data", "hardware"), join(root, "docs", "public", "data", "hardware")]

const readJson = async (name) => JSON.parse(await readFile(join(source, name), "utf8"))

/** 核显型号映射：igpu 短名 → 官方显示名。 */
const GPU_MODELS = {
  HD2000: "Intel HD Graphics 2000",
  HD2500: "Intel HD Graphics 2500",
  HD3000: "Intel HD Graphics 3000",
  HD4000: "Intel HD Graphics 4000",
  HD4400: "Intel HD Graphics 4400",
  HD4600: "Intel HD Graphics 4600",
  HD5000: "Intel HD Graphics 5000",
  HD510: "Intel HD Graphics 510",
  HD520: "Intel HD Graphics 520",
  HD530: "Intel HD Graphics 530",
  HD5500: "Intel HD Graphics 5500",
  HD6000: "Intel HD Graphics 6000",
  HD615: "Intel HD Graphics 615",
  HD620: "Intel HD Graphics 620",
  HD630: "Intel HD Graphics 630",
  UHD617: "Intel UHD Graphics 617",
  UHD620: "Intel UHD Graphics 620",
  UHD630: "Intel UHD Graphics 630",
  P630: "Intel UHD Graphics P630",
  Iris5100: "Intel Iris Graphics 5100",
  Iris540: "Intel Iris Graphics 540",
  Iris550: "Intel Iris Graphics 550",
  Iris6100: "Intel Iris Graphics 6100",
  Iris640: "Intel Iris Plus Graphics 640",
  Iris650: "Intel Iris Plus Graphics 650",
  IrisPlus645: "Intel Iris Plus Graphics 645",
  IrisPlus655: "Intel Iris Plus Graphics 655",
  IrisPlusG1: "Intel UHD Graphics G1",
  IrisPlusG4: "Intel Iris Plus Graphics G4",
  IrisPlusG7: "Intel Iris Plus Graphics G7",
  IrisPro5200: "Intel Iris Pro Graphics 5200",
  IrisPro580: "Intel Iris Pro Graphics 580",
  IrisPro6200: "Intel Iris Pro Graphics 6200",
}

function normalizeGpu(data) {
  const igpu = String(data.igpu ?? "").trim()
  const expected = GPU_MODELS[igpu]
  const model = String(data.model ?? "").trim()
  if (expected && model !== expected) {
    // Iris Pro P580 等带 P 前缀的专业型号保持原样。
    if (/P\d{3}/i.test(model) && model.match(/\d{3}/)?.[0] === expected.match(/\d{3}/)?.[0]) {
      return false
    }
    data.model = expected
    return true
  }
  return false
}

const CHIPSET = new RegExp(
  "(" +
    [
      "TRX40", "TRX50", "WRX80", "X670", "X570", "X470", "X370", "X299", "X99",
      "Z790", "Z690", "Z590", "Z490", "Z390", "Z370", "Z270", "Z170", "Z97", "Z87", "Z77", "Z68",
      "W790", "W480",
      "B760", "B660", "B560", "B550", "B460", "B450", "B365", "B360", "B350", "B250", "B150", "B85", "B75",
      "H770", "H670", "H610", "H570", "H510", "H470", "H410", "H370", "H310", "H270", "H170", "H110", "H97", "H87", "H81", "H77", "H67", "H61", "H57", "H55",
      "A620", "A520", "A420", "A320",
    ].join("|") +
    ")(M|I|E)?",
  "i"
)
const ACRONYMS = new Set(["ROG", "TUF", "AORUS", "ITX", "WIFI", "AC", "AX", "M", "I", "A", "E", "G", "P", "S", "D", "K", "H", "B", "Z", "X"])

function titleToken(token) {
  const upper = token.toUpperCase()
  if (ACRONYMS.has(upper)) return upper
  if (/^\d+[A-Z]*$/i.test(token)) return token.toUpperCase()
  return upper.charAt(0) + token.slice(1).toLowerCase()
}

function normalizeModel(model, vendor) {
  let text = String(model).trim()
  const vendorPattern = new RegExp(`^${vendor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[-_ ]+`, "i")
  text = text.replace(vendorPattern, "")
  const match = text.match(CHIPSET)
  if (!match) return { chipset: "", display: text, normalized: false }
  const chipset = (match[1] + (match[2] ?? "")).toUpperCase()
  const suffix = text
    .replace(match[0], " ")
    .replace(/[-_ ]+/g, "-")
    .replace(/^-|-$/g, "")
  const HARDWARE_TOKEN =
    /^(i[3579](?:-|$)|r[3579](?:-|$)|ryzen|hd\d|uhd\d|iris|rx\d|gtx|gts|gt\d|unk|unknown|e-?\d)/i
  const tokens = suffix.split("-").filter(Boolean)
  const stop = tokens.findIndex((token) => HARDWARE_TOKEN.test(token))
  const parts = (stop >= 0 ? tokens.slice(0, stop) : tokens).map(titleToken)
  return {
    chipset,
    display: parts.length ? `${chipset}-${parts.join("-")}` : chipset,
    normalized: true,
  }
}

const iigpufb = await readJson("iigpufb.json")
let gpuFixes = 0
let gpuTotal = 0
for (const cpus of Object.values(iigpufb)) {
  for (const data of Object.values(cpus)) {
    gpuTotal++
    if (normalizeGpu(data)) gpuFixes++
  }
}

const mbconfs = await readJson("mbconfs.json")
const rows = []
for (const [category, vendors] of Object.entries(mbconfs)) {
  for (const [vendor, seriesMap] of Object.entries(vendors)) {
    for (const [series, models] of Object.entries(seriesMap)) {
      for (const [model, config] of Object.entries(models)) {
        const normalized = normalizeModel(model, vendor)
        rows.push({
          model,
          vendor,
          series,
          category,
          chipset: normalized.chipset,
          display: normalized.display,
          normalized: normalized.normalized,
          config,
        })
      }
    }
  }
}

const merged = new Map()
for (const row of rows) {
  const key = row.display.toLowerCase()
  const existing = merged.get(key)
  if (!existing) {
    merged.set(key, {
      display: row.display,
      chipset: row.chipset,
      model: row.model,
      vendor: row.vendor,
      vendors: [row.vendor],
      series: [row.series],
      categories: [row.category],
      config: row.config,
    })
    continue
  }
  if (!existing.vendors.includes(row.vendor)) existing.vendors.push(row.vendor)
  if (!existing.series.includes(row.series)) existing.series.push(row.series)
  if (!existing.categories.includes(row.category)) existing.categories.push(row.category)
}

const names = [...merged.values()].sort((a, b) => {
  if (Boolean(a.chipset) !== Boolean(b.chipset)) return a.chipset ? -1 : 1
  return a.display.localeCompare(b.display, "en")
})
const report = {
  generatedAt: new Date().toISOString(),
  gpu: { total: gpuTotal, fixedModels: gpuFixes },
  motherboards: {
    rows: rows.length,
    uniqueModels: new Set(rows.map((row) => row.model.toLowerCase())).size,
    uniqueDisplayNames: names.length,
    mergedDuplicates: rows.length - names.length,
    withoutChipset: rows.filter((row) => !row.normalized).length,
    desktopNormalized: rows.filter((row) => row.normalized).length,
  },
}

for (const dir of outputDirs) {
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, "iigpufb.json"), JSON.stringify(iigpufb, null, 2) + "\n")
  await writeFile(join(dir, "mbconfs.names.json"), JSON.stringify(names, null, 2) + "\n")
  await writeFile(join(dir, "efidata.json"), JSON.stringify(await readJson("efidata.json"), null, 2) + "\n")
  await writeFile(join(dir, "audit.json"), JSON.stringify(report, null, 2) + "\n")
}

console.log(JSON.stringify(report, null, 2))
