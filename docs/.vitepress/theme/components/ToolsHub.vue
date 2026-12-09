<script setup lang="ts">
import { ref, computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import {
  calculateBudget,
  calculateUnitTrafficCost,
  estimateMonthlyTrafficGb,
  calculateMultiplierUsage,
  convertBandwidth,
  type BillingCycle
} from '../utils/calculators';
import StatusBadge from './StatusBadge.vue';

const {
  brands,
  regions,
  routes,
  platforms,
  clients,
  compatibility,
  historicalPerf,
  scenarios,
  getRegionCoverage
} = useSiteData();

const activeTab = ref<
  | 'budget'
  | 'traffic'
  | 'unit'
  | 'multiplier'
  | 'bandwidth'
  | 'region'
  | 'perf'
  | 'route'
  | 'brand'
  | 'client'
  | 'scenario'
  | 'alt'
>('budget');

// 1. Budget calculator
const budgetPrice = ref(99);
const budgetCycle = ref<BillingCycle>('yearly');
const budgetResult = computed(() => calculateBudget(Number(budgetPrice.value), budgetCycle.value));

// 2. Traffic demand estimator
const webH = ref(4);
const hdH = ref(1.5);
const uhdH = ref(0.5);
const aiReq = ref(60);
const devCount = ref(2);
const trafficEstimate = computed(() =>
  estimateMonthlyTrafficGb({
    webHoursPerDay: Number(webH.value),
    hdVideoHoursPerDay: Number(hdH.value),
    uhdVideoHoursPerDay: Number(uhdH.value),
    aiRequestsPerDay: Number(aiReq.value),
    devicesCount: Number(devCount.value)
  })
);

// 3. Unit traffic cost
const unitPrice = ref(99);
const unitGb = ref(69);
const unitMode = ref<'periodic' | 'one_time'>('periodic');
const unitMonths = ref(12);
const unitResult = computed(() =>
  calculateUnitTrafficCost(Number(unitPrice.value), Number(unitGb.value), unitMode.value, Number(unitMonths.value))
);

// 4. Multiplier calculator
const actualGb = ref(80);
const multiplierVal = ref(2);
const multResult = computed(() => calculateMultiplierUsage(Number(actualGb.value), Number(multiplierVal.value)));

// 5. Bandwidth converter
const bwVal = ref(2.5);
const bwUnit = ref<'Mbps' | 'Gbps' | 'MB/s'>('Gbps');
const bwResult = computed(() => convertBandwidth(Number(bwVal.value), bwUnit.value));

// 6. Region coverage compare (2-4 brands)
const cmpRegionBrands = ref<string[]>(['guangsuyun', 'breezenet', 'starland', 'kuaili']);
const countryRegions = computed(() => regions.filter((r) => !r.isMacroStudy));
function toggleListBrand(list: string[], id: string) {
  const idx = list.indexOf(id);
  if (idx >= 0 && list.length > 1) list.splice(idx, 1);
  else if (idx < 0 && list.length < 4) list.push(id);
}

// 7. Multi-region historical perf compare
const perfRegionName = ref('香港');
const perfRows = computed(() => historicalPerf.filter((h) => h.regionName === perfRegionName.value));

// 8. Route compare
const cmpRouteA = ref('iepl');
const cmpRouteB = ref('bgp');

// 9. Brand horizontal compare
const cmpBrandIds = ref<string[]>(['guangsuyun', 'twilight', 'roxi']);

// 10. Client compatibility query
const queryPlatform = ref('windows');
const queryProtocol = ref('VLESS');
const queryBrandId = ref('guangsuyun');
const matchedClients = computed(() =>
  clients.filter((c) => c.platforms.includes(queryPlatform.value) && c.protocols.includes(queryProtocol.value))
);
const matchedBrandCompat = computed(() => compatibility.find((c) => c.brandId === queryBrandId.value));

// 11. Scenario condition filter
const selectedScenarioId = ref('ai-office');
const activeScenario = computed(() => scenarios.find((s) => s.id === selectedScenarioId.value) || scenarios[0]);

// 12. Alternative brand compare
const targetBrandId = ref('guangsuyun');
const altCandidateId = ref('roxi');

const tabs = [
  { id: 'budget', label: '1. 预算与折合月价' },
  { id: 'traffic', label: '2. 流量需求估算' },
  { id: 'unit', label: '3. 单位流量成本' },
  { id: 'multiplier', label: '4. 流量倍率计算' },
  { id: 'bandwidth', label: '5. 带宽单位换算' },
  { id: 'region', label: '6. 地区覆盖比较' },
  { id: 'perf', label: '7. 历史性能对照' },
  { id: 'route', label: '8. 线路类型对比' },
  { id: 'brand', label: '9. 品牌横向比较' },
  { id: 'client', label: '10. 客户端兼容查询' },
  { id: 'scenario', label: '11. 场景条件筛选' },
  { id: 'alt', label: '12. 品牌替代对比' }
] as const;
</script>

<template>
  <section class="orbit-tools-hub">
    <div class="orbit-tool-tabs">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="orbit-tool-tab"
        :class="{ active: activeTab === t.id }"
        @click="activeTab = t.id"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="orbit-card" style="margin-top: 14px">
      <!-- 1. Budget -->
      <div v-if="activeTab === 'budget'">
        <h3 style="margin-top: 0">预算与折合月价计算器</h3>
        <div class="orbit-grid-2">
          <label class="orbit-field">
            <span>套餐实付总价（CNY）：</span>
            <input v-model.number="budgetPrice" type="number" min="0" step="0.01" class="orbit-input" />
          </label>
          <label class="orbit-field">
            <span>付款周期：</span>
            <select v-model="budgetCycle" class="orbit-input">
              <option value="monthly">月付（1 个月）</option>
              <option value="quarterly">季付（3 个月）</option>
              <option value="semi_annual">半年付（6 个月）</option>
              <option value="yearly">年付（12 个月）</option>
              <option value="two_year">两年付（24 个月）</option>
              <option value="three_year">三年付（36 个月）</option>
              <option value="one_time">一次性流量包</option>
              <option value="free">免费套餐</option>
            </select>
          </label>
        </div>
        <div class="orbit-result-box">
          <p v-if="!budgetResult.valid" class="orbit-err">{{ budgetResult.error }}</p>
          <template v-else>
            <p><strong>实际付款：</strong>¥{{ budgetResult.actualPaymentCny }}</p>
            <p><strong>折合月价：</strong>{{ budgetResult.monthlyEquivalentCny !== null ? `¥${budgetResult.monthlyEquivalentCny}/月` : '一次性包不按月折算' }}</p>
            <p><strong>年度预计支出：</strong>{{ budgetResult.annualEstimatedCny !== null ? `¥${budgetResult.annualEstimatedCny}/年` : '按实际消耗周期计' }}</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">{{ budgetResult.note }}</p>
          </template>
        </div>
      </div>

      <!-- 2. Traffic demand -->
      <div v-else-if="activeTab === 'traffic'">
        <h3 style="margin-top: 0">月度流量需求估算器</h3>
        <div class="orbit-grid-3">
          <label class="orbit-field"><span>每日网页/办公（小时）</span><input v-model.number="webH" type="number" min="0" max="24" step="0.5" class="orbit-input" /></label>
          <label class="orbit-field"><span>每日 1080P 视频（小时）</span><input v-model.number="hdH" type="number" min="0" max="24" step="0.5" class="orbit-input" /></label>
          <label class="orbit-field"><span>每日 4K 视频（小时）</span><input v-model.number="uhdH" type="number" min="0" max="24" step="0.5" class="orbit-input" /></label>
          <label class="orbit-field"><span>每日 AI 对话/文件次数</span><input v-model.number="aiReq" type="number" min="0" max="5000" class="orbit-input" /></label>
          <label class="orbit-field"><span>常用在线设备数（台）</span><input v-model.number="devCount" type="number" min="1" max="50" class="orbit-input" /></label>
        </div>
        <div class="orbit-result-box">
          <p v-if="!trafficEstimate.valid" class="orbit-err">{{ trafficEstimate.error }}</p>
          <template v-else>
            <p><strong>估算月均流量需求：</strong>约 {{ trafficEstimate.monthlyEstimatedGb }} GB/月（参考区间 {{ trafficEstimate.rangeGb?.[0] }}–{{ trafficEstimate.rangeGb?.[1] }} GB）</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">{{ trafficEstimate.assumptions }}</p>
          </template>
        </div>
      </div>

      <!-- 3. Unit cost -->
      <div v-else-if="activeTab === 'unit'">
        <h3 style="margin-top: 0">单位流量成本计算器（周期套餐与一次性包分开计算）</h3>
        <div class="orbit-grid-4">
          <label class="orbit-field"><span>计费模型</span>
            <select v-model="unitMode" class="orbit-input">
              <option value="periodic">月度重置周期套餐</option>
              <option value="one_time">一次性总流量包</option>
            </select>
          </label>
          <label class="orbit-field"><span>实付总价（元）</span><input v-model.number="unitPrice" type="number" min="0" step="0.1" class="orbit-input" /></label>
          <label class="orbit-field"><span>{{ unitMode === 'periodic' ? '每月重置流量（GB）' : '套餐总流量（GB）' }}</span><input v-model.number="unitGb" type="number" min="1" class="orbit-input" /></label>
          <label v-if="unitMode === 'periodic'" class="orbit-field"><span>付款涵盖月数</span><input v-model.number="unitMonths" type="number" min="1" max="60" class="orbit-input" /></label>
        </div>
        <div class="orbit-result-box">
          <p v-if="!unitResult.valid" class="orbit-err">{{ unitResult.error }}</p>
          <template v-else>
            <p><strong>单 GB 成本：</strong>¥{{ unitResult.cnyPerGb }} / GB（约 ¥{{ unitResult.cnyPer100Gb }} / 100GB）</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">{{ unitResult.basis }}</p>
          </template>
        </div>
      </div>

      <!-- 4. Multiplier -->
      <div v-else-if="activeTab === 'multiplier'">
        <h3 style="margin-top: 0">流量倍率消耗计算器</h3>
        <div class="orbit-grid-2">
          <label class="orbit-field"><span>实际传输流量（GB）</span><input v-model.number="actualGb" type="number" min="0" class="orbit-input" /></label>
          <label class="orbit-field"><span>节点流量倍率（如 1 / 1.5 / 2）</span><input v-model.number="multiplierVal" type="number" min="0" step="0.1" class="orbit-input" /></label>
        </div>
        <div class="orbit-result-box">
          <p v-if="!multResult.valid" class="orbit-err">{{ multResult.error }}</p>
          <template v-else>
            <p><strong>预计扣除套餐流量：</strong>{{ multResult.billedTrafficGb }} GB</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">{{ multResult.note }}</p>
          </template>
        </div>
      </div>

      <!-- 5. Bandwidth converter -->
      <div v-else-if="activeTab === 'bandwidth'">
        <h3 style="margin-top: 0">带宽（Mbps/Gbps）与下载速度（MB/s）换算器</h3>
        <div class="orbit-grid-2">
          <label class="orbit-field"><span>输入数值</span><input v-model.number="bwVal" type="number" min="0" step="0.1" class="orbit-input" /></label>
          <label class="orbit-field"><span>原始单位</span>
            <select v-model="bwUnit" class="orbit-input">
              <option value="Gbps">Gbps</option>
              <option value="Mbps">Mbps</option>
              <option value="MB/s">MB/s</option>
            </select>
          </label>
        </div>
        <div class="orbit-result-box">
          <p v-if="!bwResult.valid" class="orbit-err">{{ bwResult.error }}</p>
          <template v-else>
            <p><strong>等价带宽：</strong>{{ bwResult.mbps }} Mbps（{{ bwResult.gbps }} Gbps）</p>
            <p><strong>理论峰值速度：</strong>{{ bwResult.theoreticalMBs }} MB/s · <strong>扣除协议开销常见参考上限：</strong>约 {{ bwResult.practicalMBs }} MB/s</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">{{ bwResult.note }}</p>
          </template>
        </div>
      </div>

      <!-- 6. Region coverage compare -->
      <div v-else-if="activeTab === 'region'">
        <h3 style="margin-top: 0">2–4 家品牌地区覆盖资料对比</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px">
          <button
            v-for="b in brands"
            :key="b.id"
            type="button"
            class="orbit-mini-chip"
            :class="{ active: cmpRegionBrands.includes(b.id) }"
            @click="toggleListBrand(cmpRegionBrands, b.id)"
          >
            {{ b.name }}
          </button>
        </div>
        <div class="orbit-sticky-table-wrap">
          <table class="orbit-sticky-table">
            <thead>
              <tr>
                <th>地区</th>
                <th v-for="bid in cmpRegionBrands" :key="bid">{{ brands.find((b) => b.id === bid)?.name }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in countryRegions.slice(0, 12)" :key="r.id">
                <td>{{ r.name }}</td>
                <td v-for="bid in cmpRegionBrands" :key="bid">
                  <StatusBadge
                    :status="getRegionCoverage(r.id).find((c) => c.brandId === bid)?.status || 'unknown'"
                    :label="getRegionCoverage(r.id).find((c) => c.brandId === bid)?.statusLabel || '未提供地区资料'"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 7. Historical perf compare -->
      <div v-else-if="activeTab === 'perf'">
        <h3 style="margin-top: 0">2026-10-19 同口径历史非晚高峰文本记录对照</h3>
        <div style="margin-bottom: 12px">
          <label>选择对比地区：
            <select v-model="perfRegionName" class="orbit-input" style="display: inline-block; width: auto">
              <option value="香港">香港</option>
              <option value="台湾">台湾</option>
              <option value="新加坡">新加坡</option>
              <option value="日本">日本</option>
              <option value="美国">美国</option>
            </select>
          </label>
        </div>
        <p style="font-size: 12.5px; color: var(--orbit-muted)">
          注：以下仅为 2026-10-19 同一来源档案的非晚高峰文字历史记录（不含未提供数据品牌），不可作为长期稳定性排名。
        </p>
        <div class="orbit-table-wrap">
          <table class="orbit-table">
            <thead><tr><th>品牌</th><th>地区</th><th>延迟</th><th>下载速度</th><th>状态</th></tr></thead>
            <tbody>
              <tr v-for="r in perfRows" :key="r.id">
                <td><a :href="`/reviews/${r.brandId}/`">{{ r.brandName }}</a></td>
                <td>{{ r.regionName }}</td>
                <td class="orbit-mono">{{ r.latencyMs }} ms</td>
                <td class="orbit-mono">{{ r.downloadMbps }} Mbps</td>
                <td><StatusBadge status="historical" label="历史记录（非晚高峰）" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 8. Route compare -->
      <div v-else-if="activeTab === 'route'">
        <h3 style="margin-top: 0">网络线路类型概念对照</h3>
        <div class="orbit-grid-2" style="margin-bottom: 12px">
          <select v-model="cmpRouteA" class="orbit-input"><option v-for="r in routes" :key="r.id" :value="r.id">{{ r.name }}</option></select>
          <select v-model="cmpRouteB" class="orbit-input"><option v-for="r in routes" :key="r.id" :value="r.id">{{ r.name }}</option></select>
        </div>
        <div class="orbit-grid-2">
          <div v-for="rid in [cmpRouteA, cmpRouteB]" :key="rid" class="orbit-result-box">
            <strong>{{ routes.find((r) => r.id === rid)?.name }}</strong>
            <p>{{ routes.find((r) => r.id === rid)?.summary }}</p>
            <p style="font-size: 12.5px; color: var(--orbit-muted)">边界限制：{{ routes.find((r) => r.id === rid)?.caveats }}</p>
          </div>
        </div>
      </div>

      <!-- 9. Brand horizontal compare -->
      <div v-else-if="activeTab === 'brand'">
        <h3 style="margin-top: 0">品牌核心资料横向对比</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px">
          <button
            v-for="b in brands"
            :key="b.id"
            type="button"
            class="orbit-mini-chip"
            :class="{ active: cmpBrandIds.includes(b.id) }"
            @click="toggleListBrand(cmpBrandIds, b.id)"
          >
            {{ b.name }}
          </button>
        </div>
        <div class="orbit-sticky-table-wrap">
          <table class="orbit-sticky-table">
            <thead>
              <tr><th>项目</th><th v-for="bid in cmpBrandIds" :key="bid">{{ brands.find((b) => b.id === bid)?.name }}</th></tr>
            </thead>
            <tbody>
              <tr><td>参考价格</td><td v-for="bid in cmpBrandIds" :key="bid" style="white-space: normal">{{ brands.find((b) => b.id === bid)?.entrySummary }}</td></tr>
              <tr><td>线路资料</td><td v-for="bid in cmpBrandIds" :key="bid" style="white-space: normal">{{ brands.find((b) => b.id === bid)?.routes.join('、') || '待核实' }}</td></tr>
              <tr><td>协议</td><td v-for="bid in cmpBrandIds" :key="bid">{{ brands.find((b) => b.id === bid)?.protocols.join(' / ') || '待核实' }}</td></tr>
              <tr><td>客户端与订阅</td><td v-for="bid in cmpBrandIds" :key="bid" style="white-space: normal">{{ brands.find((b) => b.id === bid)?.clientModeLabel }}</td></tr>
              <tr><td>设备限制</td><td v-for="bid in cmpBrandIds" :key="bid" style="white-space: normal">{{ brands.find((b) => b.id === bid)?.deviceLimit }}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 10. Client compatibility -->
      <div v-else-if="activeTab === 'client'">
        <h3 style="margin-top: 0">操作系统、协议与品牌客户端兼容性查询</h3>
        <div class="orbit-grid-3" style="margin-bottom: 12px">
          <label class="orbit-field"><span>操作系统</span>
            <select v-model="queryPlatform" class="orbit-input">
              <option v-for="p in platforms" :key="p.id" :value="p.id">{{ p.name }}</option>
            </select>
          </label>
          <label class="orbit-field"><span>目标协议</span>
            <select v-model="queryProtocol" class="orbit-input">
              <option value="VLESS">VLESS</option>
              <option value="Trojan">Trojan</option>
              <option value="Shadowsocks">Shadowsocks</option>
              <option value="Hysteria 2">Hysteria 2</option>
            </select>
          </label>
          <label class="orbit-field"><span>核对品牌订阅政策</span>
            <select v-model="queryBrandId" class="orbit-input">
              <option v-for="b in brands" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </label>
        </div>
        <div class="orbit-result-box">
          <p><strong>品牌订阅政策：</strong>{{ matchedBrandCompat?.brandName }} — {{ matchedBrandCompat?.note }}</p>
          <p><strong>该系统兼容 {{ queryProtocol }} 的客户端（{{ matchedClients.length }} 款）：</strong></p>
          <ul style="margin: 4px 0 0; padding-left: 18px">
            <li v-for="c in matchedClients" :key="c.id">
              <a :href="`/clients/${c.slug}/`">{{ c.name }}</a>（{{ c.core }} 内核 · {{ c.price }}）
            </li>
          </ul>
        </div>
      </div>

      <!-- 11. Scenario filter -->
      <div v-else-if="activeTab === 'scenario'">
        <h3 style="margin-top: 0">使用场景网络条件核对（不自动判定最佳品牌）</h3>
        <select v-model="selectedScenarioId" class="orbit-input" style="max-width: 340px; margin-bottom: 12px">
          <option v-for="s in scenarios" :key="s.id" :value="s.id">{{ s.name }}</option>
        </select>
        <div class="orbit-result-box">
          <p><strong>核心指标要求：</strong>{{ activeScenario.networkNeeds }}</p>
          <p><strong>建议优先排查地区：</strong>{{ activeScenario.recommendedRegions.join(' / ') }}</p>
          <p><strong>选型注意边界：</strong>{{ activeScenario.note }}</p>
        </div>
      </div>

      <!-- 12. Alternative brand compare -->
      <div v-else-if="activeTab === 'alt'">
        <h3 style="margin-top: 0">主选品牌与候选替代品牌资料对照</h3>
        <div class="orbit-grid-2" style="margin-bottom: 12px">
          <label class="orbit-field"><span>参考品牌 A</span>
            <select v-model="targetBrandId" class="orbit-input"><option v-for="b in brands" :key="b.id" :value="b.id">{{ b.name }}</option></select>
          </label>
          <label class="orbit-field"><span>候选替代品牌 B</span>
            <select v-model="altCandidateId" class="orbit-input"><option v-for="b in brands" :key="b.id" :value="b.id">{{ b.name }}</option></select>
          </label>
        </div>
        <div class="orbit-grid-2">
          <div v-for="bid in [targetBrandId, altCandidateId]" :key="bid" class="orbit-result-box">
            <strong>{{ brands.find((b) => b.id === bid)?.name }}</strong>
            <p style="font-size: 13px">{{ brands.find((b) => b.id === bid)?.entrySummary }}</p>
            <p style="font-size: 12.5px">客户端：{{ brands.find((b) => b.id === bid)?.clientModeLabel }}</p>
            <p style="font-size: 12.5px">实测截图：{{ brands.find((b) => b.id === bid)?.evidenceCount }} 张</p>
            <a :href="`/reviews/${bid}/`" class="orbit-btn-secondary">阅读完整档案</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit-tool-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.orbit-tool-tab {
  background: #FFFFFF;
  border: 1px solid var(--orbit-border);
  border-radius: 8px;
  padding: 7px 11px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--orbit-ink);
  cursor: pointer;
}
.orbit-tool-tab.active {
  background: var(--orbit-primary);
  color: #FFFFFF;
  border-color: var(--orbit-primary);
}
.orbit-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
}
.orbit-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: var(--orbit-bg-page);
  font-size: 13.5px;
}
.orbit-result-box {
  margin-top: 14px;
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  padding: 14px;
}
.orbit-result-box p {
  margin: 4px 0;
}
.orbit-err {
  color: var(--orbit-danger);
  font-weight: 700;
}
.orbit-mini-chip {
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12px;
  cursor: pointer;
}
.orbit-mini-chip.active {
  background: var(--orbit-primary);
  color: #FFFFFF;
}
</style>
