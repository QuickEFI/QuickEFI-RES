---
title: 리소스 다운로드
---

<script setup>
import { computed, ref } from "vue"
import data from "../data/releases.json"

const query = ref("")
const onlyOffline = ref(false)

const fmt = (bytes) => {
  if (!bytes) return "크기 알 수 없음"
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
    event.currentTarget.textContent = "복사됨"
    setTimeout(() => (event.currentTarget.textContent = "직링크 복사"), 1200)
  } catch {
    window.prompt("이 링크 복사", url)
  }
}
</script>

# 리소스 다운로드

색인에는 총 **{{ data.releases.length }}**개의 메이저 버전, **{{ totalOffline }}**개의 오프라인 설치 패키지, **{{ totalRecovery }}**개의 복구 이미지가 있습니다.
12시간마다 `scripts/gen-index.mjs`가 직링크 크기를 다시 확인합니다.

<div class="toolbar">
  <input v-model="query" type="search" placeholder="버전 / build / 코드명 검색, 예: Tahoe, 25E246" />
  <label><input v-model="onlyOffline" type="checkbox" /> 오프라인 패키지만 표시</label>
  <span class="stamp">색인 업데이트: {{ data.updated.slice(0, 10) }}</span>
</div>

<section v-for="release in releases" :key="release.id" class="release">
  <header>
    <span class="major" :style="{ background: release.accent }">{{ release.major }}</span>
    <h2>{{ release.name }}</h2>
    <span v-if="release.online" class="pill">온라인 복구 사용 가능</span>
    <span v-if="release.legacyRecovery" class="pill warn">Sonoma+는 이전 버전 Recovery로 부팅해야 함</span>
  </header>

  <table>
    <thead>
      <tr>
        <th>버전</th>
        <th>Build / 날짜</th>
        <th>오프라인 설치 패키지</th>
        <th>복구 이미지</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="version in release.versions" :key="version.id">
        <td class="version">
          {{ version.version }}
          <span v-if="version.latest" class="latest">최신</span>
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
              <a :href="version.offline.url" target="_blank" rel="noreferrer">다운로드</a>
              <button type="button" @click="copyLink(version.offline.url, $event)">직링크 복사</button>
            </div>
          </template>
          <span v-else class="muted">공개 직링크 없음</span>
        </td>
        <td>
          <template v-if="version.recovery">
            <div class="size">
              RDR · {{ version.recovery.parts.length }}개 볼륨 · {{ fmt(totalOf(version.recovery.parts)) }}
            </div>
            <ul class="parts">
              <li v-for="part in version.recovery.parts" :key="part.url">
                <a :href="part.url" target="_blank" rel="noreferrer">{{ part.name }}</a>
                <span class="muted">{{ fmt(part.size) }}</span>
              </li>
            </ul>
          </template>
          <span v-else class="muted">없음</span>
        </td>
      </tr>
    </tbody>
  </table>
</section>

<p v-if="!releases.length" class="empty">일치하는 버전이 없습니다. 다른 키워드로 시도해 보십시오.</p>

::: tip 안내
- **오프라인 설치 패키지**: 기본적으로 원본 그대로 다운로드하며 형식 변환을 하지 않습니다. 디스크 작성 방법은 [오프라인판 가이드](/ko/guide/offline)를 참고하십시오.
- **복구 이미지**: 여러 볼륨으로 나뉜 RAR 파일이므로 먼저 `.rdr`로 압축을 푼 다음 R-Drive Image로 전체 디스크에 복원해야 합니다.
- 가상 머신에만 설치하려는 경우에만 DMG/ISO로 변환하면 되며, [형식 변환](/ko/guide/convert)을 참고하십시오.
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
