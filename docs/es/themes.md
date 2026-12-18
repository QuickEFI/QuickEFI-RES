---
title: Temas de OpenCore
---

<script setup>
import themes from "../data/themes.json"

const fmt = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
</script>

# Temas de OpenCore

Los temas listos para usar ya están organizados con la estructura `Resources/Image/<Vendor>/<Theme>/`; puedes instalarlos directamente desde «Gestión de temas → Mercado de temas» de QuickEFI, o descargarlos y extraerlos en `EFI/OC/Resources`.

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
      <a :href="theme.download" class="download">Descargar tema</a>
      <a :href="theme.mirrors[0]" class="mirror">Espejo en GitHub</a>
    </div>
    <code>variant: {{ theme.variant }}</code>
  </article>
</div>

<p v-if="!themes.themes.length" class="muted">Aún no hay temas.</p>

::: tip Instalación
QuickEFI verifica el `sha256` y luego extrae el tema en el directorio de temas; si lo instalas manualmente, combina el contenido `Resources/Image/...` del archivo comprimido en `EFI/OC/Resources/Image/` y escribe en `PickerVariant` de `config.plist` la variante indicada arriba.
:::

<style scoped>
.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin: 20px 0;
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
.theme-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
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
