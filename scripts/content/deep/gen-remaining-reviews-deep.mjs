import {
  loadAllData,
  writeDoc,
  makeFrontmatter,
  renderFaqSection,
  calcUnitPriceStr,
  formatBrandPlanTable,
  buildPeerMatrix
} from './shared-helpers.mjs';

const TOP_7_SLUGS = new Set([
  'guangsuyun',
  'twilight',
  'flycat',
  'breezenet',
  'dalaoyun',
  'starland',
  'roxi'
]);

const EXTRA_ANGLES = {
  // #07–#14 Commercial Focus Brands
  jilianyun: {
    angleTitle: '18 元/100GB 入门月付定位、2026-08-11 晚间实测与同价位光年梯横评',
    focusBody: `极连云（商业推荐顺位 #07，资料运营自 2024 年）将入门门槛精准锚定在 **¥18/月 · 100GB/月** 区间（单 GB 成本约 ¥0.180/GB），在底层档案中明确标注采用 **IEPL 专线** 与 **开放双端策略（同时支持官方自研端与第三方通用 Clash / Shadowrocket 导入）**，并附有公开优惠码 \`ji8888\`。

在实测证据层面，机场O 完整归档了极连云 1 张 **2026-08-11 22:46:50 CST 晚间 Shadowsocks 实测原图**（测试工具为 MAI-TEST-BOT，测速节点接入珠海联通 5Gbps 后端），相比凌晨波谷切片更能反映晚九点至十一点高峰期后的实际隧道连通能力。与同为 18 元月付、同样双端兼容的商业 #12 光年梯（110GB/月）横向比对，极连云虽然单月少 10GB 额度且全周期完整价目与具体协议细节（是否开放 VLESS）仍列为待核实清单，但其多一年资料运营沉淀与晚间实测切片是消费者重点考察的对照项。`,
    missingList: ['完整月/季/年全周期分档套餐明细表', '具体传输协议类型（除 SS 外是否部署 VLESS/Trojan）', 'AI（OpenAI/Gemini）及流媒体逐节点独立解锁测试原图', '同时在线设备数量明确上限数字']
  },
  sujie: {
    angleTitle: 'AI 办公场景强化定位、VLESS 专线架构与合规可用性声明边界剖析',
    focusBody: `速界（商业推荐顺位 #08）是全库 34 家档案中在原始说明里直接凸显 **ChatGPT、Claude、Gemini 等 AI 大模型协作场景** 的品牌之一。资料显示其主打 **IEPL 专线 + VLESS 轻量化协议**，同时兼容官方自研与 Clash/Shadowrocket 第三方通用客户端导入，入门参考标定为 **¥25/月 · 150GB/月**（¥0.167/GB），并提供优惠码 \`sss1111\`。

值得高度肯定的是速界原始资料中的严谨风控披露：**明确提醒用户“AI 可用性高度受出口 IP 信誉、落地国家地区与大模型官方政策变动制约，绝不承诺永久零验证稳定解锁”**——这与机场O“不虚构永久 AI 承诺”的编辑红线高度契合。本站已留档速界 1 张 **2026-08-11 15:39:36 CST 实测截图**，由于该批下午测试图尚未覆盖大模型网页与 APP 逐项绿灯状态检测，因此在未拿到补充解锁原图前，建议有 AI 强办公需求的用户通过开放的 Clash 客户端把大模型规则切往其测试可用地区单月实跑检验。`,
    missingList: ['完整季度/年度/大流量分档定价明细表', 'OpenAI / Claude / Gemini 逐节点独立实测解锁图', '同时在线设备数量配额及多国家具体节点数量清单']
  },
  invisible: {
    angleTitle: '企业级 IPLC 专线宣传、「仅限专属客户端」封闭机制与优惠码口径审计',
    focusBody: `隐形人（商业推荐顺位 #09）采取了与开放通用订阅截然不同的技术运营策略：资料定位 **企业级 IPLC 专线与全平台自研客户端闭环运行**，在客户端政策矩阵中 **明确标注不支持导出第三方 Clash、OpenClash 或 Shadowrocket 订阅**，这意味着打算部署家庭软路由分流的用户必须主动将其排除在外。

隐形人公开的详细套餐共包含多周期完整梯度：白银纪元入门 **¥24/月（144GB/月）** 至最高 1.6TB 重度月付、星耀风暴 **¥109/年（80GB/月）**，以及 160GB（¥229）、420GB（¥549）和 1TB（¥1199）三档一次性不限时总流量包。数据治理审计期间须如实披露两处材料冲突与缺口：第一，早期简报摘要曾提及 100GB 描述而详细定价清单实为 144GB；第二，源档案并存 \`yxr888\` 与资料声称 8 折的 \`moon80\` 两个候选优惠代码，实际结账减免幅度待实时下单验证；第三，该品牌目前暂缺独立 PNG 测速截图，故其文案提及的“高峰零卡顿”按品牌资料口径收录。`,
    missingList: ['独立时间窗实测测速截图（验证实际延迟与吞吐）', '底层详细加密传输协议（VLESS/Trojan/SS 等）书面公开', '两枚候选优惠码（yxr888 / moon80）适用档位与实时有效期']
  },
  u1s1: {
    angleTitle: '2025 年 IPLC 大流量梯队定位、2000Mbps 标称带宽界定与晚间实测剖析',
    focusBody: `U1S1（商业推荐顺位 #10，资料记载运营时间自 2025 年）将核心切入点锁定在 **IPLC 专线结合百 GB 至 1.5TB 级充沛月配额** 与 **不限同时在线设备** 政策上。详细价格涵盖 ¥96/年轻量年付（60GB/月）与 ¥20 至 ¥180 四档梯次月付套餐（对应 120GB 至 1500GB/月），对于有多端（Mac + Windows + 手机 + 平板）高清晰视频拉流需求的个人或家庭用户具备鲜明针对性。

依据机场O 归档证明，U1S1 留存 1 张 **2026-08-11 22:33:29 CST 晚间实测截图**（与极连云同为夜晚测试窗口）；但其页面宣称的 **2000Mbps（约合 250MB/s）** 必须严谨界定为机房端口物理标称容量上限，而非承诺每位家庭宽带用户实测都能单线程跑满 2000Mbps。数据治理另外核实：早年简述提过的“1000GB 一次性套餐”并未出现在最新确认价目详表中，因此本站严格不将其列入当前在售方案。`,
    missingList: ['是否开放导出第三方 Clash YAML / 小火箭订阅的明确说明', '底层具体采用的传输加密协议类别', 'OpenAI / Gemini 与流媒体独立测试解锁截图矩阵']
  },
  weitu: {
    angleTitle: 'IPLC + Trojan 443 伪装协议、节假日限时档与三档不限时流量包深度剖析',
    focusBody: `唯兔云（商业推荐顺位 #11，资料运营自 2023 年）是全库少有在档案里明确写出 **IPLC 专线配合 Trojan 协议** 的商业重点品牌（1 倍标准扣费倍率且标注不限同时在线设备数量），这对于经常处于大学宿舍校园网、中国移动晚间 UDP 严格限制地区的用户具有极强实战抗阻断价值。

在套餐结构方面，唯兔云提供了极为丰富的跨生命周期选项：包括节点定位明确的节假日限时特惠 **¥14.9/月（100GB/月）**、常规月付普通版 **¥19.9/月（150GB/月）** 到至尊版 **¥119.9/月（1000GB/月）**，以及轻量年付限量款 **¥79.9/年（45GB/月）**、年付加强专线 **¥120/年（75GB/月）**，外加 ¥100（100GB）、¥160（200GB）与 ¥340（500GB）三档一次性不限时流量池。消费前必须核对三项客观边界：节假日限时与限量款非全年常驻；尽管品牌协议注明 Trojan，但 2026-08-11 13:55:08 CST 实测截图基于 Shadowsocks 通道跑测；同时是否完整开放第三方通用客户端仍待官方进一步确认。`,
    missingList: ['官方自研与 Clash/Shadowrocket 第三方导入兼容详细确认', 'Trojan 443 通道专项抗校园网/晚高峰实测补充图', '国家节点明细与流媒体解锁测试截图']
  },
  guangnianti: {
    angleTitle: '18 元/110GB 入门性价比、VLESS 协议实测与双端兼容策略拆解',
    focusBody: `光年梯（商业推荐顺位 #12，资料运营自 2025 年）与极连云同台竞争 **¥18/月** 轻量级 IEPL 专线甜点区间，但光年梯每月交出 **110GB/月** 配额（单 GB 参考成本降到 **¥0.164/GB**），同时在档案层面清楚确认使用现代 **VLESS 协议** 与 **双端支持（既提供自有简单客户端，亦支持第三方 Clash / Shadowrocket 导入）**，公开优惠码为 \`gnt6666\`。

本站留存光年梯 1 张 **2026-08-11 14:38:04 CST 午后实测截图**（采用 VLESS 测试节点）。对于电脑端跑惯最新 Mihomo（Clash Verge Rev / FlClash）内核且每月流量需求稳居百 GB 上下、希望用不到二十元单月试错体验 VLESS + IEPL 手感的入门消费者，光年梯在书面参数透明度上略优于同价位未列协议品；不过其缺失年付、季付阶梯明细及设备同时在线上限限制，故大额预付前仍建议先行单月验证。`,
    missingList: ['季付、半年付或年付阶梯价目表明细', '同时在线设备并发连接数约束', '晚高峰（20:00–23:00）大并发测速原图与 AI 解锁矩阵']
  },
  kuaili: {
    angleTitle: '内网穿透专线、9Gbps VLESS 实测、一次性订阅限制与链接纠偏透明说明',
    focusBody: `快狸（商业推荐顺位 #13）在原始档案中明确聚焦 **内网穿透专线结合 VLESS 协议**，收录了 5 档阶梯月付（从 ¥15/月 50GB 到 ¥180/月 1TB）与 1 档年付方案（¥120/年 30GB），并提供 \`kl888\`（资料标 8 折）及 \`kuaili101\`（三年付 6 折）两枚优惠码，资料记载地区含香港、日本、美国、台湾及马来西亚等。

作为机场O 严谨的数据审计示范案例，快狸页面有四项重要交易前提与治理纠偏必须前置告知读者：**第一**，官方明确规定「自研客户端通用，而 Clash 与 Shadowrocket 第三方导出权限 **仅限购买一次性订阅套餐**，普通周期月付/年付不可直接导入 Clash！」；**第二**，年付 120 元 30GB 原档未注究竟是每月重置 30GB 还是全年总额 30GB；**第三**，“新加坡×”缺节点数字故记为未知；**第四**，本站已修复原档案推广地址中的 \`https://https://\` 双前缀笔误。本站已留档快狸 **2026-08-11 19:52:22 CST VLESS 9Gbps 实测截图**，具备较强的晚间前夕高速实证基线。`,
    missingList: ['年付 ¥120 30GB 流量重置周期书面确认（月重置 vs 全年总额）', '新加坡等地区确切节点数量', '常规周期套餐何时或是否放开通用第三方订阅导入']
  },
  ermaoyun: {
    angleTitle: '全线 IEPL 专线、独家客户端免配置与多设备不限并发分析',
    focusBody: `二猫云（商业推荐顺位 #14，资料运营自 2023 年）主打 **全线 IEPL 专线 + VLESS 底层传输** 与 **独家定制客户端（不限同时在线设备数量）**。套餐命名采用生动猫系分级：入门轻量二猫年付小包 **¥89/年（60GB/月，折合 ¥7.42/月）**、主流月付白猫（¥20/月 130GB）到重度黑猫版（¥160/月 850GB），并配有 **¥99/100GB 一次性不限时包** 兼作冷备选择。

在实测证据方面，本站收录二猫云 1 张 **2026-08-11 10:45:27 CST 上午实测截图**。因其主打独家客户端免配置定位（未确认是否开放 Clash YAML 第三方订阅输出），对于多设备家庭用户、讨厌折腾代理软件设置的普通上班族而言门槛极低；反之，需要在软路由 OpenClash 或第三方 Clash Verge Rev 中精密编写个人脚本规则的技术向玩家则应事先核清订阅导出限制。`,
    missingList: ['第三方 Clash / Shadowrocket 通用订阅导入支持政策确认', '晚高峰 20:00–23:00 连续采样测速原图', 'AI（OpenAI/Gemini）与主流 4K 流媒体独立解锁评测图表']
  },

  // #16–#30 General Active Brands (15)
  xiaoming: {
    angleTitle: '¥15/月入门门槛、五档流量月付梯队与 2026-08-11 实测审视',
    focusBody: `小明Cloud（总收录档案 #16）是一般对比池中提供较清晰月付梯度的代表品牌之一。完整档案列出从 **¥15/月（100GB/月）** 到 **¥125/月（1000GB/月）** 共五档月付规格，主打低入门首付尝试门槛与支持第三方通用客户端（含 Clash 及 Shadowrocket 等通用规则导入），同时收录有优惠代码辅助抵扣首单体验成本。

依据实证管理台账，本站保留小明Cloud **2026-08-11 实测截图** 一枚，可验证其节点基础连通与跑测实例；但在运营时间年份、国内传输线属于 IEPL 还是普通 BGP 中转以及确切覆盖地区明细上，现有资料仍存较多待补充空白，消费决策前建议先行以最低 15 元单月包在实际宽带测试满意后再做长期打算。`,
    missingList: ['底层跨境线路性质（IEPL vs BGP 中转）及协议详情确认', '国家覆盖精细列表与同时在线设备数限制', 'AI 与流媒体多节点系统解锁测试图片']
  },
  worryfree: {
    angleTitle: '50 节点 VLESS 全量高亮实测图（49/50 绿灯）与 ¥79/年极致轻预算对照分析',
    focusBody: `无忧链接（总收录档案 #17）虽然位于 15 家商业推荐序列之外的一般收录池，却是全站证据库中 **实证含金量极突出、且价格信息极其透明的硬核参照品牌**。档案记载其提供令人瞩目的 **¥79/年特惠年付档（每月 40GB 重置，折合仅 ¥6.58/月）** 及 18–55 元多档月付套餐，面向轻度查文用户打造极小年度消费现金流压力。

更为关键的是，机场O 保留有 1 张高价值的 **2026-07-18 50 节点 VLESS 全量解锁实测截图**：这张未做任何裁剪的原图以极为直观的视觉证据展示出 50 个测试节点中 **49/50 保持正常绿色解锁归属，仅有 HKG-01 等极个别节点如实露出 YouTube 送中（CN）标记**！这一实证表现直接帮用户验证了其主干大盘清洁度与技术透明度。不过受限于无忧链接采用 **偏向专属客户端政策（未全面开放通用 Clash 订阅）**，且年付虽极便宜但同样需承担单点预付门槛，非常适合只装官方客户端、讲究性价比与清晰实测底座的个人日常用户认真比照。`,
    missingList: ['通用第三方 Clash / OpenClash 订阅是否提供及兼容明细', '各地区具体分布总数与多终端设备并发规则原文', '2026 下半年后续批次新测速时间点跟踪曲线']
  },
  firefly: {
    angleTitle: '专属封闭客户端限制、历史多周期混合价目清理与 08-11 实测校验',
    focusBody: `Firefly（总收录档案 #18）在本次数据治理审计中是重要的数据清洗校验实例：一方面其留有一张 **2026-08-11 实测截图** 证明真实节点运行底座；另一方面在汇总不同来源价目时，排查出 Firefly 同时存在现行档与多份历史多周期报价单以及 \`2n7VURre\`、历史 \`jTp9wSgZ\` 两组代码并存现象。

机场O 已将历史过时报价与当前基础参考明确分栏隔离标注，防止新用户按早已下架的早期折算价格预算误判；同时在兼容性上标注 Firefly 属于 **专属客户端策略（未证实开放通用 Clash 订阅）**。对于依赖桌面端一键开箱运行且看重 08-11 实测背书的读者，依然必须以实时结账窗口核对最新价格及确认自身设备匹配性。`,
    missingList: ['现行统一在售官网全价目清单（清除历史残留歧义）', '明确公开通用 Clash 订阅支持态度', '完整覆盖国家名单与节点数量表']
  },
  lingmaonet: {
    angleTitle: '专属自研端接入策略、08-11 测速快照与非公开价格边界剖析',
    focusBody: `灵猫网络（总收录档案 #19）与飞猫云、SOGO 云等类似，主打 **官方自研专属客户端模式（第三方 Clash/Shadowrocket 通用导入政策明确未开放或暂不支持）**，意图通过自主包装客户端降低初级用户体验代理技术的参数门槛。

站点内归档有灵猫网络 **2026-08-11 实测截图** 一枚，可客观证实该服务商在 2026 年 8 月期具有实际在线运转且能响应测速机器的节点池；然而在其线路规格明细、全系季付/年付完整价目与具体协议技术堆栈方面档案尚偏简化。站在消费者中立权益角度，建议只使用单一 Windows/Android 主设备且看重 08-11 在线证据的新人通过单月最小单位慎重比对。`,
    missingList: ['完整月/季/年全部档位流量定价细目', '明确底层传输协议与核心跨境线路类型', '是否开放主流 Clash 系列订阅导出的书面确认']
  },
  yifanyun: {
    angleTitle: '2026-08-11 实测截图留档、VLESS 兼容参考与标准基础入门门槛解读',
    focusBody: `一翻云（总收录档案 #20）在一般对比库中兼具 **2026-08-11 原始测速切片截图** 与清晰的入门价目档案。不同于部分完全锁死客户端、甚至找不到核心协议标注的新晋小站，一翻云留有明确的测试环境数据与相对平实的按月定价梯度，可作为同档期 15–30 元区间多品牌横向比对的常规参照标尺。

消费边界核对上，虽然保有单批次 08-11 截图佐证，仍无法据此自动推定一翻云全年晚高峰零波动，也缺乏针对 OpenAI/Gemini 与 Netflix 的全套解锁矩阵图证。选型应优先对比同预算区间内商业推荐 #07 极连云（¥18/100GB）与 #12 光年梯（¥18/110GB），核对双方晚间实际延迟表现后取优。`,
    missingList: ['多时间段连续测速曲线（晚高峰 21:00 vs 白昼）', 'AI/流媒体逐地区解锁详情表', '同时在线设备上限与长期退款细则']
  },
  sogoyun: {
    angleTitle: '专属端免配模式定位、2026-08-11 实测校验与缺失透明字段治理',
    focusBody: `SOGO云（总收录档案 #21）在架构分类上归属于「专属自研客户端为主」的非开源订阅生态服务商。本站保留了 SOGO云 1 张 **2026-08-11 原始测速截图** 作为真实可考的性能窗口证明，确认其基础节点运行有效性。

须向进阶用户与多设备家庭使用者提前划清红线：如果您的使用清单中包含 OpenWrt 软路由 OpenClash、macOS Clash Verge Rev 精细分流或 iOS 第三方 Shadowrocket 统一管控多机场，SOGO云目前的专属客户端限制会造成显著操作冲突；另外完整年付折扣规则与明确节点数尚未提供详表，宜谨慎作为备选对照。`,
    missingList: ['完整多周期价目结构（季付/年付明确价格）', '第三方 Clash/Shadowrocket 订阅政策明确变更', '跨国家/地区精准节点数量列表']
  },
  kexinyun: {
    angleTitle: '截图年份待复核（review-required）审计示范与风险边界透明披露',
    focusBody: `可信云（总收录档案 #22）是全库 **最直观展示机场O“不虚构、不猜测年份日期”严苛审计规则的典型样本**。虽然资料包内附有一张可信云 15:32:35 测速原图，但经图像与元数据逐像素查验发现图片底栏日期年月日遭到裁剪或未完整显露，因此本站工程系统将该条证据强制设定为 **「日期待人工复核」状态**，绝不私自篡改图面宣称为必然的今日最新实测！

在消费决策意义上，在拿到明确含完整日期印记的补充实测切片与详尽条款清单之前，建议读者把可信云视作辅助观察对象，优先从证据时间戳、三网图全貌均完备的商业主推或重点品牌中挑选主力服务。`,
    missingList: ['可信云测速截图原始完整年月日出处证据复核', '详尽月度/年度价格表与线路类型书面披露', '客户端导出兼容性与并发设备数规定']
  },
  shanyue: {
    angleTitle: '专属软件体系限制与 2026-08-11 实测切片表现拆解',
    focusBody: `闪跃（总收录档案 #23）提供专用封装客户端接管联网操作，同时在全库中保留了 **2026-08-11 批次原始测速截图** 证实当年节点群组运行实例。从定位看适合希望跳过代理订阅导入概念、直接从官方渠道下载工具使用的轻度桌面及移动用户。

受限于未在公开文档内确认是否提供开源 Clash YAML 与 Shadowrocket 标准导入，加之国家覆盖详情、同时在线设备限额与多时段抖动表现缺少进一步展开说明，建议依赖定制域名规则（例如刻意分流 YouTube 防送中或 AI 专组）的玩家在购买前先行联系对方客服核对客户端实际形态。`,
    missingList: ['开放 Clash/Shadowrocket 订阅支持政策确认', '各区域节点列表及具体总数量公开', '完整阶梯价目表及晚高峰实测图']
  },
  quanqiuyun: {
    angleTitle: '通用/专属边界解析与 2026-08-11 实测原图留档审视',
    focusBody: `全球云（总收录档案 #24）虽然在名称上带有宏观“全球”意象，但遵循机场O「不靠名称猜实情」原则，本站仅依实际档案如实收录其基础参考门槛、VLESS/相关技术记录及 **2026-08-11 批次实测原图** 证据。

值得注意的是，当前资料记载显示全球云亦偏重官方专属入口接入模式（Clash 通用导出暂归于未确认或受限条件区间），且尚未列出如光速云那般明晰的国家节点精确分配数字。消费者切勿受品牌名称本身诱导而默认为涵盖百余国家极速体验，下单试水建议从最短周期开始实网比对。`,
    missingList: ['精确涵盖国家列表与分地区真实可用节点数', '完整全周期价格对比表', '主流 Clash / Mihomo 第三方客户端支持与协议细节']
  },
  shandianshu: {
    angleTitle: '5.6 元折算年付同模档案比对、低价门槛风险与待实测边界',
    focusBody: `闪电鼠（总收录档案 #25）在原始资料审计中显示与大佬云（#05）、云界线、榴莲云及环球梯高度呈现 **「同模低价入门架构特征」**（核心卖点集中于折算约 5.6 元/月级入门年付区间描述）。但不同于商业 #05 大佬云进入了重点合作排序，闪电鼠等一般池品牌目前既未附上全周期逐档实付价格总表，也没有在全库中留下哪怕 1 张 2026 原始测速图截图证据。

对预算极其敏锐的用户必须明白：没有经过实测图证和完整价目明细校验的超低折算年付（例如实际必须一次性付清全年总费用的年卡），一旦出现晚高峰掉线卡顿往往伴随着高沉没退费阻力，务必核对官网实时支付细节并权衡风险。`,
    missingList: ['真实实测测速截图（08-11/08-19 均暂缺）', '完整月付/季付/年付明码标价清单与流量倍率', '真实线上设备限制、协议细节及售后条款']
  },
  yunjiexian: {
    angleTitle: '双候选推广代码并存治理、5.6 元同模结构分析与证据缺口说明',
    focusBody: `云界线（总收录档案 #26）与闪电鼠、大佬云等同样落位折合约 5.6 元/月年付叙事组；同时在本站数据治理期间，还额外发现源材料文件中并存两个不同的推广标识代码（\`aycnwNUi\` 与 \`HBaZ91c6\`），本站已在后台数据库统一登记该分歧冲突并固定输出合规链接。

站在严谨用网消费维度，云界线至今缺少可追溯时间的测速截图、后端节点地区分布清单与第三方 Clash 兼容性核查记录。对于把稳定开发、语音开会与长期连续 AI 协作当成日常必须的用户，建议优先从光速云、微风、极连云或光年梯等拥有清晰月付起步及真实图证的品牌进行对比选择。`,
    missingList: ['全套实测速度与解锁原始图片证据', '明确单个推广码当前有效规则', '全档次价格表、可用客户端软件及国家地区覆盖详情']
  },
  liulianyun: {
    angleTitle: '低预算折算参考定位、信息透明度不足清单与同类对比建议',
    focusBody: `榴莲云（总收录档案 #27）收录了同系 5.6 元级折算参考定位，但正如下文参数与待核实表所示，该品牌目前属于全库基础信息完整度偏低的待补充节点品牌：既缺乏多节点国家明细表与单月/全周期完整明码标价，又尚未提交任何实测图证。

机场O 拒绝为缺少原始测速数据与明确套餐明细的品牌编造任何使用评语或推算不存在的年付价格，而是通过结构化缺口清单提醒读者：在官网实时结账核查其单月试用门栏、验证支持 Clash 导入政策前，不宜预先投入全年期资金。`,
    missingList: ['真实实测测速截图与延迟表现验证', '月付试水档及完整全周期标价明细', '传输协议栈、流量倍率与地区节点数量']
  },
  shenxing: {
    angleTitle: '一般收录基础档案解析、低价入口核查边界与实测缺项声明',
    focusBody: `神行加速（总收录档案 #28）处于一般对照收录序列，目前在源资料档案库中主要保留了基础运营与参考入门门槛概括说明，而缺乏具体到 GB 配额、多周期折算率、支持协议及第三方开源软件导入能力的详尽公开条款，同时未收录任何测试图照片。

面对此类信息透明度尚处于“待补充”的次级对比档案，用户如在外部遇到同类推广广告，务必运用机场O [O-Scope 方法论](/methodology/) 自查三大底线：① 必须找到明确的月付起订价格（勿闭眼直接付款年付）；② 确认是否允许接入当前主力设备的靠谱客户端；③ 自行核验是否有退改保障规则。`,
    missingList: ['各周期真实价目清单与重置规则', '第三方客户端支持确认与加密协议细节', '实测速度截图、解锁表现及覆蓋国家详情']
  },
  huanqiuti: {
    angleTitle: '5.6 元级入门折算参照与同构品牌集中缺口风险提示',
    focusBody: `环球梯（总收录档案 #29）同属一般对照库中具备相近入门价格叙述（折算级参考口径）且缺少全量透明数据支撑的对比品牌。相比首页与商业前列品牌能清晰展开 7–9 档方案和逐一国家数字，环球梯目前未提供详细分档矩阵表与公开测速时间窗图片。

从搜寻策略来讲，如果您的目标是寻找低价高性价比机场，本站强烈建议对照读取已配备完整价格表与实测截图的标杆品——例如 **¥18/月极连云（100GB）/ 光年梯（110GB）**、**¥79/年无忧链接（40GB）** 或 **¥99/年光速云轻量（69GB）**——因为每省下十元年费却换来无图证的盲盒体验在长期使用中得不偿失。`,
    missingList: ['2026 批次实时实测延迟与带宽截图', '完整月付/年付报价详表', '客户端接入规范与覆盖国家地区清单']
  },
  tiziyun: {
    angleTitle: '通用对比档案边界、待补实测字段清单与选型核实要点',
    focusBody: `梯子云（总收录档案 #30）归属于 19 家常规对照品牌中的最后一席活跃收录档，完整保留了原始推广注册通道与基础参考入口记录。由于缺乏细致的全周期价目表拆解、底层传输协议说明（是否部署 VLESS/Trojan）与公开实测切片，当前属于典型的「低披露度待查证」品牌样本。

阅读此类基础档案的正确打开方式是将其纳入全库 34 品牌存在性参照，而避免盲目依据简单一句宣传摘要作为日常核心生产网络依赖。如有需求考察梯子云现行产品形态，务必先进入官方面板核实实际提供地区、收费周期与可用软件客户端清单。`,
    missingList: ['完整全套价格方案表与实付周期条款', '1 张以上完整时间戳及工具水印的实测截图', '协议架构、流量倍率与设备数量政策']
  },

  // #31–#34 Historical Quarantine Archives (4)
  yuzhouyun: {
    angleTitle: '2026-08-09 历史档案隔离警戒机制与 08-11 截图并存口径剖析',
    focusBody: `宇宙云（总收录档案 #31）处于全站最特殊的 **「交叉时间线冲突审计」** 位置：一方面，该品牌确实在资料库中留有一枚 **2026-08-11 实测截图证据** 证明当年曾有在线节点跑通实测；但另一方面，在汇总全量推广链接与周期定价清单时发现其核心推广渠道与旧价格架构归属于 **2026-08-09 历史归档切片（historical）**，未进入本轮最新活跃商业复核确认名录！

正因坚守 **「绝不因存在旧图就自动背书品牌今日运营正常与链接有效」** 的数据铁律，机场O 依然严格将宇宙云保留在 **4 家历史归档提示专区** 之内，并对其评测、档案与转达页全面悬挂醒目历史预警提醒。读者阅览此页主要用于对比参考历史技术状态，绝不应在不先核查官网最新运营状态和客服频道的情况下直接从旧入口下单付款。`,
    missingList: ['最新一轮活跃运营状态与官方直达域确认', '现行有效期分档定价表重新核实', '当前阶段客服渠道与售后条款验证']
  },
  lingdongyun: {
    angleTitle: '2026-08-09 历史归档记录、早年套餐留存与旧推广入口停用警示',
    focusBody: `灵动云（总收录档案 #32）来自 2026-08-09 历史资料留存归档，当前在全站数据仓库中严格标记为 **historical（历史档案隔离态）**。虽然资料残片尚存早年价格描述与推广注册代码记录，但因后续多批次最新整理资料包与 2026 年 8 月中下旬/10 月复核均未更新确认其持续在售状态及链接可用性，禁止将任何历史数字直接视作当下有效售卖条件。

从消费风险防控角度（参考 [风险与运营情报中心](/intel/)），当遇到已归类为历史存档的品牌时，即便在互联网其它过期转载博客上还能刷到相同旧注册链接，也应坚决先查证官方通道是否仍在日常发公告、节点是否持续维护，优先选择证据新鲜、图证与价目齐备的第一梯队活跃品牌。`,
    missingList: ['本轮有效运营状态核查验证', '2026-08/10 或后续最新测速截图证据', '最新在售套餐结构及官方客服频道验证']
  },
  langwang: {
    angleTitle: '2026-08-09 历史数据档案隔离说明、旧价格有效期界定与安全平替指引',
    focusBody: `浪网（总收录档案 #33）同属 2026-08-09 历史品牌留痕条目，归入历史观察清单以防中文搜索网络因站点变更留下信息断层。档案中曾记载的基础价目、节点概述与早期推广地址一并封存标注为历史口径，当前既不存在补充的实测 PNG 原图，也未获得本轮最新一期有效运营背书。

对于在全站搜索或历史推荐文章看到“浪网”并想寻求高性价比可替代服务的读者，建议直接使用 [O-Compare 品牌横向对比工具](/tools/) 查看现存活跃且保留清晰实测凭证的平替选项（如月付 18–25 元梯队的极连云、光年梯、光速云极速版等），在明确核验过当期图证与价格的前提下稳健决策。`,
    missingList: ['当前面板域名正常访问与服务可用性核证', '实测速度及平台解锁原始截图', '现行全档位套餐价目与客户端兼容实测']
  },
  bianyuan: {
    angleTitle: '2026-08-09 历史档案终位记录、静态快照保留原则与避坑核查步骤',
    focusBody: `边缘节点（总收录档案 #34，在 34 家总录中处于历史末尾归档位；注：Roxi 为第 34 家最新活跃新增档案位列商业推荐 #15）记录于 2026-08-09 历史文本清单，站内将其定位为纯粹的 **“可溯源历史参考实体（historical）”**。保存历史档案而非彻底删档的目的在于帮助行业研究人员与老用户追溯品牌名录变更，同时用最显眼的方式阻断过期入口被当成有效商业促销传播。

如果任何消费者手头恰好曾保留过“边缘节点”老账户或看到相关过期推广页，切记先不要进行长期续费充值操作，务必参照 [官网打不开冷静判断指南](/knowledge/what-if-airport-website-unreachable/) 核查官方渠道近况，或者直接迁移至最新活跃实测完备的替代方案之中。`,
    missingList: ['最新官网存活状态及在售套餐确认', '任何日期确切的测速原图证据', '当前客户端协议维护更新情况']
  }
};

async function run() {
  const data = await loadAllData();
  const { brands, plans, coverage, compatibility, evidence, historicalPerf } = data;
  const regionMap = new Map(data.regions.map((r) => [r.id, r]));

  // 1. Upgrade /brands/index.md & /offers/index.md (>= 2,200 chars, <details> FAQ)
  const brandsFaq = [
    { q: '机场大全收录了多少家品牌，排序依据是什么？', a: '全站共收录 34 家品牌实体，其中前 15 位按本站合作商业顺位排列（光速云第一主推，第 15 位为 Roxi），其余 19 家按原始档案相对顺序收录；商业排序不等于客观性能排名。' },
    { q: '品牌档案库里的“2026-08-09 历史归档”代表什么意思，还能买吗？', a: '代表该 4 家品牌（宇宙云、灵动云、浪网、边缘节点）的相关价格和推广链接源自 2026-08-09 历史留档，未纳入近期商业在售核对表。严禁默认按今日活跃购买入口直接付款，必须自查当前运营实况。' }
  ];

  const allBrandsTableRows = brands
    .map((b) => {
      const bPlans = plans.filter((p) => p.brandId === b.id);
      const bEv = evidence.filter((e) => e.brandId === b.id);
      return `| [${b.name}](/brands/${b.slug}/) | ${b.recommendationLabel} | ${b.operatingSince} | ${bPlans.length} 档（${b.entrySummary}） | ${b.routes.join('、') || '待核实'} | ${b.clientModeLabel} | ${bEv.length > 0 ? `${bEv.length} 张实测` : '待实测'} | [深评](/reviews/${b.slug}/) |`;
    })
    .join('\n');

  await writeDoc(
    'brands/index.md',
    `${makeFrontmatter({
      title: '机场大全：34 家机场品牌档案与检索库｜机场O',
      shortTitle: '34 家机场大全',
      description: '机场O 收录全部 34 家机场品牌档案，支持按线路类型（IEPL/IPLC/BGP）、Clash 兼容政策与实测截图状态检索筛选。',
      schemaType: 'CollectionPage',
      dataStatus: 'editorial',
      statusLabel: '34 家品牌档案库',
      faq: brandsFaq
    })}

# 机场大全：34 家机场品牌档案与检索库

> **Answer-First 导读**：本站品牌库统一读取底层实体数据库，完整囊括 **15 家商业推荐品牌** 与 **19 家扩展对照档案**（含 4 家 2026-08-09 历史隔离品牌）。您可以直接在下方交互目录按线路类型、Clash 订阅兼容性和实测截图状态筛查，也可下翻阅读全库 34 家静态全景参数汇总表。

## 一、交互式全库品牌筛选检索控制台

<BrandDirectory />

## 二、34 家收录品牌全库静态参数汇总表

| 品牌档案入口 | 顺位/分层类别 | 开业资料 | 套餐数与入门规格 | 线路资料 | 客户端兼容模式 | 实测证据现状 | 深度评测入口 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${allBrandsTableRows}

${renderFaqSection(brandsFaq)}
`
  );

  const commercialOfferRows = brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
    .map(
      (b) =>
        `| #${String(b.commercialRank).padStart(2, '0')} | [${b.name}](/offers/${b.slug}/) | ${b.entrySummary} | ${b.clientModeLabel} | ${b.coupons.map((c) => `\`${c.code}\``).join(' / ') || '无'} | [直达评测](/reviews/${b.slug}/) |`
    )
    .join('\n');

  const otherOfferRows = brands
    .filter((b) => b.commercialRank === null)
    .map(
      (b) =>
        `| 档案 #${String(b.archiveOrder).padStart(2, '0')} | [${b.name}](/offers/${b.slug}/) | ${b.entrySummary} | ${b.operatingStatusLabel} | [评测](/reviews/${b.slug}/) |`
    )
    .join('\n');

  const offersFaq = [
    { q: '机场转达页面提供的官网注册链接是否包含推广参数，会影响套餐价格吗？', a: '所有转达链接严格标示 rel="nofollow sponsored noopener" 且可能为本站带来佣金，但绝不会提高您的结账实付金额；相反诸如光速云新人码 AMM 与 Roxi 指定入口邀请码 leon 均按照官网当期规则生效。' },
    { q: '机场转达页面为什么坚持只展示固定代表套餐，不做“AI 智能推荐”？', a: '因为自动匹配和动态换位极易藏匿真实价格陷阱。本站严格遵循“商业固定陈列 + 完整独立评测对比 + 自主计算器测算”三层分离规则，保障消费选择完全透明。' }
  ];

  await writeDoc(
    'offers/index.md',
    `${makeFrontmatter({
      title: '机场转达中心：15 家重点推荐与 34 家品牌官方入口｜机场O',
      shortTitle: '机场转达',
      description: '机场O 机场转达中心汇总 15 家商业推荐及 34 家档案品牌官方入口、代表性固定套餐与优惠码/邀请码，明确披露推广属性与消费核验条款。',
      schemaType: 'CollectionPage',
      dataStatus: 'commercial',
      statusLabel: '商业转达与披露中心',
      faq: offersFaq
    })}

# 机场转达中心：15 家重点推荐与品牌官方入口

> **Answer-First 商业披露声明**：本栏目集中展示各品牌的官方注册链接、固定代表套餐与优惠码/邀请码信息。所有商业外链统一标注 \`rel="nofollow sponsored noopener"\`，通过链接注册可能为本站带来佣金；**机场O 绝不冒充任何品牌官方网站或客服**。

## 一、15 家商业重点推荐品牌固定转达目录（#01–#15）

| 商业顺位 | 转达专页 | 入门参考规格 | 客户端开放政策 | 优惠码 / 邀请码 | 客观评测入口 |
| :---: | :--- | :--- | :--- | :--- | :--- |
${commercialOfferRows}

## 二、其余 19 家扩展收录与历史隔离品牌转达索引

| 档案序列 | 转达专页 | 入门参考规格 | 当前运营档案状态 | 客观评测入口 |
| :---: | :--- | :--- | :--- | :--- |
${otherOfferRows}

## 三、点击注册跳转前的三项合规自查流程

1. **先确认客户端订阅权限**：若计划运行在 OpenWrt 旁路由 OpenClash、macOS Clash Verge Rev 或 iOS Shadowrocket 上，请优先勾选上表中写明支持第三方导出的品牌（如光速云、微风、极连云、光年梯、唯兔云等）。
2. **明确核对结算货币与续费原价**：像 Roxi VIP（优惠 ¥18.75 / 原价 ¥25）这类带限时促销标注的档位，注册时应核查续费是否按原价结算；一次性不限时流量包（如光速云 147 元 247GB）应按总 GB 买断核算而非月付摊销。
3. **坚持首购单月或最小门槛实网测试**：无论服务商页面文案有多优秀，首次下单都应在自家常用电信/联通/移动宽带晚高峰（20:00–23:00）验证至少一周稳定度后再评估长期续费。

${renderFaqSection(offersFaq)}
`
  );

  // 2. Process all 34 brands for /brands/* and /offers/* + 27 remaining for /reviews/*
  for (const b of brands) {
    const bPlans = plans.filter((p) => p.brandId === b.id);
    const bEv = evidence.filter((e) => e.brandId === b.id);
    const bHist = historicalPerf.filter((h) => h.brandId === b.id);
    const bCov = coverage.filter((c) => c.brandId === b.id && c.status !== 'unknown');
    const bCompat = compatibility.find((c) => c.brandId === b.id);
    const isHist = b.operatingStatus === 'historical';
    const isCom = b.commercialRank !== null;

    const covListText =
      bCov.length > 0
        ? bCov
            .map((c) => {
              const r = regionMap.get(c.regionId);
              return `${r ? r.name.replace('代理节点', '') : c.regionId}${c.nodesCount ? `（${c.nodesCount}个）` : '（覆盖未标点数）'}`;
            })
            .join('、')
        : '现有档案暂未披露具体国家名单（依据不虚构准则标注为待核实，不可默认覆盖或不支持）';

    const covTableRows =
      bCov.length > 0
        ? bCov
            .slice(0, 12)
            .map((c) => {
              const r = regionMap.get(c.regionId);
              return `| [${r ? r.name : c.regionId}](/regions/${c.regionId}/) | ${c.statusLabel} | ${c.nodesCount ?? '未标明总数'} | ${c.note || '按原始品牌或实测资料收录'} |`;
            })
            .join('\n')
        : '| （暂无逐地区书面清单） | 待核实 | 未披露 | 请以服务商实时后台节点列表为准 |';

    const evTableSection =
      bEv.length > 0
        ? `| 证据编号 | 测试时间戳 | 测试工具与协议 | 后端带宽与样本实况 | 局限性注记 |
| :--- | :--- | :--- | :--- | :--- |
${bEv
  .map(
    (e) =>
      `| \`${e.id}\` | ${e.testedTimeLabel} | ${e.tool || '标准测速'} / ${e.protocol || '常规'} | ${e.backendBandwidth || '见原图'} · ${e.summary || '见截屏细节'} | ${(e.limitations || []).join('；') || '单时间窗快照'} |`
  )
  .join('\n')}`
        : `现有证据仓库未收录 **${b.name}** 的原始 PNG/WebP 测速截图，本站严禁编造虚假速率数字或强行补充未见过的延时测试柱状图。`;

    const histTableSection =
      bHist.length > 0
        ? `| 测试地区 | 延迟参考 (非晚高峰) | 下行速度参考 (Mbps) | 与图证对比口径说明 |
| :--- | :---: | :---: | :--- |
${bHist.map((h) => `| ${h.regionName} | ${h.latencyMs ?? '—'} ms | ${h.downloadMbps ?? '—'} Mbps | 2026-10-19 历史文字表记录（无并发环境原图） |`).join('\n')}`
        : `在 2026-10-19 历史文本汇总表中，**${b.name}** 未单独列出逐地区数字记录，跨区表现需依托实测原图（如有）或实际购买月卡验证。`;

    // -----------------------------------------------------------------------
    // A. Upgrade 27 Remaining Brand Reviews (/reviews/<slug>/index.md)
    // -----------------------------------------------------------------------
    if (!TOP_7_SLUGS.has(b.slug)) {
      const angle = EXTRA_ANGLES[b.slug];
      const missingChecklist = angle?.missingList || [
        ...(bEv.length === 0 ? ['包含完整日期水印的真实实测测速截图'] : []),
        ...(bPlans.length === 0 ? ['全周期月/季/年分档明码标价表'] : []),
        ...(b.protocols.length === 0 ? ['底层加密传输协议细项披露'] : []),
        'AI（OpenAI/Gemini）及主流流媒体逐区域解锁实证清单与售后条款'
      ];

      const osCompatRows = [
        ['Windows / macOS 桌面', b.supportsClash === 'supported' ? 'Clash Verge Rev / FlClash / v2rayN' : b.supportsClash === 'conditional' ? '仅限官方桌面客户端或特定一次性 Clash 配置' : '官方专属 Windows / macOS 安装包', b.supportsClash === 'unsupported' ? '明确仅支持官方闭环软件' : '需核实最新面板导出一键参数'],
        ['Android 移动安卓', b.supportsClash === 'supported' ? 'CMFA / FlClash / v2rayNG' : '官方 Android APK 原生直连端', '建议只取 GitHub 官方版本或品牌直属页面签名包'],
        ['iOS / iPadOS 苹果', b.supportsClash === 'supported' ? 'Shadowrocket / Stash（外区正版）' : b.supportsClash === 'conditional' ? '仅特定买断套餐支持导出 Shadowrocket' : '视官方外区 App Store 上架说明或 TestFlight 而定', '切忌使用搜索引擎未知企业签名或共享 Apple ID'],
        ['Linux / OpenWrt 软路由', b.supportsClash === 'supported' ? 'OpenClash / Nikki / v2rayA' : '受专属客户端机制约束，暂不建议软路由网关', '软路由全家代理前务必校验通用导出能力']
      ];

      const peerTargets = isCom
        ? ['guangsuyun', b.slug, 'twilight', 'roxi']
        : ['guangsuyun', b.slug, 'worryfree', 'jilianyun'];

      const revFaqs = [
        {
          q: `${b.name} 的入门价格与流量重置口径有哪些必须注意的地方？`,
          a: `${b.name} 现有档案记载参考规格为：${b.entrySummary}，全库共收录 ${bPlans.length} 档完整价目。${bPlans.length === 0 ? '因缺分档全表，下单前请在官网实时核实计费周期及总价；' : '请重点区分每月重置配额与一次性永久总流量包；'}${isHist ? '同时因属 2026-08-09 历史存档，旧链接价格绝对不能默认当前有效。' : '建议首单从最低周期开始实网检验。'}`
        },
        {
          q: `${b.name} 能否直接导入 Clash Verge Rev、OpenClash 或苹果小火箭（Shadowrocket）？`,
          a: `${b.name} 在站内兼容矩阵中记载的策略为「${b.clientModeLabel}」。${b.supportsClash === 'supported' ? '支持第三方通用订阅导入，推荐桌面用 Mihomo 内核的 Clash Verge Rev，苹果用 Shadowrocket 并配置国内直连分流。' : b.supportsClash === 'conditional' ? '请注意！其第三方导出权限受到套餐类型约束（如仅限特定一次性套餐支持），普通周期订阅可能无法导入开源工具。' : b.supportsClash === 'unsupported' ? '明确不支持通用第三方订阅，只能运行官方配套专属软件，极度不推荐给软路由或高度定制规则玩家。' : '目前档案未明确书面写死开放导出政策，下单前务必先行在控制台确认或咨询官方确认。'}`
        },
        {
          q: `${b.name} 目前留存了多少实测数据，能证明它晚高峰绝对不卡吗？`,
          a: `本站目前留档 ${b.name} 原始截图 ${bEv.length} 张${bHist.length > 0 ? '以及 2026-10-19 历史文本参照记录' : ''}。依据严谨测试方法论，哪怕具备晚间截图或 9Gbps 单图，也不能将历史瞬时切片推论为永久全时段零抖动担保，务必亲自在自家本地运营商晚九点验证。`
        }
      ];

      await writeDoc(
        `reviews/${b.slug}/index.md`,
        `${makeFrontmatter({
          title: `${b.name}机场评测：套餐价格、线路资料、客户端与证据｜机场O`,
          shortTitle: `${b.name}评测`,
          description: `${b.name}独立深度评测（${b.recommendationLabel}）：核查 ${b.entrySummary}、${b.routes.join('/') || '待核实线路'}、${bEv.length} 张实测截图边界与第三方 Clash 兼容性指南。`,
          schemaType: 'Article',
          dataStatus: bEv.length > 0 ? 'measured' : isHist ? 'historical' : 'vendor_reported',
          statusLabel: bEv.length > 0 ? '实测截图 + 品牌档案' : isHist ? '历史档案隔离提示' : '品牌资料核验档案',
          faq: revFaqs
        })}

# ${b.name}机场深度评测：价格结构、线路边界、客户端政策与证据审计

> **Answer-First 核心结论**：**${b.name}**（站内顺位：${b.recommendationLabel} · 开业记录：${b.operatingSince}）在机场O 数据底座中的定位聚焦「${b.tagline}」。${isHist ? '<strong>重要历史警示：本品牌档案源自 2026-08-09 历史资料留存，现有推广入口与旧定价不可直接视作当前在售，请严格确认当前可用性后再作判断！</strong> ' : ''}目前入库入门基准为 **${b.entrySummary}**，线路资料标注 **${b.routes.join('、') || '待进一步书面核实'}**，客户端模式为 **${b.clientModeLabel}**。全站共为其归档 **${bEv.length} 张原始测速截图**${bHist.length > 0 ? '与 2026-10-19 历史文本记录' : ''}，下文从六大真实决策维度系统展开审计评估。

<AffiliateCta
  brand-name="${b.name}"
  affiliate-url="${b.affiliateUrl}"
  :coupons='${JSON.stringify(b.coupons)}'
  offer-path="/offers/${b.slug}/"
  :is-historical="${isHist}"
/>

## 一、${b.name}核心实体档案快照与关键参数表

| 核对维度 | ${b.name}档案公开记录 | 站内严谨口径注记 |
| :--- | :--- | :--- |
| **品牌归属 / 顺位** | ${b.name}（${b.recommendationLabel}） | 商业合作顺位与客观评测成绩完全隔离，互不取代 |
| **资料开业年份** | ${b.operatingSince} | 源自原始档案文本记录，不构成工商认证背书 |
| **入门规格与档位数** | ${b.entrySummary}（共录入 ${bPlans.length} 档完整价目） | 缺完整分档清单的品牌严禁站方私自推算未标周期总价 |
| **跨境传输线路资料** | ${b.routes.join('、') || '待进一步披露'} | 标称专线须协同实测延迟、抖动与超售程度交叉判断 |
| **传输加密协议栈** | ${b.protocols.join(' / ') || '暂缺详细书面披露'} | 如运行 VLESS 等现代协议需搭配 Mihomo 或 sing-box 新内核 |
| **客户端与导出限制** | ${b.clientModeLabel} | 是否允许导入 OpenClash / Clash Verge Rev 是分流关键边界 |
| **设备与倍率 / 带宽** | ${b.deviceLimit} · ${b.multiplier} · ${b.bandwidthClaim} | 任何标称端口带宽属共享上限，不代表个人满速 |
| **有效优惠 / 邀请码** | ${b.coupons.length > 0 ? b.coupons.map((c) => `\`${c.code}\`（${c.kindLabel}）`).join(' · ') : '当前无额外优惠代码'} | 实际立减条款与续费适用率以结账页面最终结算价为准 |

## 二、${angle ? angle.angleTitle : `${b.name}独立定位与核心数据审计边界剖析`}

${angle ? angle.focusBody : `**${b.name}**（全库档案 #${b.archiveOrder}）在机场O 实体库中的核心概括为「${b.tagline}」。根据可查书面资料，该服务记载路由特性为 ${b.routes.join('、') || '待进一步书面补充'}，用户入口兼容边界呈「${b.clientModeLabel}」。对于正在评估多品牌替换方案的普通用户而言，读懂 ${b.name} 的核心方法不是看孤立标语，而是将其 ${b.entrySummary} 起步成本与已保存的实测截图数量（${bEv.length} 张）一并权衡。`}

在日常选型横向天平上，评估 **${b.name}** 应当重点核验以下三项真实消费约束：首先确认自身设备是否与「${b.clientModeLabel}」契合，若家中有苹果 iPad、Mac 电脑或家庭路由器统一分发需要，必须确认订阅流能否导出通用规范；其次对缺乏详尽全档表格或尚未提供大并发测试原图的项目，严守「最小单月周期先行验证」防踩坑红线；最后关注节点地区分配现状（当前资料记述覆盖范围：${covListText}）。

## 三、${b.name}套餐价目精算、重置机制与单 GB 成本结构（共 ${bPlans.length} 档记录）

${formatBrandPlanTable(bPlans)}

${
  bPlans.length > 0
    ? `**精算财务点评**：从上表结构可见，${b.name} 收录的 ${bPlans.length} 档方案中最具参考坐标意义的门槛为 ${bPlans[0].planName}（${bPlans[0].priceCny !== null ? `¥${bPlans[0].priceCny}` : '待核实'} / ${bPlans[0].trafficDisplay}，单位参考成本 ${calcUnitPriceStr(bPlans[0])}）。对于刚接触本品牌的新户，请务必分清每月固定重置流量的常规周期档与无月清零周期的一次性买断包（如适用），避免误把年付一次性扣款视作允许分期按月支出的低廉月价。`
    : `**财务透明度披露**：由于原始档案仅提及 **${b.entrySummary}** 而缺省完整多周期明细表，机场O 严格维持“不虚构、不逆向编造未知月付或年付总价”的纪律。读者若有意向试用 ${b.name}，请在点击跳转后直接检查官方购买界面的实际起购档位、货币折算与自动续费状态。`
}

## 四、O-Atlas 地区分布与 O-Scope 实测截图及历史性能复盘

### 1. ${b.name}地区节点档案覆盖现状明细

${bCov.length > 0 ? `以下地区列表源自 ${b.name} 公开档案记录与实测样本匹配结果，任何未显露地区严格留在未知池不予补全：` : `${b.name} 目前在公开档案中缺失具体国家逐条列明资料，下表依法展示其待核实缺口：` }

| 目标地区或区域节点 | 资料入库确认状态 | 已知明确节点数 | 数据口径归属备注 |
| :--- | :--- | :---: | :--- |
${covTableRows}

### 2. ${b.name}原始测速截图与历史文本记录检查

${bEv.length > 0 ? `<OScopeReport brand-id="${b.id}" :limit="6" />` : ''}

${evTableSection}

${
  bHist.length > 0
    ? `### 3. 2026-10-19 历史文本参考性能记录\n\n${histTableSection}`
    : ''
}

## 五、六大平台客户端适配建议与同梯队品牌横向比对

${
  b.supportsClash === 'unsupported'
    ? `请高度留意：**${b.name}** 在现存档案记录内明确采用封闭式「${b.clientModeLabel}」，这意味着标准 OpenWrt 旁路由插件（OpenClash / Nikki / HomeProxy）与 macOS/Windows 开源桌面工具 Clash Verge Rev 均无法直接解析使用。如果您属于只安装了单独官方软件且仅求开箱即用浏览网页的人群，该策略省心直观；如果您具备跨终端分流硬要求，则需同步考察双端兼容品牌。`
    : `围绕 **${b.name}** 当前记载的「${b.clientModeLabel}」架构，建议各系统终端严守「官方开源仓库或正版外区商店」安全分发铁律，参考下表匹配本地软件内核（完整安装排查见 [六大平台客户端教程总库](/clients/)）：`
}

| 常见操作系统平台 | ${b.name} 建议适配客户端方案 | 实操避坑与订阅核实要点 |
| :--- | :--- | :--- |
${osCompatRows.map((r) => `| **${r[0]}** | ${r[1]} | ${r[2]} |`).join('\n')}

为了帮助读者将 **${b.name}** 放回客观行业参照坐标中定位，下表同步调取站内焦点参照品牌作并排参数核对（商业顺位与客观实测指标各自独立显示）：

${buildPeerMatrix(brands, peerTargets)}

## 六、${b.name}客观优势、使用限制、消费风险与待核实字段清单

- **真实可见优势亮点**：${b.tagline}；${b.routes.length > 0 ? `书面资料涉及 ${b.routes.join('、')} 通信路线架构；` : ''}${bEv.length > 0 ? `全库保留有 ${bEv.length} 张自带原始工具水印与时间窗口标记的截屏原图；` : ''}${bPlans.length >= 4 ? `完整披露了多达 ${bPlans.length} 档全生命周期价目利于理性核算单位流量。` : '基础门槛及对比参考线索明晰可读。'}
- **明确客观限制与避坑注意点**：${isHist ? '当前归入 2026-08-09 历史归档队列，所有老旧链接与价格存在高不确定性，切勿当作有效活跃促销买单；' : ''}${b.supportsClash === 'unsupported' ? '彻底屏蔽第三方 Clash 与小火箭导出，高度受限于官方软件支持度；' : b.supportsClash === 'conditional' ? '仅对特定一次性方案开放通用端，周期套餐导出条件严格；' : ''}${bEv.length === 0 ? '缺乏真实测速截屏留档，购买前难以提前研判本地三网实网吞吐上下限；' : '已存单次时间切片不可直接等同于全天候全年零波动担保；'}严禁在未完成本地单月测试前直接跨期充值多年付产品。
- **当前尚待补充或核实的项目清单（公开标注不隐瞒）**：
${missingChecklist.map((item) => `  - ${item}`).join('\n')}

${renderFaqSection(revFaqs, `## 七、${b.name}常见问题解答（FAQ）`)}

## 八、数据来源边界与关联延伸入口

- **关联专页与工具直达**：[查看 ${b.name} 商业转达页与注册入口](/offers/${b.slug}/) · [查阅 ${b.name} 完整实体参数档案](/brands/${b.slug}/) · [前往 O-Compare 消费决策工具横评](/tools/) · [返回 34 家深度评测目录](/reviews/)
`
      );
    }

    // -----------------------------------------------------------------------
    // B. Upgrade ALL 34 Brand Entity Archives (/brands/<slug>/index.md)
    // -----------------------------------------------------------------------
    const brandArchFaqs = [
      {
        q: `${b.name} 在机场O 数据底座中的主要信息来源与验证级别是什么？`,
        a: `${b.name} 当前归档状态为「${b.operatingStatusLabel}」，全库共录入 ${bPlans.length} 档套餐记录、${bEv.length} 张原始测速截图以及 ${bCov.length} 条地区覆盖信息。页面明确区分厂商公开规格文案与可核实实测切片，缺失项目维持待核实。`
      },
      {
        q: `如何在购前核实 ${b.name} 的最新客户端兼容性与真实可用节点？`,
        a: `本页下方客户端政策表与定价组件已绑定统一底座最新字段（记载策略：${b.clientModeLabel}）。因各机场随时可能调整面板后端配置或限时定价，建议跳转至官网注册页及阅读完整评测后再下单单月验证。`
      }
    ];

    await writeDoc(
      `brands/${b.slug}/index.md`,
      `${makeFrontmatter({
        title: `${b.name}品牌档案：官方参数、套餐数与实测状态｜机场O`,
        shortTitle: `${b.name}档案`,
        description: `${b.name}统一数据底座结构化实体档案：开业资料 ${b.operatingSince}、入库套餐 ${bPlans.length} 档、线路与协议明细、客户端兼容政策 ${b.clientModeLabel} 及证据留存盘点。`,
        schemaType: 'WebPage',
        dataStatus: isHist ? 'historical' : bEv.length > 0 ? 'measured' : 'vendor_reported',
        statusLabel: b.operatingStatusLabel,
        faq: brandArchFaqs
      })}

# ${b.name} 品牌统一实体档案（${b.recommendationLabel}）

> **Answer-First 实体定义**：**${b.name}**（规范标识 \`${b.slug}\` · ${b.recommendationLabel}）是机场O 统一数据模型中的第 ${b.archiveOrder} 号标准化品牌实体。本档案严格汇总其开源可考资料、全系价目组件、地区覆盖与协议关联关系；如需深入阅读优缺点评测、晚高峰解读与横评对比，请前往 **[${b.name}深度评测](/reviews/${b.slug}/)**。

## 一、${b.name}底层实体核心元数据总览表

| 实体字段标识 | 数据底座核定内容 | 字段核实边界与补充描述 |
| :--- | :--- | :--- |
| **品牌唯一 ID / Slug** | \`${b.id}\` / \`${b.slug}\` | 全站内链、Pricing 与 O-Compare 工具均依据该规范键读取关联 |
| **站点推荐或存档分类** | ${b.recommendationLabel} | 当前运行库档案标记：${b.operatingStatusLabel}（数据基准日期 ${b.verifiedDate}） |
| **档案记载运营年份** | ${b.operatingSince} | 仅反映原始采集文案声明起始年份，绝不构成官方担保 |
| **入库套餐规模与入门** | 共 ${bPlans.length} 档（基准：${b.entrySummary}） | 周期型月/年包与买断型一次性包在后台账本中严格分离核算 |
| **跨境线路与传输协议** | 线路：${b.routes.join('、') || '待核实'} ｜ 协议：${b.protocols.join(' / ') || '待核实'} | 区分硬件传输通道层与客户端加密握手层，杜绝两者混谈 |
| **设备上限与流量倍率** | ${b.deviceLimit} ｜ ${b.multiplier} ｜ ${b.bandwidthClaim} | 标称端口属分享上限；不同节点如存在差异倍率须进后台细查 |
| **证据及历史性能记录** | 实测截图：${bEv.length} 张 ｜ 历史文本：${bHist.length} 条 | ${bEv.length > 0 ? '保留原始工具水印与时间刻度的 PNG/WebP 证据在库' : '暂未获得截图原图，禁止靠想象虚构速度数据'} |

## 二、${b.name}全部入库套餐实时明细与定价组件

<PricingTable brand-id="${b.id}" :hide-brand-filter="true" />

${formatBrandPlanTable(bPlans)}

## 三、${b.name}地区覆盖分布与客户端兼容性实体关系表

在 O-Atlas 地区实体关系模型中，${b.name} 当前记载覆盖状况为：**${covListText}**。下表同步映射其在不同开源与专属生态软件内的接入适配边界（完整协议配置排查指南参见 [客户端知识库](/clients/)）：

| 地区或兼容生态实体 | 当前核实支持情况 | 面向消费决策的具体约束提示 |
| :--- | :--- | :--- |
| **第三方 Clash (Mihomo)** | ${b.supportsClash === 'supported' ? '已记录支持导出或兼容导入' : b.supportsClash === 'conditional' ? '附条件限制（例如仅限指定一次性包）' : b.supportsClash === 'unsupported' ? '明确不支持通用第三方订阅' : '暂缺书面支持声明（记作待核实）'} | 依赖 Clash Verge Rev、FlClash、OpenClash 精细分流的玩家必先校验 |
| **iOS 小火箭（Shadowrocket）** | ${b.supportsClash === 'supported' ? '支持常规订阅与扫码导入' : b.supportsClash === 'conditional' ? '仅限特定条件套餐支持导入' : '待核实或受专属封闭软件约束'} | 须自行持有合法海外区 Apple ID 正规买断使用正版端 |
| **官方自研独立客户端** | ${b.clientModeLabel} | 若使用自研安装包，请只从经过官方公告核实的域名渠道安全下载 |
| **已知地区实体记录数量** | 共计 ${bCov.length} 个地区进入已录或部分计数清单 | 任何未出现于明细文件中的国家与城市一律保持未知，不作虚假补全 |

## 四、${b.name}实体数据可信度分级说明与购前核查指南

围绕 **${b.name}**（档案排序 #${b.archiveOrder}）在当前库内的结构化记录，消费者应当遵循以下「四级交叉核查步骤」解读上面两张实体表，以免对标称参数或缺失字段产生误解：

1. **计费真实门槛审计**：${bPlans.length > 0 ? `目前共录得 ${bPlans.length} 档定价方案，起步门栏记录为「${b.entrySummary}」。阅读折合月价时请紧盯付款周期栏，确认年付总额与每月清零重置还是永久买断一次性总额的实质差异；` : `目前源档案仅提供了「${b.entrySummary}」这一概括门槛，缺失完整按月及按年明细表，因此必须进入服务商结账台面核查实际全周期报价与折算细则；`}
2. **跨平台客户端核查**：${b.name} 记载模式为「${b.clientModeLabel}」，涉及传输加密协议记录为「${b.protocols.join(' / ') || '待核实'}」。准备配合桌面 **Clash Verge Rev** 或软路由 **OpenClash / Nikki** 运行者，必须首先核实面板后台是否有明确的导出专链；
3. **地区节点与证据追溯边界**：${b.name} 现有地区资料范围为「${covListText}」，全库收录其原始测速截屏 **${bEv.length} 张**${bHist.length > 0 ? `及 2026-10-19 历史文本记录（${bHist.length} 项）` : ''}。${isHist ? '<strong>因属 2026-08-09 历史存档，上述旧有链接及数字不可直接认作今日仍正常开放售卖，需另行验证存活态。</strong>' : '无论图证多寡，首次下单均坚持从最低周期单月档入手于自家常用宽带晚高峰检验。'}

## 五、${b.name}透明跳转入口与衍生阅读通道

<AffiliateCta
  brand-name="${b.name}"
  affiliate-url="${b.affiliateUrl}"
  :coupons='${JSON.stringify(b.coupons)}'
  offer-path="/offers/${b.slug}/"
  review-path="/reviews/${b.slug}/"
  :is-historical="${isHist}"
/>

${renderFaqSection(brandArchFaqs, `## 六、${b.name}实体档案常见核查问题（FAQ）`)}

- **下一步深入查阅**：[阅读 ${b.name} 完整深度评测](/reviews/${b.slug}/) · [查看 ${b.name} 商业转达页与固定代表套餐](/offers/${b.slug}/) · [前往 O-Compare 横向工具](/tools/) · [返回 34 家机场大全](/brands/)
`
    );

    // -----------------------------------------------------------------------
    // C. Upgrade ALL 34 Brand Offer Pages (/offers/<slug>/index.md)
    // -----------------------------------------------------------------------
    const representativePlans = bPlans.slice(0, 3);
    const offerPlanRows =
      representativePlans.length > 0
        ? representativePlans
            .map(
              (p) =>
                `| ${p.planName} | ${p.billingCycleLabel} | ${p.priceCny !== null ? `¥${p.priceCny}` : '待核实'} | ${p.trafficDisplay}（${p.trafficCycleLabel}） | ${calcUnitPriceStr(p)} |`
            )
            .join('\n')
        : `| （按入门资料参考展示） | 依官方页面 | ${b.entrySummary} | 请前往结账页复核当期准确重置周期 | 暂不推算 |`;

    const offerFaqs = [
      {
        q: `通过本转达页链接前往 ${b.name} 官网注册下单，与直接注册有什么差别？`,
        a: `该入口属于机场O 的透明商业推广跳转通道（标注 rel="nofollow sponsored noopener"），您的结账价格与服务商官网完全一致；如有优惠码或指定邀请码（例如光速云 AMM 或 Roxi 邀请码 leon）需严格按页面说明自行填入核对。`
      },
      {
        q: `购买 ${b.name} 套餐前，本页无法提供担保的三大自查红线是什么？`,
        a: `第一，机场O 并非 ${b.name} 官方运营团队或退款客服；第二，具体在售价格、折扣到期时间及节点分布随时可能由运营方变动；第三，所有套餐首购建议优先选用最低预算或单月付先行自测本地宽带兼容。`
      }
    ];

    await writeDoc(
      `offers/${b.slug}/index.md`,
      `${makeFrontmatter({
        title: `${b.name}机场转达与官方注册入口｜机场O`,
        shortTitle: `${b.name}转达`,
        description: `${b.name}商业介绍与透明转达页：固定代表套餐展示、优惠码/邀请码说明、适用客户端门槛核对及合规注册入口（${b.recommendationLabel}）。`,
        schemaType: 'WebPage',
        dataStatus: isCom ? 'commercial' : b.operatingStatus,
        statusLabel: isHist ? '历史归档警示转达页' : isCom ? '商业重点转达页' : '品牌透明转达页',
        faq: offerFaqs
      })}

# ${b.name} 商业介绍与透明注册转达入口

> **Answer-First 透明身份与披露声明**：本页面由机场O（JichangO）独立建设维护，用于集中呈现 **${b.name}**（${b.recommendationLabel}）的代表性固定套餐、优惠码/邀请码信息与官方直达入口。${isHist ? '<strong>特别风险警告：该品牌属于 2026-08-09 历史资料归档，旧链接与价格存在较高停服或失效可能，跳转前务必自行查证其是否还在正常运营！</strong> ' : ''}请注意：**机场O 不是 ${b.name} 官方网站或客服团队**，全站推广连接含佣金属性但绝不影响评测客观立场；完整图文技术评测请移步 **[${b.name}深度评测](/reviews/${b.slug}/)**。

<BrandOfferCard brand-id="${b.id}" />

## 一、${b.name}固定代表性规格速览与结账前提条件

为了保证消费透明度并彻底杜绝“智能推荐、诱导替换”乱象，本页仅客观呈现在库记录的代表套餐及使用前置条件（完整多周期价目见 [价格数据库](/pricing/)）：

| 代表套餐档位 | 付款周期 | 档案记录价格 | 流量额度与周期规则 | 单 GB 参考基准 |
| :--- | :--- | :--- | :--- | :--- |
${offerPlanRows}

## 二、${b.name}注册下单与客户端接入四步自查清单

在点击按钮离开机场O 前往第三方服务商界面注册前，建议每位用户按以下针对 **${b.name}** 实际技术属性的顺序逐一勾选核实：

1. **客户端与订阅政策适配核查**：${b.name} 目前在库记录的客户端运行策略为 **「${b.clientModeLabel}」**。${b.supportsClash === 'supported' ? '在官方面板购买后可直接复制 Clash 或 Shadowrocket 订阅链接，配合推荐的开源 Mihomo 内核端（如桌面端 Clash Verge Rev / 安卓 FlClash / iOS 小火箭）一键导入配置。' : b.supportsClash === 'conditional' ? '务必核对其后台导出政策限制条件，不要用普通周期月付尝试强行导出不兼容的 Clash 订阅链接。' : '由于其属于封闭/待核实客户端生态，注册后请严格在官方面板内下载自带专用安装器使用，切勿安装来路不明网盘文件。'}
2. **优惠代码与邀请码核对填写**：${b.coupons.length > 0 ? `本站当前为 ${b.name} 录入的有效代码为 ${b.coupons.map((c) => `\`${c.code}\`（${c.kindLabel}）`).join('、')}。结账页输入后务必肉眼二次核对减免后的最终实付数字，切勿误以为全部特惠轻量或一次性包都自动打折。` : `${b.name} 当前档案中未附带公开优惠代码，实付金额请以官方结账后台页面实时显示的数字为准。`}
3. **跨宽带与实证预期管理**：全库目前为 ${b.name} 保存有 **${bEv.length} 张原始测速截图**${bHist.length > 0 ? '及 2026-10-19 非晚高峰历史参照表' : ''}，资料涉及线路标注 **${b.routes.join('、') || '待核实'}**。无论截图表现如何出色，不同城市、电信联通移动宽带及每日晚 20:00–23:00 拥堵状况千差万别，**务必以单月或小额门槛首单实网体验为最终买单依据**。
4. **个人账户密码独立隔离与凭证留存**：注册任何第三方服务均应使用全新高强度独立密码，切忌复用个人主邮箱与金融网站密码，并及时收藏好官方后台公示的备用防失联发布地址。

## 三、${b.name}买单后首周自测试验与防踩坑执行模板

完成账号开通并获取 ${b.name} 配置后，不要一次性把所有工作终端重度迁移或立即长期囤购多年付，推荐按照以下三天三步完成本地实网压力校准：

- **第一日接入与协议校准**：对照「${b.clientModeLabel}」在单台主力设备上安装最新正式版软件或官方客户端，核对系统自动校时准确（偏差低于 60 秒）并测试能否稳定拉取更新配置（${b.protocols.length > 0 ? `重点核实对 ${b.protocols.join('/')} 节点组的正常握手` : '检查各节点分组 URL-Test HTTPS 204 响应状态'}）；
- **第二日晚高峰真实并发验证**：选择每晚 **20:30–22:30** 黄金拥堵期，分别切入您最关心的区域节点（现有记录参考：${bCov.length > 0 ? bCov.slice(0, 5).map((c) => regionMap.get(c.regionId)?.name.replace('代理节点', '') || c.regionId).join('、') : '面板核心热门地区'}），测试 1080P/4K 视频拖拽加载缓冲速度与 AI 对话流稳定性，同步核查面板消费流量是否与 ` + '`1x` 基准比例一致' + `；
- **第三日售后政策与灾备梳理**：验证 ${b.name} 后台工单提交入口及公告防失联页面是否通畅有效；若日常依赖全天候跨境协作，切记在开源客户端同时保存一份如一次性流量包类的第二备选应急配置，防止单一线路日常维护或变更影响正常作业。

### 额外费用结构与 ${b.name} 透明披露复核声明

从财务透明度与风险控制立场出发，阅读 ${b.name} 本转达专页时请务必核验以下三项现实明细：第一，确认结账页面展现的最终实际支付货币及是否存在第三方支付通道手续费；第二，核对入门阈值（${b.entrySummary}）对应的是标准 30 天滚动周期还是自然月重置，并与全站 [${b.name}深度评测页面](/reviews/${b.slug}/) 中的待核实项目清单（含实测图片 ${bEv.length} 张、历史文本 ${bHist.length} 项）做同步交叉比对，确保所有决策信息透明、真实且不因推广立场产生任何隐瞒或过度美化。

${renderFaqSection(offerFaqs, `## 四、前往 ${b.name} 官网前常见合规问题（FAQ）`)}

## 五、深入对比、计算与评测返回通道

- **客观深度调研**：[返回阅读 ${b.name} 完整评测分析与限制清单](/reviews/${b.slug}/) · [查看 ${b.name} 实体底层档案](/brands/${b.slug}/)
- **价格与性价比对比**：[前往 232 条全库价格台账](/pricing/) · [开启 O-Compare 本地预算与倍率计算器](/tools/) · [返回全部转达目录](/offers/)
`
    );
  }

  console.log('gen-remaining-reviews-deep DONE: 2 hubs + 27 reviews + 34 brands + 34 offers upgraded.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
