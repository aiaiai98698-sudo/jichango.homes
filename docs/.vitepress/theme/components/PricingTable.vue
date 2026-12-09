<script setup lang="ts">
import { ref, computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import StatusBadge from './StatusBadge.vue';

const props = withDefaults(
  defineProps<{
    brandId?: string;
    defaultCycle?: string;
    hideBrandFilter?: boolean;
  }>(),
  { brandId: undefined, defaultCycle: 'all', hideBrandFilter: false }
);

const { plans, brands } = useSiteData();
const cycleFilter = ref(props.defaultCycle);
const selectedBrand = ref(props.brandId || 'all');
const sortKey = ref<'default' | 'price_asc' | 'price_desc'>('default');
const q = ref('');

const filteredPlans = computed(() => {
  const query = q.value.trim().toLowerCase();
  const list = plans.filter((p) => {
    const matchBrand = selectedBrand.value === 'all' || p.brandId === selectedBrand.value;
    const matchCycle = cycleFilter.value === 'all' || p.billingCycle === cycleFilter.value;
    const matchQ =
      !query ||
      p.brandName.toLowerCase().includes(query) ||
      p.planName.toLowerCase().includes(query) ||
      p.trafficDisplay.toLowerCase().includes(query);
    return matchBrand && matchCycle && matchQ;
  });
  if (sortKey.value === 'price_asc') {
    return [...list].sort((a, b) => (a.priceCny ?? 999999) - (b.priceCny ?? 999999));
  }
  if (sortKey.value === 'price_desc') {
    return [...list].sort((a, b) => (b.priceCny ?? -1) - (a.priceCny ?? -1));
  }
  return list;
});
</script>

<template>
  <div class="orbit-pricing-wrap">
    <div class="orbit-pricing-bar">
      <input
        v-model="q"
        type="search"
        placeholder="筛选套餐名称、品牌或流量（如 轻量版 / 300GB）..."
        aria-label="搜索套餐"
        class="orbit-pricing-input"
      />
      <select v-if="!hideBrandFilter && !brandId" v-model="selectedBrand" aria-label="筛选品牌" class="orbit-pricing-select">
        <option value="all">全部品牌</option>
        <option v-for="b in brands" :key="b.id" :value="b.id">{{ b.name }}（{{ b.planCount }}档）</option>
      </select>
      <select v-model="cycleFilter" aria-label="筛选计费周期" class="orbit-pricing-select">
        <option value="all">全部付款周期</option>
        <option value="monthly">月付</option>
        <option value="quarterly">季付</option>
        <option value="semi_annual">半年付</option>
        <option value="yearly">年付</option>
        <option value="two_year">两年付</option>
        <option value="three_year">三年付</option>
        <option value="one_time">一次性流量包</option>
        <option value="free">免费套餐</option>
      </select>
      <select v-model="sortKey" aria-label="排序方式" class="orbit-pricing-select">
        <option value="default">档案默认顺序</option>
        <option value="price_asc">实付金额：从低到高</option>
        <option value="price_desc">实付金额：从高到低</option>
      </select>
    </div>

    <p style="margin: 0 0 10px; font-size: 13px; color: var(--orbit-muted)">
      当前显示 <strong>{{ filteredPlans.length }}</strong> 条结构化套餐记录（严格区分实付金额与折合月价，历史记录单独标识）。
    </p>

    <div v-if="filteredPlans.length === 0" class="orbit-card">
      当前筛选条件下无匹配套餐，请切换计费周期或清空搜索词。
    </div>

    <div v-else class="orbit-sticky-table-wrap">
      <table class="orbit-sticky-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费方式</th>
            <th>实付价格</th>
            <th>折合月价</th>
            <th>流量与周期</th>
            <th>数据状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredPlans" :key="p.id">
            <td><a :href="`/reviews/${p.brandId}/`">{{ p.brandName }}</a></td>
            <td>{{ p.planName }}</td>
            <td>{{ p.billingCycleLabel }}</td>
            <td class="orbit-mono">
              <strong>{{ p.priceCny !== null ? `¥${p.priceCny}` : '待核实' }}</strong>
              <span v-if="p.originalPriceCny" style="text-decoration: line-through; color: var(--orbit-muted); margin-left: 6px; font-size: 12px">
                ¥{{ p.originalPriceCny }}
              </span>
            </td>
            <td class="orbit-mono">
              {{ p.monthlyEquivalentCny !== null ? `¥${p.monthlyEquivalentCny}/月` : '一次性不按月折算' }}
            </td>
            <td>{{ p.trafficDisplay }}（{{ p.trafficCycleLabel }}）</td>
            <td><StatusBadge :status="p.saleStatus" :label="p.saleStatusLabel" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.orbit-pricing-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.orbit-pricing-input {
  flex: 1;
  min-width: 210px;
  padding: 8px 12px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: #FFFFFF;
  font-size: 13px;
}
.orbit-pricing-select {
  padding: 8px 10px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: #FFFFFF;
  font-size: 13px;
}
</style>
