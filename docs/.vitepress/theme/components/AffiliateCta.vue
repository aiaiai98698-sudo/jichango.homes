<script setup lang="ts">
import { ref } from 'vue';
import type { CouponItem } from '../types/data';

const props = defineProps<{
  brandName: string;
  affiliateUrl: string;
  coupons?: CouponItem[];
  offerPath?: string;
  reviewPath?: string;
  isHistorical?: boolean;
}>();

const copiedCode = ref<string | null>(null);

async function copyCode(code: string) {
  try {
    await navigator.clipboard.writeText(code);
    copiedCode.value = code;
    setTimeout(() => {
      if (copiedCode.value === code) copiedCode.value = null;
    }, 2200);
  } catch {
    copiedCode.value = code;
  }
}
</script>

<template>
  <div class="orbit-cta-box" data-pagefind-ignore>
    <div class="orbit-cta-head">
      <div>
        <strong class="orbit-cta-title">{{ brandName }} 官方入口与优惠信息</strong>
        <p class="orbit-cta-note">
          {{ isHistorical ? '注意：本品牌属于历史档案，旧推广入口与价格不能默认当前仍然有效。' : '机场O 仅提供客观资料与转达入口，不代表被推广品牌官方客服或服务承诺。' }}
        </p>
      </div>
      <div class="orbit-cta-actions">
        <a
          v-if="affiliateUrl"
          :href="affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="orbit-btn-primary"
        >
          访问 {{ brandName }} 注册入口 ↗
        </a>
        <a v-if="offerPath" :href="offerPath" class="orbit-btn-secondary">转达介绍</a>
        <a v-if="reviewPath" :href="reviewPath" class="orbit-btn-secondary">完整评测</a>
      </div>
    </div>

    <div v-if="coupons && coupons.length > 0" class="orbit-coupon-row">
      <div v-for="c in coupons" :key="c.code" class="orbit-coupon-chip">
        <span class="orbit-coupon-kind">{{ c.kindLabel }}</span>
        <code class="orbit-coupon-code">{{ c.code }}</code>
        <button type="button" class="orbit-copy-btn" @click="copyCode(c.code)">
          {{ copiedCode === c.code ? '已复制' : '复制' }}
        </button>
        <span class="orbit-coupon-desc">{{ c.note }}</span>
      </div>
    </div>

    <p class="orbit-disclosure-line">
      商业披露：页面含推广链接，通过链接注册可能为本站带来佣金；商业展示顺序不等同于客观性能排名。
    </p>
  </div>
</template>

<style scoped>
.orbit-cta-box {
  background: var(--orbit-gold-tint);
  border: 1px solid #DFCFA9;
  border-radius: var(--orbit-radius-md);
  padding: 18px 20px;
  margin: 20px 0;
}
.orbit-cta-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}
.orbit-cta-title {
  color: var(--orbit-ink);
  font-size: 16px;
}
.orbit-cta-note {
  margin: 4px 0 0;
  font-size: 13px;
  color: #5C4B28;
}
.orbit-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.orbit-coupon-row {
  margin-top: 14px;
  display: grid;
  gap: 8px;
}
.orbit-coupon-chip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  background: #FFFFFF;
  border: 1px solid #DFCFA9;
  border-radius: var(--orbit-radius-sm);
  padding: 8px 12px;
  font-size: 13px;
}
.orbit-coupon-kind {
  font-weight: 700;
  color: var(--orbit-primary);
}
.orbit-coupon-code {
  font-family: var(--orbit-font-mono);
  background: var(--orbit-mist);
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 700;
  color: var(--orbit-ink);
}
.orbit-copy-btn {
  background: var(--orbit-primary);
  color: #FFFFFF;
  border: none;
  border-radius: 4px;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.orbit-coupon-desc {
  color: var(--orbit-muted);
  font-size: 12px;
}
.orbit-disclosure-line {
  margin: 12px 0 0;
  font-size: 12px;
  color: #6B572E;
}
</style>
