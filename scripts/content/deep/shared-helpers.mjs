import fs from 'node:fs/promises';
import path from 'node:path';

export const ROOT = process.cwd();
export const DATA_DIR = path.join(ROOT, 'data');
export const DOCS_DIR = path.join(ROOT, 'docs');

export async function loadAllData() {
  const read = async (f) => JSON.parse(await fs.readFile(path.join(DATA_DIR, f), 'utf-8'));
  const siteConfig = await read('site-config.json');
  const brands = (await read('brands.json')).items;
  const plans = (await read('plans.json')).items;
  const regions = (await read('regions.json')).items;
  const coverage = (await read('region-coverage.json')).items;
  const routes = (await read('routes.json')).items;
  const protocols = (await read('protocols.json')).items;
  const cores = (await read('cores.json')).items;
  const ipTypes = (await read('ip-types.json')).items;
  const clients = (await read('clients.json')).items;
  const platforms = (await read('platforms.json')).items;
  const compatibility = (await read('compatibility.json')).items;
  const evidence = (await read('evidence.json')).items;
  const perf = await read('performance.json');
  const availability = (await read('availability.json')).items;
  const scenarios = (await read('scenarios.json')).items;
  const priceHistory = (await read('price-history.json')).items;
  const riskEvents = (await read('risk-events.json')).items;

  return {
    siteConfig,
    brands,
    commercialBrands: brands
      .filter((b) => b.commercialRank !== null)
      .sort((a, b) => a.commercialRank - b.commercialRank),
    plans,
    regions,
    coverage,
    routes,
    protocols,
    cores,
    ipTypes,
    clients,
    platforms,
    compatibility,
    evidence,
    historicalPerf: perf.historicalTextRecords,
    availability,
    scenarios,
    priceHistory,
    riskEvents
  };
}

export async function writeDoc(relPath, content) {
  const full = path.join(DOCS_DIR, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, content, 'utf-8');
}

export function countZh(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).length;
}

export function yamlEscape(s) {
  return String(s).replace(/"/g, '\\"');
}

export function makeFrontmatter({
  title,
  shortTitle,
  description,
  schemaType = 'Article',
  dataStatus = 'editorial',
  statusLabel = '深度专题研究',
  faq = []
}) {
  const faqLines =
    faq.length > 0
      ? `faq:\n${faq
          .map((item) => `  - q: "${yamlEscape(item.q)}"\n    a: "${yamlEscape(item.a)}"`)
          .join('\n')}\n`
      : '';
  return `---
title: "${yamlEscape(title)}"
shortTitle: "${yamlEscape(shortTitle)}"
description: "${yamlEscape(description)}"
schemaType: ${schemaType}
dataStatus: ${dataStatus}
statusLabel: "${yamlEscape(statusLabel)}"
datePublished: 2026-12-09
dateModified: 2026-12-09
verifiedDate: 2026-12-09
${faqLines}---`;
}

export function renderFaqSection(faqItems, heading = '## 常见问题解答（FAQ）') {
  return `${heading}\n\n${faqItems
    .map(
      (f, idx) => `<details class="orbit-faq-item"${idx === 0 ? ' open' : ''}>
<summary>${f.q}</summary>
<div class="orbit-faq-ans">

${f.a}

</div>
</details>`
    )
    .join('\n\n')}`;
}

export function calcUnitPriceStr(p) {
  if (p.priceCny === null || !p.trafficGb || p.trafficGb <= 0) return '待核实';
  if (p.trafficCycle === 'one_time' || p.trafficCycle === 'yearly_total') {
    return `¥${(p.priceCny / p.trafficGb).toFixed(3)}/GB`;
  }
  const base = p.monthlyEquivalentCny ?? p.priceCny;
  return `¥${(base / p.trafficGb).toFixed(3)}/GB`;
}

export function formatBrandPlanTable(brandPlans) {
  if (!brandPlans || brandPlans.length === 0) {
    return '现有档案未提供完整分档套餐表，本站不自行推算未披露周期的实付金额。';
  }
  const rows = brandPlans
    .map(
      (p) =>
        `| ${p.planName} | ${p.billingCycleLabel} | ${p.priceCny !== null ? `¥${p.priceCny}` : '待核实'} | ${
          p.monthlyEquivalentCny !== null ? `¥${p.monthlyEquivalentCny}/月` : '一次性不按月折算'
        } | ${p.trafficDisplay}（${p.trafficCycleLabel}） | ${calcUnitPriceStr(p)} | ${p.saleStatusLabel} |`
    )
    .join('\n');
  return `| 套餐名称 | 计费方式 | 实付价格 | 折合月价 | 流量额度与重置周期 | 单 GB 参考成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
${rows}`;
}

export function buildPeerMatrix(brands, targetIds) {
  const selected = targetIds
    .map((id) => brands.find((b) => b.id === id))
    .filter(Boolean);
  const rows = selected
    .map(
      (b) =>
        `| [${b.name}](/reviews/${b.slug}/) | ${b.recommendationLabel} | ${b.operatingSince} | ${b.entrySummary} | ${
          b.routes.join('、') || '待核实'
        } | ${b.protocols.join(' / ') || '待核实'} | ${b.clientModeLabel} | ${
          b.evidenceCount > 0 ? `${b.evidenceCount} 张实测截图` : b.hasHistoricalTextPerf ? '历史文本记录' : '待实测'
        } |`
    )
    .join('\n');
  return `| 品牌 | 站内顺位 | 开业资料 | 入门与代表套餐 | 线路资料 | 协议记录 | 客户端政策 | 实测证据 |
|---|---|---|---|---|---|---|---|
${rows}`;
}

export function renderBrandDossiersForTopic(data, brandIds, lens) {
  const { brands, plans, evidence, coverage, historicalPerf } = data;
  const selected = brandIds.map((id) => brands.find((b) => b.id === id)).filter(Boolean);
  return selected
    .map((b, idx) => {
      const bPlans = plans.filter((p) => p.brandId === b.id);
      const bEv = evidence.filter((e) => e.brandId === b.id);
      const bCov = coverage.filter((c) => c.brandId === b.id && c.status !== 'unknown');
      const bHist = historicalPerf.filter((h) => h.brandId === b.id);
      const covNames =
        bCov.length > 0
          ? bCov
              .slice(0, 8)
              .map((c) => `${c.regionId}${c.nodesCount ? `（${c.nodesCount}个）` : ''}`)
              .join('、')
          : '未公开具体国家覆盖清单';
      const planSummary =
        bPlans.length > 0
          ? bPlans
              .slice(0, 4)
              .map((p) => `${p.planName}（${p.priceCny !== null ? `¥${p.priceCny}` : '待核实'}/${p.billingCycleLabel}，${p.trafficDisplay}）`)
              .join('；')
          : b.entrySummary;
      const evLine =
        bEv.length > 0
          ? `保留 ${bEv.length} 张原始实测/解锁截图（最新测试标识：${bEv[bEv.length - 1].testedTimeLabel}）`
          : bHist.length > 0
            ? '仅存 2026-10-19 非晚高峰历史文字记录，缺原图截图'
            : '当前暂缺节点实测截图，须以短周期自行实网复核';
      const customFocus = lens.metricFocusFn(b, bPlans, bEv, bHist, bCov);
      const customRisk = lens.riskFocusFn(b, bPlans, bEv);
      const customAction = lens.actionAdviceFn(b, bPlans);

      return `### ${idx + 1}. [${b.name}](/reviews/${b.slug}/)（${b.recommendationLabel} · 开业资料 ${b.operatingSince}）

在「${lens.lensName}」维度审视下，**${b.name}** 的底层档案呈现如下结构化特征：${customFocus}

- **套餐与成本落点（共记录 ${bPlans.length} 档）**：${planSummary}。设备并发与倍率记为「${b.deviceLimit} / ${b.multiplier}」。
- **地区与证据边界**：地区资料涵盖 ${covNames}；实证状态方面${evLine}。
- **${lens.riskTitle || '关键风险与短板提示'}**：${customRisk}
- **${lens.actionTitle || '本专题实操决策建议'}**：${customAction}`;
    })
    .join('\n\n');
}

export function renderRegionDossiersForTopic(data, regionIds, lens) {
  const { regions, coverage, brands, historicalPerf } = data;
  const brandById = new Map(brands.map((b) => [b.id, b]));
  return regionIds
    .map((rid) => regions.find((r) => r.id === rid))
    .filter(Boolean)
    .map((r, idx) => {
      const covRows = coverage.filter((c) => c.regionId === r.id && c.status !== 'unknown');
      const coveredBrands = covRows
        .map((c) => {
          const b = brandById.get(c.brandId);
          return b ? `[${b.name}](/reviews/${b.slug}/)${c.nodesCount ? `（资料×${c.nodesCount}）` : ''}` : c.brandName;
        })
        .join('、');
      const histSample = historicalPerf
        .filter((h) => h.regionName && (r.name.includes(h.regionName) || h.regionName.includes(r.name.replace('节点', '').replace('代理', ''))))
        .slice(0, 4);
      const histText =
        histSample.length > 0
          ? histSample.map((h) => `${h.brandName}（${h.latencyMs ?? '—'}ms / ${h.downloadMbps ?? '—'}Mbps）`).join('、')
          : '暂无 2026-10-19 逐地区历史文本对比样本';
      const customNote = lens.regionNoteFn(r, covRows, histSample);

      return `### ${idx + 1}. [${r.name}](/regions/${r.slug}/)（${r.nameEn} · ${r.macroRegion}）

在「${lens.lensName}」研究框架下，${customNote}

- **资料记载覆盖品牌（共 ${covRows.length} 家有明确记录）**：${coveredBrands || '34 家品牌档案中暂缺该地区的明确覆盖记录（未知不等同于不支持，仅严守不虚构原则）。'}
- **历史文本性能参照（2026-10-19 非晚高峰）**：${histText}。
- **${lens.identityLabel || '地理标识与节点物理归属界定'}**：节点显示「${r.name}」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。`;
    })
    .join('\n\n');
}

export function renderPlanTcoAnalysis(data, selectedPlans, lens) {
  const { brands } = data;
  const brandById = new Map(brands.map((b) => [b.id, b]));
  return selectedPlans
    .map((p, idx) => {
      const b = brandById.get(p.brandId);
      const bName = b ? b.name : p.brandName;
      const bSlug = b ? b.slug : p.brandId;
      const unitStr = calcUnitPriceStr(p);
      const tcoNote = lens.planCommentFn(p, b, unitStr);
      return `### ${idx + 1}. [${bName}](/reviews/${bSlug}/) — ${p.planName}

围绕「${lens.lensName}」财务视角核算，该方案实付 **¥${p.priceCny ?? '待核实'}**（计费周期：${p.billingCycleLabel}），流量规格为 **${p.trafficDisplay}（${p.trafficCycleLabel}）**，单位流量参考成本为 **${unitStr}**。${tcoNote}`;
    })
    .join('\n\n');
}

export function renderClientCompatDossiers(data, clientIds, lens) {
  const { clients, compatibility } = data;
  return clientIds
    .map((cid) => clients.find((c) => c.id === cid))
    .filter(Boolean)
    .map((c, idx) => {
      const compatBrands = compatibility
        .filter((item) => Array.isArray(item.compatibleThirdPartyClients) && item.compatibleThirdPartyClients.includes(c.id))
        .map((item) => item.brandName);
      const customNote = lens.clientNoteFn(c, compatBrands);
      return `### ${idx + 1}. [${c.name}](/clients/${c.slug}/)（支持系统：${c.platforms.join(' / ')}）

在「${lens.lensName}」部署场景里，**${c.name}** 基于 **${c.core}** 内核，协议支持覆盖 ${c.protocols.join('、')}，官方授权渠道为 ${c.channel}（价格与授权：${c.price}，维护状态：${c.maintenanceStatus}）。${customNote}${
        c.warning ? `\n\n- **安全风险提示**：${c.warning}` : ''
      }`;
    })
    .join('\n\n');
}
