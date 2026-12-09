import {
  makeFrontmatter,
  renderFaqSection,
  renderBrandDossiersForTopic,
  renderRegionDossiersForTopic,
  renderPlanTcoAnalysis,
  renderClientCompatDossiers
} from './shared-helpers.mjs';

function buildStdScenarioDoc({ title, shortTitle, description, statusLabel, h1, answerFirst, sections, faq }) {
  const fm = makeFrontmatter({
    title,
    shortTitle,
    description,
    schemaType: 'Article',
    dataStatus: 'editorial',
    statusLabel,
    faq
  });
  return `${fm}

# ${h1}

> **Answer-First 核心结论**：${answerFirst}

${sections.join('\n\n---\n\n')}

---

${renderFaqSection(faq)}

---

> **O-Matrix 场景合规提示**：应用平台地区解锁结果及客户端兼容性随时间动态演进（<code>data/availability.json</code>），请在实购后于常用宽带晚间亲测核心网站再大额续约。关联索引：[场景矩阵总览](/scenarios/) · [消费与预算工具](/tools/)。
`;
}

export function buildScenariosStandard(data) {
  const configs = [
    {
      slug: 'beginner',
      title: '2026新手机场零门槛入门指南：3步挑对软件与百元内稳妥起步方案｜机场O',
      shortTitle: '新手零门槛入门',
      description: '从零教新手分辨机场与VPN区别、怎么挑极简自研端或Clash Verge Rev/小火箭、首次月付花多少钱最防亏，附光速云/飞猫云/Roxi新手机制对比。',
      statusLabel: '新手入门向导',
      h1: '新手零门槛上车指南：不折腾软件代码、如何花二十块钱稳妥迈出第一步？',
      answerFirst:
        '第一次接触跨境代理软件的零基础新手，最忌上来就去买只能看源码改配置的极客工具或者一次性交两三百元长年费！正确起步动作分三步：**第一步预算死守 ¥18–¥25 月付（或 Roxi 免费限速流程验证）**；**第二步在“支持一键扫码的开源 Clash Verge Rev / 小火箭”或“带专属图文客户端（如光速云自研/飞猫云端）”二选一**；**第三步只开系统规则分流（Rule）让国内微信网页正常走本地直连，国外走香港/新加坡/日本 pool**。',
      brands: ['guangsuyun', 'flycat', 'twilight', 'ermaoyun', 'roxi'],
      lens: '对完全零基础小白在“专属客户端便捷度、售后文档友好性以及单月低成本撤退边界”上的真实友好度',
      regions: ['hong-kong', 'singapore', 'japan'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'flycat-plan-1', 'ermaoyun-plan-1', 'roxi-plan-1'],
      clients: ['clash-verge-rev', 'shadowrocket', 'flclash', 'v2rayng'],
      extraSection: `## 一、新手最易搞混的三个前置认知（省去 80% 搜故障帖时间）\n\n1. **“机场客户端软件”和“订阅账号套餐”是分开的两件事**：就像买宽带光猫（软件免费/或苹果小火箭 ¥2.99 美区买断）和充值移动电信上网话费（机场订阅链接）的关系；部分机场（光速云/飞猫/隐形人）也提供一键打包登录自研客户端省掉导入网址步骤。\n2. **不要一开软件就点“全局模式（Global）”**：全局模式会把淘宝、微信、银行 App 全部拉到海外机房兜一圈再回来，瞬间变卡且白费流量！始终保持默认 **规则模式（Rule）**。\n3. **苹果手机小火箭必须借/买正规美区等外区 ID 官方正版**：国区 App Store 已下架，切忌去网页下载来历不明的三方破解安装包。`,
      faq: [
        { q: '第一次用机场应该先买一年省钱还是买一个月试试水？', a: '强烈推荐先花 18–25 块钱买 1 个月！自己在家 Wi-Fi 和手机流量晚上九点都打开顺滑了，下个月再换半年或年付也不迟。' },
        { q: '买完机场后网页给了一串字母数字订阅网址不知道怎么用怎么办？', a: '如果你使用的是开源通用客户端（Clash Verge Rev / FlClash / v2rayNG / 小火箭），只需点官网页面上的「一键导入」按钮或复制该订阅 URL 粘贴到软件「配置/订阅」输入框点刷新即可。' },
        { q: '为什么有些专属客户端机场（比如飞猫云、隐形人）不让导出订阅到别的软件？', a: '厂商为简化小白操作并加强底层私有协议调度防护，只支持自家官方下载的桌面和移动软件，缺点是装不进家用电视盒子和软路由。' }
      ]
    },
    {
      slug: 'claude',
      title: '2026 Claude AI 极严防封节点推荐与洁净出口选型攻略｜机场O',
      shortTitle: 'Claude 专项',
      description: '深入剖析 Anthropic Claude 网页版与 Claude Code/API 对多手脏 IP 的极高容忍下限，提供单国稳态绑定、禁用香港及防连坐实战指南。',
      statusLabel: 'Claude 防封实战',
      h1: 'Claude 账户防秒封实操指南：极低欺诈分洁净出口选取、禁用香港与单节点锁定',
      answerFirst:
        'Anthropic Claude（含网页端 Pro 订阅及终端 Claude Code CLI 工具）是目前全网**风控防滥用算法最为严厉苛刻**的 AI 服务商！无数使用者仅仅因为机场自动切了两次邻国 IP 或混用 5 元高污染共享线路，新注册号便当场触发手机号重验甚至永久禁用。合规稳定使用 Claude 的死线规则是：**彻底规避香港一切节点、精选美国（如 DMIT 精品）/ 新加坡 / 日本高洁净节点（如光速云档案记载支持且实测网速稳健的集群）、配合单个节点静态死锁（忌用测速自动切线）并开独立浏览器 Profile。**',
      brands: ['guangsuyun', 'breezenet', 'twilight', 'roxi', 'u1s1'],
      lens: '面对 Anthropic 严厉风控探测引擎时，各家推荐方案的专线稳定性、洁净区间储备及高阶定制余量',
      regions: ['united-states', 'singapore', 'japan'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-5', 'roxi-plan-4', 'ermaoyun-plan-1'],
      clients: ['clash-verge-rev', 'shadowrocket', 'openclash'],
      extraSection: `## 一、为什么别人用得好好的 ChatGPT 节点，登录 Claude 却一秒惨遭风控弹窗？\n\n1. **Anthropic 对数据中心 ASN 黑名单更新频率极高**：如果一条线路混杂着海量廉价批号机器人在上面刷 Claude API，整段 C 类 IP 很快沦为黑名单。\n2. **零容忍“单会话期间国家归属地切换”**：你在终端里正跑着 Claude Code 构建长工程文件，客户端在后台悄悄把美国节点自动切去日本，哪怕仅一秒延迟变低也会直接破坏会话风控信任链。\n3. **严格要求 DNS 防泄露与英文系统语言环境配合**：建议在客户端启用 <code>Fake-IP</code> 配合安全境外 DoH，防止国内本地 DNS 请求透出真实位置。`,
      faq: [
        { q: '光速云截图档案里明确单独测过 Claude 吗？', a: '如实依据 <code>data/availability.json</code> 记录：光速云 2026-08-19 截图主要标定了 ChatGPT、Gemini、Netflix、Disney+、YouTube 与 TikTok 逐节点绿红；Claude 目前记录为「品牌资料记载支持（未单列在截图表中）」，实用请锁死高净美/新/日固定节点自行首日核查。' },
        { q: 'Roxi SVIP 宣传的“独享住宅 IP”是不是用 Claude 就绝对永不封号？', a: '不是绝对保证！不仅该“住宅 IP”目前尚未经机场O 第三方实网 ASN 检验，即便真拿到了住宅出口，如果同一个账户同时频繁换设备环境或触发账号异地充值异常，依然会招致封控。' },
        { q: '只是日常跑 Claude 网页和终端命令行，买多贵套餐才合适？', a: '流量消费每月极低（多半在 15GB 以内），重要在路线不要选几块钱万人直连公网！选 ¥25 光速云极速版/¥99 轻量版起或专精定制独享段最具性价比。' }
      ]
    },
    {
      slug: 'codex',
      title: 'Codex CLI 与 AI IDE（Cursor/Copilot）专线稳定性配置及节点选择｜机场O',
      shortTitle: 'Codex 与编程专线',
      description: '针对 OpenAI Codex CLI、GitHub Copilot、Cursor 及终端开发者：聚焦低 TLS 握手抖动、美日新 API 节点直达及终端环境变量代理解析。',
      statusLabel: 'AI 代码开发专项',
      h1: 'AI 编程终端（Codex CLI / Cursor / Copilot）网络优化：WebSocket 零断流、终端环境配置及低抖动专线',
      answerFirst:
        '在终端（macOS Terminal / Windows PowerShell / WSL2）运行 **Codex CLI、Claude Code、GitHub Copilot 或 Cursor** 与普通网页聊天的最大差异是：**长连接与高并发小包交互持续几十分钟不断**，同时很多命令行程序压根不理会浏览器的“系统代理”设置！要丝滑运行编码辅助：第一开启桌面端 **TUN 虚拟网卡接管终端全流**（或显式 export <code>HTTPS_PROXY</code>）；第二挑选 **IEPL/IPLC 专线（配合电信优选 AnyTLS / VLESS）** 并优先指向 **美国（OpenAI/Anthropic 源码主库区）或新加坡/日本低延时路由**。',
      brands: ['guangsuyun', 'breezenet', 'worryfree', 'ermaoyun', 'twilight'],
      lens: '满足全天候开发终端不丢包断链、GitHub 依赖拉取秒跑及 OpenAI/Google API 低延迟返回能力',
      regions: ['united-states', 'singapore', 'japan', 'hong-kong'],
      plans: ['guangsuyun-plan-6', 'guangsuyun-plan-1', 'breezenet-plan-4', 'ermaoyun-plan-1', 'guangsuyun-plan-7'],
      clients: ['clash-verge-rev', 'flclash', 'mihomo-party', 'sing-box'],
      extraSection: `## 一、终端编程与 IDE 工具连不上海外 API 的三处最常见卡点（与网速无关！）\n\n1. **只开了普通 System Proxy（端口 7897/7890），没在 Shell 里设代理也没开 TUN 模式**：导致 Chrome 浏览器飞快，但命令行的 <code>curl</code> / <code>codex</code> / <code>git push</code> 全走裸奔直连直接超时。\n2. **晚高峰跨省 163 丢包打断 SSE/HTTP2 长流传输**：编写一个百行函数到第 80 行突发一次 1500ms 丢包，终端直接吐出 <code>Connection reset by peer</code> 报错，上下文前功尽弃。此时光速云电信 AnyTLS 分组与双架构 147 不限时备线能显著保底。\n3. **混合代理 Git / Docker / npm 却忘记配国内镜像豁免或用完小流量**：Docker 拉几个几十 G 镜子别让无意义国内源走宝贵代理，在规则内直连国内源更省流量。`,
      faq: [
        { q: '为什么运行 Codex 或 Cursor 时老感觉提示响应要卡一秒多才开始吐字？', a: '一方面取决于大模型 API 首字计算耗时（TTFT），另一方面国内电信/联通若直接连向美西非优化节点存在 200ms+ 握手来回及三次重传。先在本地跑新加坡或日本专线中转、或使用 DMIT 三网精品美区能大幅消减前段网络白等时间。' },
        { q: '程序员写代码和同步 GitHub 仓库一个月需要多大的流量套餐？', a: '只要不拿代理下几十 GB 影音视频和未加密大型镜像，单纯高频调代码 API 和拉文本源码，每月往往只需 10GB–40GB，¥99/年轻量版（69GB/月）非常合算。' },
        { q: 'WSL2 / Linux 虚拟机里怎么无缝吃上 Windows 主机的科学代理？', a: '使用 Clash Verge Rev 开启「TUN 模式」或打开「允许局域网连接（Allow LAN）」，然后在 WSL2 内配置指向宿主机的代理变量或桥接网关即可。' }
      ]
    },
    {
      slug: 'cross-platform',
      title: '2026全平台通用机场推荐：Windows/Mac/iOS/Android/Linux/OpenWrt 一键同步｜机场O',
      shortTitle: '全平台兼容同步',
      description: '跨设备无缝切换的核心底线：坚决排除仅限封闭单一桌面客户端的机场，精选全面兼容 Mihomo 与 sing-box 全家桶多端的推荐名单与规则云同步指南。',
      statusLabel: '跨平台兼容性清单',
      h1: '六大操作系统无缝协同指南：挑选真正支持标准订阅导出、全端通吃的机场品牌',
      answerFirst:
        '当你的数字设备清单涵盖 Windows 台式机、MacBook 笔记本、安卓手机、iPhone/iPad、Linux 服务器甚至 OpenWrt 家庭网关时，**最核心的排雷红线就是绝对避开只提供私有封闭 App 的机场！** 全库推荐榜里，**光速云（全套兼容 Clash / 小火箭及自研，涵盖 SS+VLESS+AnyTLS）、微风网络、二猫云、星岛梦、唯兔云、极连云与光年梯** 均支持开源标准 URL 导入；再借助 **Clash Verge Rev / FlClash / Karing** 与苹果端 **Shadowrocket / Stash** 即可打通全平台六系统同源配置！',
      brands: ['guangsuyun', 'breezenet', 'ermaoyun', 'weitu', 'starland'],
      lens: '横跨桌面 PC、移动双端以及极客 Linux / OpenWrt 软路由生态的协议导出通用度',
      regions: ['hong-kong', 'japan', 'singapore'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-2', 'ermaoyun-plan-1', 'weitu-plan-2', 'breezenet-plan-4'],
      clients: ['clash-verge-rev', 'flclash', 'karing', 'shadowrocket', 'openclash'],
      extraSection: `## 一、封闭自研客户端 vs 标准通用订阅机场：全生态生命力差距在哪？\n\n- **通用标准订阅派（推荐主力选择）**：面板直接下发 Base64 或 YAML 规则配置，用户可以在 GitHub 开源审计的 **Mihomo/sing-box** 最新内核里自由运行，随时一键在 Win/Mac/iOS/Android/Linux/OpenWrt 六端迁移与定制规则，彻底告别“换了个路由器或电脑品牌机场直接废掉”的隐患。\n- **纯封闭自研软件派（如飞猫云、隐形人等记录案例）**：上手看似点两下就能连，一旦你想装进客厅 Apple TV 看 4K Netflix、在 Ubuntu 命令行里走代理拉包、或者用家里 OpenWrt 分流全屋智能设备时，往往找不到标准配置导入入口。`,
      faq: [
        { q: '同时在公司 Windows 和家里 Mac 上班，有没有界面、内核与配置文件一模一样的软件？', a: '有！**Clash Verge Rev** 与 **FlClash** 在 Windows、macOS（含 Apple Silicon M 芯片）及 Linux 桌面端均原生提供高度统一的图形界面与 WebDAV 一键云端备份规则，五分钟完成多端配置迁移。' },
        { q: '为什么光速云既做自研端又开放 Clash 和小火箭导入？', a: '这种“双轨兼容策略”对用户最友好：纯新手不想配软件可以下官方客户端直接登，有经验的玩家和软路由发烧友直接复制订阅网址跑原生开源内核。' },
        { q: 'Roxi 目前是否已明确支持六大平台所有主流开源订阅格式？', a: '按目前档案记载状态，Roxi 尚未补齐第三方客户端与各协议详尽兼容性核实表（仅标明了 3/5 台设备限制与付款方式），使用多端复杂生态前务必先用免费版或单月测试订阅格式。' }
      ]
    },
    {
      slug: 'daily',
      title: '2026日常办公与网页浏览机场推荐：高性价比稳线与轻度订阅指南｜机场O',
      shortTitle: '日常网络访问',
      description: '针对不折腾 4K 巨型视频、只追求每天顺畅查 Google/GitHub/学术文献、收发海外邮件与社交的日常稳态用户选型推荐。',
      statusLabel: '日常办公标准配置',
      h1: '日常稳定上网怎么选不花冤枉钱？日用网页、查资料与社交场景最优机场配比',
      answerFirst:
        '绝大多数日常办公和资料查询消费者并不需要动辄 500GB–1TB 的天价水库大包！每天打开 Google Search、Gmail、Wikipedia、GitHub 与社媒文字图片流，一整个月实际消耗往往稳稳控制在 **20GB–80GB** 之间。最精明的日常买法是：**先用 ¥18–¥25 月付（如光速云极速版 ¥25、极连云 ¥18、二猫云 ¥20）测稳一周晚高峰，满意后视习惯继续留用入门月付，或直接降档切换 ¥79.9–¥99/年 轻量年付小包（光速云轻量版 ¥99/年 69GB 月重置）!**',
      brands: ['guangsuyun', 'jilianyun', 'ermaoyun', 'starland', 'weitu'],
      lens: '针对全天候网页首包加载速度、日常断线极小化以及低资金年度日常养号花费的均衡表现',
      regions: ['hong-kong', 'taiwan', 'japan', 'singapore'],
      plans: ['guangsuyun-plan-6', 'weitu-plan-7', 'ermaoyun-plan-5', 'jilianyun-plan-1', 'guangsuyun-plan-1'],
      clients: ['clash-verge-rev', 'shadowrocket', 'v2rayng', 'flclash'],
      extraSection: `## 一、日用消费者挑机场最该看重（以及最该忽略）的指标清单\n\n- **真正关键的三个日用指标**：① 晚上 20:30–22:30 打开海外网页的首包毫秒加载响应（香港/台湾/日本/新加坡节点冗余数越多越不挤）；② 浏览器不开全局、靠标准规则自动分流国内网页秒速打开；③ 不限设备或够日常 2–3 台随身手机笔记本并挂。\n- **最不值得多掏钱的宣传泡沫**：单线程极限拉满 500MB/s 与日常秒开图文网页体感毫无差异；只要能稳稳保住 **5–15MB/s（40–120Mbps）且 0% 丢包抖动**，就已经比绝大多数花哨大厂舒服得多。`,
      faq: [
        { q: '日常上网用新加坡、香港还是日本最好？', a: '日常网页浏览首推 **香港（最低 RTT 仅 20–31ms）** 与 **台湾/日本/新加坡** 自动测速池，点开网站如本地直连一样干脆；涉及需要调用 Google AI/OpenAI 服务再走相应地区分流即可。' },
        { q: '99 元/年的轻量年付（如光速云 69GB/月）如果某个月出差突然看高清视频超标用完了怎么办？', a: '最聪明的预防动作是：主账户用着 99 元轻量年付省钱，手里再以 ¥99–¥147 囤一张不限时通用包（例如二猫云 ¥99/100GB 或光速云 147/247GB）作紧急补给备线——平时完全不动备线流量，月底急用时临时切过去顶几天。' },
        { q: '电脑和手机每天一直开着代理不关，会大幅额外偷跑手机流量和电脑电量吗？', a: '现代软件（Clash Verge Rev / Shadowrocket）在规则分流状态下，所有国内日常视频音乐微信全走本地直连，几乎不会消耗代理流量也不费几毫瓦电量。' }
      ]
    },
    {
      slug: 'desktop',
      title: '2026电脑端（Windows & macOS）机场代理与客户端最佳拍档指南｜机场O',
      shortTitle: '电脑网络优化',
      description: '专注 Windows 10/11 与 macOS (Intel / Apple Silicon) 桌面端高生产力联网：详解 Clash Verge Rev/FlClash/v2rayN 安装调优、TUN模式与机场选型。',
      statusLabel: '桌面 PC & Mac 指南',
      h1: '电脑端（Windows / macOS）上网全攻略：主流桌面客户端、TUN 虚拟网卡调优及高吞吐机场适配',
      answerFirst:
        '桌面电脑（Windows 10/11 与 macOS）拥有全平台最强的 CPU 加解密算力与最高有线/Wi-Fi 物理网卡上限，是唯一能够真正榨干机场 **300–546MB/s** 超高带宽实力的硬件载体！桌面体验核心抓两点：**客户端优先安装正在活跃维护更新的 [Clash Verge Rev](/clients/clash-verge-rev/)、FlClash 或 Mihomo Party（全面彻底淘汰停止更新的原版 Clash for Windows）**；**机场首选同时具备 IEPL/VLESS 高并发大吞吐证据且支持开放规则导出的品牌（如光速云、微风、无忧、二猫云）**。',
      brands: ['guangsuyun', 'breezenet', 'worryfree', 'twilight', 'ermaoyun'],
      lens: '面向桌面重度下载、大屏多标签办公及支持最新开源桌面内核（Mihomo / sing-box）的吞吐性能检验',
      regions: ['hong-kong', 'japan', 'singapore', 'united-states'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-2', 'breezenet-plan-1', 'worryfree-plan-1', 'roxi-plan-1'],
      clients: ['clash-verge-rev', 'flclash', 'v2rayn', 'mihomo-party', 'surge'],
      extraSection: `## 一、电脑端设置“不卡顿、不污染本地局域网”的三个高级调优开关\n\n1. **System Proxy（系统代理）vs Service Mode TUN（虚拟网卡接管）**：普通网页用浏览器走系统代理最轻快；一旦需要用桌面客户端软件（如 Discord 语音、Steam、终端 Git、Cursor IDE）且发现软件拒绝读系统代理时，开启 Clash Verge Rev 里的服务模式 + TUN 开关即可实现操作系统全局无死角代理。\n2. **MacBook Apple Silicon (M1–M4) 务必下载 arm64 原生镜像**：不要错装成 x86_64 转译包导致耗电风扇狂转，原生 Apple Silicon 核心即使跑满千兆 VLESS 加密吞吐占用也极低。\n3. **定时清除系统浏览器过期代理插件（如冲突的 SwitchyOmega 或旧 VPN 客户端残余）**：多套代理工具共存开两个 TUN 必定导致断网撞车。`,
      faq: [
        { q: '老牌好用的 Clash for Windows 和 ClashX 为什么现在到处都劝别用了？', a: '因为原版 Clash 内核早在 2023 年底就已经彻底停止官方开发与闭源删库！继续沿用远古内核既无法导入现代 VLESS Reality 与光速云电信专用的 **AnyTLS** 节点，更暴露在已披露的旧版本安全漏洞风险中；应即刻平替迁移到界面几乎一致且采用全新 Mihomo 核心的 **Clash Verge Rev** 或 **FlClash**。' },
        { q: '为什么我家拉的是千兆电信光纤，用电脑跑光速云测试怎么没像站内 9Gbps 图一样飙到 400MB/s？', a: '这属于常识性物理边界：`9Gbps` 是机房端服务器测试环境上限，你家拉的“千兆家用宽带”物理理论峰值即 **1000Mbps ÷ 8 = 125MB/s**（扣除协议包头实得常在 90–115MB/s）；跨省经过公网出口再由长沙电信实测单线程往往在 20–50MB/s（约 200–400Mbps），已远超看 4K 视频所需的 3–5MB/s 十几倍有余！' },
        { q: '电脑关机或重启后突然所有国内外网页都上不去了怎么办？', a: '九成是因为关机前软件异常退出没能自动清理掉 Windows/macOS「系统代理端口 127.0.0.1:7897」设置！进操作系统网络代理设置把手动开关拨回关闭，或重开客户端再正常退出即可秒复原。' }
      ]
    },
    {
      slug: 'disney-plus',
      title: '2026 Disney+ 4K IMAX 解锁实测对比：哪些机场地区节点最稳定？｜机场O',
      shortTitle: 'Disney+ 解锁专项',
      description: '依据 2026-07-18 无忧链接 50/50 及 2026-08-19 光速云 62/70 节点实测报告：准确拆解港/日/新/美解锁率差异与欧美欧洲地区容易失败的底层原因。',
      statusLabel: 'Disney+ 实测解剖',
      h1: 'Disney+（迪士尼+）解锁与防 Error 83 错误选型指南：基于站内 62/70/50 节点实测对照',
      answerFirst:
        'Disney+ 对代理 IP 机房段的拦截精准度往往比 Netflix 还要反复无常（常弹 `Error 83` 地区不可用警告）。依据站内实录两套真实全量截图验证：**[无忧链接](/reviews/worryfree/)** 2026-07-18 50 节点图显示 **50/50 全部绿色通过**；**[光速云](/reviews/guangsuyun/)** 在 62 节点 SS 图里实测 **香港/日本/新加坡/美国/马来西亚绿灯解锁**（而当时测试的台湾/法/德/英/土/泰出现部分失败），而在 70 节点 VLESS 测试图上则显示 **港/新/日/美/台主流多数均亮绿灯**！追 Disney+ 优先死锁 **香港、新加坡、日本与美国** 主力池最稳妥。',
      brands: ['worryfree', 'guangsuyun', 'breezenet', 'ermaoyun', 'starland'],
      lens: '在 Disney+ 严厉版权 IP 侦测过滤机制下，实测过关率最高的主推国家节点集群',
      regions: ['hong-kong', 'singapore', 'japan', 'united-states'],
      plans: ['worryfree-plan-1', 'guangsuyun-plan-2', 'guangsuyun-plan-3', 'breezenet-plan-4', 'roxi-plan-4'],
      clients: ['clash-verge-rev', 'shadowrocket', 'stash', 'openclash'],
      extraSection: `## 一、看懂光速云双测试样本给 Disney+ 用户的珍贵实战提示\n\n1. **千万别默认随便点开欧洲或冷门小国也能看 Disney+**：正如 08-19 SS 截图清晰暴露的，英法德土泰节点虽然连通上网很快，但 Disney+ 对这批非重心地区的反代理库拦阻率远高于主力的港/日/新/美大集群。\n2. **同一品牌下优先调度 VLESS 新协议大集群**：同家 70 节点 VLESS 测试样本显示台湾地区及五大主流区域的通过面比早先常规组合更广泛；如果手机/Apple TV 打开报 <code>Error 83</code>，直接清一次 App 缓存切换节点序号至香港或新加坡另一条分支即可恢复。`,
      faq: [
        { q: '用香港节点看 Disney+，字幕和片库跟用美国节点看一样吗？', a: '完全不同！香港区拥有极丰富的繁中字幕、港剧与华语动画及同步上映热剧（对大陆用户观影体验最友好），而美国区则以完整英文原生漫威/星战大库见长，部分老片缺少中文字幕。建议规则设定好常用香港/新加坡为主、美区按需手切换。' },
        { q: '为什么手机或电脑网页能看，电视盒子的 Disney+ App 一点播放就报错？', a: '往往是电视盒子 DNS 被本地宽带路由偷劫持，或者电视版 App 比浏览器强行校验了更严格的 IPv6/地理泄露标签。建议在软路由或手机关闭不兼容的裸 IPv6 漏水并开启内置防泄漏加密 DNS。' },
        { q: '看一小时 Disney+ 4K 大约花多少流量，¥99 年付小包撑得住吗？', a: '高码率 IMAX Enhanced 画质约每小时消耗 6–9GB；若只周末看一两部电影，99 元轻量（69GB/月）勉强够用；天天晚上刷剧的家庭还是推荐流光版（268GB）或量子版（568GB）。' }
      ]
    },
    {
      slug: 'family',
      title: '2026家庭全屋共享机场推荐：防超设备限制、软路由统管与儿童端合规规则｜机场O',
      shortTitle: '家庭全屋组网',
      description: '全家人多手机、电视盒子与平板联网解决方案：对比各品牌设备数门槛与 OpenWrt 旁路由全局转发成本，帮三五口家庭省下一半各自零散买单的冤枉钱。',
      statusLabel: '家庭组网专项',
      h1: '家庭全屋网络加速方案：如何用一个高性价比大流量账号带飞全家人所有智能设备？',
      answerFirst:
        '与其家里三四口人各自买一份 ¥20/月 独立机场（合计每月白花 ¥60–¥80 还经常有人忘续费掉线），不如采用 **“一台百元 OpenWrt 旁路由（跑 OpenClash / Nikki）+ 1 份支持通用 Clash 导入且大流量（268GB–900GB）的开放型主力订阅”** 统一接管全家手机、电脑与客厅大屏！关键防雷要点：**必须避开限制仅 3 台并发直连或禁止第三方导出的封闭品牌（如飞猫云、隐形人），首选部分档位不限设备且含实测背书的 [光速云](/pricing/guangsuyun/)（流光/量子/无界版）或微风、二猫云等通用协议服务。**',
      brands: ['guangsuyun', 'breezenet', 'twilight', 'ermaoyun', 'starland'],
      lens: '衡量多成员家庭并网后“软路由统管稳定性、总流量抗造度以及避免设备封锁风险”的核心能力',
      regions: ['hong-kong', 'singapore', 'japan'],
      plans: ['guangsuyun-plan-2', 'guangsuyun-plan-3', 'guangsuyun-plan-4', 'twilight-plan-3', 'breezenet-plan-2'],
      clients: ['openclash', 'nikki', 'passwall2', 'homeproxy', 'stash'],
      extraSection: `## 一、构建零维护“全家无感上网”家庭旁路由架构三原则\n\n1. **把规则过滤放在路由器，不在家中老人或孩子的手机上安装任何复杂开关**：连入家里 Wi-Fi 即无感可用海外学习平台、苹果商店提速及电视 4K，国内淘宝微信直连毫秒走本地光纤不经过代理流量计费。\n2. **务必搭配一份百元级不限时备线写入路由器自动容灾（Fallback）组**：如果某天晚间主人正在出差、家里主播线突发海缆波动导致全家网课停顿，路由器 3 秒自动把线路跳去备线（如光速云 147 / 二猫云 99 不限时），父母伴侣完全零感知无痛衔接！\n3. **为重度用户和家庭电视单独分配流量限额或独立策略组**：避免客厅大屏忘关 4K 自动连播一整宿把本月剩余两百 G 全部跑干。`,
      faq: [
        { q: '家里已经有运营商送的路由器，不想重折腾全屋主路由，怎么极简加装旁路由网关？', a: '百元二手买个带千兆网口的 ARM64 小盒子（如友商成品小主机/R2S/x86 软路由）刷好 OpenWrt，用网线连在主路由 LAN 口作为「旁路由网关」，只需要看电视和外网的电脑/Apple TV 把网关和 DNS 指到这台小盒子即可，完全不影响原宽带稳定性！' },
        { q: 'Roxi SVIP 限制 5 台同时在线，装在路由器上还能全家十台手机平板一起用吗？', a: '路由器向外对接一般表现为一个客户端实体（但并发连接过多仍需警惕面板识别阈值）；更重要的是当前尚未确认 Roxi 完整订阅格式是否无门槛支持 OpenClash 导入，在家庭旁路由场景不如已被大量玩家证实全面开放导入的光速云/微风省心。' },
        { q: '全家共享一个月应该买多大流量包比较从容不断网？', a: '无频繁 4K 客厅大电视连续播放选 ¥34/268GB（光速云流光版）已然充沛；若每天客厅 4K 大电视看剧超两小时，建议从 **¥68/568GB 量子版** 起步。' }
      ]
    },
    {
      slug: 'high-traffic',
      title: '2026重度大流量用户场景选型：500GB–1.6TB 带宽实效与防缩水攻略｜机场O',
      shortTitle: '重度大流量场景',
      description: '专治高清原盘影视发烧友、大型 Git/HuggingFace 模型仓库拉取者与工作室团队的月度“流量饥渴症”：对比在库 500GB+ 大流量池真实吞吐支撑。',
      statusLabel: '大流量高吞吐场景',
      h1: '月耗 500GB–1TB+ 重度场景选型攻略：从实测高吞吐底座、1x 倍率到性价比核算',
      answerFirst:
        '当工作流涉及频繁拉取几十 GB 级的 HuggingFace 权重、Docker 多架构镜像、同步云盘原图或全家人连续狂追 4K/8K 原盘画质视频时，只有 **“真高带宽硬件（实测几百 Mbps 以上）+ 1 倍率透明扣费 + 568GB–1.6TB 月度大水库”** 同时满足才不卡手。全库优选推荐重心落在 **[光速云量子版（¥68/568GB）与无界版（¥138/900GB）](/pricing/guangsuyun/)**（具备 9Gbps 测试 447MB/s 及多地 50MB/s+ 三网图实证与部分套餐明标 1x 倍率），以及超高面额高性价选项 **[Roxi SVIP（¥37.50/800GB）](/pricing/roxi/)**。',
      brands: ['guangsuyun', 'breezenet', 'roxi', 'twilight', 'u1s1'],
      lens: '面对单日几十 GB 持续高流量倾泻时，各品牌底层专线承载极限、吞吐耐受度及是否存在暗中限速条款',
      regions: ['hong-kong', 'singapore', 'japan', 'united-states'],
      plans: ['roxi-plan-4', 'guangsuyun-plan-3', 'guangsuyun-plan-4', 'twilight-plan-4', 'u1s1-plan-4'],
      clients: ['clash-verge-rev', 'v2rayn', 'openclash', 'sing-box'],
      extraSection: `## 一、大流量场景最容易遭遇的“三连暗坑”（看懂再下大包）\n\n1. **“账面给 3000GB，单点峰值却只剩 2Mbps”的虚假水库**：如果基础设施端本身连晚高峰 15Mbps 都跑不稳，哪怕给你配十个 TB 一样要急出高血压。\n2. **“部分热门高速节点偷偷设成 2 倍、5 倍消耗”**：看了一部 50GB 视频文件账单秒少 150GB，优先挑明文支持 1x 标准流量的档期。\n3. **大流量场景必须警惕单节点长期满载导致的厂商防滥用流控**：拉几十上百 GB 超大文件建议善用并发下载工具适度分散或尽量错开晚 21:00–22:00 高敏娱乐拥堵尖峰。`,
      faq: [
        { q: '为什么同样叫“大流量”，小明 Cloud 16 元给 3000GB 却不推荐用作主力重度生产？', a: '因为 16 元在商业基础设施采购账本里远远负担不起 3000GB 真专线流量带宽（每 GB 仅半分钱）；在缺少任何实网测速截图和正规 IEPL/IPLC 档案确认前，极其容易遭遇高丢包超售，重度生产力场景不该押宝在超低价极端标量上。' },
        { q: '把百 GB 开源模型从 HuggingFace 拖回本地，走香港、新加坡还是美国节点最快？', a: '优先连向实测吞吐极强的 **新加坡或香港** 集群，如果遇到光速云 9Gbps 测试的 VLESS 集群或微风 546MB/s 级链路，千兆宽带几乎直接拉满（百兆约 11MB/s，千兆可达几十上百 MB/s）。' },
        { q: '如果这个月不小心提前跑完 568GB，能否中途重置或单买临时应急流量？', a: '多数面板允许提前购买重置包或提前手动结算新周期；不过最佳习惯是手里保留一张 **光速云 147（247GB）** 或 **二猫云 99（100GB）** 不限时池在最后三天临时顶一顶，避免提前花钱重写覆盖老周期未完日期。' }
      ]
    },
    {
      slug: 'mobile',
      title: '2026手机端（iPhone iOS & Android）机场推荐与省电稳定连线指南｜机场O',
      shortTitle: '手机端网络优化',
      description: '覆盖随身移动 4G/5G 基站漫游痛点：深入对比 iOS 小火箭/Stash 与 Android Clash Meta/v2rayNG，解决移动信号切换断链、耗电异常及广西移动/电信实测匹配技巧。',
      statusLabel: '移动端随身全攻略',
      h1: '手机机场（iOS / Android）移动全场景指南：基站切网秒连、省电防掉线与移动客户端优选',
      answerFirst:
        '在手机端（iOS / Android）用机场和坐着连家里 Wi-Fi 最大的不一样是 **网络载体每秒钟都在切换（家里 Wi-Fi 进电梯切 5G 基站、再进地铁切 4G）**！旧协议和劣质直连遇到 IP 变动就假死卡转圈。移动随身最优组合是：**协议选支持 0-RTT 或平滑重连的 VLESS / Trojan / AnyTLS（光速云实测广西移动 2Gbps 跑出 53MB/s 且多协议冗余）；iOS 端首选用 $2.99 美区一次买断的 [Shadowrocket（小火箭）](/clients/shadowrocket/)（或 Stash），Android 首选 Clash Meta for Android / v2rayNG / FlClash！**',
      brands: ['guangsuyun', 'flycat', 'roxi', 'ermaoyun', 'jilianyun'],
      lens: '面对移动网络频繁跨基站重连痛点时，多协议防卡死能力、手机专属端易用性及移动宽带实测吞吐表現',
      regions: ['hong-kong', 'singapore', 'japan'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'roxi-plan-1', 'ermaoyun-plan-1', 'jilianyun-plan-1'],
      clients: ['shadowrocket', 'stash', 'clash-meta-android', 'v2rayng', 'flclash'],
      extraSection: `## 一、手机上网为什么老感觉“挂着 VPN 耗电发烫还经常断连”？四大省电顺滑秘籍\n\n1. **禁止在苹果/安卓上启用无意义的“高频后台实时测速心跳”**：每隔十几秒循环向全部六七十台海外服务器 Ping 一次不仅让手机基带芯片休眠不了掉电如流水，还极易把流量全刷空！\n2. **警惕中国移动 4G/5G 基站夜间对 Hysteria 2 高频 UDP 发包的精准杀流**：手机卡用的是中国移动的话，遇到连接上去过两分钟完全没速度，赶紧改连 **Trojan / VLESS+TLS / AnyTLS** 这种伪装极逼真的 TCP+TLS 路线。\n3. **苹果手机 iOS 务必检查“按需连接（On Demand）”开关**：打开后从家里 Wi-Fi 跨出大门切换到移动 5G 瞬间自动重构加密隧道，无须每次手动解屏重新开关小火箭。\n4. **只在谷歌商店官网与对应开源发布页下安卓 APK**：严防假冒网站捆绑木马应用（如本次风险记录重点提醒排查山寨 Google Play NekoBox！）。`,
      faq: [
        { q: '苹果手机在中国区 App Store 搜不到 Shadowrocket（小火箭）怎么正版安装？', a: '绝对不要在百度随便点来路不明的共享“免越狱安装企业证书”，极大概率盗号或失效！正确合法渠道是注册一个美区/港区个人 Apple ID，使用美区礼品卡充值买断官方正版（一次约 $2.99 美元永久归属个人账户）。' },
        { q: '为什么我在手机上连好代理后，打开微信发图片或淘宝刷首页也突然变慢了？', a: '检查一下是不是在客户端里点成了「全局代理（Global/Proxy）」！立刻切回「配置/规则分流（Rule / Config）」，让国内高频率 App 全走本地直连，体验马上恢复丝滑且省下一大把流量。' },
        { q: 'Roxi VIP 的 3 台设备限制和免费版 1 台，用来日常放手机上有什么坑要注意？', a: '如果手机+工作电脑+备用机同时连着，刚好顶满 3 台上限；千万别在家里开着电脑忘了关就直接拿手机在外面用免费或 1 台档位，立刻会发生踢线打架现象。' }
      ]
    },
    {
      slug: 'netflix',
      title: '2026 Netflix 奈飞 4K 全解锁机场推荐与“仅自制剧”防踩雷实测分析｜机场O',
      shortTitle: 'Netflix 奈飞解锁',
      description: '对照无忧链接 50/50 全量实测及光速云 62/70 节点测试结果，深度讲解非原生/自制剧识别、香港/新加坡/日本各区高热度独播版权剧分布及最低稳态成本搭配。',
      statusLabel: 'Netflix 4K 解锁研究',
      h1: 'Netflix（奈飞）4K 稳定解锁攻略：基于站内 50/50 及主流区域全量截图数据的真实指南',
      answerFirst:
        '看 Netflix（奈飞）最烦心的是节点连得飞快却一搜就发现热门美剧韩剧全搜不出来（中了“仅限观看 Netflix Originals 自制剧”降权限制）！核验站内 <code>data/availability.json</code> 真实测速记录：**[无忧链接](/reviews/worryfree/)** 在 2026-07-18 50 节点 VLESS 全量图上测出 **Netflix 50/50（100%）全解锁**；**[光速云](/reviews/guangsuyun/)** 在 62 节点及 70 节点两份全量截图上**绝大多数主流区域（港/台/日/新/美等）同样实测解锁通过**。选好支持自动规则分组的多节点大机场，即便单台偶尔受限也能一秒切换。',
      brands: ['worryfree', 'guangsuyun', 'breezenet', 'ermaoyun', 'starland'],
      lens: '对比站内真实逐个节点测试的 Netflix 非自制全版权解锁命中率、港日新片库丰富度与夜间 4K 缓冲秒数',
      regions: ['hong-kong', 'singapore', 'taiwan', 'japan', 'united-states'],
      plans: ['worryfree-plan-1', 'guangsuyun-plan-2', 'guangsuyun-plan-3', 'breezenet-plan-4', 'roxi-plan-4'],
      clients: ['clash-verge-rev', 'shadowrocket', 'stash', 'openclash'],
      extraSection: `## 一、Netflix 解锁必须搞清的两项基础原理（比盲测更高效）\n\n1. **“非自制剧（全解锁）” vs “仅自制剧（Originals）”**：所有正常能联网的代理节点几乎都能打开 Netflix 首页，但一旦出口 IP 被 Netflix 反代识别系统收入普通机房黑池，你打开网页版搜《绝命毒师》或热播韩剧时片源直接消失，只剩下《怪奇物语》《纸房子》等官方自制版权剧——光速云与无忧链接通过前置原生或优化解锁落地规避了该限权。\n2. **香港/台湾（繁中字幕全）vs 日本（动漫日剧海量）vs 新加坡/美国（英文原创全）**：日常剧迷最推荐通过分流常驻 **香港（20 节点池）/ 台湾 / 新加坡（10 节点池）** 地区，既享受亚太超低拖进度条延迟，又能覆盖最全简繁中文字幕资源。`,
      faq: [
        { q: '为什么我在机场后台测试提示全区 Netflix 解锁，电视打开却偶尔还只能看自制剧？', a: '可能是电视端缓存了上一次连接非解锁 IP 时的 Cookie，或者你在软件里选到了刚好正在轮换 DNS 解锁维护的那一个尾号节点（例如光速云 SS 图记录个别泰国节点异常）。切换同国别邻近编号节点、重启一下客户端往往立即恢复。' },
        { q: '用同一个 Netflix 家庭组账号频繁在香港、日本和美国之间切着看，会不会被判定跨区寄生踢出家庭车？', a: '近年来 Netflix 加强了“同户设备”校验政策，但一般个人网页和移动设备短时间偶尔切换看不同区片库仍相对宽松；如果绑定电视端，最好给客厅电视绑定一个固定国家（如一直固定在港节点池里不动）最不容易触发“您的设备不属于同户家庭”弹窗！' },
        { q: 'Roxi 页面上写支持 Netflix，适合主追剧买吗？', a: 'Roxi 官网写有 VIP/SVIP 支持 Netflix，SVIP 更是给出了 800GB 超大容量但缺乏详细逐区测试 PNG 截图；想用极低成本拿大流量看剧可试一个月验证画质和各区完整解锁率后再续。' }
      ]
    },
    {
      slug: 'remote-work',
      title: '2026跨国远程办公机场方案：会议零掉线、Git/SSH稳态与双订阅容灾｜机场O',
      shortTitle: '远程办公与协同',
      description: '专治 Zoom/Meet/Teams 线上跨国会议卡顿断音、SSH/Git 代码推送突然假死：教你搭建 IEPL+不限时异构双引擎容灾体系，防单线意外中断耽误职场交付。',
      statusLabel: '生产级远程办公架构',
      h1: '远程办公与跨国团队协同方案：零丢包上行稳态、Zoom/Teams 会议保活及异构双线容灾',
      answerFirst:
        '在家为海外公司或跨国客户干活（Remote Work），**掉一次线、关键评审会掉半分钟语音或者临近上线 Git Push 卡死的代价远远超过机场那几十块月费！** 生产级远程工作组网底线只有两条：**一选具备多协议冗余与三网实测低抖动证据的 IEPL/IPLC 主力订阅（例如光速云多协议簇 + 6 截图实证、微风 VLESS 50 节点池或暮光 BGP/专线）**；**二必须同时购买另一家不同上游底座的“百元不限时包”（如光速云 147 / 二猫云 99）写入 <code>Fallback</code> 自动切流引擎**，彻底抹平单一海缆例行割接导致的生产力窒息停摆！',
      brands: ['guangsuyun', 'breezenet', 'twilight', 'ermaoyun', 'weitu'],
      lens: '评估高敏生产力会议（上行抖动敏感）、全天不断流长会话以及异构双引擎备份防事故可靠性',
      regions: ['hong-kong', 'singapore', 'japan', 'united-states', 'germany'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-7', 'ermaoyun-plan-6', 'breezenet-plan-4'],
      clients: ['clash-verge-rev', 'flclash', 'openclash', 'shadowrocket'],
      extraSection: `## 一、远程办公最要命却常被测速忽略的两项硬参数（抖动与上行稳定性）\n\n1. **“下载跑出 300Mbps”不等于“开 Zoom/Teams 视频会议不掉音卡嘴型”**：视频/音频通话对连续单秒丢包与往返延迟抖动（Jitter）极其敏感！一次 5% 丢包会立刻让同事听到机械音或者共享屏幕冻结。这正是 IEPL/IPLC 避开普通民用公网拥塞口的核心意义所在。\n2. **为什么强调“异构双引擎”而不是在同家机场挑两个节点就算备份？**：同家机场即使香港有 20 个、日本有 10 个节点，有时国内某城市统一入口机房或面板鉴权中心一旦临时升级检修，整张订阅会同时发呆几十分钟！拥有不同体系的一份月付主包 + 一份 ¥99–¥147 永不重置备线，关键时刻救过无数次生产上线。`,
      faq: [
        { q: '用公司自带的企业 VPN（如 Cisco AnyConnect / WireGuard）连上后还要不要挂机场，怎么避免打架？', a: '如果需要通过机场作为前置加速海外企业 VPN 入口，可以在 TUN 模式下认真编写局域网直连规则或按企业内网 IP 跳过规则分流；一般仅用 Slack、Notion、Figma、GitHub 等海外 SaaS 办公的团队直接走机场分流即非常轻便快速。' },
        { q: '遇到像光速云 08-19 实测截图里曝光的“长沙电信对德国 01 仅 4.32KB/s 极端特例”怎么办？', a: '太有价值的实证教训了！哪怕需要访问欧洲客户后台系统，也切莫盲目直选不稳定的冷门远端地区作为主力通道；优先连接高速稳健的 **新加坡（41–53MB/s）或香港/美西** 精品再转发过去，或者借由多协议（AnyTLS 电信组）测试最优路径。' },
        { q: '自由职业者或远程工程师每月预算多少才配得上“生产级不断线”安心感？', a: '完全不必花上千块！**¥25/月光速云极速版（或 ¥99/年轻量） + 备一份 ¥99 二猫云/¥147 光速云不限时备线**，平摊整年每月仅约 ¥20–¥33 人民币，已能实现工业级双线不停机冗余保障！' }
      ]
    },
    {
      slug: 'student',
      title: '2026学生党与科研校园网机场推荐：百元内年付小包及抗校园网 QoS 攻略｜机场O',
      shortTitle: '学生校园网场景',
      description: '专治大学生宿舍校园网夜间卡顿、限制 UDP、预算紧张痛点：精算 79.9–99 元一年学生小包清单，对比飞猫学生版/光速云轻量版/唯兔云限量并传授防阻断协议技巧。',
      statusLabel: '校园科研轻量攻略',
      h1: '学生党与科研查文献攻略：80–99元全年小包精挑、破除宿舍校园网 UDP 拦截及双机方案',
      answerFirst:
        '大学生与研究生选机场面临着全社会最典型的“预算硬约束 + 校园网强管控干扰”双挑战：**预算上，一年掏 ¥79.9–¥99 买正规轻量小包是最优解（光速云轻量版 ¥99/年 69GB 月、飞猫学生版 ¥84/年 50GB 月、唯兔云限量 ¥79.9/年 45GB 月、二猫云 ¥89/年 60GB 月）**；**网络技术上，高校宿舍网常混合移动/教育网出口并对 Hysteria 2 等暴走 UDP 端口大打出手，务必锁定标准 HTTPS/TLS 形态极强的 VLESS、Trojan 或 AnyTLS（先花 18–25 元试通校园网再买一年！）**。',
      brands: ['guangsuyun', 'flycat', 'weitu', 'ermaoyun', 'starland'],
      lens: '严格对标学生群体“百元以内年费天花板、教育/移动校园网抗屏蔽稳定性、查论文+跑开源代码够用度”',
      regions: ['hong-kong', 'singapore', 'japan', 'taiwan'],
      plans: ['weitu-plan-7', 'flycat-plan-6', 'ermaoyun-plan-5', 'starland-plan-6', 'guangsuyun-plan-6'],
      clients: ['clash-verge-rev', 'v2rayng', 'shadowrocket', 'flclash'],
      extraSection: `## 一、大学生购买校园网机场绝对不能省的四步验证流程\n\n1. **千万别直接跳过试水买 ¥99 年付，先把一个月 ¥18–¥25 跑过校园网宵禁前后晚高峰！**\n   大学宿舍每晚十点半到十一点半全楼集体打游戏、刷剧叠加校网关策略调整是最恶劣的网络时段；必须亲测该机场在你校园网宽带（以及断电切手机热点）均丝滑秒开 Google Scholar/GitHub 再换年付。\n2. **避开高风险“仅 5 元/10 元”舍友盲推垃圾机场**：查国外论文和跑开源代码模型一旦中途遇到断线或者 IP 连坐导致学术网站弹死验证码，浪费的时间远不止几十块钱。\n3. **严格管理每个月 50GB–69GB 的轻量红线**：写论文+日常查外文库一月绝不超过 15GB；唯一小心别开着全局代理忘关去在校园网里下几百 GB 游戏安装包或猛追 4K 网剧。`,
      faq: [
        { q: '为什么同寝室另一个同学买某款低价机场连得飞起，我用的移动卡手机热点或者校园网却一分钟掉一次？', a: '因为你同学可能连在校园网的电信宽带接口上，而你连的是校内移动融合网或教育网出口！不同运营商对同一家机场底层传输协议（如 UDP QUIC vs 标准 TLS 443）拦截敏感度差异极大，务必按自己常用的接入网先实测！' },
        { q: '光速云轻量版（99元/年 69GB/月）跟飞猫云学生版（84元/年 50GB/月）怎么挑？', a: '两者全年差价仅 15 块钱（平摊每天不到 4 分钱），核心区分点在两点：**第一，流量上光速云每月多给 19GB（69GB vs 50GB）**；**第二，光速云同时开放通用 Clash 订阅导入与三协议冗余且提供 6 张实测截图，飞猫则限制使用官方自研专属软件**。看重可操控性与更宽流量池优选光速云轻量，图免折腾单纯电脑手机官方登录点即用可选飞猫。' },
        { q: '假期放寒暑假回家宽带换了，学生年付在家里也能继续用吗？', a: '完全可以！机场订阅本身不锁死单一物理地理位置。选支持 SS+VLESS+AnyTLS 多协议与广泛跨省（移动/电信/联通）实证兼容的品牌，即使寒暑假从北方的学校联通回到南方的家庭电信也一样平滑工作。' }
      ]
    },
    {
      slug: 'tiktok',
      title: '2026 TikTok 国际版短视频及跨境运营选线实测：防黑屏零播放与防关联节点指南｜机场O',
      shortTitle: 'TikTok 网络专项',
      description: '基于 2026-08-19 70 节点 VLESS 实测中 TikTok 真实分国解锁数据，详解手机免拔卡/分流防零播放技巧、美/新/港各区过审率及跨境独立环境底线。',
      statusLabel: 'TikTok 真实适配剖析',
      h1: 'TikTok 国际版防黑屏与网络环境指南：站内实测解锁地区对照及普通观看 vs 电商养号分界线',
      answerFirst:
        '想在手机上看海外 TikTok 短视频其实只需解决 **网络环境识别与本机运营商 SIM 检测隔离**；而如果你想做严肃的 **TikTok Shop 带货或短视频矩阵起号（防 0 播放封号）**，则远不能把普通百元分享机场节点拿去裸奔！依据站内 **[光速云 2026-08-19 70 节点 VLESS 测试原图](/observatory/guangsuyun/)** 真实记录：**美区、新加坡与部分香港节点实测解锁了 TikTok，而部分日本/台湾/其余港线则存在未解锁红标**；高阶电商请严格评估高纯净独立固定出口或先单月验证真实原生干净度。',
      brands: ['guangsuyun', 'roxi', 'twilight', 'worryfree', 'breezenet'],
      lens: '对比站内真实 TikTok 测试截图表现、节点国别纯净稳定锁区能力与跨境专用隔离定制余量',
      regions: ['united-states', 'singapore', 'malaysia', 'hong-kong'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-5', 'roxi-plan-4', 'roxi-plan-6', 'twilight-plan-3'],
      clients: ['shadowrocket', 'clash-meta-android', 'clash-verge-rev', 'stash'],
      extraSection: `## 一、必须分清的两个天壤之别阶段：纯娱乐刷视频 vs 专业跨境带货起号\n\n1. **日常纯娱乐刷看阶段（只需解决“打开不黑屏/不无限断网”）**：\n   - iPhone 用户拔掉国内运营商物理卡（或切换干净备用旧手机 + 关闭全部定位权限 + 系统地区时间对齐目标国）配合 Shadowrocket 指向实测绿灯的 **美国或新加坡** 节点池即可流畅刷看。\n2. **严肃商业起号与直播间矩阵运营阶段（千万别拿几十块钱万人共用机场直接硬怼！）**：\n   - 共享低价机房 IP 一天内被无数人用来并发跑流量，欺诈分与同机多号关联权重极高，发作品极易秒判定“非真实本土自然人”限流至 0 播放；正经商用要么采购明确经独立验证的低风控静态洁净/定制线（如高隔离级别定制资源），要么务必严格先在测试环境检验真实 ASN 属性再投入主业。`,
      faq: [
        { q: 'Roxi SVIP 档案写了含“独享住宅 IP”，是不是买它来做 TikTok 跨境美区带货就百发百中？', a: '严正提醒：Roxi SVIP 页面文案提到的“住宅 IP”目前属于未核实商家宣传字段（且未公开全部国别列表），同时一台共享商业订阅的 5 个并发槽位不代表物理层永远单用户独占某一个静态美国家宽 IP！正式电商号上号前务必先购单月自查实测真伪再决策。' },
        { q: '为什么我连上了站内测试显示解锁 TikTok 的新加坡节点，手机打开 TikTok 却还是漆黑一片加载不出封面？', a: '95% 是手机端漏了**环境防泄露排查**！TikTok 客户端会强力读取安卓/苹果系统语言、时区、GPS 定位权限、甚至国内手机卡的 MCC/MNC 基带识别码（46000/46001）。仅仅挂上代理不去隔离物理卡片或关闭位置信息与配置专门屏蔽重写模块，一样会被直接掐黑屏。' },
        { q: '长期用机场看 TikTok 短视频每小时大概损耗多少流量？', a: '高清短视频流非常密集，连续不停滑动刷视频约每小时耗时 **1GB–2.5GB**；每天刷一两小时，建议至少选择月流量 150GB 以上包（如光速云极速 168GB 或流光 268GB）。' }
      ]
    },
    {
      slug: 'vpn-vs-accelerator',
      title: 'VPN、传统机场代理与游戏加速器有什么区别？一篇读懂三者适用边界｜机场O',
      shortTitle: 'VPN与加速器对比',
      description: '深度澄清“机场 = VPN = 游戏加速器”的行业三大概念混用：从传输层原理、外服游戏降丢包机制、流媒体 AI 适配到月均费用差距全面客观拆解。',
      statusLabel: '技术品类边界对比',
      h1: '概念澄清：机场代理、国际商业 VPN 与合规游戏加速器底层区别及共存搭配策略',
      answerFirst:
        '把 **“机场（跨境规则代理）”、“海外品牌商业 VPN（如全局加密隧道）”、“国内合规游戏加速器”** 混为一谈是消费者花冤枉钱的第一大根源！**简单定位区别如下**：国内**合法合规游戏加速器**专攻跨海端游（Apex/CS2/PS5）高优先级 UDP 窄口径数据包且严格受限不允许自由浏览通用海外网页与 AI；**国外商业老牌 VPN** 侧重全链路隐私隧道但在晚高峰对抗复杂网络特征限流常大幅掉线；**机场代理** 依靠现代开源分流规则与专线承载网页、视频、代码与 AI 高效并发，但通常不是专精外服 FPS 竞技游戏低延迟跳点替代品。',
      brands: ['guangsuyun', 'breezenet', 'twilight', 'weitu', 'ermaoyun'],
      lens: '剖析机场订阅配合规则分流在处理日常浏览器办公与非硬核联机需求时的成本和协议优势',
      regions: ['hong-kong', 'japan', 'singapore', 'united-states'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'ermaoyun-plan-1', 'jilianyun-plan-1', 'twilight-plan-1'],
      clients: ['clash-verge-rev', 'shadowrocket', 'openclash', 'sing-box'],
      extraSection: `## 一、三类网络工具底层核心技术、合法边界与价位全维对比表\n\n| 对比维度 | 机场代理订阅（Clash/VLESS/IEPL） | 传统海外商业 VPN 品牌 | 合规国内游戏加速器（雷神/UU 等） |\n|---|---|---|---|\n| **核心设计使命** | 高并发精细分流访问海外科研/AI/流媒体/办公 | 全局加密隐藏本地真实公网身份与漫游防护 | 极限降低单一具体外服游戏进程客户端的丢包率与 ping 抖动 |\n| **对抗晚高峰 QoS 与特征识别能力** | **极强**（VLESS Reality / AnyTLS / Trojan / IEPL 内网中转） | **偏弱**（WireGuard/OpenVPN 固定标准指纹极易在特殊时期限阻） | **专属路由白名单机制**（仅对游戏特定服务器 IP 池有效） |\n| **能否打开 ChatGPT / YouTube / GitHub** | **完全支持**（依托节点与精细规则分组） | 可以（前提是没被阻断且未降速），但通常缺少精细分流配置 | **严禁且完全不支持通用网页浏览** |\n| **外服高强度 FPS 电竞联机表现** | 仅可轻度辅助登录或 Steam 社区浏览（对高并发 UDP 不做专向帧补偿） | 极差（延迟普遍翻倍且丢包） | **绝对专业级首选** |\n| **常见市场年付消费门槛** | 轻度 **¥79–¥99/年**；常规月付 **¥18–¥35/月** | 往往需外汇信用卡绑定，合人民币约 **¥250–¥600/年** | 按小时或包月 **¥20–¥35/月**（或可暂停计费） |`,
      faq: [
        { q: '能不能买一份 ¥25/月的高级机场同时拿来打开网页看 4K，又用 TUN 模式顺便代替游戏加速器打日服 FPS 游戏？', a: '只适合休闲单机联机或者浏览 Steam 商店/更新补丁！硬核吃操作毫秒级对抗的日服/美服射击游戏（如 Valorant、Apex、CS2）需要极专门化针对 UDP 心跳帧的多通道冗余发包软件（合规游戏加速器），普通机场为了防滥用或平衡网页并发，往往不支持也不优化极端高频电竞数据包；切勿混用两套软件在电脑上同时开全盘转发造成本地网卡路由彻底崩盘。' },
        { q: '为什么很多老一辈推荐的海外大牌收费商业 VPN（每年好几百美金那种）连回国内却一到晚上就打不开？', a: '因为海外商业 VPN 立足欧美市场隐私法案合规，它们几乎不针对中国复杂三大运营商国内入口布置 IEPL/BGP 优化通道，使用的 OpenVPN/WireGuard 标准协议端口在国内极易遭遇高优先级丢包或直接阻塞，远不如基于现代拟真传输协议构建的中转/专线高效稳妥。' },
        { q: '电脑里同时装了游戏加速器和 Clash Verge Rev 怎么避免每次开黑打游戏都互抢网卡彻底没网？', a: '养成绝对隔离操作铁则：**打竞技网游开加速器之前，彻底退出或关闭机场客户端（尤其是 TUN 模式必须关停！）**；退下游戏看视频写代码再把机场开回来，绝不要两份全拦截 TUN 同时生效！' }
      ]
    },
    {
      slug: 'youtube',
      title: '2026 YouTube 4K60fps 极速与“防送中（CN）”完全指南：基于70/50节点实测数据｜机场O',
      shortTitle: 'YouTube 4K 专项',
      description: '深度解析 YouTube Premium 会员最怕的“IP 送中(CN)”成因，直接引用光速云 70 节点 VLESS（HK/JP/US 干净）与无忧 50 节点（49/50 绿灯）实测数据，附流量消耗精确估算。',
      statusLabel: 'YouTube 防送中指南',
      h1: 'YouTube（油管）4K 秒开与防“送中(CN)”攻略：哪些机场节点不会让会员特权失效？',
      answerFirst:
        '使用 YouTube 最核心的两个隐忧不是加载慢，而是 **“买到了流量被莫名抽爆”** 与 **“节点被 Google 地理算法判定送中(CN)导致后台播放与离线下载失效、无广告权益异常”**！依据站内真实全量截图验证：**[无忧链接](/reviews/worryfree/)** 2026-07-18 50 节点测试测得 **49/50 正常（仅 HKG-01 送中）**；**[光速云](/reviews/guangsuyun/)** 2026-08-19 70 节点图清晰录明：**香港、日本与美国节点全部干净归属对应国，而新加坡与部分台湾节点出现送中标签**！因此在规则写定 `YouTube` 组时直指 **HK/JP/US 洁净集群** 即能享受全程丝滑 4K60fps。',
      brands: ['guangsuyun', 'worryfree', 'breezenet', 'ermaoyun', 'roxi'],
      lens: '综合评判站内真实测试展示出的非送中正常归属率、60fps 无卡顿吞吐量与大流量成本',
      regions: ['hong-kong', 'japan', 'united-states', 'singapore'],
      plans: ['guangsuyun-plan-2', 'guangsuyun-plan-3', 'worryfree-plan-1', 'breezenet-plan-2', 'roxi-plan-4'],
      clients: ['clash-verge-rev', 'shadowrocket', 'openclash', 'stash'],
      extraSection: `## 一、为什么同一个新加坡机场IP，打开 Gemini 正常，看 YouTube 却显示“送中(CN)”？\n\n1. **手机定位权限历史污染机理**：因为无数人在挂着这个热门新加坡节点的安卓/苹果手机上开着允许后台定位记录服务的 YouTube、Google 地图等应用在国内四处移动走动，Google 机器学习位置模型在搜集海量“来自中国的 GPS + 这个 IP”配对后，哪怕 WHOIS 写着新加坡，YouTube 服务依旧会把该 IP 强制归类成 **中国大陆区域（CN）**。\n2. **分流精准规避实操法**：像光速云既在实测中诚实展示了 SG/TW 部分节点的该现象，同时又实证了 **香港 20 节点 + 日本 10 节点 + 美国 10 节点** 均完美保留原始归属！玩家只需在 Clash 规则集把 <code>GEOSITE:youtube</code> 规则专门指向 <code>香港/日本/美国</code> 组，同时把 <code>GEOSITE:google-gemini</code> 指向 <code>新加坡/马来西亚</code> 组——互不耽误，全部完美满血生效！`,
      faq: [
        { q: '节点如果已经显示 YouTube 送中(CN)，对我平时只用浏览器免费刷视频有什么坏处？', a: '哪怕非会员用户，如果走到了被标定为“送中”的节点上，依然看不了大部分限制区域版权视频与音乐MV，且页面右上角识别异常可能弹出更多校验提示；而对付费购买了 YouTube Premium 的会员来说则会立刻无法使用手机息屏后台播放与下载视频缓存功能！' },
        { q: '为什么我在电脑上看 YouTube 1080P 都很爽，手机一调成 4K HDR 画面开始卡帧、流量也一下掉了 10 个 G？', a: '因为 YouTube 4K HDR 60fps 视频的瞬时峰值缓冲码率往往飙升到 35–60Mbps，对网络延迟平稳度（不能频繁掉包）要求很高，且每看 1 小时大约直接消耗 **7GB–12GB**！如果不是连在电视大屏幕或平板精修查看画面，日常手机用 1080P 60fps（约 2–3GB/时）能省下四分之三宝贵套餐额度！' },
        { q: '无忧链接 50 节点截图里既然有 49 个都正常，是不是可以放心闭眼上它专门看油管？', a: '是的！在 2026-07-18 50 节点 VLESS 测试图里，除了明确挑出来的 `HKG-01` 标有送中警示外，其余 49 个节点均显示绿灯通过（并且配齐 546MB/s 极速吞吐底座），只需在订阅列表里动手屏蔽掉那一个具体编号节点即可享受极高净度大屏体验。' }
      ]
    }
  ];

  const brandMap = new Map(data.brands.map((b) => [b.id, b]));
  const regionMap = new Map(data.regions.map((r) => [r.id, r]));

  return configs.map((cfg) => {
    const sections = [
      cfg.extraSection,
      `## 二、针对「${cfg.shortTitle}」场景的精选推荐品牌与条件化评估矩阵\n\n${renderBrandDossiersForTopic(data, cfg.brands, {
        lensName: `${cfg.shortTitle}场景维度深度拆解：${cfg.lens}`,
        metricFocusFn: (b, bPlans, bEv) =>
          `在册起步 ¥${[...bPlans].sort((a, c) => a.priceCny - c.priceCny)[0]?.priceCny ?? '?'} · 实测截图 **${bEv.length} 张** · 核心专线「${
            b.routes.join('/') || '常规'
          }」· 协议「${b.protocols.join('/') || '待核'}」· 终端支持「${b.clientModeLabel}」。`,
        riskFocusFn: (b) =>
          `面向 **${cfg.shortTitle}** 消费者的重要提醒：切勿拿仅测试单次速度或未标明具体地区通过情况的文档承诺当永久保障；先确认 ${
            b.name
          } 实际规则与流量配额是否刚好涵盖你在本场景高频触发的应用节点边界。`,
        actionAdviceFn: (b) =>
          `利用支持单月试错的门槛先跑满一个周末晚高峰测试（例如在 ${cfg.regions.map((id) => regionMap.get(id)?.name || id).join('/')} 分组内观测实际响应），稳妥后再长期延续或增配异构备线。`
      })}`,
      `## 三、围绕「${cfg.shortTitle}」核心国家出口部署重点拆解\n\n${renderRegionDossiersForTopic(data, cfg.regions, {
        lensName: `本场景中不同核心国家/区域节点的战略作用与具体分流规则定位`,
        regionNoteFn: (r, covRows, histSample) =>
          `在 **${cfg.shortTitle}** 业务流中承担核心中转或高权重归属职能（站内在册共 **${covRows.length} 家品牌覆盖实录**${
            histSample ? `；历史参照延迟 ${histSample.latencyMs}ms / ${histSample.downloadMbps}Mbps` : ''
          }）。请结合品牌实测绿灯节点列表编入策略分流组，切忌不区分业务全走单一盲区出口。`
      })}`,
      `## 四、代表性预算方案在「${cfg.shortTitle}」消费账单上的横向核算与软件适配\n\n${renderPlanTcoAnalysis(
        data,
        data.plans.filter((p) => cfg.plans.includes(p.id)),
        {
          lensName: `围绕 ${cfg.shortTitle} 实际用量与容错红线遴选的代表性在库档位精算`,
          planCommentFn: (p, b, unitStr) =>
            `实付 ¥${p.priceCny}/${p.billingCycleLabel}（提供 ${p.trafficDisplay}，约 ${unitStr}）。在 **${
              cfg.shortTitle
            }** 场景下核算成本时，重点检查 ${
              b ? b.name : p.brandName
            } 是否支持您的硬件终端上限与目标应用绿色通过率，防止买大浪费或买小月末断流。`
        }
      )}\n\n${renderClientCompatDossiers(data, cfg.clients, {
        lensName: `面向「${cfg.shortTitle}」最值得推荐安装的客户端及规则分流搭档软件`,
        clientNoteFn: (c) =>
          `基于 ${c.core} 内核支持 ${c.platforms.join('/')} 生态，能助您在 **${cfg.shortTitle}** 使用场景中精细实现自动规则分流、避免流媒体或 AI 请求走入盲区，保障全天候稳态低耗时运转。`
      })}`
    ];

    return {
      rel: `scenarios/${cfg.slug}/index.md`,
      minZh: 4000,
      content: buildStdScenarioDoc({
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        description: cfg.description,
        statusLabel: cfg.statusLabel,
        h1: cfg.h1,
        answerFirst: cfg.answerFirst,
        sections,
        faq: cfg.faq
      })
    };
  });
}
