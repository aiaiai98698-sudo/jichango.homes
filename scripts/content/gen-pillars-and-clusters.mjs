import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');
const DOCS_DIR = path.join(ROOT, 'docs');

const readJson = async (name) => JSON.parse(await fs.readFile(path.join(DATA_DIR, name), 'utf-8'));

async function writeDoc(relPath, content) {
  const full = path.join(DOCS_DIR, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, content, 'utf-8');
}

function yamlEscape(s) {
  return String(s).replace(/"/g, '\\"');
}

function makeFrontmatter({
  title,
  shortTitle,
  description,
  schemaType = 'Article',
  dataStatus = 'editorial',
  statusLabel = '专题研究',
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

async function run() {
  const brandsData = await readJson('brands.json');
  const regionsData = await readJson('regions.json');
  const coverageData = await readJson('region-coverage.json');

  const brands = brandsData.items;
  const commercial = brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => a.commercialRank - b.commercialRank);
  const regions = regionsData.items;
  const coverage = coverageData.items;

  // =========================================================================
  // 1. /recommend/ Pillar + 19 Subtopics
  // =========================================================================
  const recSubtopics = [
    ['ranking', '机场排行榜与分栏对比榜单', '以实付成本、流量周期、实测截图覆盖度与客户端开放性构建多维度分栏榜单，不作单一主观总分排名。', 'commercial'],
    ['stable', '稳定机场推荐：专线架构与运维评估指南', '围绕 IEPL/IPLC 物理专线、BGP 入口冗余、开业年限（2020–2023年运营老牌）与多时段测试样本筛选稳定型机场。', 'editorial'],
    ['fast', '高速机场推荐：端口标称与实测吞吐解读', '解析标称 2Gbps/2.5Gbps 与单线程/多线程实测 MB/s 的换算边界，汇总高吞吐截图样本品牌。', 'measured'],
    ['veteran', '老牌机场推荐：2020–2023 年运营档案梳理', '梳理光速云（2020）、星岛梦（2020）、暮光加速（2023）、飞猫云（2023）、微风网络（2023）、唯兔云（2023）与二猫云（2023）。', 'vendor_reported'],
    ['iepl', 'IEPL/IPLC 专线机场推荐与核对清单', '集中展示资料明确记载采用 IEPL 或 IPLC 跨境专线的品牌，提醒读者区分线路宣传与物理拓扑证据。', 'vendor_reported'],
    ['low-latency', '低延迟机场推荐：亚太近距节点筛选', '聚焦香港、台湾、日本与新加坡近距离枢纽延迟表现，结合 2026-08/07 实测截图与运营商差异分析。', 'measured'],
    ['cheap', '便宜机场推荐与一元机场真实性研究', '整理年付折合 5.6–8.25 元/月档与 5 元入门月付档案，同时阐明“一元机场”未在当前收录档案取得真实产品资料的事实边界。', 'vendor_reported'],
    ['value', '性价比机场推荐：单位流量成本与倍率对比', '剔除高倍率隐性扣费影响，按月付 18–27 元档与年付 79–109 元档比较真实单 GB 成本。', 'editorial'],
    ['high-traffic', '大流量机场推荐：500GB–3000GB 重度使用方案', '汇总月付 500GB 至 1500GB 甚至 3000GB 套餐品牌（光速云量子/无界版、暮光至尊版、U1S1、隐形人、小明Cloud等）。', 'vendor_reported'],
    ['beginner', '新手机场推荐：自研客户端与免配订阅门槛', '比较飞猫云、隐形人、无忧链接、SOGO云等专属端与光速云/梯子云等双端品牌，降低首次上手门槛。', 'editorial'],
    ['student', '学生机场推荐：低年付门槛与轻度校园网', '围绕飞猫云学生版（84元/年）、光速云轻量版（99元/年）、二猫年付小包（89元/年）等轻预算方案解析。', 'vendor_reported'],
    ['family', '家庭机场推荐：多终端与 OpenWrt 软路由兼容', '家庭场景必须首先排查是否允许导出 Clash 订阅用于 OpenClash/PassWall2，避免误买仅限专属端品牌。', 'editorial'],
    ['multi-device', '多设备机场推荐：不限设备与 3–5 台上限对比', '区分“不限设备”（光速云部分套餐、星岛梦、U1S1、二猫云等）与“明确上限”（Roxi VIP 3台/SVIP 5台含路由）。', 'vendor_reported'],
    ['clash', 'Clash 兼容机场推荐：已确认支持第三方订阅清单', '严格筛除仅支持专属端品牌（隐形人、飞猫云、SOGO云等），列出明确记载支持 Clash/Shadowrocket 的品牌。', 'vendor_reported'],
    ['yearly', '年付机场推荐：实付年费与资金风险平衡', '汇总 79 元至 180 元主流年付入场档，明确区分子母包每月重置与 365 天全年总量包差异。', 'vendor_reported'],
    ['one-time', '不限时机场推荐：一次性总流量包深度解析', '拆解光速云 147 元/247GB、星岛梦 100 元/100GB、唯兔云、暮光加速等一次性包，阐明不过期≠永久运营。', 'vendor_reported'],
    ['backup', '备用机场推荐：低沉没成本灾备订阅组合', '建议主力月付之外搭配小额一次性包或低价年付作为应急切换，降低单品牌网络维护中断影响。', 'editorial'],
    ['free-research', '免费机场与 Roxi 免费套餐客观研究', '拆解免费节点的 5Mbps 限速、每日限额、单设备限制及潜在隐私审计与公共 IP 极高风控问题。', 'editorial'],
    ['vpn', 'VPN 推荐与代理机场架构差异研究', '对比传统商业 VPN（如全局客户端路由）与机场代理协议（VLESS/Trojan/SS 分流规则）的技术适用边界。', 'editorial']
  ];

  await writeDoc(
    'recommend/index.md',
    `${makeFrontmatter({
      title: '2026机场推荐：稳定、性价比与多地区机场选择指南｜机场O',
      shortTitle: '综合机场推荐',
      description: '机场O 综合机场推荐与梯子推荐指南：严格执行 15 家商业推荐顺位，结合地区覆盖、线路架构、实测截图与消费场景构建客观决策框架。',
      schemaType: 'CollectionPage',
      dataStatus: 'commercial',
      statusLabel: '商业推荐 + 客观选型指南',
      faq: [
        { q: '机场推荐和梯子推荐应该先看价格还是先看地区与客户端？', a: '建议先确认客户端需求（是否需要 Clash 订阅或软路由），再核对目标地区覆盖与自己所在运营商（电信/联通/移动）适配情况，最后核算月付或年付预算。' },
        { q: '为什么光速云排在机场O 商业推荐第一位？', a: '光速云是本站固定第一商业主推品牌；同时其在资料完整度上具备 2020 年运营历史、7 档全周期套餐、自研+Clash双支持及 6 张实测截图证据，但商业顺位不等于客观第一。' }
      ]
    })}

# 2026机场推荐：稳定、性价比与多地区机场选择指南

> **Answer-First 核心结论**：选择稳定好用的机场与网络服务时，切忌只看“月均几元”的宣传数字。机场O 将 **15 家商业重点推荐品牌** 与 **24 张实测截图证据** 透明并列：需要兼顾 Clash 订阅、2020 年老牌背景、多周期及 6 张实测参考的用户可重点查看第一主推 [光速云](/reviews/guangsuyun/)；偏好高优惠月流量与 USDT/USDC 多链支付可评估 [Roxi](/reviews/roxi/)；预算敏感受众可对照飞猫云（84元/年）、星岛梦（96元/年）与极连云/光年梯（18元/月）。

## 一、15 家商业重点推荐总览（固定顺位）

<BrandDirectory :only-commercial="true" />

## 二、按核心需求直达二级推荐专题

| 专题方向 | 入口链接 | 核心筛选标准 |
|---|---|---|
| 综合分栏榜 | [机场排行榜](/recommend/ranking/) | 商业顺位、单GB成本与证据覆盖分栏对照 |
| 专线与稳健 | [稳定机场](/recommend/stable/) · [专线机场](/recommend/iepl/) | IEPL/IPLC/BGP 架构与老牌运营背景 |
| 预算与周期 | [性价比机场](/recommend/value/) · [便宜机场](/recommend/cheap/) · [年付机场](/recommend/yearly/) · [不限时机场](/recommend/one-time/) | 实付总价与流量重置规则分离核对 |
| 性能与区域 | [高速机场](/recommend/fast/) · [低延迟机场](/recommend/low-latency/) · [老牌机场](/recommend/veteran/) | 标称带宽与 24 张原始截图对照 |
| 客户端与人群 | [Clash 兼容](/recommend/clash/) · [新手机场](/recommend/beginner/) · [学生](/recommend/student/) · [家庭](/recommend/family/) · [多设备](/recommend/multi-device/) | 第三方订阅开放性与设备上限核验 |
| 备选与边界 | [大流量](/recommend/high-traffic/) · [备用机场](/recommend/backup/) · [免费研究](/recommend/free-research/) · [VPN 比较](/recommend/vpn/) | 500GB+ 方案与免费限速风险边界 |

## 三、四步消费决策检查法

1. **查客户端兼容性**：确认自己是否需要软路由 OpenClash 或桌面 Clash Verge Rev。若需要第三方订阅，应直接排除明确标注“不提供订阅链接”的专属客户端机场。
2. **查地区与线路**：对照 [O-Atlas 全球节点图谱](/regions/) 与 [O-Route 线路研究](/routes/)，确认目标品牌是否具备您所需的香港、日本、新加坡或美国节点及运营商优化资料。
3. **查测速证据口径**：优先核查测试时间、测试工具（MAI-TEST-BOT / MiaoKo）与当地运营商匹配度，警惕将非晚高峰数据当作全天候表现。
4. **先月付验证再长续**：再稳定的线路也会随本地宽带时段波动，首次使用建议从单月或小额套餐起步，确认合规体验后再考虑年付。

## 四、常见问题解答（FAQ）

### 机场推荐和梯子推荐应该先看价格还是先看地区与客户端？

建议先确认客户端需求（是否需要 Clash 订阅或软路由），再核对目标地区覆盖与自己所在运营商（电信/联通/移动）适配情况，最后核算月付或年付预算。

### 为什么光速云排在机场O 商业推荐第一位？

光速云是本站固定第一商业主推品牌；同时其在资料完整度上具备 2020 年运营历史、7 档全周期套餐、自研+Clash双支持及 6 张实测截图证据，但商业顺位不等于客观第一。
`
  );

  for (const [slug, title, summary, status] of recSubtopics) {
    const clashBrands = brands.filter((b) => b.supportsClash === 'vendor_reported' || b.supportsClash === 'conditional');
    const ieplBrands = brands.filter((b) => b.routes.some((r) => r.includes('IEPL') || r.includes('IPLC')));
    const sampleList = (slug === 'clash' ? clashBrands : slug === 'iepl' || slug === 'stable' ? ieplBrands : commercial)
      .slice(0, 12)
      .map((b) => `- [${b.name}](/reviews/${b.slug}/)：${b.entrySummary}（${b.clientModeLabel}）`)
      .join('\n');

    await writeDoc(
      `recommend/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O`,
        shortTitle: title.split('：')[0],
        description: summary,
        schemaType: 'CollectionPage',
        dataStatus: status,
        statusLabel: title.split('：')[0],
        faq: [
          { q: `${title.split('：')[0]}最需要核对哪项边界条件？`, a: summary }
        ]
      })}

# ${title}

> **Answer-First 核心结论**：${summary} 本专题严格依托机场O 统一数据底座筛选相关品牌，不生成虚构评分或未经验证的排名承诺。

## 符合本专题检索维度的品牌线索

${sampleList}

## 进一步工具筛选与跨维度对比

- 前往 [O-Compare 消费决策工具](/tools/) 计算折合月价与单位流量成本。
- 前往 [232 条套餐价格数据库](/pricing/) 按实付金额从低到高排序筛选。
- 查看 [综合机场推荐支柱页](/recommend/) 与 [34 家机场品牌大全](/brands/)。

## 常见问题解答（FAQ）

### ${title.split('：')[0]}最需要核对哪项边界条件？

${summary}
`
    );
  }

  // =========================================================================
  // 2. /regions/ O-Atlas Pillar + 24 Region & Study Pages
  // =========================================================================
  await writeDoc(
    'regions/index.md',
    `${makeFrontmatter({
      title: '机场节点大全：香港、日本、新加坡及全球地区网络指南｜机场O',
      shortTitle: '全球节点图谱',
      description: 'O-Atlas 全球节点地区图谱：覆盖香港、台湾、日本、新加坡、美国、韩国、马来西亚及欧美亚区域研究，严格区分资料记载与未知状态。',
      schemaType: 'CollectionPage',
      dataStatus: 'verified',
      statusLabel: 'O-Atlas 全球节点图谱',
      faq: [
        { q: '代理节点地区和民用航空机场是什么关系？', a: '毫无关系。本站所称香港节点、日本节点或新加坡节点均指跨境网络代理订阅中的服务器出口或路由地区命名，服务于网络技术与加速研究，与民用航空机场没有任何关联。' },
        { q: '品牌在 O-Atlas 矩阵中显示“未提供地区资料”代表什么？', a: '代表现有整理档案或品牌公开信息中未列出该地区明细，绝不自动等同于明确不支持，亦不代表本站自行补写假设覆盖。' }
      ]
    })}

# 机场节点大全：香港、日本、新加坡及全球地区网络指南

> **Answer-First 核心导读**：O-Atlas 全球节点图谱是机场O 区别于传统推广站的首要独立工程。系统收录 **18 个国家/地区节点实体** 与 **4 个大区横向专题**，并建立全部 34 家品牌的覆盖关系矩阵。阅读时请注意语义消歧：本站“节点地区”全部指代代理网络服务地区，且节点名称不一定等于物理服务器所在地或第三方 IP 库识别归属。

<OAtlasExplorer />

## 全球国家与地区专题导航

<div class="orbit-grid-3">
${regions
  .map(
    (r) =>
      `  <div class="orbit-card"><span class="orbit-badge orbit-badge-primary">${r.macroRegion}</span><h3 style="margin:6px 0"><a href="/regions/${r.slug}/">${r.name}（${r.nameEn}）</a></h3><p style="margin:0;font-size:13px">${r.summary}</p></div>`
  )
  .join('\n')}
</div>

## 选址与地区对比专题

- [机场节点怎么选：延迟、路由与解锁取舍指南](/regions/selection-guide/)
- [34 家品牌完整地区覆盖矩阵全表](/regions/coverage-matrix/)
- [香港 vs 日本 vs 新加坡 vs 美国地区深度比较](/compare/regions/)

## 常见问题解答（FAQ）

### 代理节点地区和民用航空机场是什么关系？

毫无关系。本站所称香港节点、日本节点或新加坡节点均指跨境网络代理订阅中的服务器出口或路由地区命名，服务于网络技术与加速研究，与民用航空机场没有任何关联。

### 品牌在 O-Atlas 矩阵中显示“未提供地区资料”代表什么？

代表现有整理档案或品牌公开信息中未列出该地区明细，绝不自动等同于明确不支持，亦不代表本站自行补写假设覆盖。
`
  );

  const REGION_EXTRAS = {
    'hong-kong': {
      title: '香港代理节点与机场推荐：线路资料、延迟及套餐比较｜机场O',
      physics: '从中国内地（尤其是华南地区）接入香港代理节点，跨网海缆与陆缆物理距离最短，在优质 IEPL/IPLC 或 BGP 入口下常见单次 TLS RTT 为 20ms–45ms；北方地区受跨省骨干网跳数增加影响，常见延迟多升至 50ms–100ms 区间。',
      platforms: '香港节点普遍支持港版 Netflix、Disney+ 与 YouTube（HK），但在 AI 平台（如 OpenAI/ChatGPT 与 Gemini）方面风控极为严格。实测证据（如光速云 2026-08-19 三网 62 节点截图）直接证实香港专线普遍出现“OpenAI 仅限 APP(HK)”及“Gemini 失败”，不宜作为网页端 AI 工具的首选主力出口。',
      misconceptions: '常见误区是认为香港节点延迟最低就适合一切任务；实际上高并发 AI 研发与美区限定服务通常需要搭配日本、新加坡或美国节点。'
    },
    japan: {
      title: '日本代理节点研究：东亚大容量枢纽、路由与 AI 可用性｜机场O',
      physics: '日本（东京/大阪为主）作为东亚重要国际交换中心，物理距离略远于港台，但海底光缆带宽容量极其充沛。在 NEBURST 或常规优化路由下，国内常见延迟处于 50ms–140ms 区间（取决于当地运营商）。',
      platforms: '日本节点在实测中兼顾流媒体（Netflix JP、Abema、YouTube JP）与 OpenAI/ChatGPT 解锁（多数测试样本显示 JP 网页与 APP 均可正常使用），但部分测试亦记录 Gemini 在部分日区机房 IP 上受限，且 TikTok 解锁因节点而异。',
      misconceptions: '需要留意节点名称虽标“日本”，但 ASN 归属有时登记在北美或跨国机构（如实测图中可见 US-KOMI-NET-AS401243），IP 注册地与实际物理机房需分开理解。'
    },
    singapore: {
      title: '新加坡代理节点研究：东南亚核心、Gemini 与送中现象解析｜机场O',
      physics: '新加坡连接中国内地尤其是华南具备较低延迟（常见 40ms–130ms 区间），同时是通往东南亚、澳洲与印度洋国际光缆的枢纽。',
      platforms: '新加坡是光速云 2026-08-19 62 节点三网截图中亚洲大节点群里唯一同时全部解锁 OpenAI(SG) 与 Gemini(SG) 的核心枢纽；但与此同时，部分新加坡机房段在 70 节点 VLESS 测试中出现 YouTube“送中(CN)”记录，影响 YouTube Premium 与局部推荐流。',
      misconceptions: '切勿以为一个新加坡节点能通吃所有平台，建议利用 Clash 分流规则将 Gemini/ChatGPT 指向新加坡节点，将 YouTube 指向香港或日本节点。'
    },
    'united-states': {
      title: '美国代理节点研究：跨太平洋延迟边界与北美本土 AI 价值｜机场O',
      physics: '无论使用何种专线，跨越太平洋的光缆物理距离决定了中国内地到美西（洛杉矶/圣何塞）的往返延迟基本不可能低于 120ms，日常实测多位于 130ms–270ms（部分绕路或北方联通样本甚至达 350ms–580ms）。',
      platforms: '虽然延迟不占优势，但美国节点（如 DMIT 三网精品资料）在实测中对 OpenAI(US)、Netflix(US)、Disney+(US)、YouTube(US) 与 TikTok(US) 的全链路兼容性极高，是处理仅限美国本土发布的新 AI 功能、美区流媒体与北美电商后台的刚需出口。',
      misconceptions: '不要用国内访问美西的延迟数值直接批评机场“慢”，应当核查其吞吐带宽与零丢包表现（例如单线程高吞吐仍可流畅播 4K）。'
    },
    taiwan: {
      title: '台湾代理节点研究：繁体流媒体、巴哈姆特与 IP 识别漂移｜机场O',
      physics: '台湾地区隔海相望，在优化线路下延迟介于香港与日本之间（历史文本记录多在 35ms–45ms，实测 HTTPS 响应视节点与测试后端而异）。',
      platforms: '在实测截图中，台湾节点对巴哈姆特动画疯（Bahamut）和部分区域 Netflix 解锁具有独特价值，但也出现过 Disney+ 失败或 YouTube 送中(CN)；此外，历史档案（如灵动云）明确记录过台湾落地节点被流媒体库识别为欧洲 ES 的漂移现象。',
      misconceptions: '节点标注“台湾”并不代表所有流媒体都会识别为 TW 原生本地住宅 IP，使用前应先用流媒体检查验证。'
    },
    malaysia: {
      title: '马来西亚代理节点研究：低风控东南亚备选出口｜机场O',
      physics: '马来西亚邻近新加坡互联节点，实际跨境路径多经华南至新加坡再接驳吉隆坡，实测 TLS RTT 约 70ms–76ms。',
      platforms: '在本站核实的品牌档案中，**光速云**（资料记载马来西亚×2，且 2026-08-19 实测截图含马来西亚01–02）与 **快狸**（资料明确提及覆盖马来西亚）记录有该地区覆盖。实测截图中马来西亚节点虽带宽较为温和（11–12MB/s），但完整解锁了 OpenAI(MY)、Gemini(MY) 与 YouTube(MY)。',
      misconceptions: '其余未列出完整国家清单的品牌在本站图谱中保持“未提供地区资料”状态，不主观推定。'
    }
  };

  for (const r of regions) {
    const covList = coverage.filter((c) => c.regionId === r.id && c.status !== 'unknown');
    const extra = REGION_EXTRAS[r.id];
    const pageTitle = extra?.title || `${r.name}代理节点与机场覆盖研究｜机场O`;
    const covTable =
      covList.length > 0
        ? `| 品牌 | 覆盖状态 | 已知节点数 | 资料依据与说明 |
|---|---|---:|---|
${covList
  .map((c) => `| [${c.brandName}](/reviews/${c.brandId}/) | ${c.statusLabel} | ${c.nodesCount ?? '未标明'} | ${c.note} |`)
  .join('\n')}`
        : `现有 34 家机场档案中暂未检索到明确覆盖「${r.name}」的品牌记录（多数未披露完整小众国家明细的品牌维持「未提供地区资料」状态）。本页仅提供客观网络知识与地理路由背景，绝不虚构品牌节点列表。`;

    const faqList = [
      {
        q: `${r.name}代理节点与物理服务器位置一定一致吗？`,
        a: `不一定。订阅列表中标注“${r.name}”仅代表服务商设置的出口命名，第三方 IP 数据库或流媒体平台的归属地判断取决于广播 ASN 与 IP 注册历史。`
      },
      {
        q: `目前有哪些机场品牌明确记载覆盖${r.name}？`,
        a: covList.length > 0
          ? `在机场O 已核对的档案中，共有 ${covList.length} 家品牌（包括${covList.slice(0, 5).map((c) => c.brandName).join('、')}等）具有明确资料或实测覆盖记录。`
          : `现有档案暂无明确标注覆盖${r.name}的品牌记录，未披露地区名单的品牌统一保持待核实状态。`
      }
    ];

    await writeDoc(
      `regions/${r.slug}/index.md`,
      `${makeFrontmatter({
        title: pageTitle,
        shortTitle: `${r.name}节点`,
        description: `${r.name}（${r.nameEn}）代理节点专题：${r.summary} 包含网络物理条件、品牌覆盖资料与常见误区。`,
        schemaType: 'TechArticle',
        dataStatus: covList.some((c) => c.status === 'verified') ? 'measured' : covList.length > 0 ? 'vendor_reported' : 'editorial',
        statusLabel: `${r.macroRegion} · 地区节点专题`,
        faq: faqList
      })}

# ${r.name}（${r.nameEn}）代理节点与网络特征研究

> **Answer-First 核心结论**：${r.summary}（所属区域：${r.macroRegion}；语义限定：本页内容专指跨境网络服务中的「${r.name}代理节点/订阅出口」，与民用航空交通无关）。目前共有 **${covList.length} 家品牌** 在本站档案或实测截图中具备明确覆盖记录。

## 一、地区节点定义与网络物理条件

${extra?.physics || `${r.name}位于${r.macroRegion}地区，从中国内地发起代理连接时，往返延迟受跨境物理光缆路径、国内入口接入运营商（电信/联通/移动）以及是否经由香港/新加坡/欧美核心交换枢纽中转共同决定。对于距离中国内地较远的地区，协议握手开销（TLS RTT）与跨洲海缆基础传播时间构成不可消除的延迟下限。`}

## 二、已核实与资料记载的品牌覆盖情况

${covTable}

## 三、平台可用性条件与常见误区

${extra?.platforms || `该地区的流媒体（Netflix、Disney+、YouTube）与 AI（ChatGPT、Claude、Gemini）可用性取决于具体落地服务器的 ASN 属性（家宽住宅 ISP vs 数据中心商宽）及近期平台风控策略。即使品牌拥有该地区名称的节点，也不代表必然解锁当地全套流媒体或原生 AI 服务。`}

- **常见认知误区**：${extra?.misconceptions || `不要仅凭节点列表里出现“${r.name}”名称就直接假定物理机房位于当地或必定低延迟，亦不能将“未提供地区资料”误读为品牌明确不支持。`}

## 四、常见问题解答（FAQ）

### ${faqList[0].q}

${faqList[0].a}

### ${faqList[1].q}

${faqList[1].a}

## 五、相关专题与内部导航

- [返回 O-Atlas 全球节点图谱](/regions/) · [查看 34 品牌地区覆盖全矩阵](/regions/coverage-matrix/) · [地区节点对比工具](/compare/regions/)
`
    );
  }

  await writeDoc(
    'regions/selection-guide/index.md',
    `${makeFrontmatter({
      title: '机场节点怎么选：延迟、路由与解锁取舍指南｜机场O',
      shortTitle: '节点选择指南',
      description: '系统讲解如何根据办公、AI、流媒体与本地宽带运营商在港、日、新、美、台等地区节点间做出理性选择。',
      schemaType: 'TechArticle',
      dataStatus: 'editorial',
      statusLabel: 'O-Atlas 选址方法论',
      faq: [
        { q: '日常办公与 AI 研发应该只选香港节点吗？', a: '不建议只看香港。香港节点虽延迟最低、适合高速网页与港版流媒体，但对 ChatGPT/Gemini 网页端往往限制较严，搭配日本、新加坡或美国节点分流更为稳妥。' }
      ]
    })}

# 机场节点怎么选：延迟、路由与解锁取舍指南

> **Answer-First 核心结论**：选节点的本质不是“选延迟最低的地区”，而是根据 **实时交互敏感度（延迟/抖动）**、**平台风控归属地（AI/流媒体规则）** 与 **本地运营商入口匹配度** 做分流组合。

## 一、按使用场景匹配地区优先级

| 核心用途 | 优先考察地区 | 关键技术原因 | 避坑提示 |
|---|---|---|---|
| **即时网页/代码同步/远程桌面** | 香港 → 台湾 → 日本 | 物理距离最近，专线 RTT 常在 20ms–60ms | 避开晚高峰绕路欧美回程的劣质直连 |
| **ChatGPT / Gemini / Claude 办公** | 新加坡 → 日本 → 美国 → 马来西亚 | 实测表明港节点高频仅限 APP 或禁止 Gemini | 警惕部分新加坡/台湾节点 YouTube 送中(CN) |
| **Netflix / Disney+ 4K 流媒体** | 香港 → 新加坡 → 日本 → 美国 | 带宽与原生解锁稳定性直接决定码率 | 须留意流媒体高消耗是否叠加 2x 倍率 |
| **巴哈姆特/繁体圈/跨境社媒** | 台湾 → 美国 → 特定东南亚 | 对应区域版权库及 TikTok 归属校验要求 | TikTok 解锁高度依赖 IP 风控与独享度 |

## 二、常见问答（FAQ）

### 日常办公与 AI 研发应该只选香港节点吗？

不建议只看香港。香港节点虽延迟最低、适合高速网页与港版流媒体，但对 ChatGPT/Gemini 网页端往往限制较严，搭配日本、新加坡或美国节点分流更为稳妥。
`
  );

  await writeDoc(
    'regions/coverage-matrix/index.md',
    `${makeFrontmatter({
      title: '34 家机场品牌全球地区覆盖矩阵全表｜机场O O-Atlas',
      shortTitle: '地区覆盖矩阵',
      description: '完整呈现 34 家机场品牌在 18 个国家/地区的覆盖状态，严格区分已实测覆盖、品牌资料记载、历史记录与未提供地区资料。',
      schemaType: 'Dataset',
      dataStatus: 'verified',
      statusLabel: '全库覆盖矩阵'
    })}

# 34 家机场品牌全球地区覆盖矩阵全表

> **Answer-First 说明**：下表读取 \`data/region-coverage.json\`，仅对拥有实测截图或明确文案记载的品牌标注对应覆盖状态；未披露地区明细的品牌一律显示「未知」，绝不为了美观擅自补齐。

<OAtlasExplorer />
`
  );

  // =========================================================================
  // 3. /routes/ O-Route Pillar + 26 Technical Pages
  // =========================================================================
  const routeTopics = [
    ['iepl', 'IEPL 机场专线技术解析：原理、优势与核验边界', '/diagrams/iepl-vs-iplc.svg', 'IEPL（International Ethernet Private Line）通过二层以太网透传实现跨境内网传输，隔离公网国际出口拥塞。'],
    ['iplc', 'IPLC 国际专线机场解析：点对点专网与适用成本', '/diagrams/iepl-vs-iplc.svg', 'IPLC（International Private Leased Circuit）是传统点对点跨境专线，抗抖动能力突出但端口建设成本高于普通公网中转。'],
    ['iepl-vs-iplc', 'IEPL 与 IPLC 有什么区别？机场专线深度对照', '/diagrams/iepl-vs-iplc.svg', '两者均属于隔离公网 GFW 拥塞的跨境专线类别；IPLC 偏重传统物理/SDH 专线，IEPL 基于以太网封装且支持更灵活的多点带宽切片。'],
    ['bgp', 'BGP 线路是什么？与专线是否属于同一概念', '/diagrams/bgp-routing.svg', 'BGP 是自治系统间的动态路由协议，负责国内电信/联通/移动多线入口最优接入与容灾，与跨境物理专线属于不同网络层次。'],
    ['enterprise-line', '企业级内网专线是什么？商业术语与真实技术拆解', '/diagrams/entry-vs-exit.svg', '多指具备多入口冗余、专线干线与高可用切换的商业服务架构描述，选购时应核对实际协议、客户端政策与实测截图。'],
    ['relay', '网络中转线路（Relay）原理解析', '/diagrams/direct-vs-relay.svg', '通过国内高性能服务器先行接管用户流量再向海外转发，相比直连抗干扰能力更强，但引入了中转并发与单点运维考验。'],
    ['direct', '直连线路（Direct）原理与晚高峰波动分析', '/diagrams/direct-vs-relay.svg', '本地运营商直接访问海外 VPS，结构简单低成本，但在晚高峰国际出口拥塞阶段易出现高丢包与降速。'],
    ['entry-exit', '网络入口与落地出口区别：为什么入口好仍可能打不开 AI', '/diagrams/entry-vs-exit.svg', '国内入口决定延迟下限与三网接入稳定度，海外落地出口决定目标服务看到的 IP 归属与风控评分，二者独立决定不同体验维度。'],
    ['routing', '网络路由是什么：为什么物理距离近仍可能出现高延迟', '/diagrams/latency-factors.svg', 'AS 路由策略与回程路径决定了数据包实际走的公里数；近距离节点若经第三国绕转，延迟可轻易超过 180ms。'],
    ['three-network', '三网优化是什么：Gomami、DMIT 与 NEBURST 资料解读', '/diagrams/bgp-routing.svg', '针对电信、联通、移动三大运营商分别匹配优质入口或优化回程；例如光速云档案记载港新采用 Gomami、美国采用 DMIT、台日采用 NEBURST。'],
    ['international', '国际网络连接与海底光缆跨洋传输基础', '/diagrams/latency-factors.svg', '光纤中光信号折射传输决定物理延迟下限：内地至美西最低约 120ms+，港台亚太则可压低至 20ms–60ms。'],
    ['residential-ip', '住宅 IP（家宽 ISP）是什么？与独享 IP 的本质区分', '/diagrams/entry-vs-exit.svg', '住宅 IP 反映 IP 数据库将其归类为家庭宽带运营商属性，独享 IP 反映同时使用人数；住宅 IP 不自动等于独享，需分开查验。'],
    ['datacenter-ip', '机房 IP（IDC/商宽）特征与流媒体/AI 风控影响', '/diagrams/entry-vs-exit.svg', '常见于云主机与数据中心 ASN（如 AS401243、AS138415），大带宽稳定性佳但更易受到高频共享风控校验。'],
    ['native-ip', '原生 IP 与广播 IP 的区别：如何避免流媒体锁区与送中', '/diagrams/entry-vs-exit.svg', '原生 IP 注册国与机房所在国一致，广播 IP 则跨区宣告使用；遇到“送中(CN)”或跨区识别漂移多与 IP 库历史污染或广播有关。'],
    ['dedicated-ip', '独享 IP 适用场景：跨境电商、直播与独立审计边界', '/diagrams/entry-vs-exit.svg', '仅由单个租户独享出口，避免他人异常请求引发连带封号，常见于企业定制版或高端旗舰附加服务。'],
    ['shared-ip', '共享 IP 机制解析：多用户并发与公平风控平衡', '/diagrams/entry-vs-exit.svg', '普通订阅套餐普遍采用共享出口池分摊高昂专线成本，遇到个别节点弹窗验证时切至备用地区即可缓解。'],
    ['protocols', '主流代理协议对比：VLESS、Trojan、Shadowsocks 与 Hy2', '/diagrams/client-protocol-route.svg', '协议负责加密伪装与传输控制，处于线路层之上、客户端 UI 之下的中间层，不可直接将协议名称混同为专线本身。'],
    ['vless', 'VLESS 协议技术特点与 Reality 抗识别趋势', '/diagrams/client-protocol-route.svg', 'Xray-core 生态的轻量无状态协议，减少冗余加密开销，目前被光速云、微风、大佬云、速界、光年梯、快狸等广泛采纳。'],
    ['trojan', 'Trojan 协议原理：基于 TLS 伪装的兼容特性', '/diagrams/client-protocol-route.svg', '将代理流量伪装成标准 HTTPS 443 端口流量，在 Mihomo、sing-box 与 Shadowrocket 中具备极高跨平台稳定性。'],
    ['shadowsocks', 'Shadowsocks 协议现状：经典 AEAD 与测速基线', '/diagrams/client-protocol-route.svg', '结构最精简、资源占用极低，在 MAI-TEST-BOT 等测速体系与老旧设备中仍保有最广泛的兼容性。'],
    ['hysteria2', 'Hysteria 2 协议原理：基于 QUIC 的弱网加速特性', '/diagrams/client-protocol-route.svg', '利用 UDP/QUIC 自主拥塞控制在高丢包高延迟网络下提升单连接吞吐，但受部分运营商对 UDP 限速策略制约。'],
    ['anytls', 'AnyTLS 协议原理与多节点实测观察', '/diagrams/client-protocol-route.svg', 'AnyTLS 是面向现代 TLS 握手特征与连接复用的传输协议，在光速云 2026-08-19 70 节点测试截图中可见 10 个电信专用 AnyTLS 节点样本。'],
    ['cores', 'Mihomo 与 sing-box 内核区别：客户端引擎选型指南', '/diagrams/client-protocol-route.svg', 'Mihomo（原 Clash Meta）对传统 Clash YAML 规则生态兼容性最好；sing-box 以单二进制高性能与现代 JSON 统一配置见长。'],
    ['bandwidth-latency', '带宽（2.5Gbps）与延迟（ms）关系及 MB/s 换算', '/diagrams/bandwidth-vs-speed.svg', '1 MB/s = 8 Mbps；标称 2.5Gbps 为节点端口共享池上限（约 312.5 MB/s），延迟决定网页打开快慢，带宽决定大文件下载极限。'],
    ['traffic-multiplier', '流量倍率是什么：1x、2x 与高倍率节点扣费模型', '/diagrams/traffic-multiplier.svg', '使用高倍率节点时实际扣除套餐额度 = 真实传输流量 × 倍率；未明示统一倍率前切勿假定全站皆为 1 倍。'],
    ['congestion', '网络拥塞如何发生：排队缓冲与丢包重传机制', '/diagrams/latency-factors.svg', '晚间大量并发流量涌入共享跨境出口时，路由器队列溢出导致抖动（Jitter）飙升和 TCP 重传，体感即视频缓冲转圈。'],
    ['peak-hours', '晚高峰网络研究（20:00–23:00）：测试口径与抗波动能力', '/diagrams/latency-factors.svg', '国内家庭宽带晚高峰与白天测试吞吐可能差异悬殊；阅读机场测速图时务必优先核查测试时段是否处于晚间峰值。']
  ];

  await writeDoc(
    'routes/index.md',
    `${makeFrontmatter({
      title: 'IEPL、IPLC与BGP线路研究：机场网络技术指南｜机场O',
      shortTitle: 'O-Route 线路研究',
      description: 'O-Route 网络线路研究中心：系统解构 IEPL、IPLC、BGP、三网优化、VLESS/Trojan/SS/Hy2 协议及住宅/原生 IP，配套 8 张原创技术原理图。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: 'O-Route 技术研究中心',
      faq: [
        { q: '为什么不能把 IEPL、BGP 和 VLESS 混为一谈？', a: 'IEPL 是跨境物理/二层传输通道，BGP 是自治系统路由协议，VLESS 则是应用层加密传输协议，三者处于网络架构的不同层级，常在一个机场服务中同时组合使用。' }
      ]
    })}

# IEPL、IPLC与BGP线路研究：机场网络技术指南

> **Answer-First 核心导读**：O-Route 是机场O 第二独立支柱栏目。我们采用「应用客户端 — 代理内核 — 加密协议 — 跨境线路与出口 IP」四层解耦框架，用 8 张原创 SVG 概念原理图为您厘清营销术语背后的真实网络工程边界。

<ORouteDiagramGallery />

## 全套 26 个线路、协议与性能技术专题

<div class="orbit-grid-3">
${routeTopics
  .map(
    ([slug, title, , sum]) =>
      `  <div class="orbit-card"><h3 style="margin:0 0 6px;font-size:15px"><a href="/routes/${slug}/">${title.split('：')[0]}</a></h3><p style="margin:0;font-size:13px">${sum}</p></div>`
  )
  .join('\n')}
</div>

## 常见问题解答（FAQ）

### 为什么不能把 IEPL、BGP 和 VLESS 混为一谈？

IEPL 是跨境物理/二层传输通道，BGP 是自治系统路由协议，VLESS 则是应用层加密传输协议，三者处于网络架构的不同层级，常在一个机场服务中同时组合使用。
`
  );

  for (const [slug, title, diag, summary] of routeTopics) {
    const fq = `使用或评估「${title.split('：')[0]}」时有哪些客观局限？`;
    const fa = `${summary} 实际体验仍受本地运营商跨网负载、服务商超售比以及目标平台动态风控策略影响，不能据此做出绝对快慢或永久稳定承诺。`;

    await writeDoc(
      `routes/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O O-Route`,
        shortTitle: title.split('：')[0],
        description: summary,
        schemaType: 'TechArticle',
        dataStatus: 'editorial',
        statusLabel: 'O-Route 技术原理',
        faq: [{ q: fq, a: fa }]
      })}

# ${title}

> **Answer-First 核心定义**：${summary}

## 一、技术原理概念示意

<img src="${diag}" alt="${title.split('：')[0]} 概念原理图" width="840" height="400" loading="lazy" />

> 声明：本图为技术原理概念示意，用于辅助理解传输层次与变量关系，不代表任何特定品牌的真实物理网络拓扑。

## 二、核心机制与消费评估要点

- **分层位置**：在代理连接链路中，传输通道（IEPL/IPLC/中转/直连）决定了跨越国界时的丢包与拥塞抗性；路由机制（BGP/三网优化）决定了国内本地宽带接入入口的友好度；协议与内核决定了加密特征与客户端兼容度；落地 IP 属性决定了 AI 与流媒体解锁表现。
- **常见资料核查**：查阅本站 [34 家机场品牌库](/brands/) 时，应注意区分「品牌资料声称」与「24 张实测截图呈现」。例如标称 2.5Gbps 带宽属于共享端口规格，单用户实际速度可利用 [带宽换算工具](/tools/) 按 \`1 MB/s = 8 Mbps\` 理性换算。

## 三、常见问题解答（FAQ）

### ${fq}

${fa}

## 四、关联研究导航

- [返回 O-Route 线路研究中心](/routes/) · [IEPL 与 IPLC 对比](/routes/iepl-vs-iplc/) · [O-Atlas 全球节点图谱](/regions/)
`
    );
  }

  // =========================================================================
  // 4. /pricing/ Pillar + 14 Subtopics
  // =========================================================================
  await writeDoc(
    'pricing/index.md',
    `${makeFrontmatter({
      title: '2026机场价格排行榜：月付、年付与不限时套餐比较｜机场O',
      shortTitle: '套餐价格数据库',
      description: '机场O 收录 232 条结构化机场套餐记录，按实付价格、折合月价、月付、年付、一次性流量包及免费套餐分类比较，并严格区分历史记录。',
      schemaType: 'Dataset',
      dataStatus: 'vendor_reported',
      statusLabel: '232 条套餐数据库',
      faq: [
        { q: '为什么不能直接把一次性流量包和月付套餐混在一起算月均价？', a: '月付/年付属于按固定周期重置流量的时间订阅，而一次性不限时包是一次性购买总流量池（用完即止、不按月清零），两者的成本核算分母完全不同。' }
      ]
    })}

# 2026机场价格排行榜：月付、年付与不限时套餐比较

> **Answer-First 核心导读**：本站价格数据库结构化提取了原始档案全部 **231 条含价表记录** 并补充 Roxi 免费套餐 **1 条（合计 232 条）**。下表支持按品牌、计费周期与实付金额实时检索，严格分开列示「实付金额」与「折合月价」，并将 2026-08-09 历史记录显式标记为「历史记录」。

<PricingTable />

## 按计费周期与预算专题浏览

- 周期分类：[月付套餐](/pricing/monthly/) · [季付套餐](/pricing/quarterly/) · [半年付套餐](/pricing/semi-annual/) · [年付套餐](/pricing/yearly/) · [多年付套餐](/pricing/multi-year/)
- 特殊形态：[一次性不限时套餐](/pricing/one-time/) · [免费套餐研究](/pricing/free/) · [低预算入门](/pricing/low-budget/) · [大流量套餐](/pricing/high-traffic/)
- 榜单与成本：[价格排行榜](/pricing/ranking/) · [单位流量成本](/pricing/unit-cost/) · [优惠活动汇总](/pricing/coupons/) · [历史价格变更](/pricing/history/) · [续费价格风险](/pricing/renewal/)
- 核心品牌专页：[光速云 7 档完整套餐](/pricing/guangsuyun/) · [Roxi VIP/SVIP 套餐](/pricing/roxi/)

## 常见问题解答（FAQ）

### 为什么不能直接把一次性流量包和月付套餐混在一起算月均价？

月付/年付属于按固定周期重置流量的时间订阅，而一次性不限时包是一次性购买总流量池（用完即止、不按月清零），两者的成本核算分母完全不同。
`
  );

  const pricingSubs = [
    ['monthly', '月付机场套餐汇总与低试错选择指南', 'monthly'],
    ['quarterly', '季付机场套餐汇总：平衡折扣与资金锁定期', 'quarterly'],
    ['semi-annual', '半年付机场套餐汇总', 'semi_annual'],
    ['yearly', '年付机场推荐与 365 天总量 vs 月重置区别', 'yearly'],
    ['multi-year', '两年付/三年付多年期套餐风险与折扣核对', 'two_year'],
    ['one-time', '不限时与一次性流量包大全', 'one_time'],
    ['free', '免费机场套餐研究与 Roxi 5Mbps 免费档详解', 'free'],
    ['low-budget', '低预算机场入门：月均 15 元以下方案梳理', 'all'],
    ['high-traffic', '大流量机场套餐比较（500GB–3000GB）', 'all'],
    ['ranking', '机场价格排行榜：实付价格与折合月价对照规则', 'all'],
    ['unit-cost', '单位流量成本（元/GB）透明核算指南', 'all'],
    ['coupons', '机场优惠码与邀请码分类大全（含 AMM 与 leon）', 'all'],
    ['history', '机场历史价格变更记录归档', 'all'],
    ['renewal', '首购优惠价与续费价格规则核对提醒', 'all']
  ];

  for (const [slug, title, cycle] of pricingSubs) {
    await writeDoc(
      `pricing/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O`,
        shortTitle: title.split('：')[0],
        description: `${title}，直接读取机场O 232 条结构化套餐数据库，区分历史记录与当前资料。`,
        schemaType: 'CollectionPage',
        dataStatus: 'vendor_reported',
        statusLabel: '价格数据库视图'
      })}

# ${title}

> **数据口径说明**：所有价格统一以人民币（CNY）原始标价展示，严格区分“历史记录”与“品牌资料”，不自行把年付折合价包装成月付门槛，亦不将一次性总流量误写作每月重置。

<PricingTable default-cycle="${cycle}" />

- 需要自定义测算单 GB 成本或折合月价？请使用 [O-Compare 消费决策工具](/tools/)。
`
    );
  }

  // =========================================================================
  // 5. /scenarios/ O-Matrix Pillar + 21 Scenario Pages
  // =========================================================================
  await writeDoc(
    'scenarios/index.md',
    `${makeFrontmatter({
      title: '机场使用场景指南：AI办公、流媒体与多设备网络｜机场O',
      shortTitle: 'O-Matrix 使用场景',
      description: 'O-Matrix 网络场景关系矩阵：覆盖 ChatGPT、Claude、Gemini、Codex、Netflix、YouTube、Disney+、TikTok、多设备、家庭与远程办公网络条件。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: 'O-Matrix 场景关系矩阵'
    })}

# 机场使用场景指南：AI办公、流媒体与多设备网络

> **Answer-First 核心导读**：不同应用对网络的敏感点截然不同：AI 办公极度敏感 IP 归属与风控，流媒体敏感并发吞吐与防“送中(CN)”，家庭与多设备敏感同时在线数上限与 OpenWrt 订阅格式。切勿拿跑分速度代替场景适配性。

<OMatrixExplorer />

## 全部 21 个细分场景研究入口

- 日常与人群：[日常网络访问](/scenarios/daily/) · [新手入门](/scenarios/beginner/) · [学生需求](/scenarios/student/) · [家庭网络](/scenarios/family/) · [多设备使用](/scenarios/multi-device/) · [远程办公](/scenarios/remote-work/)
- AI 生产力：[AI 办公总览](/scenarios/ai-office/) · [ChatGPT](/scenarios/chatgpt/) · [Claude](/scenarios/claude/) · [Gemini](/scenarios/gemini/) · [Codex](/scenarios/codex/)
- 流媒体与视频：[视频总览](/scenarios/video/) · [Netflix](/scenarios/netflix/) · [YouTube](/scenarios/youtube/) · [Disney+](/scenarios/disney-plus/) · [TikTok](/scenarios/tiktok/) · [大流量使用](/scenarios/high-traffic/)
- 终端与架构：[手机网络](/scenarios/mobile/) · [电脑网络](/scenarios/desktop/) · [跨平台方案](/scenarios/cross-platform/) · [VPN 与游戏加速器比较](/scenarios/vpn-vs-accelerator/)
`
  );

  const scenarioPages = [
    ['daily', '日常网络访问场景指南', '稳定网页浏览、邮件同步与日常资料查阅对流量与延迟的需求分析。'],
    ['beginner', '新手网络使用指南：从注册到首个客户端连线', '解析自研专属端与第三方通用订阅的新手学习曲线及低成本试错策略。'],
    ['student', '学生网络需求分析：低预算年付与学术资源查阅', '结合年付轻量档（如飞猫云 84 元、光速云 99 元）与校园网多设备需求评估。'],
    ['family', '家庭网络与路由器全局分流条件研究', '重点核对机场是否支持 OpenClash / PassWall2 订阅以及总并发设备上限。'],
    ['multi-device', '多设备使用与同时在线设备数核对指南', '区分“不限设备”（光速云/星岛梦/U1S1/二猫云）与明确设备限制（Roxi 1/3/5台含路由）边界。'],
    ['remote-work', '远程办公网络稳定性、上行带宽与双订阅容灾', '分析视频会议对抖动、丢包率与 FullCone UDP 的敏感性及主备组合建议。'],
    ['ai-office', 'AI 办公网络研究：延迟、IP 风控与合规出口', '汇总 ChatGPT、Claude、Gemini 对节点归属国、网页风控（仅APP(HK)）与低风险 IP 的要求。'],
    ['chatgpt', 'ChatGPT 网络使用条件与实测“仅限 APP”解析', '引用光速云 2026-08-19 实测截图揭示香港节点 OpenAI 仅限 APP 而日/新/美节点正常解锁的分流建议。'],
    ['claude', 'Claude 网络使用与低风控节点选型要点', '分析数据中心高并发 IP 对 Claude 账号风控的触发机制与地区切换注意事项。'],
    ['gemini', 'Gemini 网络访问条件与地区限制研究', '根据 2026-08-19 实测截图显示，新加坡、马来西亚、土耳其解锁概率明显高于香港/日本节点，建议配置独立规则分流。'],
    ['codex', 'Codex 与 AI 编程终端代理配置指南', '命令行 AI 编程工具在桌面端常常不遵循系统 HTTP 代理，必须开启客户端 TUN 虚拟网卡或导出终端环境变量。'],
    ['netflix', 'Netflix 机场节点与原生/非原生片库区别', '解释原创剧解锁与全区非自制剧解锁差异，以及无忧链接/光速云实测截图表现。'],
    ['youtube', 'YouTube 4K 加速与“送中(CN)”现象成因', '引用实测中部分新加坡、台湾及香港节点出现的“送中(CN)”提示，指导分流切换至正常归属节点。'],
    ['disney-plus', 'Disney+ 流媒体地区解锁与节点匹配研究', '对照 2026-08-19 截图展示 HK/SG/JP/US/MY 解锁与 TW/欧洲部分节点失败实例。'],
    ['tiktok', 'TikTok 跨境直播与跨区运营网络条件', '分析运营商原生 IP、伪装度与多端隔离对 TikTok 限流与黑屏的关键影响。'],
    ['video', '高清视频流媒体流量估算与倍率核算指南', '1080P（约 2GB/h）与 4K（约 8.5GB/h）流量消费模型，配合流量倍率计算工具使用。'],
    ['high-traffic', '大流量重度用户场景（500GB–3000GB）套餐匹配', '对比光速云、暮光加速、U1S1、隐形人、小明Cloud 的高额度方案与防断流策略。'],
    ['mobile', '手机网络使用（iOS 与 Android）场景要点', '梳理 iOS 美区商店软件成本与 Android 端后台保活及电池优化注意事项。'],
    ['desktop', '电脑网络使用（Windows、macOS、Linux）场景要点', '比较 Clash Verge Rev、v2rayN 与 FlClash 在桌面系统的分流规则与 TUN 接管差异。'],
    ['cross-platform', '跨平台多端同步订阅方案设计', '讲解同一套通用订阅如何借助 Clash 覆写或 GitHub Gist 在多设备间保持规则一致。'],
    ['vpn-vs-accelerator', '传统 VPN、游戏加速器与代理机场三者技术比较', '对比全链路加密 VPN、UDP 专线游戏加速器（FullCone NAT）与规则分流机场协议的核心定位。']
  ];

  for (const [slug, title, summary] of scenarioPages) {
    await writeDoc(
      `scenarios/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O O-Matrix`,
        shortTitle: title.split('：')[0],
        description: summary,
        schemaType: 'TechArticle',
        dataStatus: 'editorial',
        statusLabel: 'O-Matrix 场景研究',
        faq: [
          { q: `如何满足「${title.split('：')[0]}」的稳定网络条件？`, a: `${summary} 请结合自身本地宽带运营商，使用机场O 的地区图谱与消费工具综合评估，不迷信单一永久解锁承诺。` }
        ]
      })}

# ${title}

> **Answer-First 核心结论**：${summary}

## 一、关键网络条件拆解

- **地区优先级**：结合 [O-Atlas 全球节点图谱](/regions/) 选择经实测验证或低风控出口地区；例如 AI 工具与流媒体不应共用单一默认节点，而需按平台规则分流。
- **线路与协议**：参考 [O-Route 线路研究](/routes/)，重视延迟稳定性的场景优先考虑 IEPL/IPLC 专线或优质 BGP 入口；命令行与终端工具需确认客户端开启了 TUN 模式。
- **证据边界**：任何流媒体或 AI 解锁截图仅代表测试当天特定节点快照（详见 [24 张实测证据中心](/evidence/)），不可转化为永久可用承诺。

## 二、关联工具与推荐路径

- [使用流量需求估算器与预算计算器](/tools/)
- [查看 O-Matrix 场景与平台可用性总表](/scenarios/)
- [查阅 34 家品牌档案与支持政策](/brands/)

## 三、常见问题解答（FAQ）

### 如何满足「${title.split('：')[0]}」的稳定网络条件？

${summary} 请结合自身本地宽带运营商，使用机场O 的地区图谱与消费工具综合评估，不迷信单一永久解锁承诺。
`
    );
  }

  console.log('Generated recommend (20), regions (25), routes (27), pricing (15), and scenarios (22) pages.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
