import { countZh, makeFrontmatter, renderFaqSection } from './shared-helpers.mjs';

export function buildRegionCoverageTableForBrands(data, regionId) {
  const brandById = new Map(data.brands.map((b) => [b.id, b]));
  const covRows = data.coverage.filter((c) => c.regionId === regionId && c.status !== 'unknown');
  if (covRows.length === 0) {
    return '> **实证声明**：当前 34 家数据库与 24 张测试截图中，暂未收录明确覆盖该地区的品牌节点记录。本页遵循「未知不等于不支持、严禁虚构品牌覆盖」规范，专注提供该地区的物理网络拓扑、路由特性、IP 识别规律及选区常识指南。';
  }
  const rows = covRows
    .map((c) => {
      const b = brandById.get(c.brandId);
      if (!b) return '';
      return `| [${b.name}](/reviews/${b.slug}/) | ${b.commercialRank ? `商业 #${String(b.commercialRank).padStart(2, '0')}` : `扩展 #${String(b.archiveOrder).padStart(2, '0')}`} | ${c.statusLabel} | ${c.nodesCount !== null ? `${c.nodesCount} 个（资料记载）` : '未标明数量'} | ${b.routes.join('、') || '待核实'} | ${b.clientModeLabel} | ${c.note} |`;
    })
    .filter(Boolean)
    .join('\n');

  return `| 品牌评测页 | 站内定位 | 覆盖核实状态 | 已知节点数 | 线路档案资料 | 客户端兼容 | 资料与实测备注 |
|---|---|---|---|---|---|---|
${rows}`;
}

export function buildRegionHistoricalPerfTable(data, keyword) {
  const hits = data.historicalPerf.filter((h) => h.regionName && h.regionName.includes(keyword));
  if (hits.length === 0) {
    return '现有 2026-10-19 非晚高峰历史文字档案中暂无该地区的独立条目。';
  }
  const rows = hits
    .map(
      (h) =>
        `| [${h.brandName}](/reviews/${h.brandId}/) | ${h.regionName} | ${h.latencyMs ?? '—'} ms | ${h.downloadMbps ?? '—'} Mbps | ${h.testedDate}（${h.timeSlot} · 无原图附件） |`
    )
    .join('\n');
  return `| 品牌档案 | 地区条目 | 历史延迟参考 | 历史下载速度 | 数据来源与局限 |
|---|---|---:|---:|---|
${rows}`;
}

export function renderRegionDoc({
  slug,
  title,
  shortTitle,
  description,
  dataStatus = 'editorial',
  statusLabel = 'O-Atlas 全球地区研究',
  h1,
  answerFirst,
  disambiguationNote,
  showAtlasExplorer = false,
  faq,
  bodyMarkdown
}) {
  const explorerBlock = showAtlasExplorer
    ? `\n## 交互式全球节点图谱与 34 家覆盖矩阵浏览器\n\n下方 O-Atlas Explorer 实时关联 34 家机场档案与 22 个地区实体，可区分「已实测覆盖 / 资料记载 / 历史记录 / 未提供地区资料」四种核实状态：\n\n<OAtlasExplorer />\n`
    : '';
  return `${makeFrontmatter({
    title,
    shortTitle,
    description,
    schemaType: 'CollectionPage',
    dataStatus,
    statusLabel,
    faq
  })}

# ${h1}

> **Answer-First 核心结论**：${answerFirst}

> **语义消歧与网络边界声明**：${disambiguationNote}
${explorerBlock}
${bodyMarkdown}
${!showAtlasExplorer ? `
## ${shortTitle} 数据合规、跨网复核与客户端落地方案总结

围绕 **${shortTitle}** 的实网使用品质与长期采购稳健度，消费者在最终支付下单前建议核对下列四项客观操作清单：
1. **将节点显示标签与底层真实物理机房分开核算**：部分服务商在 ${shortTitle} 分组中可能混用广播 IP 或非本地中转服务器；在开源端如 Clash Verge Rev / Shadowrocket 中导入订阅后，应使用连续三晚 21:00–22:30 实测验证 ${shortTitle} 核心池是否真正贴合所在省市电信、联通与移动宽带的路由质量，切勿盲从单日凌晨空载跑分数据。
2. **根据应用场景切分 ${shortTitle} 分流职责**：高并发日用浏览与 4K 流媒体追剧可优先通过 <code>url-test</code> 健康测速组调度；但对于涉及 **OpenAI ChatGPT、Anthropic Claude 或 Google Gemini** 的商业生产流，务必在 ${shortTitle} 策略中改用静态手动锁区模式，并依据实际解锁结果避开“送中(CN)”或仅限 APP 访问的低适应节点编号。
3. **核算总保有成本（TCO）与设备导入开放权限**：对照站内兼容数据库查看目标品牌是否允许 **${shortTitle}** 相关订阅导出到 OpenWrt 软路由及桌面客户端（全库共 13 家档案明确支持 Clash/Shadowrocket，另 6 家明确封闭禁导）；月消费低于 60GB 时优选 ¥79.9–¥99 轻年付（如光速云轻量版），需要防断网安全感时额外配置光速云 147 / 二猫云 99 不限时备线写入 <code>Fallback</code> 故障保底池。
4. **守住先月付试用后长续费的安全投资纪律**：任何尚未提供完整三网测图与明确节点池明细的新老品牌，在涉及 ${shortTitle} 长期主力工作托付时一律坚持从最低单周期（1 个月或季度试水）起步；若中途遭遇局部运营商波动或优惠回弹，可依托站内替代矩阵无缝切换，将潜在沉没成本风险稳妥压制到最低。
` : ''}
${renderFaqSection(faq)}

## 延伸图谱入口与消费工具

- 想直观筛选可对比 2–4 家品牌在该地区的节点与协议差异？请使用 [O-Compare 地区覆盖与品牌横向对比工具](/tools/)。
- 想进一步理解专线过境段、原生 IP 与送中机制？请阅读 [O-Route 网络线路研究中心](/routes/) 与 [24 张实测证据中心](/evidence/)。
`;
}

export function assertRegionMinZh(rel, content, minZh) {
  const count = countZh(content);
  if (count < minZh) {
    throw new Error(`[THRESHOLD FAIL] ${rel}: got ${count} zh chars, required >= ${minZh}`);
  }
  return count;
}
