<script setup lang="ts">
import { useSiteData } from '../composables/useSiteData';
import StatusBadge from './StatusBadge.vue';

const { scenarios, availability } = useSiteData();
</script>

<template>
  <section class="orbit-matrix-wrap">
    <h2 style="margin: 0 0 6px; font-size: 1.4rem; color: var(--orbit-ink)">
      O-Matrix 网络使用场景与平台可用性关系矩阵
    </h2>
    <p style="margin: 0 0 18px; font-size: 13.5px; color: var(--orbit-muted)">
      按真实网络需求映射到推荐地区、线路类型与客户端条件；AI 与流媒体解锁状态严格标注来源，不作永久可用承诺。
    </p>

    <div class="orbit-grid-3">
      <article v-for="s in scenarios" :key="s.id" class="orbit-card">
        <span class="orbit-badge orbit-badge-primary">使用场景</span>
        <h3 style="margin: 8px 0 6px; font-size: 16.5px">
          <a :href="`/scenarios/${s.slug}/`">{{ s.name }}</a>
        </h3>
        <p style="margin: 0 0 10px; font-size: 13px; color: var(--orbit-text)">
          <strong>核心网络指标：</strong>{{ s.networkNeeds }}
        </p>
        <p style="margin: 0 0 10px; font-size: 12.5px; color: var(--orbit-muted)">
          {{ s.note }}
        </p>
        <a :href="`/scenarios/${s.slug}/`" class="orbit-btn-secondary" style="width: 100%">查看场景研究 →</a>
      </article>
    </div>

    <div class="orbit-card" style="margin-top: 20px">
      <h3 style="margin: 0 0 10px; font-size: 16px; color: var(--orbit-ink)">
        已归档 AI 与流媒体可用性证据摘要（实测与页面资料分离）
      </h3>
      <div class="orbit-table-wrap">
        <table class="orbit-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>数据层级</th>
              <th>ChatGPT / OpenAI</th>
              <th>Gemini</th>
              <th>Netflix / Disney+</th>
              <th>YouTube</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in availability" :key="a.brandId">
              <td><a :href="`/reviews/${a.brandId}/`"><strong>{{ a.brandName }}</strong></a></td>
              <td><StatusBadge :status="a.status" :label="a.statusLabel" /></td>
              <td>{{ a.platforms.ChatGPT || '未测试' }}</td>
              <td>{{ a.platforms.Gemini || '未测试' }}</td>
              <td>{{ a.platforms.Netflix || '未测试' }}</td>
              <td>{{ a.platforms.YouTube || '未测试' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
