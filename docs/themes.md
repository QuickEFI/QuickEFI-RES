---
title: OpenCore 主题
---

<script setup>
import themes from "./data/themes.json"

const fmt = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
</script>

# OpenCore 主题

预制主题已经整理为 `Resources/Image/<Vendor>/<Theme>/` 结构，可直接在 QuickEFI「主题管理 → 主题市场」下载安装，也可以下载后解压到 `EFI/OC/Resources`。

<div class="theme-grid">
  <article v-for="theme in themes.themes" :key="theme.id" class="theme-card">
    <img v-if="theme.preview" :src="theme.preview" :alt="theme.name" class="theme-preview" loading="lazy" />
    <div class="theme-head">
      <span class="theme-badge">{{ theme.author }}</span>
      <span class="muted">{{ fmt(theme.size) }}</span>
    </div>
    <h3>{{ theme.name }}</h3>
    <p>{{ theme.description }}</p>
    <div class="tags">
      <span v-for="tag in theme.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
    <div class="actions">
      <a :href="theme.download" class="download">下载主题</a>
      <a :href="theme.mirrors[0]" class="mirror">GitHub 镜像</a>
    </div>
    <code>variant: {{ theme.variant }}</code>
  </article>
</div>

<p v-if="!themes.themes.length" class="muted">暂无主题。</p>

::: tip 安装方式
QuickEFI 会校验 `sha256` 后解压到主题目录；手动安装时把压缩包内的 `Resources/Image/...` 合并到 `EFI/OC/Resources/Image/`，并在 `config.plist` 的 `PickerVariant` 填入上方的 variant。
:::

<style scoped>
.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin: 20px 0;
}
.theme-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
}
.theme-preview {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
  background: var(--vp-c-bg);
}
.theme-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}
.theme-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.theme-card h3 {
  margin: 10px 0 6px;
  font-size: 17px;
}
.theme-card p {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.tag {
  padding: 1px 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 11px;
}
.actions {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
}
.download {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.mirror {
  color: var(--vp-c-text-2);
  font-size: 13px;
}
code {
  font-size: 11px;
  word-break: break-all;
}
</style>
