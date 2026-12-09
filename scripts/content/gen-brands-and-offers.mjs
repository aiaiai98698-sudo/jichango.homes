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
  dataStatus = 'vendor_reported',
  statusLabel = '品牌资料与档案分析',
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

// Unique research angles for key brands beyond Guangsuyun & Roxi
const BRAND_RESEARCH_ANGLES = {
  twilight: {
    angleTitle: 'BGP 智能调度、全平台多设备与阶梯价格深度解析',
    focusBody: `暮光加速在机场O 商业推荐中顺位第 02，定位强调「BGP 智能调度 + 专线级出口」以及 Windows、macOS、iOS、Android、Linux 全平台多设备在线。相比单纯宣传单一专线的品牌，暮光加速在套餐结构上同时覆盖 109 元年付轻量版（约 9.08 元/月，70GB/月）、20–180 元四档常规月付、三档不限时流量包（219/529/959 元）与 600 元独享定制节点，形成跨周期完整梯队。

从实证维度审视，暮光加速目前留存 2026-10-19 非晚高峰文字测速记录（香港 26ms / 509Mbps、新加坡 43ms / 419Mbps），但尚无 2026-08 批次实测 PNG 截图，且第三方 Clash 订阅支持政策在源档案中未作明确书面承诺。建议重点关注多设备与 BGP 跨网稳定性的用户先以基础版月付（20元）实际验证本地宽带表现。`,
    missingList: ['原始节点测速截图证据', '第三方通用订阅（Clash/Shadowrocket）书面政策确认', '同时在线设备数量上限具体数字', '各地区具体节点数量清单']
  },
  flycat: {
    angleTitle: '专属客户端免配订阅定位与 2026-08-11 实测截图解读',
    focusBody: `飞猫云（商业推荐顺位 03）在定位上与传统“提供订阅链接由用户自选 Clash”的机场形成鲜明对比：其核心卖点是「专属客户端下载登录即用」，无需新手理解 YAML 规则或挑选代理内核。价格端提供学生版 84 元/年（折合 7 元/月，50GB/月）、月付 25–150 元四档、680 元 1000GB 不限时以及 550 元定制档。

在证据层面，本站保留 1 张飞猫云 2026-08-11 08:52:30 CST 实测截图（MAI-TEST-BOT 2.0.0-dev，Shadowsocks，珠海联通 5Gbps 后端），另有 2026-10-19 历史文本记录（香港 21ms/526Mbps 等）。必须重点提示：因资料未明确开放第三方通用订阅，若您依赖 OpenClash 软路由或 Clash Verge Rev 自定义分流，需在下单前先行确认，不可将其自动归入 Clash 已确认兼容列表；同时，《机场品牌图表样式》中的飞猫云 ASCII 示意文本属于样式演示，严禁当作真实测速依据。`,
    missingList: ['第三方 Clash/Shadowrocket 订阅开放政策', '晚高峰连续多日实测曲线', '完整国家节点具体数量']
  },
  breezenet: {
    angleTitle: 'IEPL + VLESS 架构与 2026-07-19 50 节点全量截图分析',
    focusBody: `微风网络（商业推荐顺位 04）主打 IEPL 专线与 VLESS 协议结合，套餐设置偏重中大流量梯队：年付清风档 137 元/年（折合约 11.42 元/月，100GB/月），月付乘风 27 元/月起即提供 200GB/月，最高御风档达 1200GB/月，并配备 270GB（200元）与 570GB（370元）两档一次性包。

数据审计过程中需要注意一处历史口径变更：早期摘要曾记录微风存在 7 元/月 50GB 的描述，但现行详细套餐表已统一更新为清风 137 元/年与乘风 27 元/月，本站将旧数字保留在历史价格变更台账中，不再混作现行入口价。证据方面，除 2026-10-19 历史文本记录外，本站额外纳入 1 张 **2026-07-19 18:38:20 CST 的 MiaoKo 50 节点 VLESS 实测截图**（珠海联通 9Gbps 32线程）：图中真实记录了香港 01–15（均速约 468–546MB/s）、新加坡 01–10、日本 01–10、美国 01–10 的表现，同时如实保留了台湾 02 节点 0.00B 失效及日本 05 节点 8.00KB/s 的异常样本。`,
    missingList: ['官方自研客户端与第三方订阅详细说明', 'AI 与流媒体逐节点独立解锁测试截图', '优惠码 flat888 具体折扣比例与适用范围']
  },
  dalaoyun: {
    angleTitle: '5.6 元折算年付低预算档定位与同规格品牌横向对照',
    focusBody: `大佬云（商业推荐顺位 05）在源档案中以「年付折合约 5.6 元/月、60GB/月」为核心入口标识，资料记载 2024 年运营，采用 IEPL 专线与 VLESS 协议，支持自研客户端与第三方订阅导入，并标注季付及以上 7 折、优惠码 \`dly888\`。

在机场O 的独立审视下，大佬云当前存在两项必须向读者透明披露的事实：第一，现有资料未提供大佬云的完整月付/季付/年付分档价格表，因此无法仅凭“约 5.6 元/月”反推出确切的一次性年付实付金额；第二，源档案对比线索明确指出，大佬云与闪电鼠、云界线、榴莲云、环球梯在规格描述上高度相近，且当前均缺乏逐地区实测截图与 AI/流媒体逐项验证。消费者选择此类低预算档时，应重点核实官网实际结算总价与退款政策。`,
    missingList: ['完整分档套餐价格表与年付实付总金额', '逐地区测速截图证据', 'AI 与流媒体逐项测试数据', '同时在线设备限制说明']
  },
  starland: {
    angleTitle: '2020 年运营老牌、1 倍流量不限设备与多周期组合分析',
    focusBody: `星岛梦（商业推荐顺位 06）与光速云同属资料记载自 2020 年起运营的较早品牌，核心特点聚焦于「IEPL 专线 + 1 倍流量 + 不限设备数量」，覆盖香港、台湾、日本、新加坡、美国及韩国等地区。套餐包含 96 元/年贴心小包（折合 8 元/月，60GB/月）、25–130 元四档大流量月付（150GB–1000GB）、680 元定制档以及 100GB/300GB/1TB 三档一次性不限时流量包。

本站留存有星岛梦 2026-08-11 01:48:13 CST 的 MAI-TEST-BOT 实测截图（Shadowsocks，珠海联通 5Gbps 后端）以及 2026-10-19 历史文本记录。需要提醒读者的是，2026-08-11 截图采样时间为凌晨 01:48，网络空载特征明显，不可直接推演为晚高峰 20:00–23:00 的拥塞表现；此外，其第三方 Clash/Shadowrocket 订阅导出政策在现存档案中尚待补充确认。`,
    missingList: ['晚高峰时段实测截图', '第三方 Clash/Shadowrocket 订阅政策明确说明', '各覆盖地区具体节点数量清单']
  },
  jilianyun: {
    angleTitle: '18 元/100GB 入门月付定位与光年梯同价位比较',
    focusBody: `极连云（商业推荐顺位 07）资料记载 2024 年运营，采用 IEPL 专线，提供自研客户端与第三方客户端双支持，入门资料为 18 元/月、100GB/月，优惠码 \`ji8888\`。本站同时保留其 2026-08-11 22:46:50 CST 晚间 Shadowsocks 实测截图（MAI-TEST-BOT，珠海联通 5Gbps 后端）。与同为 18 元月付档的光年梯（110GB）相比，极连云月流量少 10GB 且具体传输协议与完整全档套餐表尚待补充。`,
    missingList: ['完整多周期套餐表', '具体加密协议类型（VLESS/SS 等）', 'AI/流媒体逐项解锁实测截图']
  },
  sujie: {
    angleTitle: 'AI 办公场景强化定位与 2026-08-11 实测边界',
    focusBody: `速界（商业推荐顺位 08）在资料中明确强调 ChatGPT、Claude、Gemini 等 AI 工具访问场景，采用 IEPL 专线与 VLESS 协议，支持自研客户端和第三方订阅导入，入门资料为 25 元/月、150GB/月，优惠码 \`sss1111\`。值得肯定的是，速界品牌资料自身即提示“AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定”。本站归档其 2026-08-11 15:39:36 CST 测速截图，但该次测试未包含 AI 平台逐项解锁结果，故 AI 实际可用性仍需实测补充。`,
    missingList: ['完整月付/年付套餐价格表', 'AI 平台逐节点实测解锁矩阵', '设备限制与节点数量明细']
  },
  invisible: {
    angleTitle: '企业级 IPLC 宣传与「仅限专属客户端」使用限制解析',
    focusBody: `隐形人（商业推荐顺位 09）定位聚焦企业级 IPLC 专线与全平台专属客户端，**明确不提供第三方 Clash 或 Shadowrocket 订阅链接**。详细套餐表包含白银纪元 24 元/月（144GB/月）、最高 1.6TB 大流量月付、星耀风暴 109 元/年（80GB/月）以及 160GB/420GB/1TB 三档一次性包（229/549/1199 元）。审计中发现两点重要复核项：其一，旧摘要曾记 100GB 与详细表 144GB 不同；其二，存在 \`yxr888\` 与 \`moon80\`（资料称 8 折）两个候选优惠码。同时，隐形人当前缺少独立测速截图，不能将品牌宣传的“晚高峰零卡顿”当作实测结论。`,
    missingList: ['独立测速截图与延迟验证', '具体加密协议披露', '两个候选优惠码的适用范围核实']
  },
  u1s1: {
    angleTitle: '2025 年 IPLC 大流量定位与 2026-08-11 晚间测速',
    focusBody: `U1S1（商业推荐顺位 10）资料记载自 2025 年起运营，主打 IPLC 专线与大流量包，提供 96 元/年（60GB/月）以及 20–180 元四档月付（120GB 至 1500GB/月），并标注不限设备同时连接与 2000Mbps 标称带宽。本站留存 2026-08-11 22:33:29 CST 实测截图，但须提醒读者：标称 2000Mbps 为端口资源宣称，旧文曾提到的 1000GB 一次性套餐未出现于现行详细套餐表，因此本站不将其列为在售套餐。`,
    missingList: ['第三方订阅（Clash）支持与协议说明', 'AI 与流媒体独立实测矩阵', '2000Mbps 标称之外的多时段并发验证']
  },
  weitu: {
    angleTitle: 'IPLC + Trojan 协议与节假日限时档/三档不限时对照',
    focusBody: `唯兔云（商业推荐顺位 11）资料记载 2023 年运营，采用 IPLC 专线与 Trojan 协议（2026-08-11 13:55:08 CST 实测截图采用 Shadowsocks 测试通道），标注 1 倍流量及不限设备连接。套餐矩阵极为丰富：包含节假日限时 14.9 元/月（100GB）、常规普通版 19.90 元/月（150GB）至至尊版 119.90 元/月（1000GB）、年付限量款 79.90 元（45GB/月）、年付加强专线 120 元（75GB/月）以及 100/160/340 元三档不限时流量包。注意节假日限时与限量款不可默认全年开放购买。`,
    missingList: ['第三方客户端与自研端详细政策', 'AI/流媒体独立解锁实测截图', '各地区具体节点清单']
  },
  guangnianti: {
    angleTitle: '18 元/110GB 性价比定位与 VLESS 协议实测分析',
    focusBody: `光年梯（商业推荐顺位 12）资料记载 2025 年运营，18 元/月提供 110GB/月流量（比同为 18 元档的极连云多 10GB），采用 IEPL 专线与 VLESS 协议，支持自研客户端和第三方订阅导入，优惠码 \`gnt6666\`。本站保留 2026-08-11 14:38:04 CST 午后实测截图，适合介于超低价年付与 25 元+综合主力套餐之间的用户重点对比。`,
    missingList: ['完整年付/季付套餐表', '设备数限制说明', 'AI 与流媒体逐项测试截图']
  },
  kuaili: {
    angleTitle: '内网穿透专线、一次性订阅限定与链接规范化说明',
    focusBody: `快狸（商业推荐顺位 13）资料涵盖五档月付（15 元 50GB 至 180 元 1TB）与一档年付（120 元 30GB，原文未注明年付重置周期），采用内网穿透专线与 VLESS 协议，优惠码 \`kl888\`（8折）及 \`kuaili101\`（三年付6折）。客户端方面须特别留意原文限制：**支持自研客户端，Clash 与 Shadowrocket 仅限一次性订阅**。本站保留快狸 2026-08-11 19:52:22 CST VLESS 9Gbps 实测截图，并已在数据治理阶段修正源文件中的双 \`https://\` 链接笔误，同时将残缺的“新加坡×”记为未知数量。`,
    missingList: ['年付 30GB 的流量重置周期（月重置或全年总量）', '新加坡等地区精确节点数', 'AI 与流媒体逐项实测报告']
  },
  ermaoyun: {
    angleTitle: '全线 IEPL、独家客户端与多设备长期稳定定位',
    focusBody: `二猫云（商业推荐顺位 14）资料记载 2023 年运营，采用全线 IEPL 专线与 VLESS 协议，配备独家定制客户端并标注不限设备连接数。套餐包括二猫年付小包 89 元/年（60GB/月）、白猫套餐 20 元/月（130GB/月）至黑猫重度版 160 元/月（850GB/月），以及 99 元/100GB 一次性套餐。本站保留 2026-08-11 10:45:27 CST 实测截图，适合对多端不限数量与中等月付预算有明确需求的用户。`,
    missingList: ['第三方 Clash 订阅是否开放', '晚高峰连续测速记录', 'AI/流媒体逐项解锁实测截图']
  }
};

async function run() {
  const brandsData = await readJson('brands.json');
  const plansData = await readJson('plans.json');
  const evidenceData = await readJson('evidence.json');
  const histPerfData = await readJson('performance.json');

  const brands = brandsData.items;
  const plans = plansData.items;
  const evidence = evidenceData.items;
  const histText = histPerfData.historicalTextRecords;

  // 1. Reviews Index (/reviews/index.md)
  const reviewRows = brands
    .map(
      (b) =>
        `| ${b.commercialRank ? `商业 #${String(b.commercialRank).padStart(2, '0')}` : `档案 #${String(b.archiveOrder).padStart(2, '0')}`} | [${b.name}](/reviews/${b.slug}/) | ${b.operatingSince} | ${b.entrySummary} | ${b.evidenceCount > 0 ? `${b.evidenceCount} 张实测图` : b.hasHistoricalTextPerf ? '历史文本记录' : '待实测'} |`
    )
    .join('\n');

  await writeDoc(
    'reviews/index.md',
    `${makeFrontmatter({
      title: '机场深度评测与品牌线路、节点资料比较｜机场O',
      shortTitle: '品牌评测总览',
      description: '机场O 34 家机场品牌深度评测总目录：涵盖光速云万字旗舰深评、前六家重点品牌、Roxi 专项研究及全库结构化事实对比。',
      schemaType: 'CollectionPage',
      dataStatus: 'measured',
      statusLabel: '评测总览 · 34 家档案',
      faq: [
        { q: '机场O 的品牌评测与商业推广是如何区分的？', a: '15 家重点商业推荐按合作顺位展示，而评测正文严格拆分为实测截图、历史文本记录、品牌资料声明与待核实清单，绝不将商业顺位包装为性能排名。' },
        { q: '为什么部分品牌评测标注了待核实项或历史档案？', a: '对于源资料缺少实测截图、缺少完整套餐表或属于 2026-08-09 历史归档的品牌（如灵动云、浪网、边缘节点、宇宙云），本站坚持不补写虚假数字，公开标注缺项。' }
      ]
    })}

# 机场深度评测与品牌线路、节点资料比较

> **Answer-First 核心导读**：机场O 对全部 **34 家收录品牌** 建立了独立深度评测页面，其中 [光速云旗舰深评](/reviews/guangsuyun/) 整合了 6 张三网/VLESS 实测截图与 7 档完整套餐；[Roxi 专项评测](/reviews/roxi/) 独立拆解 VIP/SVIP、5Mbps 免费档与指定邀请码 \`leon\`；另有暮光加速、飞猫云、微风网络、大佬云、星岛梦等重点品牌及 19 家扩展档案。

<BrandDirectory />

## 全部 34 家品牌评测索引表

| 档案顺位 | 品牌评测页 | 开业资料 | 入门与代表规格 | 实测证据状态 |
|---|---|---|---|---|
${reviewRows}

## 常见问题解答（FAQ）

### 机场O 的品牌评测与商业推广是如何区分的？

15 家重点商业推荐按合作顺位展示，而评测正文严格拆分为实测截图、历史文本记录、品牌资料声明与待核实清单，绝不将商业顺位包装为性能排名。

### 为什么部分品牌评测标注了待核实项或历史档案？

对于源资料缺少实测截图、缺少完整套餐表或属于 2026-08-09 历史归档的品牌（如灵动云、浪网、边缘节点、宇宙云），本站坚持不补写虚假数字，公开标注缺项。
`
  );

  // 2. Generate individual Brand Reviews (skip guangsuyun & roxi which are hand-authored)
  for (const b of brands) {
    if (b.slug !== 'guangsuyun' && b.slug !== 'roxi') {
      const bPlans = plans.filter((p) => p.brandId === b.id);
      const bEv = evidence.filter((e) => e.brandId === b.id);
      const bHist = histText.filter((h) => h.brandId === b.id);
      const customAngle = BRAND_RESEARCH_ANGLES[b.slug];

      const planTableSection =
        bPlans.length > 0
          ? `| 套餐名称 | 计费方式 | 实付价格 | 折合月价 | 流量与重置周期 | 数据状态 |
|---|---|---:|---:|---|---|
${bPlans
  .map(
    (p) =>
      `| ${p.planName} | ${p.billingCycleLabel} | ${p.priceCny !== null ? `¥${p.priceCny}` : '待核实'} | ${p.monthlyEquivalentCny !== null ? `¥${p.monthlyEquivalentCny}/月` : '一次性不按月折算'} | ${p.trafficDisplay}（${p.trafficCycleLabel}） | ${p.saleStatusLabel} |`
  )
  .join('\n')}`
          : `现有档案未提供完整分档套餐表，仅记载入门参考规格：**${b.entrySummary}**。本站不自行推算未披露的季付或年付总金额。`;

      const histSection =
        bHist.length > 0
          ? `### 历史文本性能记录（2026-10-19 原文标注 · 非晚高峰）

| 地区 | 延迟 | 下载速度 | 归档状态 |
|---|---:|---:|---|
${bHist.map((h) => `| ${h.regionName} | ${h.latencyMs ?? '—'} ms | ${h.downloadMbps ?? '—'} Mbps | 历史文本记录（无原图） |`).join('\n')}`
          : `该品牌在现有档案中未提供 2026-10-19 逐地区文字测速表。`;

      const missingChecklist = customAngle?.missingList || [
        ...(bEv.length === 0 ? ['2026-08 或后续实测测速截图'] : []),
        ...(bPlans.length === 0 ? ['完整全周期套餐价格明细表'] : []),
        ...(b.protocols.length === 0 ? ['具体加密传输协议书面确认'] : []),
        'AI 与流媒体逐节点实测解锁状态及退款政策条款'
      ];

      const bodyIntro = customAngle
        ? `## 二、${customAngle.angleTitle}\n\n${customAngle.focusBody}`
        : `## 二、独立品牌定位与资料边界解析\n\n${b.name}（档案序号 #${b.archiveOrder}）在机场O 数据底座中的定位为「${b.tagline}」。${
            b.operatingStatus === 'historical'
              ? '**特别提醒：本品牌属于 2026-08-09 历史归档记录（historical），其推广链接、套餐价格及运营状态均不可默认当前仍然有效，阅读时请严格区分历史档案与现行服务。**'
              : '品牌资料记载线路为 ' + (b.routes.join('、') || '待核实') + '，客户端模式为「' + b.clientModeLabel + '」。'
          }\n\n在横向比对层面，读者应重点关注其入门门槛（${b.entrySummary}）与实际协议、订阅开放情况及实测证据完整度，避免被单一低价折算数字或宣传话术误导。`;

      const faqItems = [
        {
          q: `${b.name} 的入门套餐价格与流量周期是什么？`,
          a: `根据现有档案资料，${b.name} 记载的参考规格为：${b.entrySummary}。具体是否含限时折扣、续费规则及最新在售状态请以官方页面为准。`
        },
        {
          q: `${b.name} 是否支持 Clash 等第三方通用客户端？`,
          a: `${b.name} 当前记载的客户端策略为：${b.clientModeLabel}。${b.supportsClash === 'unsupported' ? '明确不提供第三方订阅链接，无法直接导入 Clash Verge Rev 或 Shadowrocket。' : b.supportsClash === 'unknown' ? '第三方订阅兼容性尚未在现有资料中确认，列为待核实。' : '资料显示支持第三方订阅或双客户端使用。'}`
        }
      ];

      await writeDoc(
        `reviews/${b.slug}/index.md`,
        `${makeFrontmatter({
          title: `${b.name}机场评测：套餐价格、线路资料、客户端与证据｜机场O`,
          shortTitle: `${b.name}评测`,
          description: `${b.name}深度档案与评测：${b.entrySummary}，线路${b.routes.join('/')}，实测截图${bEv.length}张与待核实边界说明。`,
          schemaType: 'Article',
          dataStatus: bEv.length > 0 ? 'measured' : b.operatingStatus,
          statusLabel: bEv.length > 0 ? '实测截图 + 品牌资料' : b.operatingStatusLabel,
          faq: faqItems
        })}

# ${b.name}机场评测：套餐价格、线路资料、客户端与实测边界

> **Answer-First 核心结论**：${b.name}（${b.recommendationLabel}，开业资料：${b.operatingSince}）主打「${b.tagline}」。已知入门参考为 **${b.entrySummary}**，线路资料记载为 **${b.routes.join('、') || '待核实'}**，客户端策略为 **${b.clientModeLabel}**。本站当前共保留该品牌 **${bEv.length} 张实测截图证据**${b.hasHistoricalTextPerf ? '及 2026-10-19 非晚高峰历史文字记录' : ''}，下文完整拆解其套餐、技术资料、优缺点边界与待核实清单。

<AffiliateCta
  brand-name="${b.name}"
  affiliate-url="${b.affiliateUrl}"
  :coupons='${JSON.stringify(b.coupons)}'
  offer-path="/offers/${b.slug}/"
  :is-historical="${b.operatingStatus === 'historical'}"
/>

## 一、品牌基础档案快照

| 核对维度 | 资料记录内容 |
|---|---|
| **品牌名称 / 顺位** | ${b.name}（${b.recommendationLabel}） |
| **开业时间资料** | ${b.operatingSince} |
| **入门价格参考** | ${b.entrySummary} |
| **网络线路资料** | ${b.routes.join('、') || '待核实'} |
| **传输协议记录** | ${b.protocols.join(' / ') || '待核实'} |
| **客户端与订阅政策** | ${b.clientModeLabel} |
| **设备与倍率/带宽** | ${b.deviceLimit} · ${b.multiplier} · ${b.bandwidthClaim} |
| **优惠/邀请码** | ${b.coupons.length > 0 ? b.coupons.map((c) => `${c.code}（${c.kindLabel}）`).join('、') : '未提供'} |

${bodyIntro}

## 三、套餐价格与周期结构（共 ${bPlans.length} 条记录）

${planTableSection}

## 四、O-Scope 实测截图与历史性能记录

${bEv.length > 0 ? `<OScopeReport brand-id="${b.id}" :limit="6" />` : '该品牌暂无留存测速截图，本站不虚构延迟或速度数值。'}

${histSection}

## 五、优势、使用限制与待核实清单

- **主要亮点**：${b.tagline}；${b.routes.length > 0 ? `具备 ${b.routes.join('、')} 线路描述；` : ''}${bEv.length > 0 ? '具备保留原始时间戳的实测截图证据。' : '结构化价格及基础信息已入库可查。'}
- **主要限制与注意事项**：${b.operatingStatus === 'historical' ? '属于历史档案，当前在售状态与推广入口均需实测核验；' : ''}${b.supportsClash === 'unsupported' ? '仅限专属客户端，无法导入 Clash/OpenClash 等第三方工具；' : ''}${b.supportsClash === 'conditional' ? '第三方订阅受特定套餐条件限制；' : ''}任何单次截图或历史文本均不能保证全时段晚高峰无波动。
- **待核实字段清单**：
${missingChecklist.map((item) => `  - ${item}`).join('\n')}

## 六、常见问题解答（FAQ）

### ${faqItems[0].q}

${faqItems[0].a}

### ${faqItems[1].q}

${faqItems[1].a}

## 七、相关链接与透明转达入口

- [返回 34 家机场品牌大全](/brands/) · [前往 O-Compare 消费对比工具](/tools/) · [查看 ${b.name} 商业转达页](/offers/${b.slug}/) · [光速云旗舰评测](/reviews/guangsuyun/)
`
      );
    }

    // 3. Generate Brand Archive Page (/brands/<slug>/index.md)
    await writeDoc(
      `brands/${b.slug}/index.md`,
      `${makeFrontmatter({
        title: `${b.name}品牌档案：官方参数、套餐数与实测状态｜机场O`,
        shortTitle: `${b.name}档案`,
        description: `${b.name}基础实体档案：开业资料${b.operatingSince}，套餐记录${b.planCount}档，客户端策略${b.clientModeLabel}。`,
        schemaType: 'WebPage',
        dataStatus: b.operatingStatus,
        statusLabel: b.operatingStatusLabel
      })}

# ${b.name} 品牌档案

> **实体定义**：${b.name}（Slug: \`${b.slug}\`，${b.recommendationLabel}）。本页为统一数据底座结构化实体页，完整分析与长文解读请阅读 [${b.name} 深度评测](/reviews/${b.slug}/)。

- **开业时间资料**：${b.operatingSince}
- **入门参考规格**：${b.entrySummary}
- **线路与协议**：${b.routes.join('、') || '待核实'} ｜ ${b.protocols.join(' / ') || '协议待核实'}
- **客户端政策**：${b.clientModeLabel}
- **实测截图数量**：${b.evidenceCount} 张
- **核实日期**：${b.verifiedDate}

<PricingTable brand-id="${b.id}" :hide-brand-filter="true" />

<AffiliateCta
  brand-name="${b.name}"
  affiliate-url="${b.affiliateUrl}"
  :coupons='${JSON.stringify(b.coupons)}'
  offer-path="/offers/${b.slug}/"
  review-path="/reviews/${b.slug}/"
  :is-historical="${b.operatingStatus === 'historical'}"
/>
`
    );

    // 4. Generate Brand Offer Page (/offers/<slug>/index.md)
    await writeDoc(
      `offers/${b.slug}/index.md`,
      `${makeFrontmatter({
        title: `${b.name}机场转达与官方注册入口｜机场O`,
        shortTitle: `${b.name}转达`,
        description: `${b.name}商业介绍与透明转达页：固定代表套餐展示、优惠码/邀请码说明、适用条件及官方注册入口。`,
        schemaType: 'WebPage',
        dataStatus: b.commercialRank ? 'commercial' : b.operatingStatus,
        statusLabel: b.commercialRank ? '商业转达页' : b.operatingStatusLabel
      })}

# ${b.name} 商业介绍与转达入口

> **透明身份声明**：本页由机场O（JichangO）维护，用于集中展示 ${b.name} 的代表性固定套餐、优惠代码与注册链接。**机场O 不是 ${b.name} 官方网站或客服团队**；如需技术研究与客观风险对比，请阅读 [${b.name} 完整深度评测](/reviews/${b.slug}/)。

<BrandOfferCard brand-id="${b.id}" />

## 下一步阅读与核实建议

- 如需查看完整套餐与折合月价计算：前往 [232 条套餐价格数据库](/pricing/) 或 [O-Compare 预算计算器](/tools/)。
- 如需核对客户端软件支持：前往 [六大平台客户端百科](/clients/) 确认您的设备是否兼容该品牌协议与订阅方式。
`
    );
  }

  // 5. /brands/index.md & /offers/index.md
  await writeDoc(
    'brands/index.md',
    `${makeFrontmatter({
      title: '机场大全：34 家机场品牌档案与检索库｜机场O',
      shortTitle: '34 家机场大全',
      description: '机场O 收录全部 34 家机场品牌档案，支持按线路类型（IEPL/IPLC/BGP）、Clash 兼容政策与实测截图状态检索筛选。',
      schemaType: 'CollectionPage',
      dataStatus: 'vendor_reported',
      statusLabel: '34 家品牌档案库',
      faq: [
        { q: '机场大全收录了多少家品牌，排序依据是什么？', a: '全站共收录 34 家品牌实体，其中前 15 位按本站合作商业顺位排列（光速云第一主推，第 15 位为 Roxi），其余 19 家按原始档案相对顺序收录；商业排序不等于客观性能排名。' }
      ]
    })}

# 机场大全：34 家机场品牌档案与检索库

> **Answer-First 导读**：本站品牌库统一读取底层实体数据库，完整囊括 15 家商业推荐品牌与 19 家扩展档案（含 4 家 2026-08-09 历史记录）。您可以按线路资料、第三方 Clash 订阅兼容性与实测证据进行多维筛选，或直接将最多 4 家品牌加入横向对比抽屉。

<BrandDirectory />

## 常见问题解答（FAQ）

### 机场大全收录了多少家品牌，排序依据是什么？

全站共收录 34 家品牌实体，其中前 15 位按本站合作商业顺位排列（光速云第一主推，第 15 位为 Roxi），其余 19 家按原始档案相对顺序收录；商业排序不等于客观性能排名。
`
  );

  const offerList = brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
    .map(
      (b) =>
        `| #${String(b.commercialRank).padStart(2, '0')} | [${b.name}](/offers/${b.slug}/) | ${b.entrySummary} | ${b.coupons.map((c) => `\`${c.code}\``).join(' / ') || '无'} | [直达评测](/reviews/${b.slug}/) |`
    )
    .join('\n');

  await writeDoc(
    'offers/index.md',
    `${makeFrontmatter({
      title: '机场转达中心：15 家重点推荐与品牌商业介绍｜机场O',
      shortTitle: '机场转达',
      description: '机场O 机场转达中心汇总 15 家商业推荐及 34 家档案品牌官方入口、代表性固定套餐与优惠码/邀请码。',
      schemaType: 'CollectionPage',
      dataStatus: 'commercial',
      statusLabel: '商业转达与披露中心'
    })}

# 机场转达中心：15 家重点推荐与品牌官方入口

> **商业披露声明**：本栏目集中展示各品牌的官方注册链接、固定代表套餐与优惠码/邀请码信息。页面包含推广链接（\`rel="nofollow sponsored noopener"\`），通过链接注册可能为本站带来佣金；机场O 绝不冒充任何品牌官方客服。

## 15 家商业推荐品牌转达目录

| 商业顺位 | 转达专页 | 入门参考规格 | 优惠码 / 邀请码 | 客观评测入口 |
|---|---|---|---|---|
${offerList}

其余 19 家品牌同样均设有独立转达专页，可在 [34 家品牌大全](/brands/) 中直接点击进入。
`
  );

  // 6. Specialized Pricing & Observatory pages for Guangsuyun & Roxi
  await writeDoc(
    'pricing/guangsuyun/index.md',
    `${makeFrontmatter({
      title: '光速云套餐价格详解：极速版、量子版、99元年付及147永久套餐｜机场O',
      shortTitle: '光速云套餐',
      description: '光速云完整七档套餐价格、折合月价、周期折扣与147元247GB一次性流量规则详析。',
      schemaType: 'WebPage',
      dataStatus: 'vendor_reported',
      statusLabel: '光速云 7 档完整价格',
      faq: [
        { q: '光速云哪些套餐不参与折扣，哪些有多周期折扣？', a: '资料明确标注轻量版（99元/年）与致敬斯诺克147永久套餐（147元/次）不打折；极速版与定制套餐资料记载支持半年9折、年付8折、两年75折与三年7折。' }
      ]
    })}

# 光速云完整七档套餐价格与成本核算

> **Answer-First 结论**：光速云完整档案共包含 5 档月付（25/34/68/138/680 元）、1 档年付（99 元/年，每月 69GB，折合 8.25 元/月）与 1 档一次性包（147 元/247GB 总流量）。

<GuangsuyunFlagshipPlans />

## 完整七档价格明细表

<PricingTable brand-id="guangsuyun" :hide-brand-filter="true" />

## 常见问题解答（FAQ）

### 光速云哪些套餐不参与折扣，哪些有多周期折扣？

资料明确标注轻量版（99元/年）与致敬斯诺克147永久套餐（147元/次）不打折；极速版与定制套餐资料记载支持半年9折、年付8折、两年75折与三年7折。
`
  );

  await writeDoc(
    'pricing/roxi/index.md',
    `${makeFrontmatter({
      title: 'Roxi套餐价格：VIP、SVIP 六档与免费 5Mbps 套餐权益｜机场O',
      shortTitle: 'Roxi 套餐',
      description: 'Roxi 完整套餐资料：VIP（18.75/51/180元）、SVIP（37.50/95.62/360元）及免费套餐5Mbps限速与设备数比较。',
      schemaType: 'WebPage',
      dataStatus: 'vendor_reported',
      statusLabel: 'Roxi 套餐档案',
      faq: [
        { q: 'Roxi VIP 与 SVIP 年付的原价是多少？', a: '购买页面仅标注年付 7 折与首省 ¥45（VIP 年付 ¥180）及首省 ¥90（SVIP 年付 ¥360），未完整展示划线原价，故本站不自行推算。' }
      ]
    })}

# Roxi VIP / SVIP 六档套餐与免费套餐权益解析

> **Answer-First 结论**：Roxi 付费档提供 VIP（300GB/月，3 台设备，优惠 ¥18.75/月起）与 SVIP（800GB/月，5 台设备，优惠 ¥37.50/月起），另有 1 台设备、限速 5Mbps、每日限额的免费套餐；指定注册链接为 [roxi123.us/leon](https://www.roxi123.us/leon)，邀请码 \`leon\`。

<PricingTable brand-id="roxi" :hide-brand-filter="true" />

<AffiliateCta
  brand-name="Roxi"
  affiliate-url="https://www.roxi123.us/leon"
  :coupons="[{ code: 'leon', kind: 'invite_code', kindLabel: '注册邀请码', note: '邀请码 leon 仅作注册归因与官方活动邀请福利，不等同于折扣优惠码。' }]"
  offer-path="/offers/roxi/"
  review-path="/reviews/roxi/"
/>

## 常见问题解答（FAQ）

### Roxi VIP 与 SVIP 年付的原价是多少？

购买页面仅标注年付 7 折与首省 ¥45（VIP 年付 ¥180）及首省 ¥90（SVIP 年付 ¥360），未完整展示划线原价，故本站不自行推算。
`
  );

  await writeDoc(
    'observatory/guangsuyun/index.md',
    `${makeFrontmatter({
      title: '光速云历史测速与三网实测证据报告｜机场O O-Scope',
      shortTitle: '光速云性能观察',
      description: '汇集光速云 2026-08-11 截图、2026-08-19 电信/移动/联通三网测速及 70 节点 VLESS/AnyTLS 解锁实测，并与 2026-10-19 历史文本对比。',
      schemaType: 'TechArticle',
      dataStatus: 'measured',
      statusLabel: 'O-Scope · 6 张实测截图'
    })}

# 光速云历史测速与三网实测证据报告

> **Answer-First 结论**：本站为光速云共保留 **6 张实测截图**（2026-08-11 午后 SS 测速 1 张；2026-08-19 长沙电信/广西移动/河北联通 2Gbps 6 线程 SS 测速解锁 3 张；2026-08-19 珠海联通 9Gbps 单线程 70 节点 VLESS/AnyTLS 测速与解锁 2 张），另有 2026-10-19 非晚高峰文字历史记录。所有截图均保留原始时间戳与低速/异常样本，不代表长期实时监控。

<OScopeReport brand-id="guangsuyun" :limit="6" />

## 相关光速云深度研究

- [光速云万字旗舰评测](/reviews/guangsuyun/)
- [光速云七档套餐详解](/pricing/guangsuyun/)
- [光速云 vs Roxi 对比](/compare/guangsuyun-vs-roxi/)
`
  );

  console.log('Generated all 34 brand reviews, 34 brand archives, 34 offer pages, and specialized Guangsuyun/Roxi pages.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
