<script setup lang="ts">
import { ref } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import StatusBadge from './StatusBadge.vue';

const { getBrand, guangsuyunFixedHomePlans } = useSiteData();
const gsy = getBrand('guangsuyun')!;
const copied = ref(false);

const fixedDetails: Record<string, { badge: string; lines: string[]; discountNote: string }> = {
  '光速云·极速版': {
    badge: '月付入门 · 全球IPLC/IEPL',
    lines: ['168GB/月（每月重置）', '全节点 ×1 倍率（资料记载）', '单节点最高 2.5Gbps（标称）', '不限设备数量（资料记载）'],
    discountNote: '资料记载支持半年9折 / 年付8折 / 两年75折 / 三年7折'
  },
  '光速云·量子版': {
    badge: '月付中高端 · 大流量',
    lines: ['568GB/月（每月重置）', '适合多设备与重度视频办公', 'IEPL / 企业级内网专线资料', '支持自研客户端及 Clash 订阅'],
    discountNote: '多周期折扣以官方结账页面为准'
  },
  '光速云·轻量版': {
    badge: '年付入门 · 折合 8.25 元/月',
    lines: ['99 元/年（实付 99 元）', '每月 69GB 流量', '不限设备数量（资料记载）', '适合低预算长期轻度使用'],
    discountNote: '资料明确标注：轻量版不参与额外折扣'
  },
  '光速云·致敬斯诺克147永久套餐': {
    badge: '一次性总流量 · 非月重置',
    lines: ['147 元/次（实付 147 元）', '247GB 一次性总流量', '无固定月度清零周期（非永久运营承诺）', '单节点最高 2.5Gbps · 不限设备'],
    discountNote: '资料明确标注：147 永久套餐不打折'
  }
};

async function copyAmm() {
  try {
    await navigator.clipboard.writeText('AMM');
    copied.value = true;
    setTimeout(() => (copied.value = false), 2200);
  } catch {
    copied.value = true;
  }
}
</script>

<template>
  <section class="orbit-gsy-flagship">
    <div class="orbit-gsy-top">
      <div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px">
          <StatusBadge status="commercial" label="第一商业主推 · 2020年资料运营" />
          <StatusBadge status="measured" label="含 6 张实测截图证据" />
        </div>
        <h2 style="margin: 0; font-size: 1.48rem; color: var(--orbit-ink)">
          光速云旗舰商业精选（固定四档代表套餐）
        </h2>
        <p style="margin: 6px 0 0; color: var(--orbit-muted); font-size: 14px">
          严格按「月付 → 年付 → 一次性」固定顺序展示（完整 7 档见
          <a href="/pricing/guangsuyun/">光速云全套餐详情</a>
          与
          <a href="/reviews/guangsuyun/">万字旗舰深评</a>）。
        </p>
      </div>

      <div class="orbit-gsy-actions" data-pagefind-ignore>
        <button type="button" class="orbit-btn-secondary" @click="copyAmm">
          新人优惠码：<code>AMM</code>（{{ copied ? '已复制' : '点击复制' }}）
        </button>
        <a
          :href="gsy.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="orbit-btn-primary"
        >
          前往光速云注册 ↗
        </a>
      </div>
    </div>

    <div class="orbit-grid-4" style="margin-top: 18px">
      <div
        v-for="plan in guangsuyunFixedHomePlans"
        :key="plan.id"
        class="orbit-plan-card"
      >
        <div class="orbit-plan-badge">{{ fixedDetails[plan.planName]?.badge || plan.billingCycleLabel }}</div>
        <h3 class="orbit-plan-title">{{ plan.planName.replace('光速云·', '') }}</h3>
        <div class="orbit-plan-price">
          <span class="orbit-mono">¥{{ plan.priceCny }}</span>
          <small>/ {{ plan.billingCycle === 'yearly' ? '年' : plan.billingCycle === 'one_time' ? '一次性' : '月' }}</small>
        </div>
        <div class="orbit-plan-traffic">
          流量：<strong>{{ plan.trafficDisplay }}</strong>（{{ plan.trafficCycleLabel }}）
        </div>
        <ul class="orbit-plan-list">
          <li v-for="line in fixedDetails[plan.planName]?.lines || []" :key="line">{{ line }}</li>
        </ul>
        <p class="orbit-plan-footnote">{{ fixedDetails[plan.planName]?.discountNote }}</p>
        <a
          :href="gsy.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="orbit-btn-secondary"
          style="width: 100%"
        >
          查看该套餐入口 ↗
        </a>
      </div>
    </div>

    <p class="orbit-gsy-disclosure">
      商业披露：光速云为本站第一商业主推品牌，含推广链接（通过链接注册可能为本站带来佣金）；商业主推顺序不等同于客观速度或稳定性排名。
    </p>
  </section>
</template>

<style scoped>
.orbit-gsy-flagship {
  background: var(--orbit-bg-surface);
  border: 1.5px solid var(--orbit-primary);
  border-radius: var(--orbit-radius-lg);
  padding: 24px;
  box-shadow: var(--orbit-shadow);
  margin: 24px 0;
}
.orbit-gsy-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}
.orbit-gsy-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.orbit-plan-card {
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
}
.orbit-plan-badge {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--orbit-primary);
  margin-bottom: 6px;
}
.orbit-plan-title {
  margin: 0;
  font-size: 16.5px;
  color: var(--orbit-ink);
}
.orbit-plan-price {
  margin: 10px 0 6px;
  color: var(--orbit-primary);
}
.orbit-plan-price span {
  font-size: 1.7rem;
  font-weight: 800;
}
.orbit-plan-price small {
  font-size: 13px;
  color: var(--orbit-muted);
  margin-left: 4px;
}
.orbit-plan-traffic {
  font-size: 13px;
  color: var(--orbit-ink);
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--orbit-border);
}
.orbit-plan-list {
  margin: 0 0 12px;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--orbit-text);
  flex: 1;
}
.orbit-plan-footnote {
  margin: 0 0 12px;
  font-size: 11.5px;
  color: var(--orbit-muted);
}
.orbit-gsy-disclosure {
  margin: 16px 0 0;
  font-size: 12.5px;
  color: var(--orbit-muted);
}
</style>
