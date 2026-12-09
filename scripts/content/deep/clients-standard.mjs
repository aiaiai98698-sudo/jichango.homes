import {
  makeFrontmatter,
  renderFaqSection,
  renderBrandDossiersForTopic,
  renderClientCompatDossiers,
  renderPlanTcoAnalysis
} from './shared-helpers.mjs';
import { buildCompatTableRows } from './clients-pillar-core.mjs';

const CLIENT_EXTRA = {
  'clash-meta-android': {
    installNote: '从官方 GitHub Releases 下载 <code>arm64-v8a</code> 安装包（通用机型选 universal），切忌去第三方搜索结果下伪装的旧停更版 Clash for Android。安装后在「配置」粘贴标准 Clash 订阅 URL 刷新激活并关闭小米/华为系统省电限制。',
    advantage: '原生完美吃透 Mihomo 全套 YAML 策略组，支持 VLESS Reality、Hysteria 2 及光速云电信专用 AnyTLS；具备安卓独有的「分应用代理黑名单」，让微信支付宝淘宝全部绕行本地直连省电不卡顿。',
    pitfall: '请勿将停更数年的老版原 Clash for Android 配置文件误以为能跑新协议；切换不同运营商基站 Wi-Fi/5G 时如遇断流，快捷开关重连一次即可瞬间重握手。'
  },
  'clash-mi': {
    installNote: 'Clash Mi 主打多平台轻量化体验，同时上架桌面端与部分海外应用商店（商店上架与计费政策以具体区域为准）。初次配置可直接导入标准 Clash 订阅地址或配合轻量覆写规则开启分流。',
    advantage: '基于现代 Mihomo 核心覆盖 Windows / macOS / Android / iOS / Linux 五大主流平台，UI 布局简洁直观，对想在不同终端之间维持相近操作手感的普通消费者较为友好。',
    pitfall: 'iOS 区域下载需使用合规海外区账户，不可盲从不明来源第三方企业签网站安装包；遇大型软路由统筹代理时仍推荐回归 OpenWrt 专属插件。'
  },
  'clash-nyanpasu': {
    installNote: '通过 Clash Nyanpasu 官方 GitHub 项目页选择对应 Windows / macOS / Linux 最新版本安装包安装；支持在线一键切换 Mihomo / Clash 等多内核引擎与增强规则合并界面。',
    advantage: '在桌面端提供出色的视觉交互与配置脚本增强编辑能力，方便科研或开发者同时比对不同上游核心对 VLESS、Hysteria 2 与 AnyTLS 节点的解析表现。',
    pitfall: '与 Clash Verge Rev 同源生态均需注意彻底卸载早已停更的原版 Clash for Windows 避免系统代理端口抢占冲突，开启 TUN 模式同样要赋予系统管理员服务权限。'
  },
  flclash: {
    installNote: '由 GitHub 官方项目编译发布，基于 Flutter 框架打造极度统一的多端体验（Win / Mac / Android / Linux）。下载安装后可通过订阅网址、二维码扫描或 WebDAV 云端同步将电脑编好的分流规则一键推到安卓手机上。',
    advantage: '桌面端与移动端视觉、逻辑与核心（Mihomo）保持百分百一致！特别适合每天既要用 Windows/Mac 写代码、又要用安卓平板和手机出差的跨平台个人，完全消灭学两套不同软件操作的烦恼。',
    pitfall: 'Apple macOS 如首次拦截未公证开源程序可按官方步骤解除隔离标签；国内安卓机同样需加锁防止后台被一键清理杀掉。'
  },
  hiddify: {
    installNote: '从 Hiddify 官方 GitHub 或正规外区应用商店（支持 Win / Mac / Android / iOS / Linux 五系统）安装最新正式版；新建配置点击从剪贴板导入通用链接或扫描机场二维码。',
    advantage: '内置现代化高性能 **sing-box** 内核，除标准规则与全局外还能极其敏捷地支持自适应自动选路及多种最新混合协议（VLESS/Hysteria 2/Trojan/SS），并且自带简洁统计耗流面板。',
    pitfall: '对于部分仅下发极其复杂老派 Clash 专属脚本覆写模板的机场，导入基于 sing-box 引擎的客户端时部分私有策略标签需靠自带转换或通用标准订阅才能对齐生效。'
  },
  homeproxy: {
    installNote: 'HomeProxy 是随 OpenWrt 23.05 / 24.10 及 ImmortWrt 原生体系重点演进的 LuCI 路由插件，可通过软件源 opkg 或随现代固件编译内置直接启用。',
    advantage: '深度契合 OpenWrt 最新 **fw4 / nftables** 原生防火墙规范并直接调用轻量化高效 **sing-box** 内核，几乎不存在老旧 fw3 遗留 iptables 兼容历史包袱，硬件资源利用效率极高。',
    pitfall: '对小白用户来说，其配置风格偏极客底层结构，直接复制机场普通的 Clash YAML 链接通常无法原样跑起，往往需填入原始节点链接列表或转换后的 sing-box JSON 结构。'
  },
  karing: {
    installNote: 'Karing 提供面向 Win / Mac / Android / iOS / Linux 全五端免费适配发行渠道（桌面端走官方开源渠道、iOS 通过正规外区商店下载），打开后直接粘贴通用订阅链接一键刷新使用。',
    advantage: '基于 sing-box 底座却巧妙实现了对 Clash/Shadowrocket/V2ray 多种主流机场订阅格式的大幅度原生兼容解析！加之免买断费属性，在 iOS 与跨平台圈层拥有极佳口碑。',
    pitfall: '在美区或外区商店下载时认准官方开发者正版发布信息，避免误点高度相似图标的山寨假冒软件；复杂定制级脚本覆写依然建议使用 Clash Verge Rev 或 Mihomo 原生家族。'
  },
  'mihomo-party': {
    installNote: '依据站内客户端档案登记，**Mihomo Party 当前处于「维护状态需单独关注」分类**。若计划在桌面测试体验，请务必前往原始开源发布仓库逐一校验版本签名与近月维护更新动态。',
    advantage: '早期凭极其新潮细腻的图形化 Mihomo 控制面板、一键内核覆写工具以及直观连接查看器风靡一时，支持完整 Windows、macOS 与 Linux 桌面功能。',
    pitfall: '鉴于开源软件安全性高度依赖持续更新修补上游内核缺陷与系统底层变动，当软件维护频率出现不确定波动时，主力长期高敏生产电脑更推荐稳妥选择 **活跃维护中的 Clash Verge Rev 或 FlClash**。'
  },
  nekobox: {
    installNote: '⚠️ **高危防踩坑必须必读**：站内 <code>data/risk-events.json</code>（<code>risk-nekobox-gp</code>）明确记载——NekoBox 官方项目声明目前**维护资源有限**，且**严厉警告用户绝对切勿下载安装 Google Play 商店中由第三方控制的同名 NekoBox 应用**！若要尝试安卓端，请仅通过官方 GitHub Releases 核实校验，或果断选用活跃的 Clash Meta for Android / v2rayNG / FlClash 替代。',
    advantage: '内置 sing-box 核心在支持多协议混合连接、自定义路由规则与细节参数微调层面曾经功能十分强大全面，深受早期极客技术玩家喜爱。',
    pitfall: '最大坑位即 Google Play 山寨同名包风险叠加当前官方维护资源受限！遇到新型协议演进或安卓新大版本系统（如 Android 15/16）底层 VPN 接口变更时，修复更新周期可能会显著拉长。'
  },
  nikki: {
    installNote: 'Nikki（前身为颇具声望的 MihomoTProxy）专为运行现代 **fw4 / nftables** 的 OpenWrt 23.05 / 24.10+ 路由器而打造，通过配置第三方软件源安装 ipk/apk 插件并导入机场 Clash/Mihomo 标准配置运行。',
    advantage: '架构干净利落！告别过去臃肿繁琐的多重内核壳与旧版 iptables 冗余转换脚本，极度轻量精准地以 TProxy/TUN 高性能转发全屋局域网流量并完整运行 AnyTLS/VLESS 最新分流逻辑。',
    pitfall: '不适配太古老仍停留在 fw3/iptables 的老旧路由器固件分支；配置逻辑需使用者对 OpenWrt 基础区域网网关、DNS Hijack 规则具备基础认识，极客用户上手如鱼得水。'
  },
  oneclick: {
    installNote: '面向 iOS/iPadOS 平台极简主义使用者的轻量外区客户端（商店定价与各区上架详情请以官方 App Store 页面实时展示为准），仅需扫码或粘贴标准单节点与基本通用订阅即可完成一键连线。',
    advantage: '界面设计极为清爽直接、没有满屏令纯新手发怵的复杂覆写代码与分流仪表盘，适合只需求日常快速稳定切换节点浏览网页与基础社媒的小白苹果用户。',
    pitfall: '高阶自定义多区域复杂分流规则（例如同时针对 YouTube 防送中、Gemini 定向新加坡马来分仓运行）及最新冷门边缘协议前沿追踪能力远不如 Shadowrocket 或 Stash 强悍。'
  },
  openclash: {
    installNote: '在 OpenWrt 软路由「系统 -> 软件包」或通过官方 GitHub IPK 手工装入（确认机器 RAM >= 512MB 且配备充裕可用 Overlay 闪存空间），进入后台先一键下载或上传最新版 Mihomo 内核核心文件后再导入机场订阅。',
    advantage: '中文互联网社区文档最浩瀚、适配各种老中青软路由固件历史包袱最全面！可以直接原汁原味吃进机场官网提供的 Clash 规则配置文件，全屋电视/主机/手机零安装客户端一齐加速，还能加装丰富自定义覆写插件防 DNS 泄露。',
    pitfall: '功能极其庞杂导致内存胃口显著偏大（低内存百元硬路由直接爆内存崩溃重启）；另外切记关闭多余复杂测速防误触发机场后台高并发限制，内核版本过旧一定要点进设置升级至新 Mihomo 分支！'
  },
  passwall2: {
    installNote: '作为经典 PassWall 全新重构之二代力作，原生围绕 **Xray-core 与 sing-box** 分流规则逻辑重建。安装后在后台「节点订阅」栏填写标准链接拉取列表并设置分流规则与主/备自动检测。',
    advantage: '特别适合长期习惯“单节点明晰状态面板 + 按分流条目独立定向指派（如 Gemini 走某节点、YouTube 走某组、国内直连）”的传统软路由架构玩家；且对 Xray VLESS Reality / Hysteria 2 与多核心并跑配合度极佳。',
    pitfall: '不可以直接当做 Clash YAML 脚本文件解析器（仅解析订阅中的纯节点信息并交由 PassWall2 自身分流数据库编排），初用者须适应其独特的节点池设置哲学。'
  },
  potatso: {
    installNote: '老牌面向苹果 iOS 生态轻量级工具（基础功能免费且含部分内置增值选项，须通过合规海外区 App Store 下载正版），支持按二维码或普通通用节点网址添入使用。',
    advantage: '对于仅仅想在手机上看几页海外新闻图文、临时查一下邮箱，完全不需要复杂分流黑科技与高级插件的果粉来说，零元基础版门槛低、界面简单易上手。',
    pitfall: '新潮高级传输协议（如 AnyTLS 与深度定制 VLESS Reality）跟进速度与大型复杂机场分流策略兼容深度远不如买断一次用很多年的 Shadowrocket（小火箭）。'
  },
  'quantumult-x': {
    installNote: '通俗称为“圈 X”，属 iOS 平台长寿付费高端正版软件（于美/港等外区商店买断下载）。开启前先导入支持标准或专有格式的机场订阅，再视需求启用简洁分流规则配置或图标美化脚本。',
    advantage: '以极其灵活强大的 HTTP 重写（Rewrite）、网页广告元素精准剔除、策略图标精细分类排版及优雅视觉美学在苹果高级玩家群体中保有极高粘性，日常分流与稳定连线体验极为顺手。',
    pitfall: '上手编排规则的门槛明显高于 Shadowrocket，且对极个别前沿实验新传输协议的兼容更新步伐时常略滞后于极轻量敏捷导向的小火箭，小白勿盲目花大精力写复杂重写脚本。'
  },
  'sing-box': {
    installNote: '官方直接维护发行的全系列正版开源全家桶（覆盖 Android 的 SFA、iOS/macOS 商店免费版的 SFI/SFM，以及 Windows/Linux CLI 与全平台源码包），务必从官方 GitHub / 正版商店获取。',
    advantage: '代表新一代统一代理网络引擎架构最高标杆！代码结构极度精炼干净、跨平台内存开销大幅压缩、原生支持全部前沿传输标准（VLESS/Hysteria 2/Trojan/SS/AnyTLS 等最新特性极快接入），极受资深系统工程师信赖。',
    pitfall: '纯官方 SFI/SFA 端更偏向直接读取标准 <code>sing-box JSON</code> 配置文件，大部分机场后台依然主要只提供老式 Clash YAML 链接或 Base64，普通新手直接填入往往会报格式不支持而无法开箱即用。'
  },
  stash: {
    installNote: '专为深度融入 **Clash 规则与策略生态的苹果系用户（iPhone / iPad / MacBook / Apple TV）** 打造的一站式付费客户端（需持有外区 Apple ID 于官方 App Store 正版购买）。',
    advantage: '最大杀手锏就是 **100% 优雅无缝兼容桌面电脑调校好的通用 Clash YAML 配置文件**！包括覆写 Script、精细节点图标、Fake-IP 与精美实时统计图表，且跨苹果终端自动丝滑同步配置体验堪称艺术品。',
    pitfall: '作为付费正版商业软件价格显著高于仅 $2.99 的小火箭（且 Apple TV 与 Mac 版往往需按商店对应规格购买），适合预算宽裕且核心看中 Clash 全生态一致性的苹果全家桶用户。'
  },
  streisand: {
    installNote: '通过合规海外区域（如美区）App Store 免费获取的正版 iOS 代理工具（收费条款与地域限制以当期商店显示为准），界面干净直观支持扫描机场节点码及粘贴常见订阅链接。',
    advantage: '集成 **Xray 与 sing-box** 核心且免费门槛对果粉极为友好！即使暂时还没充值买断 $2.99 的 Shadowrocket，也能迅速用 Streisand 合法安全地测试跑通手里的 VLESS/Trojan/Shadowsocks 节点体验。',
    pitfall: '相比深耕十年生态、针对大陆用户日常各种复杂机场格式转换魔改适配无微不至的小火箭与 Stash，部分小众冷门协议格式或高度定制化策略分组支持率略逊一筹。'
  },
  surge: {
    installNote: '面向专业网络工程师与重度开发者打造的顶级苹果生态商业网络工具链（Surge 5 iOS 与 Surge Mac，采用高阶授权/应用内购买订阅制，务必经由官方商店及官网授权购买）。',
    advantage: '远超“翻墙软件”范畴的全能底层网络调试实验室！提供无敌稳定的后台网络切换引擎（即使跨电梯基站切网会话照样稳）、可视化全链路 HTTP/HTTPS 抓包解密诊断以及 Ponte 家庭内网零配置穿透，稳定性公认顶级天花板。',
    pitfall: '商业购买授权价格对普通只查资料看剧学生党与轻办公人群属于极端严重性能及成本过剩！除非每日高度依赖手机/Mac 全天候极端稳定远程开发调试，一般消费者选小火箭或免费 Clash Verge Rev 已极度充沛。'
  },
  v2raya: {
    installNote: 'Linux 发行版及部分 OpenWrt 环境极其得力的开源 Web 端代理控制平台（遵循官方 GitHub 安装文档部署 APT/Docker 镜像后，浏览器打开 `http://192.168.1.2:2017`（替换为目标局域网主机 IP）配置即可）。',
    advantage: '彻底摆脱 Linux 服务器没有图形显示器的尴尬痛点！任何人都能通过同局域网笔记本浏览器舒舒服服查看节点实时 Ping 值、刷新机场订阅、批量勾选与配置系统透明代理拦截规则，操作极其人性化。',
    pitfall: '底层偏重 Xray / v2ray-core 核心逻辑；如果在内网多用户共用机器部署切记更改默认弱密码且**不要将 2017 管理控制端口直接暴露给公网互联网**造成重大安全漏洞！'
  },
  v2rayn: {
    installNote: '桌面端历史极其悠久的免费开源神器（支持 Win / Mac / Linux，Windows 上运行标准版务必先装微软 .NET 8 Desktop Runtime，或直接下载含完整运行时压缩包，请只从官方 GitHub 下载）。',
    advantage: '核心设计极其精明——支持用户在界面底部一键切换 **Xray-core 与 sing-box 双引擎切换**，无论多挑剔刁钻的前沿 VLESS Reality 参数、Hysteria 2 带宽参数还是 AnyTLS 节点，在 v2rayN 里调试测速清晰直白、透明度满分。',
    pitfall: '视觉外观偏向极客工具风，原汁原味导入传统复杂机场写死的 Clash YAML 分流策略组规则略微繁琐，普通想开箱点“香港自动选优 / AI 专属新加坡”的消费者更喜欢 Clash Verge Rev 界面逻辑。'
  },
  v2rayng: {
    installNote: '安卓端最干净轻量、GitHub 星标数极高且几乎零冗余权限消耗的官方免费开源客户端（请仅自 GitHub 官方 Releases 选择 <code>arm64-v8a.apk</code> 下载，或核准唯一正牌商店包签名）。',
    advantage: '代码极为纯净省电、内置直接更新紧跟上游 Xray 核心步伐，后台占内存小到几乎可以忽略不计！支持一键扫码拉取订阅以及细腻完善的「分应用绕过直连」设置，老旧低配安卓手机跑起来依然健步如飞。',
    pitfall: '不支持原样读入机场生成的复杂 Clash YAML 策略组，当机场提供的是海量地区节点混杂在一起时，缺乏 Clash 系直观的“按业务分国家自动选择组”图形树切换便利。'
  }
};

export function buildClientsStandard(data) {
  const pages = [];
  const coreSlugs = new Set(['clash-verge-rev', 'shadowrocket']);
  const targetClients = data.clients.filter((c) => !coreSlugs.has(c.slug));

  const openBrands = data.brands.filter((b) => b.supportsClash === 'vendor_reported');

  for (const c of targetClients) {
    const ext = CLIENT_EXTRA[c.slug] || {
      installNote: `请务必经由 ${c.channel} 正规官方源头下载获取最新安装包（定价规则：${c.price}），核对架构签名后再导入合规机场订阅。`,
      advantage: `${c.name} 基于 ${c.core} 核心运行，适配 ${c.platforms.join('、')} 平台并支持 ${c.protocols.join('、')} 协议家族。`,
      pitfall: `切忌安装来源不明的第三方改包破解版，定期检查核心是否能够识别机场最新启用的 VLESS/AnyTLS 传输协议。`
    };

    const isSoftRouter = c.platforms.includes('openwrt');
    const isAppleOnly = c.platforms.every((p) => ['ios', 'macos'].includes(p));
    const compatBrands = isSoftRouter
      ? ['guangsuyun', 'jilianyun', 'dalaoyun', 'sujie', 'guangnianti', 'xiaoming']
      : isAppleOnly
      ? ['guangsuyun', 'jilianyun', 'dalaoyun', 'sujie', 'roxi']
      : ['guangsuyun', 'jilianyun', 'dalaoyun', 'guangnianti', 'ermaoyun', 'roxi'];

    const faq = [
      {
        q: `${c.name} 究竟属于免费开源软件还是需要另外付钱买断授权，官方下载防骗入口在哪？`,
        a: `依据机场O 客户端档案登记：${c.name} 获取渠道为 **${c.channel}**，价格政策标注为 **${c.price}**，当前处于「${c.maintenanceStatus}」。务必且只从其原始 GitHub Releases 页面或本人海外正规官方 App Store 下载，绝对不要打开搜索引擎赞助广告推广的高速第三方打包下载站，防止软件被私自写入窃密后门。`
      },
      {
        q: `我在用 ${c.name}（${c.core} 内核）的时候，能完美识别光速云等最新机场配发的 VLESS 与 AnyTLS 协议节点吗？`,
        a: `主要取决于两点：**第一，该机场本身必须在资料上支持第三方标准配置导出**（全库如光速云、大佬云、极连云等 13 家明确开放，而隐形人等 6 家封闭软件明确拒绝导入）；**第二，必须确保你安装的 ${c.name} 处于最新稳定更新版本号**（如部分老旧内核或维护停滞的分支会直接静默丢弃新型 AnyTLS/VLESS Reality 节点行）。`
      },
      {
        q: `如果我的机场只给了纯文字版或自研专属 App 没看到“一键导入 ${c.name}”，该怎么分辨到底支不支持？`,
        a: `直接对照机场O 全库 34 家兼容矩阵查阅即可！凡在后台能直接复制出标准 Clash YAML、Base64 通用链接或 Sing-box JSON 订阅地址的机场（如双轨制的光速云、极连云）均可顺畅倒入适配内核的开源端；反之明确写死“仅限官方客户端登录（禁止第三方导出）”的品牌请果断换用官方软件或选用开放型替代方案。`
      }
    ];

    const fm = makeFrontmatter({
      title: `2026 ${c.name} 使用指南与机场兼容实测：核心原理、安装渠道与避坑｜机场O`,
      shortTitle: c.name,
      description: `深入评测与教学 ${c.name}（${c.core} 核心 · 支持 ${c.platforms.join('/')}）：官方渠道安全校验、${c.protocols.join('/')} 协议适配度、维护状态审计及推荐开放订阅机场清单。`,
      schemaType: 'TechArticle',
      dataStatus: c.warning ? 'verified' : 'editorial',
      statusLabel: c.warning ? `⚠️ 安全/维护提醒 · ${c.name}` : `${c.core} · ${c.maintenanceStatus}`,
      faq
    });

    const warnBanner = c.warning
      ? `\n> **⚠️ 核心安全与维护警示（${c.name}）**：${c.warning}（档案日期记录：2026-12-09）。若非明确掌握官方校验源头的极客玩家，强烈建议改用活跃维护清单中的替代开源客户端。\n`
      : '';

    const sections = [
      `## 一、${c.name} 技术档案全维拆解与安全下载安装步骤\n\n| 技术维度 | 档案核实实录属性 |\n|---|---|\n| **软件名称（别名）** | ${c.name}${c.aliases && c.aliases.length ? `（${c.aliases.join(' / ')}）` : ''} |\n| **支持操作系统矩阵** | ${c.platforms.join(' · ')} |\n| **底层依赖核心发动机** | **${c.core}** |\n| **原生支持代理协议簇** | ${c.protocols.join(' · ')} |\n| **正版获取渠道与费用** | ${c.channel}（${c.price}） |\n| **当前代码维护健康度** | **${c.maintenanceStatus}** |\n\n### 核心部署与安装防坑准则（${c.name} 专属指南）\n- **下载与配置上车步骤**：${ext.installNote}\n- **工程架构长处聚焦**：${ext.advantage}\n- **高发操作误区与边界提示**：${ext.pitfall}`,

      `## 二、${c.name} 在 34 家机场生态里的“真正可导入”品牌对照矩阵\n\n许多消费者下载并配置完 **${c.name}** 后最崩溃的一刻，就是翻遍机场后台发现只有专属软件下载按钮、压根没有标准 URL！依据站内 <code>data/compatibility.json</code> 逐一审计确认，下面列出目前 **明确资料开放第三方标准导入** 的主力对接阵营与深度兼容性点拨：\n\n${buildCompatTableRows(
        data,
        openBrands.slice(0, 8)
      )}\n\n${renderBrandDossiersForTopic(data, compatBrands, {
        lensName: `在 ${c.name}（${c.core} 内核）上导入不同品牌订阅时的配置匹配度与排障优先级`,
        metricFocusFn: (b, bPlans, bEv) =>
          `支持政策：**${b.clientModeLabel}** · 协议清单：**${b.protocols.join('/') || '待补'}** · 实证截图：**${bEv.length} 项** · 起步价 ¥${
            [...bPlans].sort((a, c2) => a.priceCny - c2.priceCny)[0]?.priceCny ?? '?'
          }`,
        riskFocusFn: (b) =>
          b.supportsClash === 'vendor_reported'
            ? `适配 ${c.name} 时留意其下发配置格式是否直接匹配 ${c.core} 核心——特别是含新型 AnyTLS（如光速云 61–70 电信组）节点须保持内核更新至最新版。`
            : `【注意核查权限】${b.name} 当前未全面 confirm 第三方 ${c.name} 导入权（或部分封闭），强烈建议购入前先行通过最低单周期验证面板是否开放标准节点拉取。`,
        actionAdviceFn: (b) =>
          `如需配合 ${c.name} 编写精密的 AI 与流媒体分流策略，推荐在 [${b.name} 评测](/reviews/${b.slug}/) 复核区域列表后，以单月 ¥18–¥25 套餐测试导入流畅度。`
      })}`,

      `## 三、与 ${c.name} 核心同台竞选的替代客户端对比及适用消费包测算\n\n如果您在配置 **${c.name}** 期间遇到平台系统冲突、维护停滞或订阅格式转化困扰，以下是同赛道最稳妥的平替/互补工具清单及代表性配套预算测算：\n\n${renderClientCompatDossiers(
        data,
        [c.id, 'clash-verge-rev', 'flclash', 'shadowrocket', 'v2rayng', 'sing-box'].filter((x, i, a) => a.indexOf(x) === i).slice(0, 5),
        {
          lensName: `以 ${c.name} 为基准，在协议兼容力与活跃维护稳健度上的横向平替参考`,
          clientNoteFn: (cc) =>
            `${cc.id === c.id ? '【当前主角】' : '【同生态备选】'}${cc.name} 基于 ${cc.core} 面向 ${cc.platforms.join('/')}，当前维护状态为「${
              cc.maintenanceStatus
            }」${cc.warning ? `（⚠️ ${cc.warning}）` : ''}；对接光速云等双轨制服务商均可顺畅完成多地分流管理。`
        }
      )}\n\n${renderPlanTcoAnalysis(
        data,
        data.plans.filter((p) => ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-7', 'jilianyun-plan-1', 'sujie-plan-1'].includes(p.id)),
        {
          lensName: `配齐 ${c.name} 后最适配接入的开源友好型主流月/年/备线套餐预算核算`,
          planCommentFn: (p, b, unitStr) =>
            `实付 ¥${p.priceCny}/${p.billingCycleLabel}（提供 ${p.trafficDisplay}，折约 ${unitStr}）。搭配 **${c.name}** 启用规范分流 rule 过滤国内直接连接后，可极大杜绝流量无谓空转损耗；所在品牌 **${
              b ? b.name : p.brandName
            }** 已标注允许标准客户端导入。`
        }
      )}`
    ];

    const doc = `${fm}

# ${c.name}（${c.core} 内核）完全实操指南：安全获取、机场兼容配置及常见故障排查

> **Answer-First 核心结论**：**${c.name}** 是面向 **${c.platforms.join(' / ')}** 平台、基于 **${c.core}** 引擎构建的代理客户端（通道：**${c.channel}** · 定价：**${c.price}** · 现状：**${c.maintenanceStatus}**）。原生支持 ${c.protocols.join('、')} 主流加密协议簇，搭配明确开放第三方标准订阅的机场（如全库 13 家已标示支持品牌中的 [光速云](/reviews/guangsuyun/)、大佬云、极连云等）可发挥高效分流与稳定联网实力。
${warnBanner}
${sections.join('\n\n---\n\n')}

---

${renderFaqSection(faq)}

---

> **${c.name} 安全与版本归档说明**：本站客户端百科仅整理来自官方开源工程及正规海外应用商店的信息（维护与风险动态实时联动 <code>data/clients.json</code> 与 <code>data/risk-events.json</code>），坚决抵制第三方不明魔改安装包与虚假商店同名仿冒软件。更多系统端选型请返 [客户端与教程总库](/clients/) · [34 品牌兼容工具](/tools/)。
`;

    pages.push({
      rel: `clients/${c.slug}/index.md`,
      minZh: 4000,
      content: doc
    });
  }

  return pages;
}
