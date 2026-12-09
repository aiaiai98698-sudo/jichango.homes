import {
  renderBrandDossiersForTopic,
  renderClientCompatDossiers,
  renderPlanTcoAnalysis,
  renderRegionDossiersForTopic
} from './shared-helpers.mjs';
import { buildFilteredBrandTable, buildFilteredPlanTable, renderRecommendDoc } from './recommend-data-helpers.mjs';

export function buildRecommendPart2(data) {
  const pages = [];

  // -------------------------------------------------------------------------
  // 5. /recommend/clash/ (Core Secondary >= 8,500 zh chars)
  // -------------------------------------------------------------------------
  const clashCompatTable = buildFilteredBrandTable(
    data,
    (b) => b.supportsClash === 'vendor_reported' || b.supportsClash === 'conditional',
    '第三方兼容形态与限制',
    (b) =>
      b.supportsClash === 'conditional'
        ? '仅限一次性订阅导入（快狸）'
        : `${b.clientModeLabel} · 协议 ${b.protocols.join('/') || '标准通用'}`
  );

  const clashFaq = [
    { q: '为什么有些机场写着“支持 Windows/macOS/Android/iOS 全平台”，却用不了 Clash Verge Rev？', a: '全平台仅指服务商自家封装了一套针对四大系统的专属安装包，登录后点连接即可，但不代表它向外部用户开放了可复制到 Clash、Mihomo、Stash 或 OpenClash 的通用 YAML/URI 订阅链接。例如隐形人（#09）就书面明确不支持第三方订阅。' },
    { q: '在 34 家收录品牌里，哪些已经明确确认支持第三方 Clash / Shadowrocket 导入？', a: '根据现有档案，明确支持第三方通用订阅的品牌包含：光速云（双端+6张跨网图）、极连云、光年梯、唯兔云（Trojan）、U1S1（IPLC）、速界（条件与资料兼容）、大佬云及同梯队的闪电鼠/云界线/榴莲云/环球梯，另有快狸限制“仅一次性订阅支持 Clash/Shadowrocket”。' },
    { q: 'Clash Verge Rev 与旧版原版 Clash for Windows 有什么区别，现在该下哪个？', a: '原版 Clash for Windows 与内核已于历史周期停更归档，2026 年桌面主流继承者是基于 Mihomo（Clash Meta）内核积极维护的开源项目 Clash Verge Rev、FlClash 与 Mihomo Party，它们完美支持 VLESS Reality/Vision、AnyTLS 与 Hysteria 2 等新协议。' },
    { q: '如果已经不小心买了飞猫云、二猫云或 SOGO云这种专属客户端年付，还能给家里的其他终端分享吗？', a: '在电脑端启动品牌专属客户端后，如果软件设置里带有“允许局域网连接（Allow LAN）”并暴露本地 HTTP/SOCKS 端口（如 7890），同一 Wi-Fi 下的手机或电视盒子可通过手工配置局域网代理临时共用，但关掉电脑即失效，依然无法直接刷入 OpenWrt 软路由。' },
    { q: '光速云导入 Clash Verge Rev 后为什么要把新加坡节点与香港节点拆分成不同策略组？', a: '实测证据表明，光速云香港专线 OpenAI 显示「仅APP(HK)」、Gemini 失败，而新加坡 01–10 全部解锁 Gemini 与 OpenAI 却在 VLESS 样本出现 YouTube 送中(CN)。拆分为「AI组→新加坡/美日」与「流媒体组→香港/日本」，即可完美避开送中并实现网页端 AI 秒开。' },
    { q: '快狸标注的“仅限一次性订阅支持 Clash”具体怎么避坑？', a: '这意味着如果你贪便宜买了快狸 ¥15/月的周期订阅，后台很可能不提供通用 Clash/Shadowrocket 导出链接，只有购买其特定一次性不限时流量包才能获得外部导入能力，下单前务必先工单或面板实测。' }
  ];

  pages.push({
    rel: 'recommend/clash/index.md',
    minZh: 8500,
    content: renderRecommendDoc({
      slug: 'clash',
      title: '2026 Clash 兼容机场推荐：OpenClash 软路由、Shadowrocket 与 Mihomo 订阅指南｜机场O',
      shortTitle: 'Clash 兼容机场',
      description: '专注筛出真正开放第三方通用订阅的 Clash / Shadowrocket / OpenClash 机场清单：彻底区分双端开放 vs 纯专属客户端 vs 限一次性导入，附 Mihomo 分流配置实战与 6 款开源客户端评测。',
      h1: '2026 Clash 与第三方订阅兼容机场专题：软路由、小火箭与开源客户端选型全书',
      answerFirst: '判断一家机场能不能放心用进 **[Clash Verge Rev](/clients/clash-verge-rev/)**、**[Shadowrocket（小火箭）](/clients/shadowrocket/)**、**[OpenClash 软路由](/clients/openclash/)** 或 **Stash**，核心看的是后台是否真正下发标准化开源订阅链接，绝不能轻信宣传文案里含糊的“支持全平台”。在机场O 34 家数据库里，明确资料确认开放 Clash/第三方导入的商业品牌梯队以 **[光速云（#01）](/reviews/guangsuyun/)**（自研+Clash双支持、6张跨网截图验证、全1x不限设备）、**[极连云（#07）](/reviews/jilianyun/)**（¥18/100G）、**[光年梯（#12）](/reviews/guangnianti/)**（¥18/110G）、**[唯兔云（#11）](/reviews/weitu/)**（Trojan+IPLC）与 **[U1S1（#10）](/reviews/u1s1/)** 为核心代表；而 **[快狸（#13）](/reviews/kuaili/)** 明确仅限一次性订阅导入，**[隐形人（#09）](/reviews/invisible/)** 明确拒绝对外订阅，**[Roxi](/reviews/roxi/) / [微风网络](/reviews/breezenet/) / [暮光加速](/reviews/twilight/) / [星岛梦](/reviews/starland/)** 当前处于第三方导出政策「待核实」状态。',
      faq: clashFaq,
      bodyMarkdown: `## 一、全库已核实及条件性支持 Clash / Shadowrocket 机场实时名单

下表过滤出全部公开档案明确标注兼容第三方开源客户端的品牌，剔除了未明确或公开反对订阅导出的专属端品牌，防止软路由玩家白跑冤枉路：

${clashCompatTable}

---

## 二、为什么极力建议具备基础学习意愿的用户选择“双支持 / Clash 兼容”机场？

1. **客户端命运掌握在开源社区而非单一家服务商手中**：使用光速云、极连云或唯兔云这类支持标准 Clash / Mihomo 通用订阅的服务商，你可以自由下载全球程序员长期共同审计维护的开源工具（如 Windows/macOS/Linux 的 [Clash Verge Rev](/clients/clash-verge-rev/)、跨平台 [FlClash](/clients/flclash/)、安卓 [v2rayNG](/clients/v2rayng/) 或 iOS 一次买断的 [Shadowrocket](/clients/shadowrocket/)）。即使某天你决定把主力从光年梯切换去另一家专线，只需要更换面板上那一串加密 URL，手机里所有的规则、DNS 设置与本地覆写习惯毫秒间完整保留，**零迁移学习成本**。
2. **多机场“主用 + 不限时备用”自动健康巡检与无感切换**：只有支持 Clash / Sing-box 配置文件，你才可以在同一个应用内挂载两家不同机场——平时 95% 流量跑主用月/年付节点，在配置文件写入 \`fallback\` 健康检测组指向第二家的百元不限时包。当主机场深夜临时刷新节点证书或掉包超过阈值，客户端后台自动切向备线，全程无感不停工。
3. **解决 AI 风控与流媒体送中(CN)的唯一终极手段**：没有任何一个机场能靠单个节点的单一 IP 搞定 ChatGPT、Gemini、TikTok、YouTube 与 Netflix 全部区域解锁。正如我们在光速云 08-19 实测图里亲眼看到的：香港跑得最快但 OpenAI 仅 APP、新加坡全绿 Gemini 却让 YouTube 送中。只有在 Mihomo/Stash/Shadowrocket 客户端里配置 \`Rule Provider\`，将 \`geosite:openai / gemini\` 精准指派到新加坡/美西、将 \`geosite:youtube / netflix\` 指派到香港/日本，才能彻底消灭送中与弹窗报错。
4. **打通桌面终端 CLI 与全屋硬件生态（Apple TV / Switch / NAS / 软路由）**：无论是 OpenWrt 固件内的 [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、[Nikki（要求 24.10+）](/clients/nikki/)，还是桌面开启 TUN 虚拟网卡模式让 \`Claude Code / Codex CLI / Docker\` 顺利拉取，均必须依赖第三方通用核心而非简陋的系统代理专属客户端。

---

## 三、深度排查：34 家品牌 Clash 开放生态的三层分化格局与代表剖析

以下调取数据底座对 10 家最具典型订阅政策代表的品牌进行拆解，帮你分清“真双端”“有条件限制”与“纯待核实门槛”：

${renderBrandDossiersForTopic(
  data,
  ['guangsuyun', 'jilianyun', 'guangnianti', 'weitu', 'u1s1', 'sujie', 'kuaili', 'invisible', 'breezenet', 'roxi'],
  {
    lensName: 'Clash / Shadowrocket 订阅导出演进与软路由可行性',
    riskTitle: '订阅导入兼容性踩坑红线',
    actionTitle: '开源客户端用户接入策略',
    metricFocusFn: (b, bPlans, bEv) =>
      `客户端官方模式界定为「${b.clientModeLabel}」，底层已知协议含 ${b.protocols.join(' / ') || '待核实协议'}。在兼容矩阵中，Clash 标记状态为「${
        b.supportsClash === 'vendor_reported'
          ? '资料明确支持'
          : b.supportsClash === 'conditional'
            ? '条件限制（仅限一次性包）'
            : b.supportsClash === 'unsupported'
              ? '明确不支持第三方导出'
              : '待官方进一步书面证实'
      }」，配套保有 ${bEv.length} 张测试图与 ${bPlans.length} 档套餐。`,
    riskFocusFn: (b) =>
      b.supportsClash === 'unsupported'
        ? `明确封禁外部订阅链接，无论付费多少钱都无法直接部署进 OpenWrt 软路由或 Clash Verge Rev，只能用官方封闭桌面/移动客户端。`
        : b.supportsClash === 'conditional'
          ? `若误购普通月付或 30GB 年付，很可能在后台面板找不到 Clash 一键导出键——仅一次性流量包确认兼容外部软件！`
          : b.supportsClash === 'unknown'
            ? `外部文档未明言是否公开订阅 URL；在投入百元年付前，务必先行单月实测查明是否支持 Mihomo 或 VLESS URI 导出。`
            : `即使支持通用导入，也须核查自身本地客户端内核是否过旧（旧版原版 Clash 无法解析 VLESS Reality/AnyTLS 节点，必须使用 Mihomo 内核分支）。`,
    actionAdviceFn: (b) =>
      b.supportsClash === 'vendor_reported'
        ? `在后台拷贝标准订阅链接后，建议导入基于 Mihomo 内核的 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/)，并开启系统 TUN 模式接管命令行开发终端。`
        : `软路由与深度规则分流需求者应优先考察已明文确认兼容的 [光速云](/reviews/guangsuyun/) 或 [极连云](/reviews/jilianyun/)，避免因软件受阻浪费订阅期。`
  }
)}

---

## 四、六大开源与第三方主流 Clash 生态客户端选型实测说明

导入上述兼容机场的订阅前，务必选择仍在积极安全维护、支持最新 Mihomo / sing-box 内核且下载渠道干净的软件版本：

${renderClientCompatDossiers(data, ['clash-verge-rev', 'flclash', 'openclash', 'shadowrocket', 'v2rayn', 'nekobox'], {
  lensName: '配合兼容机场执行智能分流与多核托管',
  clientNoteFn: (c, compatBrands) =>
    `目前站内明确可直连适配的品牌群（例如 ${compatBrands.slice(0, 6).join('、') || '光速云等双端体系'}）均可通过其标准订阅协议无缝导入本软件；安装配置时请优先校验 GitHub Release SHA256 或官方商店版本，避免误入伪造搜索引擎钓鱼页。`
})}

---

## 五、一套通用的 Mihomo / Clash 三路分流模板逻辑（实用于光速云等双端品牌）

只要你选定了支持 Clash/Mihomo 导入的品牌，无论你在 Windows 桌面用 Clash Verge Rev 还是在路由器用 OpenClash，都建议按如下逻辑设定三个核心策略组：
1. **\`🚀 日常高速与 4K 流媒体组\`**：放入香港 01–20 与日本 01–10 集群设为 \`url-test\`（300 秒健康测速择优），专门承载日常 Google 搜索、YouTube 4K（避开容易送中的 SG/TW）及港日版权 Netflix。
2. **\`🤖 AI 生产力专用组\`**：仅挑选 **新加坡 01–10、马来西亚 01–02 或美国节点**（如果像光速云实测中新加坡全解锁 Gemini 与 OpenAI 网页版，则首选 SG），并主动勾选剔除 \`HK\` 与已知异常低速单节点；随后将 \`OPENAI\`、\`GoogleGemini\`、\`Anthropic\`（Claude）规则强制指派给此组。
3. **\`🎯 大陆直连与 P2P 屏蔽组\`**：确保 \`geosite:cn\`、\`geoip:cn\` 以及 Steam 游戏更新/国内网盘进程全走 <code>DIRECT</code>，彻底把每一分钱流量留在高质量境外业务上。

---

## 六、六大操作系统使用第三方 Clash / Shadowrocket 客户端常见报错排查 SOP

将开放订阅导入开源客户端后，新手常因为本地网络或配置细节卡在最后一步。按照下表逐一排除典型故障，无需重装软件或反复更换机场即可自行恢复连通：

1. **导入订阅链时提示 <code>YAML parse error / unsupported proxy type</code>**：绝大多数是因为您的软件还在运行早年已停止维护的旧版 Clash for Windows 或老旧 Clash Core 内核，无法识别光速云、微风等品牌部署的 **VLESS Reality / AnyTLS** 节点。解决办法是彻底迁移至基于最新 **Mihomo（Clash Meta）** 内核的 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或苹果端 Stash/Shadowrocket。
2. **订阅更新成功且测速有延迟数字，但浏览器照样打不开网页**：首先打开操作系统顶部或右下角状态栏核对 **「系统代理（System Proxy）」** 开关是否确实点亮（或开启 TUN 虚拟网卡接管）；其次打开系统时间设置确认开启“自动同步网络时间”，因为只要电脑本地时间比标准时间快慢超过 90 秒，TLS 加密握手就会直接拒绝建连。
3. **浏览器能开网页，但终端 Git、Python、Docker 或 Codex/Claude Code CLI 全部超时**：常规“系统代理”仅对桌面浏览器有效，命令行开发程序默认不走系统代理端口。在 Clash Verge Rev 中点击开启 **TUN 模式**（Windows/macOS 初次需授权安装虚拟网卡驱动并允许网络扩展权限），即可在不手敲 \`export http_proxy\` 变量的情况下让所有底层开发工具全自动穿透专线。
4. **OpenWrt 软路由 OpenClash 导入百个节点后内存爆满重启**：低内存（128MB–256MB）嵌入式路由器切忌下载全量超大规模规则集（GeoSite 完整库）。改用轻量规则模式或精简规则订阅，同时确认固件升级到支持最新内核的稳定版（例如选择极简高性能的 [Nikki](/clients/nikki/) 时确认路由器固件已处于 **OpenWrt 24.10** 及以上）。
5. **macOS Apple Silicon 与国产安卓系统后台强杀掉线排查**：搭载 M1–M4 系列芯片的 Mac 用户下载第三方端时一定要选 \`arm64\` 原生包而非 Intel 转译版本，避免虚拟网卡扩展卡死；国产安卓 UI 用户务必在电池设置里为 FlClash、v2rayNG 或 Karing 赋予「后台无限制」及最近任务锁屏保护，以免息屏十分钟后系统自动切断内核。
6. **避免盲目粘贴订阅 URL 至公共在线订阅转换后端**：当你需要同时融合光速云、极连云、唯兔云与备用不限时包时，切勿把带有自己账户密码密钥的原始订阅链接放进搜索引擎搜出来的陌生公用转化网页；现代 Clash Verge Rev、Mihomo Party 与 Stash 全数支持**本地多配置覆写（Proxy-Providers + Merge 脚本）**，订阅密钥永远留在本地内存和硬盘，彻底杜绝第三方转换服务器泄密盗刷风险。对于暂时无法确定是否提供外部订阅的专属端老牌或新品牌（如星岛梦、微风网络、Roxi），务必在购买前优先试用最短月付周期核验面板功能，把试错成本控制在数十元范围之内，确保后期升级家庭网络架构不留兼容尾巴。
7. **苹果 iOS 生态与软路由跨端协同建议**：手机端无论是花 $2.99 美区购买 [Shadowrocket](/clients/shadowrocket/) 还是进阶购买 Stash/Surge，核心价值在于所有主流兼容机场的订阅都可以一键扫二维码或剪贴板导入；结合 iCloud 规则文件同步与家里路由器 OpenClash 分流策略保持一致，即可实现出门 5G、回家连 Wi-Fi 享受到完全统一的无送中、分应用智能加速体验，不再为单一封闭客户端换设备受困。
8. **Clash 内核更新与协议筛选优先级**：在开启 Mihomo 内核后，面对同一品牌下并存的 Shadowsocks、Trojan、VLESS 与 AnyTLS 节点，移动及高校校园宽带建议优先测试 TLS/VLESS 或 AnyTLS 分组以增强抗干扰韧性；老旧路由器则用 Shadowsocks 减轻加解密 CPU 算力负荷。
9. **将不限时备线与主月付池编组进统一策略树的实操要点**：当您已经在 Clash Verge Rev、FlClash 或 OpenClash 中引入两份来源完全不同的开放订阅后，切勿图省事把所有节点混在同一个测速自动分组里；正确写法是将月付主力放入常规 <code>url-test</code> 优选池，同时将如光速云 147 永久或二猫云 99 不限时包单独放在 <code>Fallback</code> 故障逃生组最末尾并把探测间隔拉长至 300 秒。只有当主力机场因为某晚海缆割接导致连续三次探测超时时，软件才会毫秒级切换去不限时备池救急，平时零费用无声守候且永不浪费宝贵按量额度，兼顾极高性价比与工业级网络可靠性。`
    })
  });

  // -------------------------------------------------------------------------
  // 6. /recommend/iepl/ (Core Secondary >= 8,500 zh chars)
  // -------------------------------------------------------------------------
  const ieplBrandsTable = buildFilteredBrandTable(
    data,
    (b) => b.routes.some((r) => /IEPL|IPLC|内网专线/i.test(r)),
    '专线类别与实测协议验证',
    (b) => `${b.routes.join('、')} · ${b.protocols.join('/') || '待核实'}`
  );

  const ieplFaq = [
    { q: '标称 IEPL 专线与 IPLC 专线到底有什么核心技术差异，日常感知明显吗？', a: 'IPLC（国际私有租用线路）通常是点到点的纯物理专用通道，隐私隔离极强但采购单价最高、故障需人工倒换；IEPL（国际以太网专线）是基于以太网架构的动态端到端二层专线，在保持内网物理过境不穿过拥挤民用公网网关的同时更具弹性和可扩展性。对终端用户而言，两者的核心价值都是在晚高峰绕开 163 骨干网堵车。' },
    { q: '34 家机场档案中，哪些明确记载采用 IEPL、IPLC 或企业级内网专线？', a: '商业名单中的光速云（IEPL+企业内网专线+部分IPLC）、微风网络（IEPL）、大佬云（IEPL）、星岛梦（IEPL）、极连云（IEPL）、速界（部分档案含专线描述）、隐形人（全IPLC）、U1S1（全IPLC）、唯兔云（IPLC）、光年梯（IEPL）、二猫云（全线IEPL）、Roxi（VIP/SVIP页面标注IEPL），以及扩展档无忧链接、灵猫、一翻云等均记载有相关专线资料。' },
    { q: '为什么同是标称 IEPL 专线机场，价格能从每月 5.6 元差到 68 元甚至 680 元？', a: '关键在“入口带宽采购规模、同机房并发用户超售比、以及单节点落地 IP 质量”。低价拼车折算档往往靠高并发分摊硬件费，晚上高峰一旦过半人看视频容易瞬间挤占共有内网口；而像光速云极速/量子/定制或微风破风/御风档通过更高客单价留足了宽裕冗余通道。' },
    { q: 'Gomami、DMIT、NEBURST 三网精品线路是什么意思？属于物理 IEPL 吗？', a: '在光速云档案中记录着香港/新加坡用 Gomami、美国用 DMIT、台日用 NEBURST 三网精品；在网络业界它们是知名的海外数据中心上游/BGP 优质路由提供商，具备针对中国大陆电信 CN2 GIA、联通 9929 与移动 CMI 的优化入海段。具体哪一段走二层专线内网中转、哪一段直连三网精品机房落地，须以实际测试路由轨迹而非单凭名字猜测。' },
    { q: '专线机场难道永远不会在晚高峰降速或出现单节点 0B 超时吗？', a: '并非如此！哪怕核心跨境骨干是专网，一旦国内入口城市遭遇突发市政割接、落地机被上游临时清洗、或测试机本身处于单线程高负载，同样会出现局部低速（如微风 07-19 实测台湾02 现 0.00B、光速云 08-19 实测美国02 现 1.60KB/s）。专线提高的是整体平均可用底线，客户端健康故障转移依然必不可少。' },
    { q: '普通轻度网页办公需不需要专门多花钱买全线 IPLC/IEPL 机场？', a: '即使只用来查文献与跑文字 AI，只要你是“中国电信宽带”或经常必须在晚上 20:30–22:30 干活，IEPL/IPLC 依然非常值得购买——如今光速云 ¥99/年、二猫云 ¥89/年、星岛梦 ¥96/年早已把专线入门槛打到了百元以内，完全不需要再用卡顿的公网直连折磨自己。' }
  ];

  pages.push({
    rel: 'recommend/iepl/index.md',
    minZh: 8500,
    content: renderRecommendDoc({
      slug: 'iepl',
      title: '2026 IEPL 与 IPLC 专线机场推荐：跨国过境技术原理、真假辨别与品牌全解｜机场O',
      shortTitle: '专线机场推荐',
      description: '深度解析 IEPL 与 IPLC 专线机场的核心工程优势、成本底线与真假专线辨别方法：全面对比光速云、微风网络、星岛梦、隐形人、U1S1、唯兔云、二猫云与 Roxi 的专线实证。',
      h1: '2026专线机场推荐（IEPL / IPLC）：为什么晚高峰抗丢包非看物理专网不可？',
      answerFirst: '想要在晚高峰 20:00–23:00 的中国电信 163 骨干或跨网移动环境下依然做到“点击即响应、视频无缓冲”，核心解药就在于跨境传输层是否由拥挤的公网出口切换为了 **IEPL（国际以太网专线）或 IPLC（国际私有租用线路）内网过境通道**。在机场O 34 家数据库里，明确具有 IEPL/IPLC 专线资料且配有一手截图证据的旗舰标杆首选 **[光速云（#01）](/reviews/guangsuyun/)**（结合 IEPL + 企业级内网专线 + Gomami/DMIT/NEBURST 三网精品资料 + 6 张跨网实测图），高并发 VLESS 代表首选 **[微风网络（#04）](/reviews/breezenet/)**，老牌全 1x 倍率不限设备可选 **[星岛梦（#06）](/reviews/starland/)**，Trojan 协议专线关注 **[唯兔云（#11）](/reviews/weitu/)**，百元门槛内专注 IEPL 则可核查 **[二猫云（#14）](/reviews/ermaoyun/)** 与 ¥18 档 **[极连云/光年梯](/reviews/jilianyun/)**。至于低至 5.6 元折算却无截图的同模五品牌，切忌盲目按“高阶专线”标准重仓。',
      faq: ieplFaq,
      bodyMarkdown: `## 一、全库明确标注 IEPL / IPLC / 企业内网专线资料品牌一览

下表提取站内全部在品牌资料或套餐规格中明示采用 IEPL、IPLC 或企业级内网专线的品牌名单，重点标注其同时披露的传输协议与当前实测验证证据厚度：

${ieplBrandsTable}

---

## 二、工程师拆解：IEPL 与 IPLC 到底在解决网络传输链路里的哪一公里？

很多非计算机专业用户听说“专线机场”，会脑补成服务器直接架在自己小区门口。实际上，完整的跨境访问永远被切分为 **“国内第一公里入口 → 跨境段过境专网 → 海外第二公里落地出口”** 三截拼装而成：
1. **国内接入入口（Gomami / 东莞 / 沪港 / 京日入口等）**：负责把你家里电信/联通/移动宽带发出的加密包收入机房。
2. **跨境专线物理过境段（IEPL / IPLC 的核心阵地）**：国内入口收齐数据包后，不走塞满普通家庭上网流的公开民用海底光缆 BGP 公网路由器，而是通过运营方高价租赁的运营商点对点或以太网内网专线直接跨越边界送达香港、日本或新加坡交换节点。这一段 **彻底避开了民用公网的随机丢包（Packet Loss）、国际路由动态劫持绕远以及晚高峰 QoS 恶意整形**。
3. **海外落地机与解锁服务（DMIT / NEBURST / 原生家宽 / 广播 IP）**：数据包走出专线到达香港、新加坡机房后，再换乘当地高质量数据中心或流媒体解锁服务器访问 OpenAI、YouTube 与 Netflix。**这也是为什么即便用了最顶级的 IPLC 专线，光速云香港 01–20 依然在 OpenAI 显示「仅APP(HK)」、微风香港能跑 546MB/s 而新加坡部分节点会呈现 YouTube 送中(CN) 的真正技术原因——专线解决的是“快且稳的跨境运输”，落地 IP 干净度决定的是“目标站点给不给开门”！**

---

## 三、专线阵营内部差异深度评测：12 家核心 IEPL/IPLC 品牌怎么分层挑？

同叫专线机场，不同价格段与不同底层协议之间的真实体验截然不同。下面逐一核查站内 12 家专线品牌的架构细节：

${renderBrandDossiersForTopic(
  data,
  ['guangsuyun', 'breezenet', 'starland', 'weitu', 'u1s1', 'invisible', 'ermaoyun', 'jilianyun', 'guangnianti', 'twilight', 'worryfree', 'roxi'],
  {
    lensName: 'IEPL/IPLC 专线品质成色、协议抗干扰与入口真实性验证',
    riskTitle: '专线标签下的核心信息边界与核验提示',
    actionTitle: '电信/联通/移动适配切入方案',
    metricFocusFn: (b, bPlans, bEv, bHist) =>
      `专线描述核定为「${b.routes.join('、') || '专线资料记录'}」，传输协议侧部署了 ${
        b.protocols.join(' / ') || '待核实加密协议'
      }，带宽规格声明为「${b.bandwidthClaim}」。当前${
        bEv.length > 0 ? `具备 ${bEv.length} 张真实截图验证过境吞吐特征` : bHist.length > 0 ? '存有 10-19 历史地区跑分文本' : '仅存品牌方文本声明，缺第三方原图跑分'
      }。`,
    riskFocusFn: (b) =>
      `即使标注了专线架构，也必须警惕三件事：第一，${
        b.routes.some((r) => /IPLC/i.test(r)) ? 'IPLC 单路径故障恢复通常较慢，且高运维成本下罕见超低价，切勿轻信百元以内无限不限速幻觉；' : '部分品牌未公布各国家节点是物理全专线还是部分优化中转；'
      }第二，「${b.clientModeLabel}」制约了是否能把专线流量导入家庭路由器统筹调度；第三，落地区域仍旧独立受制于流媒体和 AI 风控策略。`,
    actionAdviceFn: (b) =>
      b.id === 'guangsuyun'
        ? `电信用户可重点测试其 70 节点图末尾 61–70 号 AnyTLS 电信专用冗余线路；配合 25 元极速版验证本地三网夜间平滑度极其稳妥。`
        : b.id === 'breezenet'
          ? `利用其 50 节点 VLESS 傍晚截图暴露出的节点分布，导入后将 HK01-15（全 FullCone 且高带宽）作为高速专线主力组，避开台湾 02 等波动单点。`
          : `建议利用其最短月付或小包周期，在工作日晚上 21:00 进行持续 30 分钟长会话与 MTR/丢包复测，验证专线是否货真价实隔离了公网拥塞。`
  }
)}

---

## 四、按核心枢纽地区审视专线价值（港 / 新 / 日 / 台 / 美 / 马）

不同地区的物理光缆距离配合 IEPL/IPLC 专线能发挥截然不同的上限威力，参考 O-Atlas 数据库六大高频区域：

${renderRegionDossiersForTopic(data, ['hong-kong', 'singapore', 'japan', 'taiwan', 'united-states', 'malaysia'], {
  lensName: '跨境专线传输与落地属性分工',
  identityLabel: '专线入口与落地地区分离声明',
  regionNoteFn: (r, covRows, histSample) =>
    `${r.name} 在站内共有 ${covRows.length} 家品牌留存明确覆盖线索，${
      histSample.length > 0 ? `历史非晚高峰文本中曾出现 ${histSample[0].latencyMs}ms 左右延时参照，` : ''
    }搭配前端 IEPL 专线时主要决定跨省第一跳后的最终光速下限与区域内容库版权授权归属。`
})}

---

## 五、三类易混淆概念硬核对比表（帮消费者彻底停止交智商税）

| 技术名词 | 实际所属网络层级 | 它真正能保证什么 | 它绝对不能保证什么 |
|---|---|---|---|
| **IEPL / IPLC 专线** | 物理/二层跨境传输干线层 | 避开拥挤民用公网入海网关，压低晚高峰丢包与延迟波动 | 不保证你访问 ChatGPT 一定不被风控、不保证香港不送中 |
| **Gomami / DMIT / NEBURST / BGP** | 上下游机房路由与接驳供应商层 | 提供优化三网（CN2/9929/CMI）对接或国内多运营商就近接入 | 名字不等于永久零拥堵，多用户超售照样挤满上行端口 |
| **VLESS / Trojan / AnyTLS / SS** | 应用与传输层加密代理协议 | 抵抗深度包检测（DPI）特征阻断与 TLS 指纹混淆穿透 | 协议本身不能把 200ms 跨太平洋物理延迟压缩成 30ms |

记住上表：买专线机场时，先查 **实际测试图是否跨越三网（电信/联通/移动）**、再查 **是否兼容自己主力设备**、最后核对 **月/年付真实单 GB 价格**，就能避开九成以上的伪专线概念包装。`
    })
  });

  // -------------------------------------------------------------------------
  // 7. /recommend/yearly/ (Core Secondary >= 8,500 zh chars)
  // -------------------------------------------------------------------------
  const yearlyPlansTable = buildFilteredPlanTable(
    data,
    (p) => p.billingCycle === 'yearly' && p.priceCny !== null,
    (a, b) => a.priceCny - b.priceCny,
    30
  );

  const yearlyFaq = [
    { q: '购买年付机场最大痛点是什么，为什么新手常被“折合每月 7 块钱”绕晕？', a: '年付最大的风险在于提前把 12 个月的现金与使用权绑定在单个品牌账户中。一旦购买后发现所在省份夜间卡顿、客户改用路由器却不支持 Clash 订阅，或者几个月后服务商调整节点，退费极为困难。同时“折合 7 元”依然需要下单瞬间实付 84–99 元全款。' },
    { q: '站内 ¥79 到 ¥180 区间主流年付机场套餐之间最关键的规则区别在哪？', a: '核心区分「按月重置型」与「全年总量型」：光速云 ¥99/年（69G/月）、星岛梦 ¥96/年（60G/月）、二猫云 ¥89/年（60G/月）、飞猫云 ¥84/年（50G/月）、无忧链接 ¥79/年（40G/月）、唯兔云 ¥79.9/年（45G/月）都是每月按固定日重置额度；而小明Cloud ¥20/年（600G）则是 365 天共用总流量池，切勿弄混。' },
    { q: '如果我想买光速云 ¥99/年轻量版，能同时再用优惠码 AMM 叠加打折吗？', a: '根据品牌原始资料明确记载，光速云「轻量版（99元/年）」与「致敬斯诺克147永久套餐（147元/次）」均明确标注不打折；极速版（25元/月）与定制套餐则资料支持半年9折、年付8折、两年75折、三年7折。' },
    { q: 'Roxi VIP 年付 180 元和 SVIP 年付 360 元看起来挺划算，可以直接首单买年付吗？', a: '极其不建议首单买年付。Roxi 属于 2026 年新整理品牌，目前缺少完整国家清单、未知是否支持 Clash/Shadowrocket 通用订阅导出、无站内实测图且 48 小时退款条件未公开全文。正确姿势是先用 ¥18.75 VIP 月付或免费档验证满一个月再考虑年付。' },
    { q: '年付机场“每月重置流量”是按自然月 1 号刷新，还是按购买当天日期刷新？', a: '绝大多数基于现代计费面板的机场，都是按你成功支付下单的当天日期为每期账单锚点（如 12 号购买，则每月 12 号自动刷新流量），当月没用完的余额清零不滚存。因此建议不要在重置前两天还小心翼翼不敢下载，可趁月底用完冗余更新本地系统。' },
    { q: '如何用最低代价安全过渡到靠谱的年付长期方案？', a: '执行“先月后年法”：先掏 ¥18–¥27 买同家品牌的月付入门档（比如极连云 ¥18、光速云极速 ¥25、微风乘风 ¥27）验证完整一个月的全时段体验，确认它与本地电信/联通/移动及手机终端完美兼容，次月到期前再放心切入年付轻量包或年付优惠方案。' }
  ];

  pages.push({
    rel: 'recommend/yearly/index.md',
    minZh: 8500,
    content: renderRecommendDoc({
      slug: 'yearly',
      title: '2026年付机场推荐：百元内年付性价比、重置周期规则与长周期避坑清单｜机场O',
      shortTitle: '年付机场推荐',
      description: '全库年付机场实付金额完整审计：横向比较光速云 99元轻量、星岛梦 96元、二猫云 89元、飞猫 84元、无忧 79元、唯兔 79.9元与 Roxi 180/360元等年付套餐，严辨每月重置 vs 全年总量与首月验证纪律。',
      h1: '2026年付机场专题研究：百元内性价比梯队如何挑选、何时切忌直接买年付？',
      answerFirst: '选择年付机场的最大诱因是“折算单月支出压进 ¥6–¥12 元区，且省去每月忘记续费掉线的麻烦”，但硬币的另一面是 **长达 365 天的沉没资金与线路退化风险**。从站内 232 条全库价格精算看：对于每月实耗在 40–69GB 以内且已充分了解自身客户端需求的用户，**百元封顶老牌与实证阵营** 聚焦于 **[光速云轻量版（¥99/年·69GB/月，支持 Clash + 6 张实测截图）](/reviews/guangsuyun/)**、**[星岛梦贴心小包（¥96/年·60GB/月，全1x不限设备）](/reviews/starland/)**、**[二猫云（¥89/年·60GB/月，专属端含图）](/reviews/ermaoyun/)**、**[飞猫学生版（¥84/年·50GB/月，专属端含图）](/reviews/flycat/)** 与 **[无忧链接 MINI（¥79/年·40GB/月，含 50 节点截图）](/reviews/worryfree/)**。至于标称 300GB–800GB/月的较高阶年付（如 **[微风清风 ¥137/年](/reviews/breezenet/)** 与 **[Roxi VIP ¥180/SVIP ¥360](/reviews/roxi/)**），更须严格恪守 **先购一个月月付实测再转年付** 的资金保护原则。',
      faq: yearlyFaq,
      bodyMarkdown: `## 一、全库真实年付套餐实付总价排行榜（由低到高）

下表涵盖全部已收录品牌明确披露的年度计费方案（注意：**绝不把仅有折算月价而无确切全年实付额度的五家 5.6 元品牌强行推算入表**）：

${yearlyPlansTable}

---

## 二、买年付机场前必须读懂的四条计费口径差异

1. **每月周期重置 vs 365 天总量一次性池（一字之差影响整年）**：在上面的榜单中，¥79 至 ¥360 的主流正规年付几乎全部属于「**每月固定重置额度**」（比如光速云轻量版每月给你 69GB，12 个月理论总释放额度高达 828GB）；唯独排名最靠前的小明Cloud（¥20/600G 与 ¥35/2000G）以及 Firefly 历史特惠池属于「**全年总流量额度**」，如果头三个月不小心超支用完 600G，剩下九个月就直接耗尽停服，两者不可混为一谈。另须留意 **快狸 ¥120/年 30G** 在原档案中并未明确标明 30GB 究竟是每月重置还是全年总额，购买前务必先工单问清。
2. **折合月价算术幻觉 vs 真实结账付款**：在营销文案里，大家习惯把 99 除以 12 写成「月均 8.25 元」，把 79 除以 12 写成「月均 6.58 元」。消费者必须保持清醒：**刷卡扫码那一刻你要立刻拿出实实在在的人民币 ¥79 或 ¥99**，一旦第二天发觉跟家里运营商不合拍，没有月付那种“亏二十块撤退”的低止损线。
3. **固定年付轻量包 vs “常规月付享年付 8 折”的双轨策略**：以光速云为例，它既专门设置了一款硬核省钱的 **轻量版（¥99/年·69GB/月，明确不参与折扣）**，又对 **极速版（¥25/月·168GB/月）** 提供了 **年付 8 折（理论折合 ¥240/年，对应每月 168GB）** 的多周期政策。如果每月 69GB 装不下你的日常高清视频和科研镜像拉取，用月付高级版叠加年付 8 折往往比硬塞进轻量小包更加舒适。
4. **Roxi 年付划线原价未知与首购优惠续费差异**：Roxi 在购买页面展示 VIP 年付 ¥180（标注 7 折·首省 ¥45）与 SVIP 年付 ¥360（7 折·首省 ¥90），但原图中未完整露出划线年度原价。更重要是新整理档案欠缺 Clash 支持说明、国家明细与退款条款细则，千万别直接越过月付尝鲜步骤一上来冲 180 或 360 年付！

---

## 三、全站十大热门年付品牌逐家优缺点与资金锁定评估

下面调取 10 家最具年付代表性的品牌档案，从“年付资金风险安全垫”“流量弹性”“客户端长久适配能力”三个视角作深入审查：

${renderBrandDossiersForTopic(
  data,
  ['guangsuyun', 'starland', 'ermaoyun', 'flycat', 'worryfree', 'weitu', 'twilight', 'breezenet', 'sogoyun', 'roxi'],
  {
    lensName: '365 天长周期持有风险、年付性价比与客户端锁定度',
    riskTitle: '锁定一整年可能面临的最大变数',
    actionTitle: '稳妥切换年付之前置动作',
    metricFocusFn: (b, bPlans, bEv) => {
      const yPlans = bPlans.filter((p) => p.billingCycle === 'yearly');
      const yStr = yPlans.map((p) => `${p.planName}（¥${p.priceCny}，${p.trafficDisplay}）`).join('、') || b.entrySummary;
      return `在年付赛道里明确保有「${yStr}」等周期配置，背后运营背景记为 ${
        b.operatingSince
      } 年起，实证维度包含 ${bEv.length} 张可用测速截图；软件层面呈「${b.clientModeLabel}」。`;
    },
    riskFocusFn: (b) =>
      `年付的最大潜在隐患是**需求漂移与设备换代**：倘若您买入的是「${b.clientModeLabel}」中的封闭端年付，年底家里突然新添置了 OpenWrt 软路由或苹果 TV 电视盒子就会无法复用；此外若属于仅 2023–2026 年新档案或尚无三网实测图，遭遇本地宽带季度路线调整时无法无损撤出。`,
    actionAdviceFn: (b, bPlans) => {
      const hasCheapMonthly = bPlans.some((p) => p.billingCycle === 'monthly' && p.priceCny && p.priceCny <= 30);
      return hasCheapMonthly
        ? `最明智的做法不是首单直接付年费，而是先拍一笔该家 ¥27 以内常规月付跑满三周，确认晚高峰毫无压力、软件体验顺心后，再于月底切换成对应年付轻量包锁定长效优惠！`
        : `该品牌目前缺乏超低门槛月付试错过渡时，请先借助站内现有截图、品牌背景年限（${b.operatingSince}）与同价位竞品做足横向比对，切勿把全部预算一次压进两年以上跨度。`;
    }
  }
)}

---

## 四、热点年付套餐两年持有期（TCO）真实账本核查

${renderPlanTcoAnalysis(
  data,
  data.plans.filter((p) =>
    [
      'guangsuyun-plan-6',
      'starland-plan-1',
      'ermaoyun-plan-1',
      'flycat-plan-1',
      'worryfree-plan-1',
      'weitu-plan-1',
      'twilight-plan-1',
      'breezenet-plan-1',
      'sogoyun-plan-1',
      'lingmaonet-plan-2',
      'roxi-plan-3',
      'roxi-plan-6'
    ].includes(p.id)
  ),
  {
    lensName: '年付套餐跨 24 个月总成本与月消费临界线测算',
    planCommentFn: (p, b) =>
      `连买两个完整年度共需实付 **¥${(p.priceCny * 2).toFixed(1)}**。折算下来每天开销仅约 **¥${(p.priceCny / 365).toFixed(2)} 元**，前提是您的月平均真实流量刚好契合 ${
        p.trafficDisplay
      } 而非频繁爆表补买叠加包；同时 ${b ? b.name : p.brandName} 的客户端（${b ? b.clientModeLabel : '待核实'}）能完全适配您未来两年的主力硬件更新计划。`
  }
)}`
    })
  });

  // -------------------------------------------------------------------------
  // 8. /recommend/one-time/ (Core Secondary >= 8,500 zh chars)
  // -------------------------------------------------------------------------
  const oneTimeAllPlans = buildFilteredPlanTable(
    data,
    (p) => p.billingCycle === 'one_time' && p.priceCny !== null,
    (a, b) => a.priceCny / a.trafficGb - b.priceCny / b.trafficGb,
    25
  );

  const oneTimeFaq = [
    { q: '一次性不限时不过期套餐，“不过期”是真的可以用一辈子吗？', a: '绝不能作此错误理解！“不限时/不过期”的准确业务含义是：在品牌保持正常运营且节点正常维护期间，该套餐内的总流量池不设每月或每年的到期强制清零倒计时，直至把总额度全部用光为止。它绝不等同于任何法律或物理层面的永久存续担保，不要囤积过高金额的大流量包。' },
    { q: '为什么光速云 147 元致敬斯诺克 147 永久套餐只给 247GB，而轻量版 99 元却给每月 69GB？', a: '因为两者的计费逻辑完全不同！轻量版 99 元是年付租期制，每月给你 69GB、月底未用完自动作废，适合每月稳态消耗 35–65GB 的日常主机；147 永久套餐是一次性买断 247GB 长期余额池，适合每个月只偶尔用 10–15GB 查邮件出差的极低频用户（能撑 16–24 个月），或放到 Clash 里当主机场断线时的灾备紧急通道。' },
    { q: '全库不限时机场套餐里，哪几家的单 GB 成本和门槛最合理？', a: '按单 GB 性价比看，光速云 147元/247GB（单 GB 仅 ¥0.595/GB）与星岛梦 1TB 大包 ¥600（¥0.600/GB）处于全站最低梯队，且光速云兼备 Clash 通用导入和 6 张实测截图；如果只追求初始掏钱绝对最低（≤ ¥100），则是二猫云 ¥99/100GB 与星岛梦 ¥100/100GB（均为 ¥1.00/GB）。' },
    { q: '把一次性不限时包买来当“主力机场”用，看 4K 视频划算吗？', a: '非常不划算！所有正规品牌的一次性不限时包单位流量成本都在 ¥0.595 至 ¥1.46/GB 之间，足足是常规月/年付重置套餐（¥0.11–¥0.15/GB）的五到十倍贵！刷 4K 高清视频看 20 小时就会烧掉上千元买回来的不限时总额。不限时包的唯一正确定位是“极低频应急 + 第二备用机场”。' },
    { q: '买多机场互备时，怎么挑选最靠谱的一次性流量包组合？', a: '关键看“两家完全独立上游 + 主备写入同一份 Clash 配置文件”。比如你平时主用某家月付，备线建议买支持 Clash 导出、开业早且单 GB 低于 6 毛的 [光速云 147 永久包](/reviews/guangsuyun/) 写入同个 Clash 的 Fallback 自动切换组里；若已主用光速云，则可搭配 [唯兔云不限时 ¥100/150起](/reviews/weitu/) 或 [星岛梦 ¥100/100G](/reviews/starland/)。' },
    { q: '买一次性流量包后账号长期不动，会不会被服务商直接判定僵尸清理？', a: '虽然流量不过期，依然建议每隔 2–3 个月在客户端里用备用包节点随便加载几次网页（产生几 MB 真实流量心跳）或登录面板查看一次最新订阅地址变更通知，避免因长达一两年零连接且官网换域名而找不到新入口。' }
  ];

  pages.push({
    rel: 'recommend/one-time/index.md',
    minZh: 8500,
    content: renderRecommendDoc({
      slug: 'one-time',
      title: '2026不限时机场与一次性流量包推荐：单GB实算、灾备双引擎与不过期边界｜机场O',
      shortTitle: '不限时流量包',
      description: '全站一次性不限时不过期套餐单 GB 成本降序排行与避坑实战：对比光速云 147元247GB、星岛梦 100/300/600元、微风 200/370元、唯兔云、二猫云与暮光加速不限时包，明确灾备用途。',
      h1: '2026不限时与一次性流量包推荐：低频差旅与主备故障转移怎么买最划算？',
      answerFirst: '买「不限时/一次性总流量包」最忌讳两个极端：一是被“永久不过期”字面诱惑拿去刷 4K 视频导致成本飙升五倍，二是一口气囤六七百元大包却压死流动性与跨端迁移权。经全库 232 条价目表精密换算，一次性包按 **单位成本（¥/GB）** 从优到高排序：**[光速云·致敬斯诺克147永久套餐（¥147 / 247GB）](/reviews/guangsuyun/)** 以 **¥0.595/GB** 位列百元档最优且同时支持 Clash 导出与 6 张截图验证，是最强悍的“第二灾备引擎”；百元起步门槛最小化可选 **[星岛梦 ¥100/100GB](/reviews/starland/)** 或 **[二猫云 ¥99/100GB（¥1.00/GB，专属端为主）](/reviews/ermaoyun/)**；中大规模储备则可评估 **[微风 ¥370/570GB（¥0.649/GB）](/reviews/breezenet/)** 与 **[星岛梦 ¥600/1TB（¥0.600/GB）](/reviews/starland/)**；而暮光 ¥219/150GB（¥1.46/GB）与飞猫 ¥680/1000GB（专属端锁定）在该赛道溢价偏高。',
      faq: oneTimeFaq,
      bodyMarkdown: `## 一、全库一次性不限时流量包单 GB 成本客观总榜

下表完整汇总数据底座里全部真实记载的一次性不过期总流量套餐，**严格按每 GB 真实边际单价由低到高排列**，供不同备选体量直接对号入座：

${oneTimeAllPlans}

---

## 二、一次算清“为什么月均低于 15GB 才买一次性包，高于 20GB 必须买年付”？

不少消费者陷入过“买一次不限时是不是比每年续费便宜”的直觉陷阱。实际上通过以下临界数学公式一算便知：**当周期年付最低线为 ¥99/年（光速云轻量版，每月 69GB），一次性包最优单价为 ¥0.595/GB（光速云 147 永久）时：**
- **盈亏平衡点 = ¥99 ÷ ¥0.595/GB ≈ 166.4GB/年 ≈ 13.8GB/月！**
- **这意味着什么？**
  - 如果你全年境外访问需求合计 **低于 160GB**（例如平时国内生活几乎不用，只在偶尔查一条英文报错、登一次学术邮件或出差两周用一用，平均每月不到 10–13GB）：买一笔 **¥147/247GB** 能整整用上 **一年半到两年**，平均每年摊销仅七十多块钱，甚至比 99 元年付还省，且毫无“某月用不完就清零”的心理焦灼感！
  - 反之，只要你平均每个月都会实实在在用到 **25GB 以上**（比如每天打开 ChatGPT/Claude、看十集 1080P YouTube 公开课），一年耗流轻易突破 300–500GB：如果用一次性包，光一年流量支出就超过 **¥180–¥300**，而买一档百元内周期年付（如 ¥99 轻量版或 ¥96 星岛梦）全年直接全包！因此，**月均 ≥ 20GB 的常态用户绝不要把一次性流量包当作唯一主力账户来使用**。

---

## 三、深度盘点：站内提供不限时包的七大代表品牌对比拆解

以下调取全部在测有不限时产品的重点品牌档案，针对“是否支持导出 Clash 做故障转移灾备”“单价拐点是否合理”“是否存在同类性价比更优替换”进行深度逐一透视：

${renderBrandDossiersForTopic(
  data,
  ['guangsuyun', 'starland', 'ermaoyun', 'breezenet', 'weitu', 'flycat', 'twilight', 'yifanyun', 'kuaili'],
  {
    lensName: '一次性不限时流量包作为第二应急备线与低频按量池的实际价值',
    riskTitle: '使用不限时包时容易忽略的限制',
    actionTitle: '推荐归类角色定位',
    metricFocusFn: (b, bPlans, bEv) => {
      const otPlans = bPlans.filter((p) => p.billingCycle === 'one_time');
      const otDesc =
        otPlans.map((p) => `${p.planName}（¥${p.priceCny}/${p.trafficDisplay}）`).join('、') || b.entrySummary;
      return `记录在册的一次性不过期档位包含「${otDesc}」，品牌历史年限标为 ${
        b.operatingSince
      } 年，持有 ${bEv.length} 张可核验测试图像；全站倍率与设备约束记为「${b.multiplier} · ${b.deviceLimit}」。`;
    },
    riskFocusFn: (b) =>
      `选购不限时包最关键的两件事：**客户端能否导出与持久度**。由于「${b.clientModeLabel}」，${
        b.supportsClash === 'vendor_reported' || b.supportsClash === 'conditional'
          ? '该品牌可直接和您现有的主机场写进同个 Clash Profile 做自动故障切换；但务必定期产生少量流量防止长期休眠。'
          : '该品牌暂未明确支持第三方通用订阅导入，意味着您断网应急时可能必须切换打开另一个单独 APP，无法在 OpenClash 路由器端无缝无感故障切换！'
      }`,
    actionAdviceFn: (b) =>
      b.id === 'guangsuyun'
        ? `百元级应急备胎与极低频用户的天花板基准：¥147 换 247GB（¥0.595/GB）加双端 Clash 支持加 2020 年老牌背景，写入所有开源客户端作保底节点最从容。`
        : b.id === 'starland'
          ? `适合资金控制死在百元红线且青睐 2020 老牌的用户选择 ¥100/100GB 小额入口（¥300 买 300G 同价不如分三次买 ¥100，省下流动资金）。`
          : `若用于日常零星备用切勿一上来冲三五百元甚至近千元超大包，严控单次沉没成本在两百元以内最稳健。`
  }
)}

---

## 四、全部热门不限时代表档位按三年持有风险测算对比

${renderPlanTcoAnalysis(
  data,
  data.plans.filter((p) => p.billingCycle === 'one_time' && p.priceCny !== null).slice(0, 12),
  {
    lensName: '不限时总流量包按月消耗 15GB 生命周期与沉没成本评估',
    planCommentFn: (p, b) => {
      const monthsAt15Gb = p.trafficGb ? (p.trafficGb / 15).toFixed(1) : '待核';
      return `若用作主机场之外的灾备补充或极低频差旅（假设每月消耗 15GB），该总量池在理想情况下足够支撑 **${monthsAt15Gb} 个月**，等价月均摊折旧约为 **¥${
        p.trafficGb ? (p.priceCny / (p.trafficGb / 15)).toFixed(2) : '—'
      }/月**；同时必须清醒评估：**“不过期”仅限流量配额本身，绝不等同于数年跨度内品牌零变动担保**，因此建议单次购买金额尽量压在 ¥150–¥200 上限内。属 ${
        b ? b.name : p.brandName
      }（${b ? b.clientModeLabel : '待核实'}）。`;
    }
  }
)}`
    })
  });

  return pages;
}
