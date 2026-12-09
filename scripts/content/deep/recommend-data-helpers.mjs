import { countZh, makeFrontmatter, renderFaqSection, calcUnitPriceStr } from './shared-helpers.mjs';

export function buildFilteredBrandTable(data, filterFn, extraColLabel, extraColFn) {
  const list = data.brands.filter(filterFn);
  if (list.length === 0) {
    return '当前专题筛选条件下暂无完全匹配的品牌档案，请参考综合全表并自行核实。';
  }
  const rows = list
    .map((b) => {
      const rankTag = b.commercialRank
        ? `商业 #${String(b.commercialRank).padStart(2, '0')}`
        : `扩展 #${String(b.archiveOrder).padStart(2, '0')}`;
      const evText =
        b.evidenceCount > 0
          ? `${b.evidenceCount} 张截图`
          : b.hasHistoricalTextPerf
            ? '历史文本'
            : '暂无截图';
      return `| ${rankTag} | [${b.name}](/reviews/${b.slug}/) | ${b.operatingSince} | ${b.entrySummary} | ${b.routes.join('、') || '待核实'} | ${b.clientModeLabel} | ${evText} | ${extraColFn(b)} |`;
    })
    .join('\n');

  return `| 站内序号 | 品牌与深评入口 | 开业资料 | 核心价格与流量入口 | 线路资料 | 客户端兼容模式 | 实测状态 | ${extraColLabel} |
|---|---|---|---|---|---|---|---|
${rows}`;
}

export function buildFilteredPlanTable(data, filterFn, sortFn, limit = 30) {
  const brandById = new Map(data.brands.map((b) => [b.id, b]));
  const list = data.plans.filter(filterFn).sort(sortFn).slice(0, limit);
  const rows = list
    .map((p) => {
      const b = brandById.get(p.brandId);
      const bLink = b ? `[${b.name}](/reviews/${b.slug}/)` : p.brandName;
      const eff = p.monthlyEquivalentCny !== null ? `¥${p.monthlyEquivalentCny.toFixed(2)}/月` : '一次性总包不按月折算';
      return `| ${bLink} | ${p.planName} | ${p.priceCny !== null ? `¥${p.priceCny}` : '待核实'} / ${p.billingCycleLabel} | ${eff} | ${p.trafficDisplay}（${p.trafficCycleLabel}） | ${calcUnitPriceStr(p)} | ${p.saleStatusLabel} |`;
    })
    .join('\n');

  return `| 所属品牌 | 套餐名称 | 实付金额与周期 | 折合月均 | 流量额度与重置方式 | 单位流量成本 | 核实状态 |
|---|---|---|---|---|---|---|
${rows}`;
}

export function renderRecommendDoc({
  slug,
  title,
  shortTitle,
  description,
  schemaType = 'CollectionPage',
  dataStatus = 'editorial',
  statusLabel = '选型指南 · 数据底座实时汇总',
  h1,
  answerFirst,
  showCommercialDirectory = false,
  faq,
  bodyMarkdown
}) {
  const dirBlock = showCommercialDirectory
    ? '\n## 一、15 家商业推荐交互式检索面板\n\n下方组件实时读取全站数据底座，支持按线路类型、Clash/Shadowrocket 通用订阅兼容及实测截图状态快速过滤：\n\n<BrandDirectory :only-commercial="true" />\n'
    : '';
  return `${makeFrontmatter({
    title,
    shortTitle,
    description,
    schemaType,
    dataStatus,
    statusLabel,
    faq
  })}

# ${h1}

> **Answer-First 核心结论**：${answerFirst}
${dirBlock}
${bodyMarkdown}

${renderFaqSection(faq)}

## 延伸工具与同专题快速跳转

- 想对候选品牌进行 2–4 家参数硬对比并测算两年真实账单？请前往 [O-Compare 消费决策计算与对比工具](/tools/)。
- 想查看 232 条原始套餐跨周期排序？请访问 [2026 机场价格排行榜](/pricing/ranking/) 与 [全部 34 家深度评测总中心](/reviews/)。
- 购买任何品牌前请先核对官方注册入口与优惠规则：[机场商业转达中心](/offers/) · [风险与价格变动台账](/facts/)。
`;
}

export function assertMinZh(rel, content, minZh) {
  const count = countZh(content);
  if (count < minZh) {
    throw new Error(`[THRESHOLD FAIL] ${rel}: got ${count} zh chars, required >= ${minZh}`);
  }
  return count;
}
