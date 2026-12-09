<script setup lang="ts">
import { ref } from 'vue';
import type { EvidenceRecord } from '../types/data';
import StatusBadge from './StatusBadge.vue';

defineProps<{
  items: EvidenceRecord[];
  heading?: string;
}>();

const zoomed = ref<EvidenceRecord | null>(null);
</script>

<template>
  <div class="orbit-evidence-wrap">
    <h3 v-if="heading" style="margin: 0 0 12px; color: var(--orbit-ink)">{{ heading }}</h3>

    <div class="orbit-grid-2">
      <figure v-for="ev in items" :key="ev.id" class="orbit-ev-card">
        <div class="orbit-ev-meta">
          <StatusBadge :status="ev.dataStatus" :label="ev.dataStatusLabel" />
          <StatusBadge
            v-if="ev.reviewStatus === 'review-required'"
            status="review-required"
            :label="ev.reviewStatusLabel"
          />
          <span class="orbit-mono" style="font-size: 12px; color: var(--orbit-muted)">{{ ev.testedDate }}</span>
        </div>

        <button type="button" class="orbit-ev-thumb-btn" @click="zoomed = ev">
          <img
            :src="ev.file"
            :alt="ev.alt"
            :width="ev.width"
            :height="ev.height"
            loading="lazy"
            class="orbit-ev-img"
          />
        </button>

        <figcaption class="orbit-ev-cap">
          <strong>{{ ev.title }}</strong>
          <p>{{ ev.caption }}</p>
          <div class="orbit-ev-tech">
            <span>工具：{{ ev.toolFamily }}</span>
            <span>协议：{{ ev.protocolDisplayed }}</span>
          </div>
          <ul class="orbit-ev-limits">
            <li v-for="lim in ev.limitations" :key="lim">{{ lim }}</li>
          </ul>
        </figcaption>
      </figure>
    </div>

    <div v-if="zoomed" class="orbit-lightbox" role="dialog" aria-modal="true" @click.self="zoomed = null">
      <div class="orbit-lightbox-inner">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px">
          <strong style="color: var(--orbit-ink)">{{ zoomed.title }}（{{ zoomed.testedTimeLabel }}）</strong>
          <button type="button" class="orbit-btn-secondary" @click="zoomed = null">关闭预览</button>
        </div>
        <img
          :src="zoomed.file"
          :alt="zoomed.alt"
          :width="zoomed.width"
          :height="zoomed.height"
          style="max-height: 76vh; width: auto; max-width: 100%; display: block; margin: 0 auto"
        />
        <p style="margin: 10px 0 0; font-size: 12.5px; color: var(--orbit-muted)">
          {{ zoomed.caption }} · 原始文件 SHA-256：<code>{{ zoomed.sourceSha256.slice(0, 16) }}…</code>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orbit-ev-card {
  margin: 0;
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.orbit-ev-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.orbit-ev-thumb-btn {
  padding: 0;
  border: 1px solid var(--orbit-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: zoom-in;
  background: #FFFFFF;
}
.orbit-ev-img {
  width: 100%;
  height: auto;
  max-height: 320px;
  object-fit: cover;
  object-position: top;
  display: block;
}
.orbit-ev-cap strong {
  display: block;
  font-size: 14.5px;
  color: var(--orbit-ink);
  margin-bottom: 4px;
}
.orbit-ev-cap p {
  margin: 0 0 8px;
  font-size: 12.5px;
  color: var(--orbit-text);
  line-height: 1.6;
}
.orbit-ev-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
  color: var(--orbit-primary);
  font-weight: 600;
  margin-bottom: 6px;
}
.orbit-ev-limits {
  margin: 0;
  padding-left: 16px;
  font-size: 11.5px;
  color: var(--orbit-muted);
}
.orbit-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(15, 35, 37, 0.8);
  z-index: 130;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.orbit-lightbox-inner {
  background: #FFFFFF;
  border-radius: var(--orbit-radius-md);
  padding: 18px;
  max-width: 960px;
  width: 100%;
  max-height: 92vh;
  overflow-y: auto;
}
</style>
