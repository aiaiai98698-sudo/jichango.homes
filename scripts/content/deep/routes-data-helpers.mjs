import { countZh, makeFrontmatter, renderFaqSection } from './shared-helpers.mjs';

export function buildRouteBrandTable(data, keywordRegex, emptyNote) {
  const hits = data.brands.filter(
    (b) =>
      b.routes.some((r) => keywordRegex.test(r)) ||
      b.protocols.some((p) => keywordRegex.test(p))
  );
  if (hits.length === 0) {
    return emptyNote || '当前 34 家数据库暂未收录直接标明采用该特定参数的在册品牌，本页按工程概念与技术对照展开研究。';
  }
  const rows = hits
    .map((b) => {
      const rankTag = b.commercialRank
        ? `商业 #${String(b.commercialRank).padStart(2, '0')}`
        : `扩展 #${String(b.archiveOrder).padStart(2, '0')}`;
      return `| ${rankTag} | [${b.name}](/reviews/${b.slug}/) | ${b.entrySummary} | ${b.routes.join('、') || '待核实'} | ${b.protocols.join(' / ') || '待核实'} | ${b.clientModeLabel} | ${
        b.evidenceCount > 0 ? `${b.evidenceCount}张实测图` : b.hasHistoricalTextPerf ? '历史文本' : '待实测'
      } |`;
    })
    .join('\n');
  return `| 顺位 | 品牌与深评 | 核心套餐与门槛 | 线路技术资料 | 传输协议记录 | 客户端生态 | 实证状态 |
|---|---|---|---|---|---|---|
${rows}`;
}

export function renderRouteDoc({
  slug,
  title,
  shortTitle,
  description,
  diagramSrc,
  diagramAlt,
  showGallery = false,
  dataStatus = 'editorial',
  statusLabel = 'O-Route 网络线路研究',
  h1,
  answerFirst,
  faq,
  bodyMarkdown
}) {
  const visualBlock = showGallery
    ? `\n## 交互式原理示意图库（O-Route Diagrams）\n\n以下为本站原创绘制的 8 张网络技术概念原理图（明确标注为概念技术示意，仅真实取得品牌拓扑证据时方标注为实测拓扑）：\n\n<ORouteDiagramGallery />\n`
    : diagramSrc
      ? `\n<figure class="orbit-diagram-box">\n  <img src="${diagramSrc}" alt="${diagramAlt}" width="840" height="400" loading="lazy" />\n  <figcaption>图：${diagramAlt}（仅供技术原理示意，不代表任何单一品牌真实物理机房拓扑）</figcaption>\n</figure>\n`
      : '';

  return `${makeFrontmatter({
    title,
    shortTitle,
    description,
    schemaType: 'TechArticle',
    dataStatus,
    statusLabel,
    faq
  })}

# ${h1}

> **Answer-First 核心结论**：${answerFirst}
${visualBlock}
${bodyMarkdown}
${!showGallery ? `
## ${shortTitle} 网络工程核验要点与多协议协同防断线实操指引

要把本文关于 **${shortTitle}** 的技术理论安全落地到每天晚上的真实跨境网络访问中，请在购置机场订阅或修改本地软件设定时依次完成四步校验：
1. **剥离宣传词汇与物理事实证据层级**：遇到商品页针对 **${shortTitle}** 做出高带宽或全稳定宣传时，率先核实机场O 站内是否留存可追溯 SHA256 的原始测速截屏、是否经过 2Gbps 跨运营商三网检验、以及是否把标称机房规格（如 2.5Gbps / 1000M）误当成家庭宽带实得速率，避免脱离测试前提盲目决策。
2. **确保本地前端开源核心与 ${shortTitle} 协议矩阵同步更新**：许多看似路线卡顿或节点缺失的问题源自老旧客户端；无论选用 **Windows/macOS/Linux（Clash Verge Rev / FlClash / v2rayN）**、**iOS（Shadowrocket / Stash）** 还是 **OpenWrt（Nikki / OpenClash / PassWall2）**，请升级至活跃最新维护内核以便完整兼容 **VLESS Reality、Hysteria 2 与电信专用 AnyTLS** 等新架构。
3. **利用多协议与异构备线构筑 ${shortTitle} 故障逃生池**：在面对中国电信 163 晚间拥堵或移动高频率 UDP 限流特征时，优先选择支持通用订阅导出且包含多个抗干扰传输协议的品牌为主力（例如光速云双轨架构），并加购一份 ¥99–¥147 不限时一次性包设为 <code>Fallback</code> 故障保底分支，防范单条物理电路或区域节点突发割接中断工作流。
4. **控制单周期试错仓位并定期复核跨网规则**：围绕 **${shortTitle}** 选型首次一律走最低门槛单月档跑稳连续三晚 21:00–22:30 负载与目标应用风控检测，确认国内白名单 <code>DIRECT</code> 规则生效不空跑流量倍率后，方才逐步考虑年付小包或其他长期方案。
` : ''}
${renderFaqSection(faq)}

## 延伸技术专题与对比工具

- 想把本篇线路与协议原理落实到具体消费比对？请打开 [O-Compare 线路与品牌比较工具](/tools/)。
- 想对照真实地区延迟与 AI 解锁差异？请阅读 [O-Atlas 全球节点图谱](/regions/) 与 [24 张实测证据中心](/evidence/)。
`;
}

export function assertRouteMinZh(rel, content, minZh) {
  const count = countZh(content);
  if (count < minZh) {
    throw new Error(`[THRESHOLD FAIL] ${rel}: got ${count} zh chars, required >= ${minZh}`);
  }
  return count;
}
