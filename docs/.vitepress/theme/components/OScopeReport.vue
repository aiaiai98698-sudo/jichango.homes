<script setup lang="ts">
import { computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import EvidenceGallery from './EvidenceGallery.vue';

const props = withDefaults(
  defineProps<{
    brandId?: string;
    limit?: number;
  }>(),
  { brandId: undefined, limit: 6 }
);

const { brands, evidence, historicalPerf, getBrand } = useSiteData();

const scopedEvidence = computed(() => {
  const list = props.brandId ? evidence.filter((e) => e.brandId === props.brandId) : evidence;
  return list.slice(0, props.limit);
});

const scopedHistPerf = computed(() => {
  if (props.brandId) return historicalPerf.filter((h) => h.brandId === props.brandId);
  return historicalPerf.filter((h) => h.brandId === 'guangsuyun');
});

const activeBrand = computed(() => (props.brandId ? getBrand(props.brandId) : null));
</script>

<template>
  <section class="orbit-scope-box" style="margin: 24px 0">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 18px">
      <div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px">
          <span class="orbit-badge" style="background: rgba(176, 138, 66, 0.22); color: #EDE6D5; border: 1px solid #B08A42">
            O-Scope 网络可观测性档案
          </span>
          <span class="orbit-badge" style="background: rgba(232, 239, 235, 0.14); color: #E8EFEB">
            历史快照 · 非实时监控
          </span>
        </div>
        <h2 style="margin: 0; font-size: 1.45rem; border: none; padding: 0">
          {{ activeBrand ? `${activeBrand.name} 基础设施参数与历史观测报告` : 'O-Scope 历史性能观察与实测证据中心' }}
        </h2>
        <p style="margin: 6px 0 0; font-size: 13.5px">
          本站严格隔离「24 张实测截图」与「2026-10-19 历史非晚高峰文本记录」，绝不使用随机曲线或虚假在线状态灯。
        </p>
      </div>
      <a href="/evidence/" class="orbit-btn-secondary" style="background: #1C3B3E; color: #EDE6D5; border-color: #B08A42">
        查看全部 24 张实测截图 →
      </a>
    </div>

    <div v-if="activeBrand" class="orbit-scope-card" style="margin-bottom: 18px">
      <h3 style="margin: 0 0 10px; font-size: 15px; color: #EDE6D5">Infrastructure Snapshot（基础设施档案快照）</h3>
      <div class="orbit-grid-3" style="font-size: 13px">
        <div>
          <span style="color: #9EB5AE">线路记录：</span>
          <strong class="orbit-mono">{{ activeBrand.routes.join(' / ') || '待核实' }}</strong>
        </div>
        <div>
          <span style="color: #9EB5AE">协议支持：</span>
          <strong class="orbit-mono">{{ activeBrand.protocols.join(' / ') || '待核实' }}</strong>
        </div>
        <div>
          <span style="color: #9EB5AE">标称/设备政策：</span>
          <strong class="orbit-mono">{{ activeBrand.bandwidthClaim }} · {{ activeBrand.deviceLimit }}</strong>
        </div>
      </div>
    </div>

    <div v-if="scopedHistPerf.length > 0" class="orbit-scope-card" style="margin-bottom: 18px">
      <h3 style="margin: 0 0 6px; font-size: 15px; color: #EDE6D5">
        历史文本对照记录（2026-10-19 原文标注 · 非晚高峰 · 无原图）
      </h3>
      <p style="margin: 0 0 12px; font-size: 12.5px; color: #AFC2BC">
        下表数据来自源档案文字记录，展示单次对照参考，不作为本站独立实测速度排名依据：
      </p>
      <div style="display: grid; gap: 10px">
        <div v-for="row in scopedHistPerf" :key="row.id" class="orbit-bar-row">
          <div style="min-width: 90px; font-weight: 700; color: #FFFFFF">{{ row.regionName }}</div>
          <div style="min-width: 82px" class="orbit-mono">{{ row.latencyMs ?? '—' }} ms</div>
          <div style="flex: 1; background: #102426; border-radius: 6px; height: 14px; overflow: hidden">
            <div
              :style="{
                width: `${Math.min(100, Math.round(((row.downloadMbps || 0) / 600) * 100))}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #2A8C82, #B08A42)'
              }"
            ></div>
          </div>
          <div style="min-width: 96px; text-align: right" class="orbit-mono">{{ row.downloadMbps ?? '—' }} Mbps</div>
        </div>
      </div>
    </div>

    <div v-if="scopedEvidence.length > 0" style="background: #FFFFFF; color: var(--orbit-text); border-radius: 12px; padding: 16px">
      <EvidenceGallery :items="scopedEvidence" heading="保留原始时间与条件的实测截图证据" />
    </div>
    <div v-else class="orbit-scope-card">
      当前品牌暂无留存测速截图，本站按「待核实/未测试」处理，不虚构任何延迟或速度图表。
    </div>
  </section>
</template>

<style scoped>
.orbit-bar-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
}
</style>
