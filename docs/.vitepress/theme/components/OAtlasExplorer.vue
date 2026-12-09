<script setup lang="ts">
import { ref, computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import StatusBadge from './StatusBadge.vue';

const props = withDefaults(
  defineProps<{
    showMatrix?: boolean;
    compact?: boolean;
  }>(),
  { showMatrix: true, compact: false }
);

const { regions, brands, regionCoverage, getRegionCoverage } = useSiteData();
const search = ref('');
const macroFilter = ref('全部');
const selectedRegionId = ref('hong-kong');

const countryRegions = computed(() => regions.filter((r) => !r.isMacroStudy));
const macroRegions = computed(() => ['全部', ...new Set(countryRegions.value.map((r) => r.macroRegion))]);

const filteredRegions = computed(() => {
  const q = search.value.trim().toLowerCase();
  return countryRegions.value.filter((r) => {
    const matchMacro = macroFilter.value === '全部' || r.macroRegion === macroFilter.value;
    const matchQ =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.nameEn.toLowerCase().includes(q) ||
      r.aliases.some((a) => a.toLowerCase().includes(q));
    return matchMacro && matchQ;
  });
});

const activeRegion = computed(
  () => countryRegions.value.find((r) => r.id === selectedRegionId.value) || countryRegions.value[0]
);

const activeCoverageBrands = computed(() => {
  const covs = getRegionCoverage(activeRegion.value.id);
  return covs.filter((c) => c.status !== 'unknown');
});

const matrixCoreRegionIds = ['hong-kong', 'taiwan', 'japan', 'singapore', 'united-states', 'south-korea', 'malaysia', 'united-kingdom', 'germany', 'france', 'turkey', 'thailand', 'brazil'];
const matrixRegions = computed(() => countryRegions.value.filter((r) => matrixCoreRegionIds.includes(r.id)));

function getCell(brandId: string, regionId: string) {
  return regionCoverage.find((c) => c.brandId === brandId && c.regionId === regionId);
}

function cellSymbol(status: string, nodesCount: number | null) {
  if (status === 'verified') return nodesCount ? `实测(${nodesCount})` : '已实测';
  if (status === 'vendor_reported') return nodesCount ? `资料(${nodesCount})` : '资料记载';
  if (status === 'historical') return '历史记录';
  if (status === 'unsupported') return '不支持';
  return '未知';
}
</script>

<template>
  <section class="orbit-atlas-wrap">
    <div class="orbit-atlas-head">
      <div>
        <h2 style="margin: 0; font-size: 1.4rem; color: var(--orbit-ink)">
          O-Atlas 全球节点地区图谱与品牌覆盖查询
        </h2>
        <p style="margin: 6px 0 0; font-size: 13.5px; color: var(--orbit-muted)">
          地区名称仅代表资料或测速中的节点覆盖归属，不等同于物理机房位置；「未提供地区资料」绝不自动视为不支持。
        </p>
      </div>
      <div class="orbit-atlas-controls">
        <input
          v-model="search"
          type="search"
          aria-label="搜索国家或地区节点"
          placeholder="搜索地区（如 香港 / 日本 / 马来西亚）..."
          class="orbit-atlas-input"
        />
        <select v-model="macroFilter" aria-label="按地理大区筛选" class="orbit-atlas-select">
          <option v-for="m in macroRegions" :key="m" :value="m">{{ m }}</option>
        </select>
      </div>
    </div>

    <div class="orbit-atlas-grid">
      <div class="orbit-atlas-map-card">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="600"
          height="320"
          viewBox="0 0 100 80"
          role="img"
          aria-label="O-Atlas 全球地区覆盖交互图"
          class="orbit-atlas-svg"
        >
          <rect width="100" height="80" rx="3" fill="#F8F9F6" stroke="#CCD9D3" stroke-width="0.4" />
          <!-- Subtle latitude/longitude grid -->
          <g stroke="#E8EFEB" stroke-width="0.25">
            <line x1="0" y1="20" x2="100" y2="20" />
            <line x1="0" y1="40" x2="100" y2="40" />
            <line x1="0" y1="60" x2="100" y2="60" />
            <line x1="25" y1="0" x2="25" y2="80" />
            <line x1="50" y1="0" x2="50" y2="80" />
            <line x1="75" y1="0" x2="75" y2="80" />
          </g>
          <!-- Stylized continental silhouettes (abstract editorial polygons) -->
          <g fill="#E8EFEB" stroke="#CCD9D3" stroke-width="0.25">
            <polygon points="10,24 30,22 33,38 25,46 14,42" /> <!-- North America -->
            <polygon points="27,52 38,54 36,75 28,74" /> <!-- South America -->
            <polygon points="44,20 57,20 58,36 45,36" /> <!-- Europe -->
            <polygon points="58,22 88,24 85,56 64,52 58,38" /> <!-- Asia -->
          </g>
          <!-- Orbit paths -->
          <ellipse cx="52" cy="42" rx="40" ry="18" transform="rotate(-12 52 42)" fill="none" stroke="#B08A42" stroke-width="0.35" stroke-dasharray="1.2 1.2" class="atlas-orbit-dash" />

          <g v-for="r in filteredRegions" :key="r.id">
            <circle
              v-if="selectedRegionId === r.id"
              :cx="r.coord[0]"
              :cy="r.coord[1]"
              r="3.6"
              fill="none"
              stroke="#B08A42"
              stroke-width="0.4"
              class="atlas-node-pulse"
              :style="{ transformOrigin: `${r.coord[0]}px ${r.coord[1]}px` }"
            />
            <circle
              :cx="r.coord[0]"
              :cy="r.coord[1]"
              :r="selectedRegionId === r.id ? 2.6 : 1.7"
              :fill="selectedRegionId === r.id ? '#B08A42' : '#164C4A'"
              stroke="#FFFFFF"
              stroke-width="0.4"
              style="cursor: pointer; transition: r 0.2s ease, fill 0.2s ease"
              @click="selectedRegionId = r.id"
            />
            <text
              :x="r.coord[0] + 2.2"
              :y="r.coord[1] + 0.8"
              font-size="2.3"
              fill="#173A38"
              font-weight="700"
              style="cursor: pointer"
              @click="selectedRegionId = r.id"
            >
              {{ r.name }}
            </text>
          </g>
        </svg>

        <div class="orbit-atlas-pills">
          <button
            v-for="r in filteredRegions"
            :key="r.id"
            type="button"
            class="orbit-region-pill"
            :class="{ active: selectedRegionId === r.id }"
            @click="selectedRegionId = r.id"
          >
            {{ r.name }}
          </button>
        </div>
        <div v-if="filteredRegions.length === 0" class="orbit-empty-state">
          未找到符合当前搜索条件的地区节点，请清空关键词重试。
        </div>
      </div>

      <div class="orbit-atlas-detail-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px">
          <div>
            <span class="orbit-badge orbit-badge-primary">{{ activeRegion.macroRegion }}</span>
            <h3 style="margin: 8px 0 4px; font-size: 1.25rem; color: var(--orbit-ink)">
              {{ activeRegion.name }}代理节点（{{ activeRegion.nameEn }}）
            </h3>
          </div>
          <a :href="`/regions/${activeRegion.slug}/`" class="orbit-btn-primary">地区深研 →</a>
        </div>

        <p style="margin: 8px 0 14px; font-size: 13.5px; color: var(--orbit-text)">
          {{ activeRegion.summary }}
        </p>

        <h4 style="margin: 0 0 8px; font-size: 13.5px; color: var(--orbit-ink)">
          有明确记载或实测覆盖的品牌（{{ activeCoverageBrands.length }} 家）：
        </h4>

        <div v-if="activeCoverageBrands.length === 0" class="orbit-empty-state">
          现有 34 家品牌档案中暂未披露「{{ activeRegion.name }}」节点明确覆盖清单。本地区仅提供概念与路由知识研究，不伪造品牌覆盖。
        </div>

        <ul v-else class="orbit-cov-list">
          <li v-for="c in activeCoverageBrands" :key="c.brandId">
            <div class="orbit-cov-row">
              <a :href="`/reviews/${c.brandId}/`" style="font-weight: 700">{{ c.brandName }}</a>
              <StatusBadge :status="c.status" :label="c.statusLabel" />
              <span v-if="c.nodesCount" class="orbit-mono" style="font-size: 12px; color: var(--orbit-primary)">
                {{ c.nodesCount }} 个节点
              </span>
            </div>
            <p style="margin: 3px 0 0; font-size: 12px; color: var(--orbit-muted)">{{ c.note }}</p>
          </li>
        </ul>
      </div>
    </div>

    <div v-if="showMatrix && !compact" style="margin-top: 24px">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px">
        <h3 style="margin: 0; font-size: 1.15rem; color: var(--orbit-ink)">
          34 家品牌 × 13 核心地区节点覆盖矩阵
        </h3>
        <a href="/regions/coverage-matrix/" class="orbit-btn-secondary">查看全部 18 个地区完整矩阵 →</a>
      </div>

      <div class="orbit-sticky-table-wrap">
        <table class="orbit-sticky-table">
          <thead>
            <tr>
              <th>品牌（按档案顺位）</th>
              <th v-for="r in matrixRegions" :key="r.id">
                <a :href="`/regions/${r.slug}/`">{{ r.name }}</a>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in brands" :key="b.id">
              <td>
                <a :href="`/reviews/${b.slug}/`">{{ b.name }}</a>
              </td>
              <td v-for="r in matrixRegions" :key="r.id">
                <span
                  v-if="getCell(b.id, r.id)"
                  class="orbit-matrix-cell"
                  :class="`cell-${getCell(b.id, r.id)!.status}`"
                >
                  {{ cellSymbol(getCell(b.id, r.id)!.status, getCell(b.id, r.id)!.nodesCount) }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit-atlas-wrap {
  background: var(--orbit-bg-surface);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-lg);
  padding: 24px;
  margin: 24px 0;
}
.orbit-atlas-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 18px;
}
.orbit-atlas-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.orbit-atlas-input,
.orbit-atlas-select {
  padding: 8px 12px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: var(--orbit-bg-page);
  font-size: 13px;
}
.orbit-atlas-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 18px;
  align-items: start;
}
.orbit-atlas-map-card,
.orbit-atlas-detail-card {
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-md);
  padding: 16px;
}
.orbit-atlas-svg {
  width: 100%;
  height: auto;
  display: block;
}
.orbit-atlas-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.orbit-region-pill {
  background: #FFFFFF;
  border: 1px solid var(--orbit-border);
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--orbit-ink);
  cursor: pointer;
}
.orbit-region-pill.active {
  background: var(--orbit-primary);
  color: #FFFFFF;
  border-color: var(--orbit-primary);
}
.orbit-cov-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  max-height: 290px;
  overflow-y: auto;
}
.orbit-cov-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.orbit-empty-state {
  background: #FFFFFF;
  border: 1px dashed var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  padding: 14px;
  font-size: 13px;
  color: var(--orbit-muted);
  margin-top: 10px;
}
.orbit-matrix-cell {
  font-size: 11.5px;
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-block;
}
.cell-verified { background: #DCFCE7; color: #166534; font-weight: 700; }
.cell-vendor_reported { background: var(--orbit-mist); color: var(--orbit-primary); font-weight: 600; }
.cell-historical { background: #FEF3C7; color: #92400E; }
.cell-unknown { color: #94A3B8; }
.cell-unsupported { background: #FEE2E2; color: #991B1B; }

@keyframes atlasDash {
  to { stroke-dashoffset: -12; }
}
@keyframes atlasPulse {
  0% { transform: scale(0.8); opacity: 0.9; }
  100% { transform: scale(1.9); opacity: 0; }
}
.atlas-orbit-dash {
  animation: atlasDash 16s linear infinite;
}
.atlas-node-pulse {
  transform-box: view-box;
  animation: atlasPulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .atlas-orbit-dash,
  .atlas-node-pulse {
    animation: none !important;
  }
}

@media (max-width: 900px) {
  .orbit-atlas-grid {
    grid-template-columns: 1fr;
  }
}
</style>
