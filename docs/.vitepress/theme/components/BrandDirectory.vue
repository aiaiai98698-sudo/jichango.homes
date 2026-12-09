<script setup lang="ts">
import { ref, computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import { useCompareStore } from '../composables/useCompareStore';
import StatusBadge from './StatusBadge.vue';

const props = withDefaults(
  defineProps<{
    onlyCommercial?: boolean;
  }>(),
  { onlyCommercial: false }
);

const { brands } = useSiteData();
const { selectedBrandIds, toggleBrand, addAndOpen } = useCompareStore();

const search = ref('');
const routeFilter = ref('全部');
const clientFilter = ref('全部');
const statusFilter = ref('全部');

const filteredBrands = computed(() => {
  const q = search.value.trim().toLowerCase();
  const base = props.onlyCommercial ? brands.filter((b) => b.commercialRank !== null) : brands;

  const list = base.filter((b) => {
    const matchQ =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      b.tagline.toLowerCase().includes(q) ||
      b.entrySummary.toLowerCase().includes(q);
    const matchRoute =
      routeFilter.value === '全部' || b.routes.some((r) => r.toUpperCase().includes(routeFilter.value));
    const matchClient =
      clientFilter.value === '全部' ||
      (clientFilter.value === 'clash' && (b.supportsClash === 'vendor_reported' || b.supportsClash === 'conditional')) ||
      (clientFilter.value === 'proprietary' && b.clientMode === 'proprietary');
    const matchStatus =
      statusFilter.value === '全部' ||
      (statusFilter.value === 'measured' && b.evidenceCount > 0) ||
      (statusFilter.value === 'commercial' && b.commercialRank !== null) ||
      (statusFilter.value === 'historical' && b.operatingStatus === 'historical');
    return matchQ && matchRoute && matchClient && matchStatus;
  });

  if (props.onlyCommercial) {
    return [...list].sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99));
  }
  return list;
});
</script>

<template>
  <section class="orbit-dir-wrap">
    <div class="orbit-dir-toolbar">
      <input
        v-model="search"
        type="search"
        placeholder="搜索品牌名称、拼音或关键词（如 光速云 / Roxi / IEPL）..."
        aria-label="搜索机场品牌"
        class="orbit-dir-input"
      />
      <select v-model="routeFilter" aria-label="按线路类型筛选" class="orbit-dir-select">
        <option value="全部">全部线路资料</option>
        <option value="IEPL">IEPL 专线</option>
        <option value="IPLC">IPLC 专线</option>
        <option value="BGP">BGP 优化</option>
      </select>
      <select v-model="clientFilter" aria-label="按客户端模式筛选" class="orbit-dir-select">
        <option value="全部">全部客户端类型</option>
        <option value="clash">支持 Clash/第三方订阅</option>
        <option value="proprietary">仅专属客户端</option>
      </select>
      <select v-model="statusFilter" aria-label="按证据与收录状态筛选" class="orbit-dir-select">
        <option value="全部">全部收录档案（34 家）</option>
        <option value="commercial">15 家商业推荐</option>
        <option value="measured">含实测截图品牌</option>
        <option value="historical">历史档案（待核验）</option>
      </select>
    </div>

    <p style="margin: 0 0 14px; font-size: 13px; color: var(--orbit-muted)">
      当前匹配：<strong>{{ filteredBrands.length }}</strong> 家品牌 · 商业推荐顺位不代表客观速度或稳定性排名。
    </p>

    <div v-if="filteredBrands.length === 0" class="orbit-card" style="text-align: center; padding: 32px">
      <p style="margin: 0 0 10px; font-weight: 700; color: var(--orbit-ink)">未找到符合条件的品牌档案</p>
      <button
        type="button"
        class="orbit-btn-secondary"
        @click="() => { search = ''; routeFilter = '全部'; clientFilter = '全部'; statusFilter = '全部'; }"
      >
        重置筛选条件
      </button>
    </div>

    <div v-else class="orbit-grid-3">
      <article
        v-for="b in filteredBrands"
        :key="b.id"
        class="orbit-brand-card"
        :style="{ borderTopColor: b.accentColor }"
      >
        <div class="orbit-brand-card-top">
          <span class="orbit-brand-monogram" :style="{ backgroundColor: b.accentColor }">
            {{ b.name.slice(0, 2) }}
          </span>
          <div style="flex: 1; min-width: 0">
            <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center">
              <h3 style="margin: 0; font-size: 17px">
                <a :href="`/reviews/${b.slug}/`">{{ b.name }}</a>
              </h3>
              <StatusBadge
                :status="b.commercialRank ? 'commercial' : b.operatingStatus"
                :label="b.recommendationLabel"
              />
            </div>
            <p style="margin: 2px 0 0; font-size: 12px; color: var(--orbit-muted)">
              开业资料：{{ b.operatingSince }} · 套餐记录：{{ b.planCount }} 档
            </p>
          </div>
        </div>

        <p style="margin: 10px 0; font-size: 13px; color: var(--orbit-text)">{{ b.tagline }}</p>

        <div class="orbit-brand-facts">
          <div><strong>参考价格：</strong>{{ b.entrySummary }}</div>
          <div><strong>线路资料：</strong>{{ b.routes.join('、') || '待核实' }}</div>
          <div><strong>客户端：</strong>{{ b.clientModeLabel }}</div>
          <div>
            <strong>实测证据：</strong>
            <StatusBadge
              :status="b.evidenceCount > 0 ? 'measured' : 'unknown'"
              :label="b.evidenceCount > 0 ? `${b.evidenceCount} 张实测截图` : '暂无截图'"
            />
          </div>
        </div>

        <div class="orbit-brand-actions" data-pagefind-ignore>
          <a :href="`/reviews/${b.slug}/`" class="orbit-btn-primary" style="flex: 1">深度评测</a>
          <a :href="`/offers/${b.slug}/`" class="orbit-btn-secondary">转达</a>
          <button
            type="button"
            class="orbit-btn-secondary"
            @click="selectedBrandIds.includes(b.id) ? toggleBrand(b.id) : addAndOpen(b.id)"
          >
            {{ selectedBrandIds.includes(b.id) ? '已选' : '+对比' }}
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.orbit-dir-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}
.orbit-dir-input {
  flex: 1;
  min-width: 220px;
  padding: 9px 12px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: #FFFFFF;
  font-size: 13.5px;
}
.orbit-dir-select {
  padding: 9px 12px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: #FFFFFF;
  font-size: 13px;
}
.orbit-brand-card {
  background: #FFFFFF;
  border: 1px solid var(--orbit-border);
  border-top-width: 4px;
  border-radius: var(--orbit-radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--orbit-shadow);
}
.orbit-brand-card-top {
  display: flex;
  gap: 12px;
  align-items: center;
}
.orbit-brand-monogram {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  color: #FFFFFF;
  font-weight: 800;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.orbit-brand-facts {
  font-size: 12.5px;
  color: var(--orbit-text);
  display: grid;
  gap: 5px;
  margin-bottom: 14px;
  flex: 1;
}
.orbit-brand-actions {
  display: flex;
  gap: 6px;
}
</style>
