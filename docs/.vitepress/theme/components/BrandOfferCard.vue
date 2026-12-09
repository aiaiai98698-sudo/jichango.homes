<script setup lang="ts">
import { computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import AffiliateCta from './AffiliateCta.vue';
import StatusBadge from './StatusBadge.vue';

const props = defineProps<{
  brandId: string;
}>();

const { getBrand, getBrandPlans } = useSiteData();
const brand = computed(() => getBrand(props.brandId)!);
const allPlans = computed(() => getBrandPlans(props.brandId));

// Select fixed low / mid / high representative plans without dynamic/smart personalization
const representativePlans = computed(() => {
  if (props.brandId === 'guangsuyun') {
    const fixedNames = ['光速云·极速版', '光速云·量子版', '光速云·轻量版', '光速云·致敬斯诺克147永久套餐'];
    return fixedNames
      .map((n) => allPlans.value.find((p) => p.planName === n))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }
  if (props.brandId === 'roxi') {
    return [
      allPlans.value.find((p) => p.planName.includes('VIP 月付')),
      allPlans.value.find((p) => p.planName.includes('SVIP 月付')),
      allPlans.value.find((p) => p.planName.includes('VIP 年付'))
    ].filter((p): p is NonNullable<typeof p> => Boolean(p));
  }
  const paid = allPlans.value.filter((p) => p.priceCny !== null && p.priceCny > 0);
  if (paid.length <= 3) return paid;
  const sorted = [...paid].sort((a, b) => (a.priceCny ?? 0) - (b.priceCny ?? 0));
  return [sorted[0], sorted[Math.floor(sorted.length / 2)], sorted[sorted.length - 1]];
});

const roxiFreePlan = computed(() =>
  props.brandId === 'roxi' ? allPlans.value.find((p) => p.billingCycle === 'free') : null
);
</script>

<template>
  <div class="orbit-offer-panel">
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px">
      <StatusBadge :status="brand.commercialRank ? 'commercial' : brand.operatingStatus" :label="brand.recommendationLabel" />
      <StatusBadge :status="brand.operatingStatus" :label="brand.operatingStatusLabel" />
    </div>

    <div class="orbit-grid-3" style="margin-bottom: 16px">
      <div class="orbit-card">
        <div style="font-size: 12px; color: var(--orbit-muted)">开业与档案背景</div>
        <strong>{{ brand.operatingSince }}</strong>
      </div>
      <div class="orbit-card">
        <div style="font-size: 12px; color: var(--orbit-muted)">线路与协议资料</div>
        <strong>{{ brand.routes.join(' / ') || '待核实' }}</strong>
      </div>
      <div class="orbit-card">
        <div style="font-size: 12px; color: var(--orbit-muted)">客户端支持政策</div>
        <strong>{{ brand.clientModeLabel }}</strong>
      </div>
    </div>

    <h3 style="margin: 16px 0 10px">固定代表性套餐展示（非智能化推荐）</h3>
    <div v-if="representativePlans.length > 0" class="orbit-grid-3">
      <div v-for="p in representativePlans" :key="p.id" class="orbit-card">
        <div style="font-size: 12px; color: var(--orbit-primary); font-weight: 700">{{ p.billingCycleLabel }}</div>
        <h4 style="margin: 6px 0; color: var(--orbit-ink)">{{ p.planName }}</h4>
        <div class="orbit-mono" style="font-size: 1.45rem; font-weight: 800; color: var(--orbit-primary)">
          ¥{{ p.priceCny }}
        </div>
        <p style="margin: 6px 0 0; font-size: 13px; color: var(--orbit-text)">
          流量：{{ p.trafficDisplay }}（{{ p.trafficCycleLabel }}）
        </p>
      </div>
    </div>
    <div v-else class="orbit-card">
      当前品牌未提供完整分档套餐表，已知入门参考：<strong>{{ brand.entrySummary }}</strong>。
    </div>

    <div v-if="roxiFreePlan" class="orbit-card" style="margin-top: 14px; background: var(--orbit-mist)">
      <strong>Roxi 免费套餐独立说明：</strong>
      {{ roxiFreePlan.trafficDisplay }} · 限速 5Mbps · {{ roxiFreePlan.deviceLimit }} · 基础共享线路（非无限流量或永久不限速）。
    </div>

    <AffiliateCta
      :brand-name="brand.name"
      :affiliate-url="brand.affiliateUrl"
      :coupons="brand.coupons"
      :review-path="`/reviews/${brand.slug}/`"
      :is-historical="brand.operatingStatus === 'historical'"
    />
  </div>
</template>
