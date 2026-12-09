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
  schemaType = 'TechArticle',
  dataStatus = 'editorial',
  statusLabel = '百科与指南',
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

// All 60 Knowledge Matrix Topics (§18 A/B/C/D)
const KNOWLEDGE_60 = [
  // A. Global Nodes & Regions (15)
  ['what-is-airport-node', '全球节点', '机场节点是什么？代理服务器命名与路由基础', '机场节点是服务商在订阅列表中提供的跨境网络出口入口条目，由接入网关、跨境传输通道与海外落地服务器组合而成。'],
  ['node-region-vs-server-location', '全球节点', '节点地区与实际服务器位置有什么区别？', '节点命名属于服务商前端展示标签，而实际物理机房所在国与第三方 IP 库识别归属地可能因广播 IP 或中转而出现不一致。'],
  ['hong-kong-node-features', '全球节点', '香港节点有哪些网络特点与使用局限？', '华南接入物理延迟最低（常见 20ms–45ms），带宽充足且解锁港区流媒体，但网页端 AI（OpenAI/Gemini）风控往往较严格。'],
  ['japan-node-features', '全球节点', '日本节点有哪些网络特点与 AI 兼容性？', '日本为东亚大容量国际枢纽，实测吞吐稳健且多数支持 OpenAI 网页解锁，延迟介于港台与新加坡之间。'],
  ['singapore-node-features', '全球节点', '新加坡节点有哪些网络特点与送中风险？', '新加坡在东南亚互联与 Gemini 解锁表现突出，但部分机房段 IP 在测试中容易触发 YouTube“送中(CN)”。'],
  ['united-states-node-features', '全球节点', '美国节点有哪些网络特点与跨洋物理边界？', '跨太平洋光纤物理距离决定美西延迟下限约 120ms+，虽不适合超低延迟交互，却是美区流媒体与本土 AI 服务的刚需落地。'],
  ['taiwan-node-understanding', '全球节点', '台湾节点的网络资料与归属识别如何理解？', '台湾节点延迟较低且常用于繁体流媒体与巴哈姆特动画疯，但需注意部分节点在第三方库中可能发生地区漂移。'],
  ['south-korea-node-conditions', '全球节点', '韩国节点的网络条件与北方运营商匹配度', '韩国紧邻中国华北与华东，在部分联通或电信路径中延迟表现较好，但并非所有品牌均将其列为标配常驻区域。'],
  ['malaysia-node-knowledge', '全球节点', '马来西亚节点知识：哪些品牌资料覆盖与 AI 表现？', '目前光速云与快狸档案明确覆盖马来西亚，实测截图显示马来西亚节点虽速度中等但对 Gemini 与 OpenAI 兼容性较好。'],
  ['asia-vs-eu-us-distance', '全球节点', '亚洲与欧美节点的物理距离及丢包差异', '光纤传输速度约为真空光速的三分之二，跨洲长链路跳数越多，遇到公网拥塞与重传的概率和 RTT 波动也就越大。'],
  ['are-more-nodes-better', '全球节点', '机场节点数量越多就越好吗？', '并非如此。少数高带宽冗余、低超售比的专线节点体验往往远胜于数十个高负载拥堵的公网共享节点。'],
  ['why-same-region-different-latency', '全球节点', '为什么相同地区的节点延迟差异巨大？', '同一标称“香港”节点可能分别采用深港 IEPL 专线、广港公网中转或经日美绕路回程，上游路径差异直接拉开数十至上百毫秒。'],
  ['how-to-read-region-coverage', '全球节点', '如何正确理解机场品牌的地区覆盖声明？', '必须区分套餐全覆盖与旗舰套餐限定覆盖，并将“未披露地区列表”记为未知，不与“明确不支持”混淆。'],
  ['how-to-compare-multi-brand-regions', '全球节点', '如何横向比较多个机场的地区资料？', '利用机场O 的 O-Atlas 覆盖矩阵对比已实测地区、品牌资料记载地区与缺失字段，不可轻信笼统的“全球百国”宣传。'],
  ['why-node-name-differs-from-ip', '全球节点', '节点名称为什么可能与 IP 识别地区不同？', '当服务商购买他国机构广播过来的 IP 段或采用跨区隧道落地时，GeoIP 库尚未刷新即会出现名称与识别归属不符。'],

  // B. Routes & Protocols (15)
  ['what-is-iepl', '线路协议', 'IEPL 专线是什么？国际以太网专线科普', 'IEPL 是基于二层以太网封装的跨境专用通道，隔离公网国际出口拥塞与特征干扰，是当前中高端机场核心传输方式。'],
  ['what-is-iplc', '线路协议', 'IPLC 专线是什么？点对点跨境通道原理', 'IPLC 是国际私用出租线路，强调点对点物理或逻辑隔离专线，具备优异的低抖动特性与较高的建设成本。'],
  ['iepl-vs-iplc-difference', '线路协议', 'IEPL 与 IPLC 的核心区别与共同点', '两者均用于绕开公网拥塞；IPLC 偏重传统物理/SDH 专线形态，IEPL 依托以太网灵活切分带宽且更容易多点扩展。'],
  ['what-is-bgp', '线路协议', 'BGP 是什么？国内多线入口动态路由原理解析', 'BGP（边界网关协议）让服务器同时接入电信、联通、移动等多家骨干网并动态选路，解决三网跨网访问入口慢的问题。'],
  ['relay-vs-direct-difference', '线路协议', '网络中转与直连有什么实质差异？', '直连由本地宽带直接跨海连向海外服务器，晚高峰易丢包；中转则经由国内高带宽入口节点优化转发，连接成功率明显更高。'],
  ['entry-vs-exit-difference', '线路协议', '网络入口与落地出口的区别是什么？', '入口决定国内哪家运营商连接顺畅、延迟低；落地出口决定目标网站（如 ChatGPT/Netflix）认为你来自哪个国家与 IP 类型。'],
  ['what-is-network-routing', '线路协议', '网络路由是什么？去程与回程路径分析', '路由指数据包从起点经过哪些自治系统（ASN）跳数抵达终点并返回；去程走专线而回程绕公网仍会导致延迟偏高。'],
  ['what-is-three-network-optimization', '线路协议', '三网优化是什么？为何常见 Gomami/DMIT/NEBURST 标注', '指针对电信、联通、移动分别接入高品质跨境或精品回程线路（例如光速云资料记载的三网精品线路合作方）。'],
  ['what-is-vless', '线路协议', 'VLESS 协议是什么？轻量化与 Reality 演进', 'VLESS 是 Xray 生态中去掉多余加密头部开销的轻量传输协议，配合 TLS/Vision 或 Reality 可兼顾高性能与低识别率。'],
  ['what-is-trojan', '线路协议', 'Trojan 协议是什么？HTTPS 伪装机制', 'Trojan 将代理连接伪装为标准 TLS/HTTPS 443 端口流量，在 Shadowrocket、Clash 等全平台客户端上兼容性极佳。'],
  ['what-is-shadowsocks', '线路协议', 'Shadowsocks 是什么？AEAD 与现行兼容性', 'Shadowsocks 是历史最悠久、算法精简的轻量代理协议，在软路由、测速脚本与全平台端中支持率最高。'],
  ['what-is-hysteria2', '线路协议', 'Hysteria 2 是什么？基于 QUIC 的弱网协议', 'Hysteria 2 依托 UDP/QUIC 与自主拥塞控制算法抵抗高丢包弱网，但若当地运营商对 UDP 限速则可能触发降速或断流。'],
  ['mihomo-vs-sing-box', '线路协议', 'Mihomo 与 sing-box 内核有什么区别？', 'Mihomo 延续 Clash Meta 规则配置生态，上手教程最丰富；sing-box 内存效率高且采用现代统一 JSON 架构，适合全平台原生配置。'],
  ['protocol-vs-route-relationship', '线路协议', '网络协议与传输线路是什么关系？', '协议是数据包如何“打包伪装”，线路是包裹走“高速公路还是普通公路”；再好的协议跑在拥堵直连线路上依然会卡顿。'],
  ['core-vs-subscription-format', '线路协议', '客户端内核与订阅格式不兼容怎么回事？', 'Clash YAML 订阅专供 Mihomo 内核解析，sing-box JSON 或 V2Ray Base64 则服务于对应核心，强行跨格式导入会报错。'],

  // C. IP & Performance (15)
  ['what-is-native-ip', 'IP与性能', '原生 IP 是什么？对流媒体解锁有何影响', '原生 IP 的注册归属国与实际服务器所在国一致，相比跨区广播 IP 更稳定匹配当地 Netflix/Disney+ 片库。'],
  ['what-is-residential-ip', 'IP与性能', '住宅 IP 是什么？家宽 ISP 属性真实含义', '住宅 IP 指被识别为普通家庭宽带运营商（ISP）分配的地址段，在电商、社媒与 AI 风控中往往享有更低误杀率。'],
  ['what-is-dedicated-ip', 'IP与性能', '独享 IP 是什么？什么时候才真正需要独享', '仅单用户独家使用的出口 IP，能彻底隔绝他人滥用引发的连带封控，主要面向跨境电商店铺与定制级企业需求。'],
  ['what-is-shared-ip', 'IP与性能', '共享 IP 是什么？常见并发风控如何规避', '普通订阅套餐多用户共用出口池以摊薄成本；若遇 Google 验证码频繁弹出，切换至冷门地区或低并发节点通常即可缓解。'],
  ['residential-vs-datacenter-ip', 'IP与性能', '住宅 IP 与机房 IP 有什么核心区别？', '机房 IP 带宽大、稳定便宜但风控分偏高；住宅 IP 仿真度高但带宽成本昂贵，部分平价套餐所谓“家宽”仍需独立核验。'],
  ['what-is-network-latency', 'IP与性能', '网络延迟（Ping / TLS RTT / HTTPS）有什么区别？', 'Ping/TLS RTT 衡量单次握手或往返耗时，HTTPS 延迟反映完整网页请求体感，因此同一节点的 HTTPS 延迟明显高于 RTT。'],
  ['bandwidth-vs-download-speed', 'IP与性能', '标称带宽与实际下载速度为什么不一致？', '标称端口（如 2.5Gbps）为整台节点共享池峰值，实际个人单线程下载受本地宽带、协议损耗与拥塞限制。'],
  ['mbps-vs-mbs-difference', 'IP与性能', 'Mbps 与 MB/s 怎么换算？别再看错 8 倍单位', '1 字节（Byte）= 8 比特（bit），因此 100Mbps 宽带理论满速是 12.5 MB/s；测速图常见“MB”实指 MB/s。'],
  ['what-is-network-jitter', 'IP与性能', '网络抖动（Jitter）是什么？为什么影响通话和游戏', '抖动指连续数据包到达时间间隔的波动方差；平均延迟虽低但抖动剧烈时，语音会议与 SSH 终端仍会频繁卡死。'],
  ['what-is-packet-loss', 'IP与性能', '丢包率是什么？1% 丢包对 TCP 的真实破坏力', '丢包率即传输途中遗失的数据包占比；哪怕仅 2%–5% 丢包都会触发 TCP 拥塞窗口剧烈缩减，导致视频掉画质。'],
  ['why-fast-not-always-stable', 'IP与性能', '为什么跑分高速的网络不一定日常稳定？', '多线程峰值跑分反映的是瞬间吞吐上限，而日常打开网页与长连接 SSH 更依赖低抖动、0 丢包与跨运营商稳态。'],
  ['why-close-distance-high-latency', 'IP与性能', '为什么物理距离很近仍可能出现高延迟？', '跨境回程绕路、省际互联拥塞、入口设备过载排队以及 TLS 多次往返握手，都会让邻近地区延迟成倍放大。'],
  ['how-to-read-speedtest-charts', 'IP与性能', '如何科学阅读机场测速图而不被误导？', '看测速图必查四要素：测试日期与时段（是否晚高峰）、测试后端与运营商、线程数（单线程 vs 32线程）以及是否藏匿 0B 失败节点。'],
  ['why-single-speedtest-not-stability', 'IP与性能', '单次测速为什么不能代表长期稳定性？', '单张测速截图只是某一分钟的切片快照，无法反映服务商数月后的线路更替、高峰期超售或节假日国际路由波动。'],
  ['how-to-judge-comparable-metrics', 'IP与性能', '如何判断两份网络测速数据是否具备可比性？', '必须确保测试工具（如同为 MAI-TEST-BOT）、后端运营商带宽、线程数、协议类型与测试时间窗口高度一致方可横向对照。'],

  // D. Consumer & Usage (15)
  ['what-is-airport-proxy', '消费与使用', '机场代理是什么？从订阅链接到分流原理', '“机场”是中文用户对提供多节点代理订阅（早期以 SS/SSR 纸飞机图标得名）服务的俗称，通过加密协议与客户端分流国内外流量。'],
  ['airport-vs-vpn', '消费与使用', '机场与传统 VPN 有什么核心区别？', '传统 VPN 偏重全局虚拟专网隧道；机场代理则主打按域名/IP 规则精准分流（国内直连、海外走代理），速度与灵活度通常更优。'],
  ['how-to-choose-airport', '消费与使用', '新手如何一步步选择适合自己的机场服务？', '遵循“客户端政策 → 目标地区与线路 → 真实价格与流量重置周期 → 实测证据核验 → 先月付小额试错”五步流程。'],
  ['monthly-vs-yearly-plans', '消费与使用', '月付套餐与年付套餐该如何权衡？', '月付试错成本低、随时可更换；年付折合月价更低但锁定资金一年，建议用单月实测确认当地宽带流畅后再转年付。'],
  ['what-is-one-time-traffic-plan', '消费与使用', '一次性流量套餐是什么？适合哪类用户', '一次性买断固定总流量池（如光速云 147 元 247GB），无每月 1 日清零机制，最适合低频出差或作为主力机场的备用订阅。'],
  ['unlimited-time-vs-unlimited-traffic', '消费与使用', '“不限时流量”与“无限流量”的文字陷阱区分', '“不限时”只代表没有到期清零时间限制，总流量用完即止；“无限流量”则往往附带严格限速或公平使用封顶。'],
  ['how-traffic-multiplier-works', '消费与使用', '机场流量倍率如何计算？实际扣除公式解析', '实际扣除额度 = 实际下载/上传流量 × 节点标注倍率；选购前务必核实热门专线节点是否为 1x 倍率，避免被 2x/3x 加速消耗。'],
  ['multi-device-vs-concurrent-limit', '消费与使用', '多设备使用与“同时在线设备数”限制有何区别？', '大部分服务统计的是“同一时刻活跃 IP 或设备并发数”，而非历史安装过的设备总数；但部分品牌在路由共享时需计入网关配额。'],
  ['how-to-calculate-yearly-monthly-eq', '消费与使用', '年付折合月价如何正确计算（附 99 元案例）？', '折合月价 = 年付实付总金额 ÷ 12 个月（如 99 元/年 = 8.25 元/月），但下单时须一次性支付全年总价。'],
  ['ai-office-network-checklist', '消费与使用', 'AI 办公网络需要关注哪四项核心指标？', '依次核对：出口地区是否位于支持列表、IP 是否触发“仅APP”或频繁验证、客户端是否开启 TUN 接管命令行、长期不断流稳定性。'],
  ['video-traffic-estimation', '消费与使用', '视频流媒体每月流量消耗如何科学估算？', '按 1080P 约 2GB/小时、4K 约 8.5GB/小时计算；若每天看 2 小时 4K 视频，每月仅视频一项就需 500GB 左右额度。'],
  ['node-timeout-common-causes', '消费与使用', '节点显示超时（Timeout）的五大常见原因', '本机系统时钟误差超过 90 秒、订阅长期未更新导致节点 IP 变更、本地 DNS 污染、代理软件规则冲突或运营商局部阻断。'],
  ['subscription-update-failed-causes', '消费与使用', '订阅更新失败常见原因与排查思路', '先检查是否开启了系统代理导致拉取自身死循环、确认机场是否支持第三方订阅，再尝试更换网络环境或开启代理后更新订阅。'],
  ['what-if-airport-website-unreachable', '消费与使用', '机场官网打不开意味着什么？如何冷静区分', '官网无法访问可能是域名被污染、CDN 故障或更换发布页，不能仅凭单次打不开直接认定品牌跑路，应先通过已导入节点与官方渠道核实。'],
  ['long-term-subscription-risk', '消费与使用', '长期订阅（年付/多年付）有哪些潜在消费风险？', '面临服务商线路调整降级、域名失联及资金不可退回的沉没成本风险，切勿把一次性大额预付当作无风险理财。']
];

async function run() {
  const platforms = (await readJson('platforms.json')).items;
  const clients = (await readJson('clients.json')).items;
  const evidence = (await readJson('evidence.json')).items;
  const brands = (await readJson('brands.json')).items;
  const facts = (await readJson('facts.json')).items;
  const risks = (await readJson('risk-events.json')).items;
  const updates = (await readJson('editorial-updates.json')).items;
  const conflicts = (await readJson('data-conflicts.json')).conflicts;

  // =========================================================================
  // 1. /clients/ Pillar + 6 OS Pages + 24 Client Pages
  // =========================================================================
  await writeDoc(
    'clients/index.md',
    `${makeFrontmatter({
      title: '机场客户端大全：Clash、Shadowrocket及网络使用教程｜机场O',
      shortTitle: '客户端与教程',
      description: '全面覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 六大平台 24 款主流客户端，包含官方渠道、内核对比与安全维护警示。',
      schemaType: 'CollectionPage',
      dataStatus: 'verified',
      statusLabel: '六大平台客户端百科',
      faq: [
        { q: '第三方开源客户端与机场自研专属客户端有什么区别？', a: '第三方通用客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）支持导入多家兼容机场订阅并自定义分流规则；专属客户端则下载登录即用、免配规则，但无法在软路由等开源工具中使用。' },
        { q: '下载代理客户端时有哪些关键安全注意事项？', a: '务必通过官方 GitHub Release 或官方认可的 App Store 页面获取，警惕第三方仿冒商店包（例如 NekoBox 官方特别警告切勿使用第三方控制的 Google Play 版本）。' }
      ]
    })}

# 机场客户端大全：Clash、Shadowrocket及网络使用教程

> **Answer-First 核心导读**：代理软件本身不提供网络流量，而是负责解析机场订阅并按规则转发数据包。机场O 依据真实 GitHub 项目与 App Store 资料，完整梳理 **Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt** 六大平台共 **24 款主流客户端**，并显式标明系统架构要求、商店收费状况及项目维护安全警示。

## 一、按操作系统进入平台指南

<div class="orbit-grid-3">
${platforms
  .map(
    (p) =>
      `  <div class="orbit-card"><h3 style="margin:0 0 6px"><a href="/clients/${p.slug}/">${p.name} 客户端</a></h3><p style="margin:0;font-size:13px">${p.summary}</p></div>`
  )
  .join('\n')}
</div>

## 二、24 款客户端全库速览

| 客户端 | 适用系统 | 代理内核 | 官方渠道与收费 | 维护状态与警示 |
|---|---|---|---|---|
${clients
  .map(
    (c) =>
      `| [${c.name}](/clients/${c.slug}/) | ${c.platforms.join(' / ')} | ${c.core} | ${c.channel}（${c.price}） | ${c.warning || c.maintenanceStatus} |`
  )
  .join('\n')}

## 三、常见问题解答（FAQ）

### 第三方开源客户端与机场自研专属客户端有什么区别？

第三方通用客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）支持导入多家兼容机场订阅并自定义分流规则；专属客户端则下载登录即用、免配规则，但无法在软路由等开源工具中使用。

### 下载代理客户端时有哪些关键安全注意事项？

务必通过官方 GitHub Release 或官方认可的 App Store 页面获取，警惕第三方仿冒商店包（例如 NekoBox 官方特别警告切勿使用第三方控制的 Google Play 版本）。
`
  );

  for (const p of platforms) {
    const platClients = clients.filter((c) => c.platforms.includes(p.id));
    await writeDoc(
      `clients/${p.slug}/index.md`,
      `${makeFrontmatter({
        title: `${p.name} 机场代理客户端推荐与安装指南｜机场O`,
        shortTitle: `${p.name}客户端`,
        description: `${p.name} 平台适用代理客户端清单：${platClients.map((c) => c.name).join('、')}，包含系统架构与安装边界提示。`,
        schemaType: 'CollectionPage',
        dataStatus: 'verified',
        statusLabel: `${p.name} 客户端指南`
      })}

# ${p.name} 机场代理客户端与使用指南

> **平台定位说明**：${p.summary}

## 适用本系统的客户端列表（共 ${platClients.length} 款）

| 客户端名称 | 核心引擎 | 支持协议 | 下载渠道与定价 | 重要提示 |
|---|---|---|---|---|
${platClients
  .map(
    (c) =>
      `| [${c.name}](/clients/${c.slug}/) | ${c.core} | ${c.protocols.join(' / ')} | ${c.channel} · ${c.price} | ${c.warning || c.maintenanceStatus} |`
  )
  .join('\n')}

## 基础订阅导入通用步骤

1. 在已选购支持第三方订阅的机场后台（可先用 [O-Compare 客户端兼容性查询](/tools/) 核实）复制对应格式订阅链接。
2. 打开已安装的客户端（如适用 Mihomo 内核请优先选择 Clash 订阅格式），在“配置/订阅”页粘贴链接并更新。
3. 核对本机系统时间是否自动同步，开启系统代理或 TUN 虚拟网卡模式后测试目标海外站点连通性。
`
    );
  }

  for (const c of clients) {
    const compatBrands = brands.filter(
      (b) => b.supportsClash === 'vendor_reported' || b.supportsClash === 'conditional'
    );
    const faqList = [
      {
        q: `${c.name} 使用什么网络内核，支持哪些协议？`,
        a: `${c.name} 基于 ${c.core} 内核，记录支持 ${c.protocols.join('、')} 等协议，可通过 ${c.channel} 获取（${c.price}）。`
      }
    ];
    await writeDoc(
      `clients/${c.slug}/index.md`,
      `${makeFrontmatter({
        title: `${c.name} 下载安装与订阅配置教程｜机场O`,
        shortTitle: c.name,
        description: `${c.name}（${c.core}）客户端档案：支持 ${c.platforms.join('/')}，协议 ${c.protocols.join('/')}，官方渠道 ${c.channel} 与常见故障排查。`,
        schemaType: 'TechArticle',
        dataStatus: 'verified',
        statusLabel: `${c.core} · ${c.maintenanceStatus}`,
        faq: faqList
      })}

# ${c.name} 客户端档案与使用指南

> **Answer-First 简介**：${c.summary}（支持平台：${c.platforms.join('、')}；内核：${c.core}；获取渠道：${c.channel}；价格政策：${c.price}）。

${c.warning ? `> **重要安全与维护提醒**：${c.warning}\n` : ''}

## 一、软件技术参数表

| 属性 | 核实档案内容 |
|---|---|
| **官方名称与别名** | ${c.name}${c.aliases.length > 0 ? `（${c.aliases.join(' / ')}）` : ''} |
| **支持操作系统** | ${c.platforms.join('、')} |
| **底层代理内核** | ${c.core} |
| **支持协议** | ${c.protocols.join('、')} |
| **官方获取与价格** | ${c.channel} · ${c.price} |
| **维护状态** | ${c.maintenanceStatus} |

## 二、基础导入与使用步骤（文字实操）

1. 核对设备系统架构（如 macOS 区分 Intel 与 Apple Silicon、Linux 区分 DEB/RPM/AppImage、OpenWrt 核对固件版本及内核依赖）。
2. 从官方发布源下载并安装 ${c.name}，切勿下载第三方来历不明的修改包。
3. 复制支持第三方导入的机场订阅地址（例如 ${compatBrands.slice(0, 4).map((b) => `[${b.name}](/reviews/${b.slug}/)`).join('、')} 等；注意专属客户端品牌如隐形人、飞猫云不支持导出）。
4. 更新订阅配置后开启规则模式（Rule），若桌面终端或 AI 工具未走代理请启用 TUN 模式并检查节点延迟。

## 三、常见问题解答（FAQ）

### ${faqList[0].q}

${faqList[0].a}

## 四、关联排障与兼容查询

- [订阅更新失败排查](/help/subscription-failed/) · [节点超时排查](/help/node-timeout/) · [客户端兼容性交互查询](/tools/)
`
    );
  }

  // =========================================================================
  // 2. /observatory/ Pillar + 12 Subpages
  // =========================================================================
  const obsSubpages = [
    ['performance', '历史测速资料汇总（24 张截图全览）', '集中呈现 2026-07-18/19、2026-08-11 与 2026-08-19 共 24 张原始测速与流媒体解锁截图。'],
    ['peak-hours', '晚高峰网络观察：为什么 20:00–23:00 测试口径最关键', '解释晚间公网国际出口拥塞曲线特征，对照白天 14:32 与凌晨 01:48 测速样本的适用局限。'],
    ['latency', '地区延迟研究：TLS RTT 与 HTTPS 体感延迟对照', '分析同一品牌在电信、移动、联通环境下 TLS RTT 与 HTTPS 延迟差异及物理距离制约。'],
    ['throughput', '下载速度与并发线程研究（单线程 vs 32线程）', '剖析 6 线程 2Gbps 与单线程/32线程 9Gbps 不同测试后端测得 MB/s 结果的可比性边界。'],
    ['jitter-packet-loss', '抖动与丢包知识：隐性卡顿的技术溯源', '讲解抖动方差与重传对实时视频会议、SSH 终端与云端代码补全的影响。'],
    ['ai-availability', 'AI 平台可用性资料与“仅限 APP”观察', '系统汇总光速云 2026-08-19 OpenAI/Gemini 实测结果与其余品牌资料声明边界。'],
    ['streaming-availability', '流媒体可用性资料与“送中(CN)”观察', '展示无忧链接御三家与光速云 70 节点流媒体解锁截图中的跨区识别及送中记录。'],
    ['brand-status', '34 家品牌运营档案与历史状态清单', '区分现行资料收录品牌与 4 家 2026-08-09 历史品牌档案（灵动云、浪网、边缘节点、宇宙云）。'],
    ['price-changes', '套餐价格变化与旧摘要差异记录', '完整追溯微风网络、隐形人、灵猫网络、U1S1 与 Firefly 的历史价格变更记录。'],
    ['risk-intel', '网络风险情报与消费避坑指引', '汇总客户端仿冒包警告、历史档案误购防范与多年期高折扣资金沉没风险。'],
    ['methodology', 'O-Scope 测试方法与五级数据口径规范', '说明实测截图、历史记录、品牌资料、用户反馈与待核实数据的严格隔离机制。'],
    ['reports', '机场O 原创网络专题观察报告索引', '汇总光速云三网对比、Roxi 资料边界与 2026-08-11 16 品牌批次实测说明。']
  ];

  await writeDoc(
    'observatory/index.md',
    `${makeFrontmatter({
      title: '机场网络观察：历史测速、性能研究及事实证据｜机场O O-Scope',
      shortTitle: 'O-Scope 网络观察',
      description: 'O-Scope 网络可观测性中心：汇集 24 张真实测速与流媒体/AI解锁截图、80 条历史文本记录与严谨的口径边界说明，绝不伪造实时状态灯。',
      schemaType: 'CollectionPage',
      dataStatus: 'measured',
      statusLabel: 'O-Scope 历史研究报告',
      faq: [
        { q: 'O-Scope 展示的测速数据是实时监控吗？', a: '不是。本站明确声明当前未部署全天候实时监控探针，所有数据均严格标明为「历史实测截图」或「2026-10-19 非晚高峰历史文本记录」，绝不生成随机在线率曲线。' }
      ]
    })}

# 机场网络观察：历史测速、性能研究及事实证据

> **Answer-First 核心原则**：O-Scope 以客观、可追溯的原始截图与结构化记录为基础，坚决杜绝将不同时间、不同后端带宽、不同协议的测速结果揉成一张误导性的“全站速度排行榜”。

<OScopeReport :limit="8" />

## O-Scope 专题观察子目录

<div class="orbit-grid-3">
${obsSubpages
  .map(
    ([slug, title, desc]) =>
      `  <div class="orbit-card"><h3 style="margin:0 0 6px;font-size:15px"><a href="/observatory/${slug}/">${title}</a></h3><p style="margin:0;font-size:13px">${desc}</p></div>`
  )
  .join('\n')}
</div>

- 重点品牌专题：[光速云三网与 VLESS 实测报告](/observatory/guangsuyun/) · [24 张实测证据中心](/evidence/)

## 常见问题解答（FAQ）

### O-Scope 展示的测速数据是实时监控吗？

不是。本站明确声明当前未部署全天候实时监控探针，所有数据均严格标明为「历史实测截图」或「2026-10-19 非晚高峰历史文本记录」，绝不生成随机在线率曲线。
`
  );

  for (const [slug, title, desc] of obsSubpages) {
    await writeDoc(
      `observatory/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O O-Scope`,
        shortTitle: title.split('：')[0],
        description: desc,
        schemaType: 'TechArticle',
        dataStatus: 'measured',
        statusLabel: 'O-Scope 观察子专题'
      })}

# ${title}

> **O-Scope 观察要点**：${desc}

<OScopeReport :limit="4" />

## 口径边界与相关证据

- 查看完整截图清单与 SHA-256 校验：[24 张实测证据中心](/evidence/)
- 查看 34 家品牌档案：[机场大全](/brands/) · [光速云专项观察](/observatory/guangsuyun/)
`
    );
  }

  // =========================================================================
  // 3. /compare/ Hub + 6 Comparison Pages
  // =========================================================================
  const comparePages = [
    ['regions', '机场地区节点对比：香港 vs 日本 vs 新加坡 vs 美国 vs 台湾', '从物理传输延迟下限、运营商优化、OpenAI/Gemini 解锁表现与 YouTube 送中风险四大维度横向对比五大高频节点地区。'],
    ['guangsuyun-vs-twilight', '光速云 vs 暮光加速：IEPL 双端全能与 BGP 多设备对比', '对比两者入门价格（99元/年 vs 109元/年）、线路架构（IEPL/VLESS vs BGP）、第三方 Clash 支持政策及实测截图完整度。'],
    ['guangsuyun-vs-flycat', '光速云 vs 飞猫云：双客户端支持与专属免配置端对比', '对比光速云（99元/年·69GB，支持 Clash 与自研端，6张截图）与飞猫云（84元/年·50GB，专属端免配订阅，1张截图）。'],
    ['guangsuyun-vs-roxi', '光速云 vs Roxi：老牌完整证据链与 2026 分级新秀对比', '对比光速云 7 档透明套餐、6 张三网实测图及 12 地区披露与 Roxi VIP/SVIP 高流量首购优惠、5Mbps 免费档及多链支付特性。'],
    ['jilianyun-vs-guangnianti', '极连云 vs 光年梯：同价 18 元月付 IEPL 档客观对照', '同为 18 元月付 IEPL 专线与双客户端支持档位，比较极连云（100GB/月，2024运营）与光年梯（110GB/月，VLESS，2025运营）已知差异。'],
    ['iepl-brands', 'IEPL / IPLC 专线机场资料横向对比专页', '集中梳理所有在档案中标注 IEPL 或 IPLC 线路的品牌，对比其协议披露、客户端政策及实测截图覆盖状况。']
  ];

  await writeDoc(
    'compare/index.md',
    `${makeFrontmatter({
      title: '机场品牌与地区横向比较中心｜机场O',
      shortTitle: '横向比较中心',
      description: '机场O 横向对比专题中心：涵盖地区节点区别、光速云对比暮光/飞猫/Roxi、同价位 18 元档对照及专线品牌横向比较。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: 'O-Compare 横向专题'
    })}

# 机场品牌与地区横向比较中心

> **Answer-First 导读**：比较两家机场或两个地区时，必须在同一计费周期、同一流量重置规则与同一测试口径下对照，并把「缺失未披露字段」单独列示。您可以直接浏览下方精选对比研究，或点击进入 [12 合 1 O-Compare 交互比较工具](/tools/) 自由点选任意 2–4 家品牌。

<div class="orbit-grid-2">
${comparePages
  .map(
    ([slug, title, desc]) =>
      `  <div class="orbit-card"><h3 style="margin:0 0 6px"><a href="/compare/${slug}/">${title}</a></h3><p style="margin:0;font-size:13.5px">${desc}</p></div>`
  )
  .join('\n')}
</div>
`
  );

  for (const [slug, title, desc] of comparePages) {
    await writeDoc(
      `compare/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O`,
        shortTitle: title.split('：')[0],
        description: desc,
        schemaType: 'Article',
        dataStatus: 'editorial',
        statusLabel: '横向专题对比'
      })}

# ${title}

> **Answer-First 核心结论**：${desc}

## 交互式事实对比工具（可直接切换品牌与维度）

<ToolsHub />

## 对比原则与下一步查阅

- 不以商业推荐顺位替代客观对比结论，不将未披露的节点或协议自动填补为“全部支持”。
- 如需查看完整单品牌评测，请访问 [34 家深度评测总览](/reviews/) 或 [232 条套餐价格数据库](/pricing/)。
`
    );
  }

  // =========================================================================
  // 4. /knowledge/ Pillar + ALL 60 Knowledge Matrix Topics (§18)
  // =========================================================================
  await writeDoc(
    'knowledge/index.md',
    `${makeFrontmatter({
      title: '网络知识百科：60 篇全球节点、线路协议与消费指南｜机场O',
      shortTitle: '60 篇网络知识库',
      description: '机场O 首批 60 篇原创网络知识矩阵：系统涵盖全球节点与地区、线路与协议、IP 与性能指标、消费与实际排障四大板块。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: '60 篇知识矩阵'
    })}

# 网络知识百科：60 篇全球节点、线路协议与消费指南

> **Answer-First 核心导读**：机场O 首批建成 **60 篇结构化原创知识专题**，每篇文章严格遵循「直接答案 → 概念定义 → 实际技术条件与边界 → 关联实体与下一步阅读 → FAQ」体系，不凑字数、不堆砌无效问答。

<div class="orbit-grid-2">
${KNOWLEDGE_60.map(
  ([slug, cat, title, ans]) =>
    `  <div class="orbit-card"><span class="orbit-badge orbit-badge-primary">${cat}</span><h3 style="margin:6px 0;font-size:15px"><a href="/knowledge/${slug}/">${title}</a></h3><p style="margin:0;font-size:13px">${ans}</p></div>`
).join('\n')}
</div>
`
  );

  for (const [slug, cat, title, ans] of KNOWLEDGE_60) {
    const fq = title.includes('？') ? title : `${title.split('：')[0]}的关键边界是什么？`;
    await writeDoc(
      `knowledge/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O 网络知识库`,
        shortTitle: title.split('？')[0].split('：')[0],
        description: ans,
        schemaType: 'TechArticle',
        dataStatus: 'editorial',
        statusLabel: `知识百科 · ${cat}`,
        faq: [{ q: fq, a: ans }]
      })}

# ${title}

> **Answer-First 核心答案**：${ans}

## 一、核心概念界定与网络背景

在跨境网络服务（俗称“机场代理”）的技术讨论中，普通消费者常因混淆网络传输层、路由策略层与应用协议层而做出错误决策。围绕「${title.split('：')[0]}」，机场O 结合 [O-Atlas 全球节点图谱](/regions/) 与 [O-Route 线路研究](/routes/) 将其边界归纳为以下三点：

1. **工程属性与营销术语分离**：任何宣传用语（如“企业级专线”“不限时永久”“原生家宽”）都必须对应到可核验的协议、账单重置周期或原始测试时间戳中。
2. **动态环境变量制约**：实际网络体感同时受本地宽带运营商（电信/联通/移动）、晚高峰拥塞时段与目标平台风控规则动态影响，不存在一成不变的静态结论。
3. **跨实体联动核查**：建议在确定选购前同步检索目标品牌的 [34 家品牌档案](/brands/) 与 [24 张实测证据中心](/evidence/)，确认资料完整性。

## 二、常见适用条件与使用限制

- 本知识条目属于通用网络技术与消费逻辑科普，不直接等价于某一特定品牌的实时运行状态保证。
- 如涉及带宽（Mbps/Gbps）与下载速度（MB/s）、流量倍率或折合月价计算，请使用 [O-Compare 12 项交互计算工具](/tools/) 直接代入具体数字核算。

## 三、常见问题解答（FAQ）

### ${fq}

${ans}

## 四、关联实体与推荐阅读

- [返回 60 篇网络知识总览](/knowledge/) · [O-Atlas 全球节点图谱](/regions/) · [O-Route 线路研究](/routes/) · [故障帮助中心](/help/)
`
    );
  }

  // =========================================================================
  // 5. /help/ Troubleshooting Hub + 6 Pages
  // =========================================================================
  const helpPages = [
    ['connection-failed', '机场连接不上怎么办？系统代理、TUN 与时间校验排障', '排查机场全部节点无法连接：核对本地系统时间误差、订阅是否过期、TUN 虚拟网卡权限及端口占用冲突。'],
    ['node-timeout', '节点超时（Timeout）原因分析与逐项修复步骤', '解析单个或成批节点显示超时的五大常见诱因，区分本地 DNS 污染、节点临时维护与协议校验失败。'],
    ['subscription-failed', '订阅导入或更新失败排查指南', '排查 Clash/Shadowrocket 订阅拉取超时、专属客户端不支持导出订阅及系统代理死循环问题。'],
    ['client-startup', '代理客户端无法启动或 TUN 网卡安装报错', '解决 Windows 权限不足、macOS 芯片架构错选（Intel vs Apple Silicon）及 OpenWrt 依赖缺失问题。'],
    ['dns-routing', '分流规则失效与 DNS 泄漏/送中基础排查', '解释为何国内外网站分流失效、YouTube 出现送中(CN)或访问本土网站绕行海外，提供规则核对建议。'],
    ['tun-mode', '什么时候必须开启 TUN 模式？桌面端命令行与游戏适配', '阐明系统代理与虚拟网卡 TUN 模式的接管层次差异，解决 Codex CLI、Git 与桌面客户端不走代理问题。']
  ];

  await writeDoc(
    'help/index.md',
    `${makeFrontmatter({
      title: '故障帮助与排障中心：连接不上、节点超时与订阅失败｜机场O',
      shortTitle: '故障帮助中心',
      description: '机场O 故障帮助中心：系统排查机场连接不上、节点超时、订阅导入失败、客户端启动报错与 TUN 模式配置问题。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: '排障帮助中心'
    })}

# 故障帮助与排障中心

> **Answer-First 排障原则**：遇到连接异常或订阅无法更新时，先按「本地时间 → 客户端权限与架构 → 订阅格式兼容性 → 备用节点/官网通道」顺序排查，切勿盲目认定服务商跑路或重装系统。

<div class="orbit-grid-2">
${helpPages
  .map(
    ([slug, title, desc]) =>
      `  <div class="orbit-card"><h3 style="margin:0 0 6px"><a href="/help/${slug}/">${title}</a></h3><p style="margin:0;font-size:13.5px">${desc}</p></div>`
  )
  .join('\n')}
</div>
`
  );

  for (const [slug, title, desc] of helpPages) {
    const fq = `${title.split('：')[0].split('？')[0]}第一步应该检查什么？`;
    await writeDoc(
      `help/${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O 故障帮助`,
        shortTitle: title.split('：')[0],
        description: desc,
        schemaType: 'TechArticle',
        dataStatus: 'editorial',
        statusLabel: '故障排障指南',
        faq: [{ q: fq, a: desc }]
      })}

# ${title}

> **Answer-First 排障摘要**：${desc}

## 标准排查流程（按成功率排序）

1. **检查系统时间自动同步**：VLESS、Trojan 与 TLS 握手对时间误差极度敏感，本地时间偏差超过 90 秒将大面积触发超时或认证失败。
2. **核实客户端与订阅格式匹配**：确认目标品牌是否支持第三方订阅（例如隐形人、飞猫云、SOGO 云等仅支持专属客户端），并确认 Clash YAML 未错填至仅支持 JSON 的工具中。
3. **关闭冲突软件与杀毒拦截**：避免同时开启两款代理工具、国产浏览器自带加速插件或老旧系统代理残留端口（如 7890 / 10809）。
4. **测试更换网络或联系官方工单**：切换手机热点交叉验证是否为当前宽带局域网阻断；长期依赖单订阅办公者建议留意 [备用机场方案](/recommend/backup/)。

## 常见问题解答（FAQ）

### ${fq}

${desc}
`
    );
  }

  // =========================================================================
  // 6. /tools/, /evidence/, /facts/, /intel/, and Credibility Center
  // =========================================================================
  await writeDoc(
    'tools/index.md',
    `${makeFrontmatter({
      title: 'O-Compare 消费决策工具中心：12项计算器与横向对比｜机场O',
      shortTitle: '消费决策工具',
      description: '机场O 12 项可运行消费决策工具：预算与折合月价、流量需求估算、单位流量成本、倍率计算、Mbps/MB/s 换算、地区覆盖与客户端兼容性查询。',
      schemaType: 'WebApplication',
      dataStatus: 'verified',
      statusLabel: '12 项交互消费工具'
    })}

# O-Compare 消费决策工具中心（12 合 1）

> **工具边界声明**：所有计算与比较均实时读取机场O 统一数据底座，严格区分「周期重置套餐」与「一次性总流量」，不改变首页及转达页任何固定套餐展示，亦不生成未经证据支持的推荐打分。

<ToolsHub />
`
  );

  await writeDoc(
    'evidence/index.md',
    `${makeFrontmatter({
      title: '实测证据中心：24 张原始测速与解锁截图归档｜机场O',
      shortTitle: '实测证据中心',
      description: '机场O 完整归档 24 张原始节点测速与流媒体/AI解锁截图，保留测试时间、测试工具、后端带宽、SHA-256 哈希及可信云日期待复核提示。',
      schemaType: 'Dataset',
      dataStatus: 'measured',
      statusLabel: '24 张实测截图证据'
    })}

# 实测证据中心：24 张原始测速与流媒体/AI 解锁截图

> **证据治理原则**：全部 24 张截图（含 16 张 2026-08-11 批次 PNG、3 张 7 月微风/无忧图、5 张 2026-08-19 光速云三网与 VLESS 图）均未裁切时间戳与数值，且保留全部 0B 节点与低速异常样本。

<EvidenceGallery :items='${JSON.stringify(evidence).replace(/'/g, '&#39;')}' />
`
  );

  await writeDoc(
    'facts/index.md',
    `${makeFrontmatter({
      title: '事实知识库与数据冲突审计台账｜机场O',
      shortTitle: '事实知识库',
      description: '机场O 事实记录与数据冲突处理日志，公开展示 Roxi 新链接规范、快狸 URL 修正、可信云日期待复核与非实测口径分离。',
      schemaType: 'Dataset',
      dataStatus: 'verified',
      statusLabel: '事实与冲突台账'
    })}

# 事实知识库与数据冲突审计台账

## 一、核心事实基线记录

| 主体 | 事实记录摘要 | 状态 | 核实日期 |
|---|---|---|---|
${facts.map((f) => `| ${f.subject} | ${f.statement} | ${f.statusLabel} | ${f.date} |`).join('\n')}

## 二、原始资料冲突与纠正台账（公开透明披露）

| 冲突编号 | 涉及字段 | 原始冲突现象 | 本站治理与纠正方式 |
|---|---|---|---|
${conflicts.map((c) => `| \`${c.id}\` | ${c.field} | ${c.description} | ${c.resolution} |`).join('\n')}
`
  );

  await writeDoc(
    'intel/index.md',
    `${makeFrontmatter({
      title: '机场风险情报、跑路预警边界与运营档案变更｜机场O',
      shortTitle: '风险与运营情报',
      description: '客观记录机场历史档案状态、客户端第三方仿冒风险（如 NekoBox）、价格变更记录与多年期订阅风险，不因单次官网异常妄断跑路。',
      schemaType: 'CollectionPage',
      dataStatus: 'historical',
      statusLabel: '风险与运营情报'
    })}

# 机场风险情报与品牌运营档案日志

> **风险判断红线**：机场O 绝不因单次官网打不开、某次测速出现 0B 节点或资料缺失就擅自认定某个品牌“跑路”。本站仅依据可验证的档案状态与官方安全声明发布客观警示。

## 运营与安全观察事件列表

| 事件日期 | 涉及对象 | 事件类型 | 事实说明 |
|---|---|---|---|
${risks.map((r) => `| ${r.eventDate} | ${r.brandId} | ${r.eventType} | ${r.summary} |`).join('\n')}

## 消费风险防范核心建议

1. **区分历史档案与当前在售**：灵动云、浪网、边缘节点与宇宙云标注为 2026-08-09 历史记录，其旧链接与旧价不能默认当前有效。
2. **分散单品牌依赖**：高度依赖跨境网络进行远程办公或 AI 研发时，建议通过 [备用机场专题](/recommend/backup/) 配置独立的小额灾备套餐。
`
  );

  // Credibility Center pages
  const trustPages = [
    ['methodology', '评测方法论与五级数据口径规范', `机场O 将全部信息严格拆分为五大不可混同的层级：
1. **实测截图**：保留原始时间戳、测试工具（MAI-TEST-BOT / MiaoKo）、并发线程与后端运营商带宽的 24 张测试图。
2. **历史记录**：2026-10-19 非晚高峰文字测速表及 2026-08-09 历史品牌档案，不参与横向性能排名。
3. **品牌资料**：官方页面标称带宽（2.5Gbps/500M/1000M）、套餐流量、设备上限与线路描述，均标注出处。
4. **用户反馈**：个人实际体验陈述（如 Roxi 末尾反馈），明确与编辑实测隔离。
5. **待核实/未测试**：缺少证据的地区、协议或退款条款如实留空或标注待核实，严禁填零充数。`],
    ['editorial-policy', '编辑原则与数据治理政策', `1. **商业推荐与客观排名隔离**：商业顺位 01–15 由合作推荐安排决定，绝对不代表速度最快、最稳定或零风险。
2. **O-Atlas 地区真实性边界**：不凭节点名称推定物理机房位置；不将未知地区写成不支持；不把部分地区已知节点数之和写成全球节点总数。
3. **O-Route 概念图边界**：本站 8 张原创 SVG 技术原理图仅用于普及通信层级原理，不冒充特定品牌的真实网络拓扑。
4. **软件与版权合规**：仅推荐 GitHub 官方仓库与正规 App Store 渠道，主动警示第三方仿冒包安全风险。`],
    ['about', '关于机场O（JichangO）｜Orbit of Connectivity', `机场O（JichangO，域名 \`jichango.homes\`）是一个专注于 <strong>全球网络连接研究、O-Atlas 全球节点地区图谱、O-Route 网络线路研究、O-Scope 历史性能观察、O-Matrix 网络场景矩阵与 34 家机场消费决策</strong> 的中文原创门户。

字母 O 代表四重核心理念：<strong>Orbit（全球连接轨道）</strong>、<strong>Overview（多维网络服务概览）</strong>、<strong>Observation（事实研究与网络观察）</strong> 与 <strong>Open（透明知识及信息查询）</strong>。我们致力于让消费者不只是看见价格和广告词，更能真正看懂节点、线路、协议与消费边界。`],
    ['disclosure', '商业推广与联盟佣金披露', `机场O 部分品牌链接（统一标注 \`rel="nofollow sponsored noopener"\`）属于商业推广或邀请链接（例如光速云第一主推链接与优惠码 \`AMM\`、Roxi 指定链接与邀请码 \`leon\`）。当您通过相关链接注册或消费时，本站可能获得推广佣金。

我们郑重承诺：**佣金关系绝不会导致我们篡改实测截图中的 0B 失效节点、删除负面异常样本或为缺少数据的品牌虚构地区覆盖与解锁结论。**`],
    ['privacy', '隐私政策（Privacy Policy）', `机场O 为纯粹的静态研究与信息查询网站（VitePress + 本地 Pagefind 搜索）：
1. 本站不提供账号注册、不收集您的代理订阅链接、不记录任何明文代理节点或支付凭证。
2. 所有计算工具（O-Compare）与搜索检索均在您的浏览器本地静态执行，不会将您的预算或使用习惯上传至第三方画像服务器。`],
    ['terms', '网站使用条款（Terms of Use）', `1. 本站内容仅用于网络技术科普、跨境路由研究与消费信息比对参考，请严格遵守所在国家与地区法律法规及目标服务平台条款。
2. 机场O 并非任何被评测或推广机场品牌的运营主体，不承担第三方服务商线路调整、停服或退款争议的直接连带责任。
3. 所有套餐价格、折扣规则与客户端政策均以官方实时结算页面为准。`],
    ['contact', '内容纠错与联系方式', `如果您发现本站 34 家品牌档案、232 条套餐数据、实测截图口径或客户端维护状态存在过时或错漏，欢迎通过以下站方公开渠道提交勘误线索：

- **站方 Telegram 联系**：[@XXFF555333](https://t.me/XXFF555333)
- **重要声明**：该联系方式仅为机场O 编辑部与站务联络通道，**不代表任何第三方机场品牌官方客服**。`],
    ['changelog', '全站内容与数据更新记录', updates.map((u) => `- **${u.date}｜${u.title}**：${u.summary}`).join('\n')]
  ];

  for (const [slug, title, body] of trustPages) {
    await writeDoc(
      `${slug}/index.md`,
      `${makeFrontmatter({
        title: `${title}｜机场O 可信度中心`,
        shortTitle: title.split('：')[0].split('｜')[0],
        description: `${title} — 机场O（JichangO）可信度中心公开规范文件。`,
        schemaType: 'WebPage',
        dataStatus: 'editorial',
        statusLabel: '可信度中心'
      })}

# ${title}

${body}

---

- 相关中心文件：[关于机场O](/about/) · [编辑原则](/editorial-policy/) · [评测方法论](/methodology/) · [商业推广披露](/disclosure/) · [联系勘误](/contact/)
`
    );
  }

  // HTML Sitemap (/sitemap/index.md)
  await writeDoc(
    'sitemap/index.md',
    `${makeFrontmatter({
      title: 'HTML 网站地图｜机场O JichangO',
      shortTitle: 'HTML 网站地图',
      description: '机场O 全站栏目与核心研究专题 HTML 索引地图，涵盖八大主导航、34 品牌、22 地区、26 线路、24 客户端与 60 篇知识库。',
      schemaType: 'CollectionPage',
      dataStatus: 'verified',
      statusLabel: '全站导航地图'
    })}

# 机场O HTML 网站地图

## 八大核心一级栏目

- [机场推荐](/recommend/)（含排行榜、稳定、性价比、Clash兼容、年付、不限时等 19 个二级专题）
- [全球节点 O-Atlas](/regions/)（含香港、台湾、日本、新加坡、美国、韩国、马来西亚等 22 个地区及区域研究 + 34 品牌覆盖矩阵）
- [品牌深度评测](/reviews/)（含光速云万字旗舰评测、Roxi 专项评测及全部 34 家品牌独立评测）
- [网络线路研究 O-Route](/routes/)（IEPL、IPLC、BGP、三网优化、VLESS/Trojan/SS/Hy2、住宅/原生 IP 等 26 个专题）
- [套餐价格数据库](/pricing/)（232 条结构化套餐、按周期分类与光速云/Roxi 专页）
- [网络使用场景 O-Matrix](/scenarios/)（AI 办公、ChatGPT/Claude/Gemini/Codex、Netflix/YouTube/Disney+/TikTok、多设备等 21 个场景）
- [六大平台客户端与教程](/clients/)（Win/Mac/Android/iOS/Linux/OpenWrt 及 24 款客户端档案）
- [网络观察 O-Scope](/observatory/)（24 张实测截图报告、历史口径对照及光速云专项观察）

## 数据中心、工具与可信度中心

- [34 家机场品牌大全](/brands/) · [O-Compare 12 项消费工具](/tools/) · [品牌横向对比中心](/compare/) · [机场转达中心](/offers/)
- [60 篇原创网络知识库](/knowledge/) · [故障排障中心](/help/) · [24 张实测证据中心](/evidence/) · [事实与冲突台账](/facts/) · [风险情报](/intel/)
- [关于机场O](/about/) · [编辑原则](/editorial-policy/) · [评测方法论](/methodology/) · [商业推广披露](/disclosure/) · [隐私政策](/privacy/) · [使用条款](/terms/) · [联系方式](/contact/) · [更新记录](/changelog/)
`
  );

  console.log('Generated clients (31), observatory (13), compare (7), knowledge (61), help (7), tools/facts/evidence/intel/trust (13) pages.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
