export type BillingCycle =
  | 'monthly'
  | 'quarterly'
  | 'semi_annual'
  | 'yearly'
  | 'two_year'
  | 'three_year'
  | 'one_time'
  | 'free';

const CYCLE_MONTHS: Record<string, number> = {
  monthly: 1,
  quarterly: 3,
  semi_annual: 6,
  yearly: 12,
  two_year: 24,
  three_year: 36
};

export function sanitizePositiveNumber(val: unknown, max = 1_000_000): number | null {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0 || val > max) {
    return null;
  }
  return val;
}

/**
 * 计算预算与折合月价 / 年度预计支出
 * 周期套餐与一次性流量包分开计算，不混合推算
 */
export function calculateBudget(priceCny: number, cycle: BillingCycle) {
  const clean = sanitizePositiveNumber(priceCny, 100000);
  if (clean === null) {
    return { valid: false, error: '请输入 0 到 100,000 之间的有效金额。' };
  }
  if (cycle === 'one_time') {
    return {
      valid: true,
      actualPaymentCny: Number(clean.toFixed(2)),
      monthlyEquivalentCny: null,
      annualEstimatedCny: null,
      note: '一次性流量包按实际使用周期消耗，不按固定月度折算。'
    };
  }
  if (cycle === 'free') {
    return {
      valid: true,
      actualPaymentCny: 0,
      monthlyEquivalentCny: 0,
      annualEstimatedCny: 0,
      note: '免费套餐需关注限速与每日流量上限。'
    };
  }
  const months = CYCLE_MONTHS[cycle] || 1;
  const monthlyEq = Number((clean / months).toFixed(2));
  const annualEst = Number((monthlyEq * 12).toFixed(2));
  return {
    valid: true,
    actualPaymentCny: Number(clean.toFixed(2)),
    monthlyEquivalentCny: monthlyEq,
    annualEstimatedCny: annualEst,
    note: `本次实付 ¥${clean.toFixed(2)}（按 ${months} 个月折合约 ¥${monthlyEq}/月）。`
  };
}

/**
 * 单位流量成本计算器（严格区分周期重置与一次性总流量）
 */
export function calculateUnitTrafficCost(
  priceCny: number,
  trafficGb: number,
  mode: 'periodic' | 'one_time',
  cycleMonths = 1
) {
  const p = sanitizePositiveNumber(priceCny, 100000);
  const g = sanitizePositiveNumber(trafficGb, 100000);
  const m = sanitizePositiveNumber(cycleMonths, 60);
  if (p === null || g === null || g <= 0 || m === null || m <= 0) {
    return { valid: false, error: '价格与流量必须为有效正数。' };
  }
  if (mode === 'one_time') {
    return {
      valid: true,
      cnyPerGb: Number((p / g).toFixed(4)),
      cnyPer100Gb: Number(((p / g) * 100).toFixed(2)),
      basis: '一次性总流量按实付总价除以总 GB 计算'
    };
  }
  const monthlyPrice = p / m;
  return {
    valid: true,
    cnyPerGb: Number((monthlyPrice / g).toFixed(4)),
    cnyPer100Gb: Number(((monthlyPrice / g) * 100).toFixed(2)),
    basis: `周期套餐按折合月价（¥${monthlyPrice.toFixed(2)}/月）除以单月重置流量（${g}GB）计算`
  };
}

/**
 * 流量需求估算器（基于常见活动码率与天数）
 */
export interface TrafficEstimateInput {
  webHoursPerDay: number;
  hdVideoHoursPerDay: number;
  uhdVideoHoursPerDay: number;
  aiRequestsPerDay: number;
  devicesCount: number;
}

export function estimateMonthlyTrafficGb(input: TrafficEstimateInput) {
  const web = sanitizePositiveNumber(input.webHoursPerDay, 24);
  const hd = sanitizePositiveNumber(input.hdVideoHoursPerDay, 24);
  const uhd = sanitizePositiveNumber(input.uhdVideoHoursPerDay, 24);
  const ai = sanitizePositiveNumber(input.aiRequestsPerDay, 5000);
  const dev = sanitizePositiveNumber(input.devicesCount, 50);

  if (web === null || hd === null || uhd === null || ai === null || dev === null || dev < 1) {
    return { valid: false, error: '请输入合法的每日使用时长与设备数量（设备数至少为 1）。' };
  }

  // Assumptions: Web/Work ~0.18GB/h, 1080P ~2.0GB/h, 4K ~8.5GB/h, AI/files ~0.004GB/req
  const dailySingleDeviceGb = web * 0.18 + hd * 2.0 + uhd * 8.5 + ai * 0.004;
  // Multi-device concurrency scaling factor (diminishing concurrency beyond 1 device)
  const deviceFactor = dev === 1 ? 1 : 1 + (dev - 1) * 0.55;
  const monthlyMinGb = Math.round(dailySingleDeviceGb * 30 * deviceFactor * 0.85);
  const monthlyMaxGb = Math.round(dailySingleDeviceGb * 30 * deviceFactor * 1.2);

  return {
    valid: true,
    monthlyEstimatedGb: Math.round(dailySingleDeviceGb * 30 * deviceFactor),
    rangeGb: [monthlyMinGb, monthlyMaxGb] as [number, number],
    assumptions: '按网页办公 0.18GB/h、1080P 视频 2GB/h、4K 视频 8.5GB/h、AI 交互 4MB/次与 1x 倍率估算，实际消耗受压缩率、缓存与节点倍率影响。'
  };
}

/**
 * 流量倍率计算器
 */
export function calculateMultiplierUsage(actualTrafficGb: number, multiplier: number) {
  const t = sanitizePositiveNumber(actualTrafficGb, 100000);
  const mult = sanitizePositiveNumber(multiplier, 100);
  if (t === null || mult === null || mult < 0) {
    return { valid: false, error: '请输入合法的实际使用流量与倍率。' };
  }
  return {
    valid: true,
    billedTrafficGb: Number((t * mult).toFixed(2)),
    note:
      mult === 0
        ? '0 倍率节点不扣除主套餐流量，具体政策以服务商说明为准。'
        : `按统一 ${mult}x 倍率计算将扣除 ${Number((t * mult).toFixed(2))} GB；若不同地区倍率不同，请按节点分组单独核算。`
  };
}

/**
 * 带宽与下载速度换算（严格区分 Mbps、Gbps 与 MB/s）
 */
export function convertBandwidth(value: number, unit: 'Mbps' | 'Gbps' | 'MB/s') {
  const v = sanitizePositiveNumber(value, 1_000_000);
  if (v === null) {
    return { valid: false, error: '请输入 0 到 1,000,000 之间的合法正数。' };
  }
  let mbps = 0;
  if (unit === 'Mbps') mbps = v;
  else if (unit === 'Gbps') mbps = v * 1000;
  else mbps = v * 8;

  const gbps = mbps / 1000;
  const mbytesPerSec = mbps / 8;
  // Practical TCP/TLS overhead ~85% realistic ceiling
  const realisticMbytesPerSec = mbytesPerSec * 0.85;

  return {
    valid: true,
    mbps: Number(mbps.toFixed(2)),
    gbps: Number(gbps.toFixed(4)),
    theoreticalMBs: Number(mbytesPerSec.toFixed(2)),
    practicalMBs: Number(realisticMbytesPerSec.toFixed(2)),
    note: '1 Byte = 8 bits；标称端口带宽（如 2.5Gbps）为理论峰值上限，实际应用下载速度需扣除协议封装、单线程窗口与公网波动开销。'
  };
}
