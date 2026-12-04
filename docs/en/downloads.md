---
title: Downloads
---

<script setup>
import { computed, ref } from "vue"
import data from "../data/releases.json"

const query = ref("")
const onlyOffline = ref(false)

const fmt = (bytes) => {
  if (!bytes) return "Unknown size"
  const gb = bytes / 1024 ** 3
  if (gb >= 1) return `${gb.toFixed(2)} GB`
  return `${(bytes / 1024 ** 2).toFixed(0)} MB`
}

const totalOf = (parts) => parts.reduce((sum, part) => sum + (part.size || 0), 0)

const releases = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return data.releases
    .map((release) => ({
      ...release,
      versions: release.versions.filter((version) => {
        if (onlyOffline.value && !version.offline) return false
        if (!keyword) return true
        return [release.name, release.major, version.version, version.build]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(keyword))
      }),
    }))
    .filter((release) => release.versions.length > 0)
})

const totalOffline = data.releases
  .flatMap((release) => release.versions)
  .filter((version) => version.offline).length

const totalRecovery = data.releases
  .flatMap((release) => release.versions)
  .filter((version) => version.recovery).length

async function copyLink(url, event) {
  try {
    await navigator.clipboard.writeText(url)
    event.currentTarget.textContent = "Copied"
    setTimeout(() => (event.currentTarget.textContent = "Copy Direct Link"), 1200)
  } catch {
    window.prompt("Copy this link", url)
  }
}
</script>

# Downloads

The index covers **{{ data.releases.length }}** major versions, **{{ totalOffline }}** offline installers, and **{{ totalRecovery }}** recovery images.
Every 12 hours, `scripts/gen-index.mjs` re-probes the sizes of the direct links.

<div class="toolbar">
  <input v-model="query" type="search" placeholder="Search version / build / codename, e.g. Tahoe, 25E246" />
  <label><input v-model="onlyOffline" type="checkbox" /> Only show entries with offline packages</label>
  <span class="stamp">Index updated: {{ data.updated.slice(0, 10) }}</span>
</div>

<section v-for="release in releases" :key="release.id" class="release">
  <header>
    <span class="major" :style="{ background: release.accent }">{{ release.major }}</span>
    <h2>{{ release.name }}</h2>
    <span v-if="release.online" class="pill">Online recovery available</span>
    <span v-if="release.legacyRecovery" class="pill warn">Sonoma+ requires booting with a legacy Recovery</span>
  </header>

  <table>
    <thead>
      <tr>
        <th>Version</th>
        <th>Build / Date</th>
        <th>Offline Installer</th>
        <th>Recovery Image</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="version in release.versions" :key="version.id">
        <td class="version">
          {{ version.version }}
          <span v-if="version.latest" class="latest">Latest</span>
        </td>
        <td class="muted">
          <span v-if="version.build">{{ version.build }}</span>
          <span v-if="version.date"> · {{ version.date }}</span>
          <div v-if="version.note" class="note">{{ version.note }}</div>
        </td>
        <td>
          <template v-if="version.offline">
            <div class="size">{{ version.offline.kind.toUpperCase() }} · {{ fmt(version.offline.size) }}</div>
            <div class="actions">
              <a :href="version.offline.url" target="_blank" rel="noreferrer">Download</a>
              <button type="button" @click="copyLink(version.offline.url, $event)">Copy Direct Link</button>
            </div>
          </template>
          <span v-else class="muted">No public direct link</span>
        </td>
        <td>
          <template v-if="version.recovery">
            <div class="size">
              RDR · {{ version.recovery.parts.length }} parts · {{ fmt(totalOf(version.recovery.parts)) }}
            </div>
            <ul class="parts">
              <li v-for="part in version.recovery.parts" :key="part.url">
                <a :href="part.url" target="_blank" rel="noreferrer">{{ part.name }}</a>
                <span class="muted">{{ fmt(part.size) }}</span>
              </li>
            </ul>
          </template>
          <span v-else class="muted">None</span>
        </td>
      </tr>
    </tbody>
  </table>
</section>

<p v-if="!releases.length" class="empty">No matching versions. Try a different keyword.</p>

::: tip Tips
- **Offline installer**: downloaded as-is by default, with no format conversion; for writing it to a drive, see the [Offline Version guide](/en/guide/offline).
- **Recovery image**: a multi-volume RAR; extract the `.rdr` first, then restore it to the whole disk with R-Drive Image.
- Only if you just want to install in a virtual machine do you need to convert to DMG/ISO, see [Format Conversion](/en/guide/convert).
:::

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin: 20px 0 8px;
}
.toolbar input[type="search"] {
  flex: 1 1 260px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.toolbar label {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  font-size: 14px;
}
.stamp {
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.release {
  margin: 28px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
}
.release header {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 12px 16px;
  background: var(--vp-c-bg-soft);
}
.release h2 {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 17px;
}
.major {
  min-width: 56px;
  padding: 3px 8px;
  border-radius: 999px;
  color: #fff;
  font-size: 12px;
  text-align: center;
}
.pill {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  background: rgba(34, 197, 94, 0.15);
  color: #16a34a;
}
.pill.warn {
  background: rgba(234, 179, 8, 0.15);
  color: #ca8a04;
}
table {
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  font-size: 14px;
}
th,
td {
  padding: 10px 16px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
}
th {
  background: var(--vp-c-bg-alt);
  font-weight: 600;
}
.version {
  white-space: nowrap;
  font-weight: 600;
}
.latest {
  margin-left: 6px;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 11px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
.muted {
  color: var(--vp-c-text-3);
  font-size: 13px;
}
.note {
  margin-top: 4px;
  font-size: 12px;
}
.size {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.actions {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}
.actions button {
  padding: 0;
  border: none;
  background: none;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font-size: 13px;
}
.parts {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 12px;
}
.empty {
  padding: 40px 0;
  color: var(--vp-c-text-3);
}
@media (max-width: 640px) {
  table,
  thead,
  tbody,
  th,
  td,
  tr {
    display: block;
  }
  thead {
    display: none;
  }
  td {
    border-top: none;
    padding: 6px 16px;
  }
  tr {
    border-top: 1px solid var(--vp-c-divider);
    padding: 8px 0;
  }
}
</style>
