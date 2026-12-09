import {
  makeFrontmatter,
  renderFaqSection,
  renderBrandDossiersForTopic,
  renderClientCompatDossiers,
  renderPlanTcoAnalysis,
  renderRegionDossiersForTopic
} from './shared-helpers.mjs';

export function buildCompatTableRows(data, brands) {
  const mapStatus = (s) => {
    if (s === 'vendor_reported') return '资料支持';
    if (s === 'conditional') return '有条件支持';
    if (s === 'unsupported') return '明确不支持';
    return '待核实 / 未知';
  };
  const lines = [
    '| 品牌名称（推荐顺序） | 客户端模式归类 | Clash 支持 | Shadowrocket 支持 | 核心协议 | 适配与选型注意提示 |',
    '|---|---|---|---|---|---|'
  ];
  for (const b of brands) {
    lines.push(
      `| [${b.name}](/reviews/${b.slug}/)（${b.recommendationLabel}） | ${b.clientModeLabel} | ${mapStatus(b.supportsClash)} | ${mapStatus(
        b.supportsShadowrocket
      )} | ${b.protocols.join(' / ') || '待补充'} | ${
        b.supportsClash === 'vendor_reported'
          ? '支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流'
          : b.supportsClash === 'unsupported'
          ? '仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入'
          : '第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明'
      } |`
    );
  }
  return lines.join('\n');
}

export function buildClientsTableRows(clients) {
  const lines = [
    '| 客户端名称 | 支持系统 | 核心引擎 | 主要协议 | 获取渠道与价格 | 维护与安全提醒 |',
    '|---|---|---|---|---|---|'
  ];
  for (const c of clients) {
    const warn = c.warning ? `⚠️ ${c.warning}` : c.maintenanceStatus;
    lines.push(
      `| [${c.name}](/clients/${c.slug}/) | ${c.platforms.join(' / ')} | ${c.core} | ${c.protocols.join(' / ')} | ${c.channel}（${c.price}） | ${warn} |`
    );
  }
  return lines.join('\n');
}

function buildClientsDoc({
  title,
  shortTitle,
  description,
  schemaType = 'CollectionPage',
  statusLabel,
  h1,
  answerFirst,
  sections,
  faq
}) {
  const fm = makeFrontmatter({
    title,
    shortTitle,
    description,
    schemaType,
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

> **客户端安全与合规核验声明（${shortTitle}）**：本站仅整理 GitHub 官方开源项目仓库与 Apple App Store 等正规官方渠道资料，**绝不提供来源不明的安装包、第三方修改版及企业签名破解软件**。如对 **NekoBox（官方警告切勿下载 Google Play 第三方同名包）** 或 **Mihomo Party（维护状态需单独关注）** 存在风险疑虑，请先查阅 [风险情报观察](/observatory/risk-intel/) 与 [34 品牌兼容总库](/clients/)。
`;
}

export function buildClientsPillarAndCore(data) {
  const dualBrands = data.brands.filter((b) => b.supportsClash === 'vendor_reported');
  const closedBrands = data.brands.filter((b) => b.supportsClash === 'unsupported');
  const unknownOrCondBrands = data.brands.filter((b) => ['unknown', 'conditional'].includes(b.supportsClash));

  const pages = [];

  // -------------------------------------------------------------------------
  // 0. /clients/ Pillar (>= 8,600 zh chars)
  // -------------------------------------------------------------------------
  const clientsPillarFaq = [
    {
      q: '老牌好用的原版 Clash for Windows、ClashX 和 Clash for Android 还能继续下载使用吗？',
      a: '强烈不建议！上述原版 Clash 内核项目早在 2023 年底就已经彻底停止官方开发维护并删库停更，网络上流传的所谓“最新 2026 汉化破解原版”存在极高捆绑木马和旧内核高危漏洞风险，更无法识别光速云等新型 **VLESS Reality 与 AnyTLS** 节点。桌面推荐平替升级至 **Clash Verge Rev / FlClash / v2rayN**，安卓迁移至 **Clash Meta for Android / FlClash / v2rayNG**。'
    },
    {
      q: '机场O 收录的 34 家机场品牌里，究竟哪几家在资料里明确开放 Clash 与 Shadowrocket 第三方导入？',
      a: '依据 <code>data/compatibility.json</code> 精准审计结果：全库共有 **13 家档案明确标注支持 Clash 与 Shadowrocket 导入**（光速云、大佬云、极连云、速界、光年梯、小明Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云），**1 家有条件支持**（快狸），**6 家明确不支持第三方仅用自研封闭端**（隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云），另有飞猫云/二猫云/无忧链接等 14 家属于自研或第三方订阅细节尚待核实。'
    },
    {
      q: '同一份订阅链接，“自研官方客户端”和“开源第三方通用软件（Clash/小火箭）”哪个更安全好用？',
      a: '纯小白用单一手机或电脑、怕设置分流规则时，自带一键登录的自研客户端最省心；然而从长期代码审计透明度、自定义 AI/流媒体精确分流（如把 Gemini 指派新加坡、YouTube 指派港日避开送中）、以及家庭 OpenWrt 软路由全屋共享维度来看，能够导进开源 **Mihomo / sing-box** 核心的通用型服务（以光速云双轨模式最具代表性）生命周期与可掌控度遥遥领先。'
    },
    {
      q: 'Google Play 谷歌商店里直接搜出来的“NekoBox”可以直接一键安装吗？',
      a: '严正预警：绝对不可以！站内 <code>data/risk-events.json</code> 已收进官方专项警告——NekoBox 原项目声明维护资源有限，且特别强调 **切勿下载安装 Google Play 商店内由第三方控制的同名 NekoBox 应用**，安卓端请务必仅从对应官方 GitHub Releases 核对 SHA256 校验码后下载安装，或者优选活跃维护的 FlClash / Clash Meta for Android / v2rayNG。'
    },
    {
      q: '“System Proxy 系统代理”与“TUN 虚拟网卡模式”有什么核心区别，什么时候必须开 TUN？',
      a: '系统代理只在操作系统里写一个本地 HTTP/SOCKS 端口（如 `127.0.0.1:7897`），Chrome/Edge/Firefox 等现代浏览器会自动读取并走代理；但很多命令行工具（Terminal、git、curl、Codex CLI）、微软 UWP 软件、游戏启动器与桌面原生软件根本无视系统代理配置！只有开启客户端内的 **TUN 模式（需管理员权限安装虚拟网卡）** 才能接管全部底层进出网卡报文。'
    },
    {
      q: '苹果 iPhone/iPad 中国大陆区 App Store 搜不到 Shadowrocket（小火箭）怎么正版安装？',
      a: '请通过合法渠道注册或持有海外港区/美区个人 Apple ID，使用正规渠道美区苹果礼品卡充值大约 $2.99 美元（一次性买断），直接从苹果官方 App Store 下载正版。严厉警告切勿信任任何网盘下载 IPA 或陌生人提供共享账号登录手机 iCloud 导致远程锁机风险！'
    }
  ];

  pages.push({
    rel: 'clients/index.md',
    minZh: 8600,
    content: buildClientsDoc({
      title: '机场客户端大全：Clash、Shadowrocket及六大操作系统软件教程｜机场O',
      shortTitle: '客户端与软件百科',
      description:
        '覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 六大操作系统共 24 款主流代理客户端全解析，含内核分类、官方安全下载渠道及 34 品牌兼容性矩阵。',
      statusLabel: '24 款客户端 × 6 大平台总库',
      h1: '六大平台机场客户端全库百科：24款软件档案、三大网络内核与 34 家品牌兼容矩阵',
      answerFirst:
        '买对高速机场订阅却上不了网、或者买了 **VLESS / AnyTLS** 新节点导入软件却提示一个也解析不出来，九成故障出在 **“选错停更老客户端”或“品牌不开放第三方导入”**！机场O 整理覆盖 **Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt** 六大系统的 **24 款官方正版/开源客户端** 完整档案：桌面最推荐活跃维护的 **[Clash Verge Rev](/clients/clash-verge-rev/)**、**FlClash** 与 **v2rayN**；iOS 首选美区一次买断的 **[Shadowrocket（小火箭）](/clients/shadowrocket/)** 或 **Stash**；OpenWrt 软路由首选 **Nikki / OpenClash / PassWall2**。买机场前务必核实全库只有 **13 家品牌明确资料开放标准导入（以光速云等双轨制为主）、6 家明确拒绝导出仅用专属软件**。',
      sections: [
        `## 一、六大操作系统平台主力客户端首选梯队及官方通道总览\n\n点击任意操作系统专题或具体软件页面，可查看从 0 到 1 安装步骤、分流配置细节与真实协议兼容表现：\n\n| 操作系统平台 | 首选主力开源 / 正版软件 | 替代备用推荐方案 | 底层主要兼容内核 | 核心配置注意事项 |\n|---|---|---|---|---|\n| **[Windows 电脑](/clients/windows/)** | **Clash Verge Rev** · **v2rayN** | FlClash · Mihomo Party（需关注维护度） · Hiddify | Mihomo / Xray / sing-box | 开启 TUN 需以管理员权限安装系统服务模式；卸载旧版 Clash for Windows |\n| **[macOS 苹果电脑](/clients/macos/)** | **Clash Verge Rev** · **FlClash** | Stash · Surge Mac · v2rayN · sing-box | Mihomo / 专有 / sing-box | Apple Silicon (M1–M4) 务必下 <code>arm64</code> 原生包；增强模式权限需系统授权 |\n| **[Android 手机平板](/clients/android/)** | **Clash Meta for Android** · **v2rayNG** | FlClash · Karing · Hiddify（警惕 NekoBox 假包） | Mihomo / Xray / sing-box | 国产安卓机务必关闭“智能省电杀后台”并锁住最近任务卡片；防假冒 Play 包 |\n| **[iOS / iPadOS](/clients/ios/)** | **Shadowrocket（约 $2.99）** | Stash · Quantumult X · Surge 5 · Streisand | 专有 / Clash兼容 / sing-box | 国区已全面下架，请自持正规外区 Apple ID 购买正版，禁用陌生共享 iCloud 登录 |\n| **[Linux 桌面与服务器](/clients/linux/)** | **Clash Verge Rev** · **v2rayA** | sing-box · FlClash · mihomo 无界面守护 | Mihomo / Xray / sing-box | 无桌面服务器采用 CLI 环境变量或 systemd 服务配置；桌面端直接走 AppImage/deb |\n| **[OpenWrt 软路由](/clients/openwrt/)** | **OpenClash** · **Nikki** | PassWall2 · HomeProxy · v2rayA | Mihomo / sing-box / Xray | OpenWrt 24.10+ nftables 防火墙优先选 Nikki / PassWall2 / HomeProxy，核对路由器闪存空间 |`,

        `## 二、全库 24 款在册网络代理客户端完整属性总表（源自 data/clients.json）\n\n${buildClientsTableRows(data.clients)}`,

        `## 三、三大主流开源代理内核（Mihomo / sing-box / Xray）本质差异与选型逻辑\n\n很多用户看着几十款客户端名称眼花缭乱，实际上它们背后的核心数据转发发动机仅仅聚焦于三大开源项目：\n1. **Mihomo（原 Clash.Meta 内核）—— 最庞大的规则分流与机场适配生态**\n   - **代表软件**：Clash Verge Rev、FlClash、Clash Meta for Android、OpenClash、Nikki、Mihomo Party、Stash（兼容其规则格式）。\n   - **核心优势**：绝大多数主流机场（例如光速云、极连云、大佬云等）后台默认生成并推送的「一键导入订阅」就是针对 Clash / Mihomo 标准 YAML 编写的，内含开箱即用的 <code>proxy-groups</code> 选线分组、Fake-IP 快速解析以及完整的 **VLESS Reality、Hysteria 2 与最新 AnyTLS** 协议支持。\n2. **sing-box 新生代通用内核 —— 极简高效内存占用与软路由未来方向**\n   - **代表软件**：sing-box 官方全端（SFA/SFI/SFM）、Hiddify、Karing、PassWall2（兼容）、HomeProxy（OpenWrt 官方架构原生推进）、NekoBox。\n   - **核心优势**：Go 语言高度重整现代化统一内核架构，内存与 CPU 控制极其出色，适合资源吃紧的高负载设备；但在部分只输出老 Clash YAML 的机场处，有时需借助客户端内置转化器或 Sub-Store 中转。\n3. **Xray-core 内核 —— VLESS 与 Reality 原始发源基准内核**\n   - **代表软件**：v2rayN、v2rayNG、v2rayA、Streisand（兼容）。\n   - **核心优势**：永远最快适配上游 Xray VLESS+XTLS+Vision+Reality 最新密码学特征改进，但对全自动复杂机场策略分组 UI 的图形直观程度偏极客手动向，日常切换几十个国家节点不如 Clash 系顺手。`,

        `## 四、全库 34 家机场品牌客户端开放度与订阅兼容核查真相（绝不自行脑补）\n\n基于建库审计文件 <code>data/compatibility.json</code> 的严密核查，并不是买完任何机场都能往第三方软件和软路由里倒腾！全部 34 家服务商在客户端开放政策上明显裂变成两大阵营及大量待核实区间：\n\n- **第一阵营（资料明确开放 Clash 与 Shadowrocket 导入，共 13 家 + 1 家有条件）**：以第一商业主推 **[光速云](/reviews/guangsuyun/)**（既做自研软件又开放 SS/VLESS/AnyTLS 第三方订阅）为首，还包括大佬云、极连云、速界、光年梯、小明Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云，外加快狸（有条件支持）。\n- **第二阵营（资料明确禁用第三方导出，仅使用自研封闭客户端，共 6 家）**：包括隐形人（明确拒绝第三方导出）、Firefly、灵猫网络、SOGO云、闪跃与全球云（另有飞猫云、二猫云与无忧链接归入自研主导且第三方政策尚待证实）。\n\n${buildCompatTableRows(data, [...dualBrands, ...closedBrands.slice(0, 6), ...unknownOrCondBrands.slice(0, 5)])}`,

        `## 五、重点客户端核心对比与常见高发安全陷阱警示\n\n${renderClientCompatDossiers(data, ['clash-verge-rev', 'shadowrocket', 'flclash', 'v2rayng', 'openclash', 'nekobox', 'mihomo-party', 'karing'], {
          lensName: '全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现',
          clientNoteFn: (c) =>
            c.warning
              ? `【高危安全警告】${c.warning}；维护状态处于「${c.maintenanceStatus}」，新手建议优先改用 FlClash 或 v2rayNG / CMFA 等活跃分支，切莫盲目信任未知商店搜出的同名产品。`
              : `${c.summary} 目前处于「${c.maintenanceStatus}」，渠道为 ${c.channel}（${c.price}），是 ${c.platforms.join('/')} 环境下对接光速云等双轨制商业大厂的优质前端载体。`
        })}`,
        `## 六、全库其余 10 家品牌客户端政策补全与防坑要点汇总\n\n为确保您查阅全站任意机场都不留盲区，此处补充展示尚未纳入前表其余 10 家待核实与自研主导品牌的开放政策状态：\n\n${buildCompatTableRows(
          data,
          unknownOrCondBrands.slice(5)
        )}\n\n## 七、客户端订阅更新、DNS 泄露与跨平台规则同步实战防踩坑清单\n\n无论您使用电脑桌面端的 **Clash Verge Rev / FlClash / v2rayN**，移动端的 **Shadowrocket / CMFA / v2rayNG**，还是客厅 **OpenClash / Nikki** 软路由网关，日常稳定运行均离不开以下四道日常防卡顿守则：\n1. **遇到订阅链接刷新失败提示 Timeout / SSL Error 的三秒应急处理法**：极少数情况下机场老订阅分发域会遭局部宽带临时屏蔽；此时第一时间前往该品牌防失联更新页换取备用订阅域链接，或者在刷新订阅前暂时关闭当前报错系统代理开关直连刷新一次订阅网址。\n2. **按业务域名实现“AI 走新加坡/马来 · 流媒体走港日美 · 国内微信直连”精准分流**：依靠站内 24 份实测报告提示，切勿默认打开全局（Global）模式或长期锁死自动循环跳节点的测速策略组——在所有主流 Mihomo / Shadowrocket 端开启规则模式（Rule / Config），并将 Google Gemini 与 ChatGPT 单独指派至固定洁净的新加坡/马来西亚/美国子池。\n3. **杜绝从搜索结果广告与不明中文下载镜像安装伪装开源安装包**：所有 GitHub 开源项目务必认准开发者原始仓库发布标签，苹果端严禁登录陌生共享 iCloud；谷歌商店中针对 NekoBox 的第三方仿冒应用须保持高度防备。\n4. **建立客户端配套代表方案双线容灾心态**：\n\n${renderPlanTcoAnalysis(
          data,
          data.plans.filter((p) =>
            ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-7', 'jilianyun-plan-1', 'ermaoyun-plan-6'].includes(p.id)
          ),
          {
            lensName: '搭配 Clash Verge Rev / 小火箭 / OpenClash 构成“主力 + 异构备线”全端同步实战投入参考',
            planCommentFn: (p, b, unitStr) =>
              `实付 ¥${p.priceCny}/${p.billingCycleLabel}（提供 ${p.trafficDisplay}，折约 ${unitStr}）。在 **${
                b ? b.name : p.brandName
              }** 规范兼容权限内配合多端云同步规则配置，可显著消除换机重置门槛与单一主线突发维护停网困局。`
          }
        )}`,
        `## 八、六大核心客户端平台按国际目标区域编排分流规则的黄金范式\n\n无论是在笔记本电脑端运行的桌面客户端、移动随身端的苹果小火箭、还是客厅 24 小时待命的 OpenWrt 软路由，用对同一份通用订阅的最大分水岭就在于是否按业务把节点区拆分清楚：\n\n${renderRegionDossiersForTopic(
          data,
          ['hong-kong', 'singapore', 'malaysia', 'japan', 'united-states'],
          {
            lensName: '在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责',
            regionNoteFn: (r, covRows, histSample) =>
              `拥有 ${covRows.length} 家品牌实录${
                histSample ? `（参考光速云历史非高峰测值：${histSample.latencyMs}ms / ${histSample.downloadMbps}Mbps）` : ''
              }。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。`
          }
        )}`
      ],
      faq: clientsPillarFaq
    })
  });

  // -------------------------------------------------------------------------
  // 1-8. Core Secondary Client & Platform Pages (>= 8,500 zh chars each)
  // -------------------------------------------------------------------------
  const coreConfigs = [
    {
      slug: 'windows',
      title: '2026 Windows电脑机场客户端推荐：Clash Verge Rev / FlClash / v2rayN 教程｜机场O',
      shortTitle: 'Windows 客户端',
      description: 'Windows 10/11 电脑端翻墙软件完全指引：彻底淘汰停更原版 Clash for Windows，深入教学 Clash Verge Rev、FlClash 与 v2rayN 安装调优、TUN模式与端口防冲突。',
      statusLabel: 'Windows 桌面专项',
      h1: 'Windows 电脑机场客户端全指南：Clash Verge Rev / FlClash 安装、TUN 虚拟网卡与排错',
      answerFirst:
        '2026 年在 Windows 10/11 桌面电脑上使用机场代理，**最核心原则是立即停止使用已永久删库停更的原版 Clash for Windows（CFW）！** 最新活跃开源首选是同宗延续且搭载最新 Mihomo 内核的 **[Clash Verge Rev](/clients/clash-verge-rev/)**（兼容标准 YAML 订阅、界面清新、支持 AnyTLS/VLESS 与 TUN 模式）；若想要一套软件全平台统一界面选 **FlClash**；偏爱多内核切换和精细单节点调试则选老牌 **v2rayN**（需同步确认电脑已装 .NET 8 运行时）。',
      clientIds: ['clash-verge-rev', 'v2rayn', 'flclash', 'clash-nyanpasu', 'hiddify', 'karing', 'mihomo-party', 'sing-box'],
      brands: ['guangsuyun', 'jilianyun', 'dalaoyun', 'sujie', 'guangnianti', 'flycat'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-2', 'guangsuyun-plan-6', 'jilianyun-plan-1', 'flycat-plan-1'],
      platformSpecs: `## 一、Windows 桌面端五大典型环境痛点与对应软件排兵布阵

1. **为什么微软 Windows 系统最怕“多款旧软件同时争抢本地端口和网卡”？**
   Windows 注册表下的 <code>Internet Settings</code> 系统代理（默认常用端口 <code>7890</code> / <code>7897</code>）极易被浏览器加速器插件（SwitchyOmega、游戏加速器、杀毒清理工具或早年遗留的旧版 SSR/CFW 残留）互相强行覆写。安装新客户端前务必彻底卸载旧版 Clash for Windows 并关闭任何网游加速软件！
2. **什么时候只开「系统代理」，什么时候必须折腾「Service Mode + TUN 模式」？**
   - **纯 Chrome / Edge 上网查资料、看 YouTube、用网页版 ChatGPT**：仅需开启左上角/主页「系统代理（System Proxy）」即可，零多余权限要求、耗资源极低。
   - **需要使用桌面客户端程序（Discord 语音、Claude Code / Cursor IDE、PowerShell curl、git ssh、微软商店、Telegram Desktop 未单独配置端口）**：必须以管理员权限点击一次开启 **服务模式（Install Service Mode）** 并将 **TUN 模式（虚拟网卡全局接管）** 拨至打开。
3. **ARM64 Windows 笔记本（骁龙 X Elite / Surface Pro）注意架构包下载**：
   GitHub Releases 页面往往提供 <code>x64-setup.exe</code> 与 <code>arm64-setup.exe</code>，普通 Intel/AMD 处理器选 x64 即可；切勿装错压缩包结构造成高负载或虚拟网卡驱动装不进。`,
      faq: [
        { q: '为什么我在 Windows 下载安装 Clash Verge Rev 后点开启 TUN 模式灰掉或者打不开？', a: '因为建立 Windows 底层虚拟 TUN 网卡需要最高管理员 Service 服务权限！打开软件「设置」-> 找到「服务模式（Service Mode）」右侧点击盾牌/安装按钮并在 UAC 弹窗点「是」授权服务安装，随后再启用 TUN 开关即可完美点亮。' },
        { q: '关闭 Clash Verge Rev 退出后，为什么 Edge 和 Chrome 网页忽然全部显示“无法连接到代理服务器”断网了？', a: '这是异常强行关机或程序崩溃未及时撤销 Windows 系统代理设置导致的！只需打开「Windows 设置」->「网络和 Internet」->「代理」-> 把“使用代理服务器”手动关闭，或重新打开一次客户端再通过托盘「退出」即可立刻复原。' },
        { q: '买机场如果碰到支持 VLESS 或光速云 61–70 号电信专用 AnyTLS，v2rayN 和 Clash Verge Rev 都能解析吗？', a: '只要将两者均更新到 GitHub 最新官方 Release 稳定版本（带最新 Mihomo 或 sing-box/Xray 核心），均可以完美读取解析 AnyTLS 与 VLESS Reality 等现代抗阻断传输节点。' },
        { q: '如果我是纯新手不想安装配置 GitHub 软件，哪些品牌在 Windows 上自带官方便捷端？', a: '光速云、飞猫云、大佬云、极连云等均有自研端选项；其中 **光速云、大佬云、极连云** 采用双轨制——既提供直接输账号密码登录的官方端，也允许往桌面 Clash Verge Rev 导入完整标准订阅。' },
        { q: 'Windows 杀毒软件（如 360 / 电脑管家 / Defender）误报开源客户端内核怎么办？', a: '核实你确实是从官方真实 GitHub 仓库下载了完整安装包后，在 Windows Defender 安全中心将软件安装目录加进「排除项」即可（部分内嵌内核运行文件会被误伤拦截删除导致节点突然全部超时）；切忌从百度搜索来的未知“高速下载站”下软件，那里极可能是真木马。' },
        { q: 'v2rayN 为什么双击运行没有反应直接闪退？', a: 'v2rayN 的常规安装压缩包（未集成独立运行库版本）依赖微软官方的 **.NET 8 Desktop Runtime** 环境！前往微软官网补装 .NET 8 桌面运行时或直接下载自带完整依赖的 Self-Contained 发行包即可。' }
      ]
    },
    {
      slug: 'macos',
      title: '2026 macOS 苹果电脑机场软件推荐：Clash Verge Rev / FlClash / Stash / Surge｜机场O',
      shortTitle: 'macOS 客户端',
      description: 'Apple Silicon (M1/M2/M3/M4) 与 Intel Mac 专属科学上网指引：对比免费开源 Clash Verge Rev/FlClash 与付费生态 Stash/Surge Mac，含 macOS 门禁解除与增强模式设置。',
      statusLabel: 'macOS 桌面专项',
      h1: 'macOS 苹果电脑代理客户端指南：M 系列原生加速、Clash Verge Rev / Stash / Surge 对比与门禁排障',
      answerFirst:
        '在配备 **Apple Silicon (M1/M2/M3/M4)** 芯片的 MacBook 或 Mac mini 上，**免费开源阵营首推下载 <code>aarch64.dmg</code> 原生版本的 [Clash Verge Rev](/clients/clash-verge-rev/) 或 FlClash**（彻底淘汰停止更新的老旧 ClashX）；如果你追求极致 macOS 原生 Cocoa 质感且苹果全家桶共用配置，可选一次性或订阅制付费生态的 **Stash** 或顶级规则极客软件 **Surge Mac**（需注意 Surge 为纯高阶付费授权制）；极客命令行和容器开发者亦可启用 **sing-box (SFM)** 商店端或 CLI。',
      clientIds: ['clash-verge-rev', 'flclash', 'stash', 'surge', 'v2rayn', 'clash-nyanpasu', 'sing-box', 'karing'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'guangnianti', 'roxi'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-2', 'roxi-plan-1', 'jilianyun-plan-1'],
      platformSpecs: `## 一、macOS 平台（Intel vs M 芯片）下载安装独有坑位排查

1. **必须严查芯片架构下载（<code>aarch64</code> vs <code>x64</code>）**：
   M 系列苹果电脑不要随便下错 Intel 的 x64 安装包走 Rosetta 转译！原生 <code>aarch64 / arm64</code> 安装包调用硬件 AES-GCM 密码加速能把 CPU 占用压至 1% 以下、笔记本几乎零发热续航持久。
2. **初次拖入 Applications 后弹窗“已损坏，无法打开，你应该将它移到废纸篓”怎么办？**
   这不是压缩包坏了！而是大多数免费独立开发者开发的 GitHub 开源应用未支付苹果年费公证证书被 macOS Gatekeeper 拦截。确认来源是官方 GitHub 发布页后，打开「终端（Terminal）」输入一条官方移除隔离标签命令：<code>xattr -cr /Applications/Clash\\ Verge.app</code> 回车输入开机密码再双击即可正常启动。
3. **macOS 增强模式 / TUN 接管 Terminal、Xcode、Homebrew 与 Docker**：
   仅仅勾选系统代理对 Mac 终端（zsh）和各类独立编译程序无效！必须在 Clash Verge Rev 内开启「Service Mode」或者直接使用 Stash/Surge Mac 原生 Network Extension 系统网络扩展权限，实现全局精准流量切分。`,
      faq: [
        { q: '为什么我的 MacBook 升级到最新 macOS 系统后，原本很好用的 ClashX 突然闪退且 AnyTLS/VLESS 节点全丢了？', a: '因为 ClashX 及其早期分支早已随原核心一并停止官方迭代，既不适配新款 macOS 底层沙盒网络接口变动，也不包含近两年才出现的 VLESS Reality 与 AnyTLS 协议驱动。迁移至 **Clash Verge Rev** 或 **Stash** 并用原订阅链接导入即可全部恢复显现。' },
        { q: 'Stash 和 Shadowrocket 在 Mac 上怎么选？iPhone 买的 $2.99 小火箭能免费装进 M 芯片 MacBook 用吗？', a: '部分允许 iOS App 跑在 M 芯片 Mac 上的机制早期曾可旁加载小火箭，但操作键鼠体验远不及原生桌面设计；如果在乎纯原生体验且不愿折腾 GitHub 开源签名的，在美区商店购买 **Stash（iOS+macOS 原生互通）** 体验极佳；不想额外花钱买客户端则免费开源的 **Clash Verge Rev / FlClash** 已经非常成熟强大！' },
        { q: 'Terminal 里运行 git clone、npm、brew 或 Codex CLI 时依然连不上海外仓库怎么处理？', a: '最一劳永逸办法是在客户端开启 **TUN 虚拟网卡增强模式**（需先配置服务/系统扩展权限）；或者临时在终端输入导出环境变量指令使命令行流量指向本地 7897 混合端口。' },
        { q: '光速云自研桌面客户端支持 macOS 吗？我该用自研端还是 Clash Verge Rev？', a: '双轨制最大优点就是自由选！想最快点开即用下自研端登录；但强烈建议程序员、设计师或习惯细致设定分流 rules（比如把光速云新加坡配给 Gemini、港日配给 YouTube）的用户用官方订阅直接跑 **Clash Verge Rev**。' },
        { q: 'Mac 上开着代理休眠一晚上合盖，第二天唤醒全部外网失灵要重启软件怎么办？', a: '这是网络休眠后虚拟网卡 DNS 套接字挂起常见现象；在新版 Mihomo 内核开启 <code>keep-alive</code> 与合理 DNS 缓存设置（或使用内置原生系统网络扩展的 Stash/Surge）能极大减缓唤醒假死，偶发时快捷键刷新一次出站连接或切换一下代理开关即可秒恢复。' },
        { q: 'Mac 端有没有同时兼容 sing-box 核心的苹果官方商店软件？', a: '有！App Store（海外区）可以直接免费安装 sing-box 官方亲儿子客户端 **SFM（sing-box for macOS）** 以及开源支持多协议兼容的 **Hiddify / Karing**。' }
      ]
    },
    {
      slug: 'android',
      title: '2026 Android 安卓手机机场客户端推荐：Clash Meta / v2rayNG / FlClash｜机场O',
      shortTitle: 'Android 客户端',
      description: '华为鸿蒙、小米澎湃、OPPO/vivo 等国产安卓机代理客户端完全攻略：官方 GitHub 安全校验、严防假冒 Google Play NekoBox 山寨应用及后台保活省电设置。',
      statusLabel: 'Android 移动专项',
      h1: 'Android 安卓端代理客户端指南：CMFA / v2rayNG / FlClash 官方选型、防盗版山寨警告与后台保活',
      answerFirst:
        '安卓系统因为开放 APK 安装权限，是目前**盗版捆绑包与假冒应用灾区最严重**的平台！2026 年最稳健选型建议：**首选开源且仍在活跃推送更新的 [Clash Meta for Android (CMFA)](/clients/clash-meta-android/)、FlClash 或 v2rayNG（以及新锐支持 sing-box 的 Karing / Hiddify）**，全部务必仅从对应 **GitHub 官方 Releases 页面** 下载（或核对 Google Play 官方开发者账号签名）。**重点安全红线：依据站内风险档案警示，切勿下载安装 Google Play 商店中第三方控制的同名 NekoBox 应用！**',
      clientIds: ['clash-meta-android', 'v2rayng', 'flclash', 'hiddify', 'karing', 'clash-mi', 'nekobox', 'sing-box'],
      brands: ['guangsuyun', 'jilianyun', 'ermaoyun', 'flycat', 'roxi', 'weitu'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'roxi-plan-1', 'ermaoyun-plan-1', 'jilianyun-plan-1'],
      platformSpecs: `## 一、国产定制安卓系统（小米/华为/OPPO/vivo）运行代理软件核心避坑四步法

1. **彻底治好“熄屏锁屏五分钟微信正常、翻墙软件直接后台被杀断网”的毛病**：
   长按桌面上代理软件图标进入「应用信息」-> 耗电保护改为 **无限制（允许完全后台运行与自启动）**；并在多任务最近列表向下拉或点击右上角把该应用 **加锁锁定**。
2. **警惕安装包与手机系统应用商店弹窗阻拦**：
   部分手机“纯净模式”会对所有 GitHub 下载的开源独立 APK 拦截禁止安装，甚至提示高危欺诈软件（因为所有正规翻墙工具均有修改系统 VPN 虚拟网卡权限的申明），确认核对清来源于官方 GitHub 仓库 Release 签名后按系统安全指引授权安装即可，**严禁在百度/第三方破解站随便点下载安装**！
3. **分应用代理（Per-App Proxy）省电防漏大招**：
   安卓自带原生的「分应用代理黑/白名单」权限！只需要在 CMFA / v2rayNG / FlClash 设置里开启黑名单模式排除掉国内微信、支付宝、美团、淘宝及网银 App，国内应用连包检测都不用经过加密层，功耗瞬间降半且丝毫不受干扰。
4. **切忌误中 NekoBox 谷歌商店第三方同名坑**：
   参考 <code>risk-nekobox-gp</code> 官方警报，若确实青睐其内核风格请走 GitHub 官方源码渠道自验或干脆直接选用维护资源极其旺盛的 **FlClash / Karing / v2rayNG**。`,
      faq: [
        { q: '为什么我的安卓手机安装 v2rayNG 遇到一大堆 arm64-v8a / armeabi-v7a / x86_64 压缩包，到底该选哪一个？', a: '绝大多数 2018 年后发布的正常旗舰及主流安卓手机（骁龙、天玑、麒麟）通通选 **`arm64-v8a`** 专属精简包！安装包体积小一半、加解密运行速度最快；实在认不准系统架构时则直接下载文件名带 **`universal`** 的通用多架构包。' },
        { q: '为什么 Google Play 上搜到的某些“免费版 Clash / NekoBox”大家反而劝千万别下载？', a: '原版 Clash 与维护有限的 NekoBox 官方已明确声明退出或并不掌控 Google Play 上的部分商业第三方打包同名应用，恶意或不明马甲包可能存在篡改隐私数据收集甚至后台注入恶意脚本的潜在高危险！务必坚持 GitHub 官方发布源头下载并尽量选活跃项目。' },
        { q: '手机流量在地铁电梯进出信号切换时，为什么经常卡死连不回网页？', a: '这是基站网络 IP 骤变时旧加密连接未及时重置的痛点。优先在配置协议里选用具备高重连适应性的 VLESS / Trojan / AnyTLS（如光速云双网/三协议集群在广西移动 2Gbps 实测跑出 53MB/s），如卡住直接快捷控制中心开关一次软件开关即可瞬间刷新状态。' },
        { q: '鸿蒙（HarmonyOS）华为手机能正常运行 Clash Meta for Android 和 FlClash 吗？', a: '纯血鸿蒙以前传统兼容安卓底座（HarmonyOS 2/3/4）可像标准安卓一样完美运行 CMFA、v2rayNG 及 FlClash（安装时需输入锁屏密码通过纯净安全检查）；使用无安卓底层纯 HarmonyOS NEXT 则需关注对应生态上架客户端及品牌自研兼容进展。' },
        { q: '安卓平板看 4K YouTube 或安装 Google Play 商店老提示“无法连接商店刷新”怎么办？', a: '首先清理「Google Play 服务」与「Play 商店」的缓存；第二确认代理分应用白名单没把 Google 服务框架误屏蔽掉；第三检查节点是不是被 Google 标定了送中（如避开有送中警报节点改连香港/日本/美国）。' },
        { q: '怎么把安卓手机上的梯子用热点 Wi-Fi 共享给旁边没有安装客户端的游戏机（Switch）或电视用？', a: '未 Root 安卓直接开手机普通热点通常不会自动带上 VPN 隧道！简便办法是直接在路由器端跑代理、或者在客户端开启「允许局域网共享」并在被连设备（如 Switch/iPad）Wi-Fi 手动 HTTP 代理里填入热点分配到的主手机局域网 IP 和代理端口。' }
      ]
    },
    {
      slug: 'ios',
      title: '2026 iPhone / iPad iOS 机场客户端推荐：Shadowrocket（小火箭）/ Stash / Quantumult X｜机场O',
      shortTitle: 'iOS / iPadOS 客户端',
      description: '苹果 iOS 与 iPadOS 完整软件矩阵对比：详述 Shadowrocket $2.99 官方购买指南、Stash / Quantumult X / Surge 5 区别及免费开源 SFA/SFI/Potatso/Streisand 通道。',
      statusLabel: 'iOS 生态专项',
      h1: 'iPhone 与 iPad iOS 客户端全家桶指南：Shadowrocket 小火箭、Stash、Surge 与免费外区软件对照',
      answerFirst:
        '在 iOS / iPadOS 封闭商店生态里，**全部代理类应用均已从中国大陆区 App Store 下架**——千万不要在微信群或贴吧买来源不明的“免越狱企业签安装包”（随时掉签加暗藏木马锁机隐患）！持有个人海外（美/港/台）Apple ID 后，**性价比最传奇的王牌首选仍是一次性付费约 $2.99 美元买断的 [Shadowrocket（俗称小火箭）](/clients/shadowrocket/)**；苹果全家桶追求优雅兼容 Clash YAML 规则选 **Stash**；追求高阶脚本抓包玩机选 **Quantumult X** 或顶级 **Surge 5**；零元白嫖外区正版也有免费官方开源的 **sing-box (SFI)、Karing、Hiddify 及 Streisand**。',
      clientIds: ['shadowrocket', 'stash', 'quantumult-x', 'surge', 'sing-box', 'hiddify', 'karing', 'streisand', 'potatso', 'oneclick'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'roxi', 'flycat'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'roxi-plan-1', 'jilianyun-plan-1', 'guangnianti-plan-1'],
      platformSpecs: `## 一、iOS 生态五大正版客户端选型象限（按买断费用 vs 功能上限划分）

| 软件名称 | 官方外区定价基准 | 内核及规则兼容性 | 最精准适合人群 | 独特技术优势 |
|---|---|---|---|---|
| **[Shadowrocket](/clients/shadowrocket/)** | 一次性约 **$2.99 USD** | 专有极轻量高速内核（全协议解析极其敏捷） | 95% 普通果粉首选 | 全网机场一键导入兼容王、支持 AnyTLS/VLESS Reality、省电、可装 Apple TV |
| **[Stash](/clients/stash/)** | 一次性付费应用 | **Clash 规则架构兼容** | 电脑端已调好 Clash YAML 规则用户 | 原生适配所有 Clash 分流写法与精美统计界面、Mac/iPhone/Apple TV 多端打通 |
| **[Quantumult X](/clients/quantumult-x/)** | 一次性付费应用 | 专有核心（偏圈 X 自定义规则脚本） | 偏好 UI 重写去广告及细颗粒抓包玩家 | 极致灵活 HTTP Rewrite 脚本库、策略组美观 |
| **[Surge 5](/clients/surge/)** | 高阶年度授权 / 内购 | 顶级自研网络工程核心 | 移动网络极致稳定性、重度开发者 | 行业级网络诊断仪表板、Ponte 内网组网、极度稳定无缝切网体验 |
| **[Streisand / Karing / SFI](/clients/streisand/)** | 商店免费/开源规则为准 | sing-box / Xray 开源底座 | 只持美区零余额账号且需要立即上网的用户 | 零花钱即可先装上官方合法正版应用验证 VLESS/SS 等主流节点 |`,
      faq: [
        { q: '为什么大家千叮咛万嘱咐千万不要用别人发在微博/小红书上的“共享外区 Apple ID”登录手机「设置 -> iCloud」？', a: '因为只要你把陌生人的 Apple ID 登进了手机系统最底层的「设置 -> iCloud（查找我的 iPhone）」，对方立刻就能在远端云端网页一键开启“丢失模式锁死变砖”并勒索赎金！正确的做法只允许用自己的账号，或者退一步万一临时借号也只能且仅限在 **「App Store 应用商店右上角头像」** 内切换下载，绝不登录系统 iCloud 设置！' },
        { q: '机场文档写着“不支持 Clash 或不支持第三方”，在 iPhone 上能装进 Shadowrocket 用吗？', a: '不能保证，甚至多半会受限！依据站内 <code>data/compatibility.json</code>：诸如隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云均明确标注为「不支持 Shadowrocket/Clash 第三方导出」；而光速云、大佬云、极连云、速界等 13 家品牌则公开标注兼容 Shadowrocket 一键导入。' },
        { q: '买了 Shadowrocket 之后切换回国区日常 Apple ID，会影响小火箭正常连接使用吗？', a: '完全不影响！外区软件只要通过商店正版买断下载落入手机，切换回你平时付款买微信会员、国内银行的国区账号一样可以丝滑一直用；唯有后续需要软件更新新版本支持新协议（如更新支持 AnyTLS）时，再在商店右上角切换一次原买号点一下更新即可。' },
        { q: 'iPhone 锁屏之后代理老是断开导致收不到 Telegram 或国外工作消息推送怎么办？', a: 'iOS 本身在未锁定时后台推送走苹果统一 APNs 通道通常能收；如果确有持久后台需求，建议在 Shadowrocket 设置里核对「按需连接（On Demand）」配置并选择“仅在 Wi-Fi/蜂窝状态断开时才重建”，同时不要随意乱开极端省电模式。' },
        { q: 'Roxi 的档案是否支持 iOS Shadowrocket？', a: 'Roxi 当前仅重点公布了 VIP/SVIP 价格和设备数量限制（3台/5台），官网文档对三方客户端小火箭的详细兼容支持记录尚属待核实状态；果粉在下单前应先确认客服或使用免费低配验证导出流程。' },
        { q: '想买一把抓所有苹果设备的（iPhone + iPad + MacBook + Apple TV 4K），哪种软件最省事？', a: '强烈对比 **Shadowrocket（买断一次带全套 iOS/iPadOS/tvOS Apple TV，且支持 iCloud 同步规则列表）** 与 **Stash**（完整兼容电脑端 Clash 规则生态）。' }
      ]
    },
    {
      slug: 'linux',
      title: '2026 Linux 桌面与无界面服务器机场配置指南：Clash Verge Rev / v2rayA / sing-box｜机场O',
      shortTitle: 'Linux 客户端',
      description: '全面覆盖 Ubuntu、Debian、Arch Linux、Fedora 与无 GUI 服务器终端：详解 Clash Verge Rev/FlClash 桌面、v2rayA Web 控制台及终端 export/TUN 代理配置。',
      statusLabel: 'Linux 极客专项',
      h1: 'Linux 操作系统代理全攻略：Ubuntu/Arch 桌面端、Web 面板 v2rayA 与终端无界面守护进程部署',
      answerFirst:
        'Linux 用户拥有截然不同的两类场景：**Ubuntu / Arch / Fedora 图形桌面办公用户**可直接通过 <code>.deb</code> / <code>.rpm</code> / <code>AppImage</code> 安装与 Windows 完全一致的 **[Clash Verge Rev](/clients/clash-verge-rev/)**、**FlClash** 或 **v2rayN** 享受可视 UI 和 TUN 接管；而 **无桌面的开发机、WSL2 与科研计算集群服务器**，则最佳选用带有浏览器可视化 Web 管理面板的 **[v2rayA](/clients/v2raya/)**（访问 <code>localhost:2017</code> 配置机场订阅与透明代理）或者原生轻量 **[sing-box](/clients/sing-box/)** 系统服务！',
      clientIds: ['clash-verge-rev', 'v2raya', 'sing-box', 'flclash', 'v2rayn', 'hiddify', 'karing', 'clash-mi'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'xiaoming', 'kuaili'],
      plans: ['guangsuyun-plan-6', 'guangsuyun-plan-1', 'guangsuyun-plan-2', 'jilianyun-plan-1', 'guangsuyun-plan-7'],
      platformSpecs: `## 一、Linux 图形桌面端 vs 纯命令行/无头（Headless）科研服务器方案对比

1. **有显示器的个人桌面系统（Ubuntu 24.04 GNOME / KDE / Arch）**：
   - 安装开源的 Clash Verge Rev 或 FlClash 后即可享受到现代 UI 与规则自动更新；开启内核 TUN 模式时在 Linux 下会创建 <code>Meta / mihomo</code> 虚拟网卡并自动写好系统路由表（<code>ip route</code>）。
   - 如果发现在 Wayland 桌面模式下界面偶发字体模糊或系统托盘图标异常，可使用 <code>--enable-wayland-ime</code> 等通用渲染参数或改切 FlClash。
2. **无头计算服务器、容器宿主机与科研工作站（SSH 远程纯文字登录场景）**：
   - **极忌去买只能扫码登录桌面/手机软件的纯封闭自研端机场！（如隐形人、飞猫等）** Linux 命令行环境下既没有屏幕弹出 App 界面也没有图形商店，**唯一生路就是选购像光速云这样支持通用标准 Clash/Sing-box 订阅网址导出的服务！**
   - 直接部署轻量级 **v2rayA** Docker 或 apt 包打开本地 2017 端口给网页端拉取订阅链接；或者写几行 <code>systemd</code> Unit 文件运行官方 <code>mihomo / sing-box</code> 核心进程并开启透明流量接管或本地 <code>7890</code> 混合代理供 Shell（<code>export ALL_PROXY=socks5://127.0.0.1:7890</code>）调用 <code>apt</code>、<code>pip</code>、<code>conda</code> 与 HuggingFace 模型下载！`,
      faq: [
        { q: '为什么所有科研实验室的 Ubuntu 服务器坚决不能买“不提供第三方标准订阅的封闭自研客户端机场”？', a: '因为封闭商业自研端 99% 只会编译打包 Windows `.exe`、macOS `.dmg` 与手机客户端（有的连 Linux 桌面都很敷衍，更不可能在无显示器科研服务器上给你做终端守护进程）。科研拉包跑 Docker/Python 依赖只能靠标准订阅 URL 喂给 Mihomo/sing-box/v2rayA 内核。' },
        { q: '为什么我在 Linux 终端里设好了环境变量 HTTP_PROXY，跑 sudo apt update 或 docker pull 却还是超时的？', a: '两大极常见原因：第一，`sudo` 默认安全策略会重置丢掉当前用户的环境变量（须加 `sudo -E` 或在 `/etc/apt/apt.conf.d/` 单独写入代理配置）；第二，Docker daemon 是以独立系统守护进程身份在后台拉镜像，必须单独在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 写入环境参数并重启 Docker 服务！' },
        { q: 'v2rayA 跟手动命令行直接跑 Mihomo / sing-box 核心相比好在哪里？', a: 'v2rayA 自带一个极清爽的本地局域网 Web 管理网页界面（默认 port 2017），适合远程用另一台电脑浏览器登录去点选切换几十个国家机场节点、一键更新分流规则以及快速开启系统透明代理（Redirect/TProxy），比手写数百行 JSON 省力几十倍。' },
        { q: '在企业或高校实验室公共服务器挂机场，怎么避免把同机其他同学的国内端口连接或 SSH 弄断？', a: '切忌在多租户科研主机上开大范围接管全网卡流量的激进 TUN 全局路由！最安全的团队协同办法是在独立用户目录下只启一个普通非特权用户的 socks5/http 本地监听端口（如 10808），自己跑脚本时精准指定局部环境变量，零侵入他人联网！' },
        { q: 'Arch Linux (AUR) 安装桌面 Clash 端需要注意内核权限什么坑？', a: '从 AUR 拉取 <code>clash-verge-rev-bin</code> 后如果发现无法打开虚拟网卡 TUN 模式，请核查是否赋予内核二进制文件 <code>setcap cap_net_bind_service,cap_net_admin=+ep</code> 能力并启用对应服务模式，否则非 root 进程无法建立虚拟 TUN 隧道。' },
        { q: '在光速云实测的 SS / VLESS / AnyTLS 这三种协议里，Linux 命令行软件支持最好的是哪些？', a: '只要您的 Linux 端底层拉取的是新版 <code>mihomo</code> 或 <code>sing-box</code> 稳定核心，Shadowsocks、VLESS 以及新型 AnyTLS 均可完整原生识别运行；老旧遗留版 v2ray-core 仅认早期普通协议，务必及时通过包管理器升级内核。' }
      ]
    },
    {
      slug: 'openwrt',
      title: '2026 OpenWrt 软路由科学上网插件终极对比：OpenClash / Nikki / PassWall2 / HomeProxy｜机场O',
      shortTitle: 'OpenWrt 软路由',
      description: '全屋家庭 Wi-Fi 与 Apple TV / 游戏主机代理核心教程：深入解析 OpenWrt 24.10 fw4/nftables 时代下 OpenClash、Nikki(Mihomo)、PassWall2 与 HomeProxy 性能消耗及品牌订阅准入。',
      statusLabel: 'OpenWrt 软路由专项',
      h1: 'OpenWrt 软路由插件四强对比：OpenClash / Nikki / PassWall2 / HomeProxy 选型与全屋无感实战',
      answerFirst:
        '把机场装进客厅 **OpenWrt 软路由（含旁路由）** 是全家手机、iPad、Apple TV 4K 及智能电视零配置同时顺畅上网的终极解决之道！但在刷机配置前务必确认两点：**第一，机场本身必须明确支持第三方 Clash/通用标准订阅导出（全库有 13 家档案明确支持，以光速云等为代表；而如隐形人、飞猫、灵猫等封闭软件端根本无法上软路由！）**；**第二，随 OpenWrt 23.05/24.10 全面转向 nftables 防火墙，新上手首选极简原生适配的 [Nikki](/clients/nikki/)（基于 Mihomo）、PassWall2（兼容 Xray/sing-box）或官方推进的 HomeProxy（sing-box），经典大而全老牌则选 OpenClash。**',
      clientIds: ['openclash', 'nikki', 'passwall2', 'homeproxy', 'v2raya'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'guangnianti', 'xiaoming'],
      plans: ['guangsuyun-plan-2', 'guangsuyun-plan-3', 'guangsuyun-plan-4', 'guangsuyun-plan-6', 'guangsuyun-plan-7'],
      platformSpecs: `## 一、OpenWrt 四大主流路由核心插件横向对比（硬件要求、内存与配置门槛）

| 路由插件名 | 底层主导核心 | 内存与闪存胃口 | 防火墙适配 (fw3/fw4) | 最核心适用硬件与玩家群体 |
|---|---|---|---|---|
| **[OpenClash](/clients/openclash/)** | Mihomo | **偏高**（建议 RAM >= 512MB） | 全面支持（早期兼容好，规则树庞大） | x86_64 软路由、R4S/R5S 等宽裕硬件；直接一键导入机场给现成 Clash YAML 链接 |
| **[Nikki](/clients/nikki/)**（原 MihomoTProxy） | Mihomo | **轻量敏锐**（适配现代精简系统） | **极度契合 OpenWrt 24.10+ fw4 nftables** | 追求简洁不冗余、只使用 Mihomo 内核与 TProxy/TUN 透明代理的中高阶用户 |
| **[PassWall2](/clients/passwall2/)** | Xray / sing-box | 中等 | 良好适配现代 nftables | 习惯老式传统单节点分组视图、需混跑大量 Xray / Hysteria2 定制分流节点 |
| **[HomeProxy](/clients/homeproxy/)** | **sing-box** | **轻量化官方风味** | **原生集成 OpenWrt 官方 fw4 规范** | 极客高洁癖玩家、遵循上游 sing-box/OpenWrt 原生体系（需注意配置标准转换格式） |`,
      faq: [
        { q: '为什么家用硬路由百元小米/红米 AX3000 刷完系统后装 OpenClash 常常直接空间爆满死机卡死？', a: '因为传统百元级路由器内部 Flash 闪存与运行内存只有 128MB/256MB，而一套完整的 OpenClash 加上 Mihomo 内核核心文件、GeoIP/Geosite 庞大离线规则库和运行时 Fake-IP 内存表动辄吃掉百兆以上！若硬件吃紧要么只用作单层轻量化网关、或者至少配一台 **x86 J4125/N100 或 ARM64 R2S/R4S（1GB–4GB 内存起）** 充当旁路由。' },
        { q: '旁路由接在光猫或主路由下面应该怎么接线设网关，才不会搞挂家里原本稳定的宽带网络？', a: '经典“旁路由最稳不毁主网”接法：千万别拿它取代主路由当拨号器！让原主路由正常负责全家 Wi-Fi 与拨号（例如 <code>192.168.1.1</code>），把 OpenWrt 旁路由关闭 DHCP 并设成静态 LAN IP（<code>192.168.1.2</code> 网关指向 <code>.1</code>）；只有需要出海看 4K 的 Apple TV、游戏机或电脑才去手动把机器的默认网关与 DNS 改成 <code>192.168.1.2</code>。就算哪天折腾旁路由重启卡死，客厅其他家人微信电视照常一点不影响！' },
        { q: '哪些收录在 34 家名单里的品牌在买之前就可以一眼断定“绝不可能导进 OpenWrt 软路由”？', a: '查对照站内 <code>data/compatibility.json</code>：诸如 **隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云** 这 6 家档案明确记载「不支持 Clash/Shadowrocket 第三方导入」（加上飞猫、二猫、无忧等自研政策未明项），这些都千万不要买回家往 OpenClash 里瞎填；相反 **光速云（双轨支持 SS/VLESS/AnyTLS + Clash 通用格式）、极连云、大佬云、速界、光年梯** 等均已明文确认兼容标准第三方软路由接入！' },
        { q: 'OpenWrt 软路由开启后为什么国内手机支付 App 或银行软件打开变慢，甚至淘宝图片打不开？', a: '因为没有开启或错配了“国内直连绕行规则（China Mainland Bypass）”！必须在插件设置内勾选“仅代理海外 IP / 启用大陆白名单模式（或配置准确的 Fake-IP 规则组过滤 `GEOSITE:cn`）”，否则所有本地淘宝、网银流量先在软路由兜了圈才直出，体验极差还白白加重路由器 CPU 负载。' },
        { q: '家庭软路由需要买多高规格套餐？光速云 99 元轻量版装在软路由全家人共用够吗？', a: '看你家里面装了多少“大屏高流量消耗设备”：如果一家人只在手机看文字、查资料与 AI，69GB/月 勉强；一旦家里客厅有 4K YouTube 或 Netflix 智能电视每天追两集，每月稳稳吃掉 300GB–500GB！客厅软路由最推荐直接配置 **光速云流光版（¥34/268GB）或量子版（¥68/568GB）**，再加一单 **光速云 147 不限时备线** 写入旁路由容灾池以防断线。' },
        { q: '怎么确认 OpenClash / Nikki 里能不能直接运行光速云 61–70 号新型 AnyTLS 电信专用节点？', a: '在插件的系统内核管理检查一下你当前运行的 **Mihomo 内核编译日期及版本号**：必须更新拉取至支持 AnyTLS 协议的最新活跃分支（切忌死守好几年前旧系统自带的早已停更的原版 Clash 内核核心，否则全部 AnyTLS 节点行会被静默抛弃消失）。' }
      ]
    },
    {
      slug: 'clash-verge-rev',
      title: '2026 Clash Verge Rev 完全使用教程：下载校验、订阅导入、TUN 模式与覆写规则｜机场O',
      shortTitle: 'Clash Verge Rev',
      description: '接替已删库原版 Clash for Windows 的第一开源跨平台主力端：详述 Win/Mac/Linux 安装、Mihomo 内核切换与 AnyTLS/VLESS 解析设置及光速云等兼容配置。',
      statusLabel: '桌面端第一开源首选',
      h1: 'Clash Verge Rev 深度实战教程：内核配置、订阅规则导入、TUN 虚拟网卡与排错手册',
      answerFirst:
        '**Clash Verge Rev** 是当前 Windows、macOS（含 Apple Silicon M 系列芯片）与 Linux 桌面端**活跃度最高、完全免费开源且最完美平替停更旧版 Clash for Windows 的主流桌面客户端**！它原生内置最新 **Mihomo（Clash.Meta）** 发动机，全面通吃现代高级机场普遍采用的 **VLESS Reality、Hysteria 2、Trojan、Shadowsocks 以及光速云电信专用 AnyTLS** 节点。安装使用仅需遵循三项要点：**仅从 GitHub 官方仓库下包防木马、务必在内核页切换选中 Mihomo、按需授权 Service Mode 开启 TUN 接管全部程序。**',
      clientIds: ['clash-verge-rev', 'flclash', 'clash-nyanpasu', 'mihomo-party', 'v2rayn'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'guangnianti', 'xiaoming'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-2', 'jilianyun-plan-1', 'sujie-plan-1'],
      platformSpecs: `## 一、为什么 Clash Verge Rev 成为 2026 年桌面端无可争议的默认第一选择？

| 核心维度评比 | 已停更旧版 Clash for Windows (CFW) | 新代开源核心继承者 Clash Verge Rev |
|---|---|---|
| **代码维护状态与安全性** | 2023 年底删库永久停更，存在未修复漏洞且网上充斥改包木马 | **GitHub 持续活跃维护更新**，全透明开源构建且支持一键检测官方版更新 |
| **最新高级代理协议支持** | **完全不支持 VLESS、Hysteria 2 及 AnyTLS**（导入高阶机场漏一半节点） | 原生支持 **Mihomo** 最新分支，全盘通吃 **VLESS Reality / AnyTLS / Hy2** |
| **Apple Silicon (M 芯片) 支持** | 老旧架构需转译或存在停更崩溃问题 | 提供纯正 **macOS <code>aarch64.dmg</code>** 原生包，低占用不发热 |
| **核心与脚本扩展能力** | 停滞 | 支持直观图形化 **全局扩展配置 / 局部覆写脚本（Merge/Script）**，轻松写固定 AI/流媒体规则 |

### 二、Clash Verge Rev 从零到一“五分钟防踩雷上线步骤”
1. **核实官方渠道下载**：打开官方 GitHub 仓库 Release 页下载对应安装包（Windows 选 <code>setup.exe</code>；Apple Silicon Mac 选 <code>aarch64.dmg</code>，macOS 若提示门禁拦截按终端 <code>xattr -cr</code> 移除隔离标识）。
2. **复制机场标准订阅 URL 导入**：前往明确支持通用 Clash 导入的推荐品牌用户面板（如光速云、大佬云、极连云、速界等），点击复制「Clash 订阅链接」或点“一键导入 Clash”；在 Clash Verge Rev 左侧点「订阅（Profiles）」-> 粘贴网址 -> 点右侧「导入（Import）」，**注意必须确认下方提示成功下载出配置文件并设为选中激活高亮状态！**
3. **开启「系统代理」并测试节点组**：左侧进「代理（Proxies）」，选择默认规则（Rule）模式并点击最右侧小闪电测速图样确认节点均返回合理毫秒数字；打开左侧「设置（Settings）」开启「系统代理」开关，浏览器瞬间畅通！
4. **进阶配置（按需启动服务模式 + TUN）**：如需在终端（git / Codex / Claude CLI）或非浏览器软件中实现联网，则在「设置 -> Clash 设置 -> 服务模式」点击安装系统后台服务权限，随后拨开「TUN 模式」开关即可。`,
      faq: [
        { q: '我明明从某机场复制了订阅网址点导入 Clash Verge Rev，结果软件报错「Error: invalid YAML」或只刷出一两句提示？', a: '两大高频常见原因：**第一，您买到的品牌本身属于不提供 Clash 格式导出的封闭或其它格式线路**（比如先去查机场后台是不是复制错了普通 v2ray Base64 链接，如果是的话 Clash Verge Rev 若找不到标准规则包装可能无法自动识别，请改点击页面专为 Clash/Mihomo 提供的订阅地址）；**第二，当前电脑网络环境中了局域网屏蔽导致软件拉取订阅链接请求被半路掐断**——先关闭当前报错系统代理重试拉取、或尝试开启机场防墙备用订阅镜像链接刷新！' },
        { q: '为什么导入光速云等含 70 个节点的大机场后，在代理列表里却找不到那最后 10 个“电信专用 AnyTLS”节点？', a: '立刻点进 Clash Verge Rev 左侧「设置（Settings）」-> 找到「Clash 内核（Clash Core）」选项！仔细看当前选中的是不是老掉牙的旧核心或者未更新的旧版本号——点选切换为最新内置的 **Mihomo（或 Mihomo Alpha）** 并在页面点击内核小云朵/刷新检查更新至最新版本，重启核心后所有 AnyTLS 与 VLESS Reality 节点瞬间完整刷出来！' },
        { q: '每次机场节点自动更新把我自己手动改好的 ChatGPT 专用新加坡策略组洗白重盖了怎么办？', a: '千万不要直接双击去修改“订阅源自动拉取下来那份 YAML 正文”（下次更新一定被清空重盖）！善用 Clash Verge Rev 极其强悍的 **「全局扩展配置（Merge YAML）」或「全局扩展脚本（Script）」** 功能：把针对 OpenAI/Gemini 分流到新加坡/马来西亚节点的规则写进扩展脚本，哪怕机场天天夜里刷新订阅也不会丢一丁点你的个人设定！' },
        { q: '开启 Clash Verge Rev 软件后，系统右下角小图标一直显示灰色或开启 TUN 模式下所有国内网页忽然全断了怎么排查？', a: '如果打开 TUN 导致全盘断网，八成是您电脑还开着别的系统级 VPN / 游戏加速器冲突，或者在系统 DNS 规则配置里错配了无响应的假上游服务器导致解析死锁。先关闭系统代理与 TUN 恢复直连，核查扩展覆写文件内 <code>dns</code> 字段没有错拼写且电脑未残留其他代理进程即可。' },
        { q: '在 Clash Verge Rev 怎么开“允许局域网设备共享（Allow LAN）”给旁边的手机、Switch 或 WSL2 虚拟机吃代理？', a: '在「设置 -> Clash 设置」中勾选打开 **允许局域网连接（Allow LAN）**，把顶部显示出来的 <code>Mixed Port</code>（通常默认为 <code>7897</code>）记下来，并在微软 Windows Defender 防火墙弹框中放行 Mihomo 走私有局域网通讯；隔壁手机连接同一个 Wi-Fi 后即可填写主机内网 IP 与端口共用流量！' },
        { q: 'Clash Verge Rev 跟界面很像的 FlClash 和 Mihomo Party 有什么区别，需要换吗？', a: '三款背后都跑同样的 **Mihomo** 内核，速度毫无区别！FlClash 基于 Flutter 构建，最大的优势是它跟安卓 APK 版本共用一模一样的外观和 WebDAV 同步方式；Mihomo Party（注意站内档案标注其维护状态需单独关注）早期 UI 较炫但现时持续稳健首选仍推 Clash Verge Rev 与 FlClash。' }
      ]
    },
    {
      slug: 'shadowrocket',
      title: '2026 Shadowrocket（小火箭）完整购买、正版防骗、配置分流与节点订阅教程｜机场O',
      shortTitle: 'Shadowrocket 小火箭',
      description: 'iPhone/iPad/Apple TV 必看 Shadowrocket 官方 $2.99 购买防坑、防盗版企业签与共享 iCloud 锁机警告、一键扫码导入及配置规则分流防送中实战指南。',
      statusLabel: 'iOS 第一商业王牌端',
      h1: 'Shadowrocket（小火箭）权威使用宝典：官方正版购买渠道、防坑戒律、规则配置及 AnyTLS 解析',
      answerFirst:
        '**Shadowrocket（中文俗称“小火箭”）** 是全球 iOS / iPadOS 甚至苹果客厅 Apple TV 生态里**寿命最长、支持协议最全面（完整支持 SS、VLESS Reality、Trojan、Hysteria 2 与最新 AnyTLS）且性价比封神的第三方全能客户端**！官方外区（美/港/台等）App Store 一次性买断价格仅约 **$2.99 美元（无后续内购订阅月费）**。防坑生死线：**严禁使用第三方不知名网页企业描述文件安装包，更绝对不能把网上搜索来的共享免费 Apple ID 登进手机系统的 iCloud 设置中！** 买好正版后只需在明确支持小火箭导入的品牌（全库 13 家已核实品牌如光速云等）点击一键订阅即可立刻使用。',
      clientIds: ['shadowrocket', 'stash', 'quantumult-x', 'surge', 'streisand'],
      brands: ['guangsuyun', 'dalaoyun', 'jilianyun', 'sujie', 'guangnianti', 'xiaoming'],
      plans: ['guangsuyun-plan-1', 'guangsuyun-plan-6', 'guangsuyun-plan-2', 'jilianyun-plan-1', 'xiaoming-plan-1'],
      platformSpecs: `## 一、正版购买 vs 致命陷阱：每位苹果消费者不可触碰的两条红线

1. **红线 A：绝不使用百度搜索来的“免费共享小火箭账号”登录系统设置！**
   哪怕对方在页面上免费把共享号密码贴出来让你白嫖“已购小火箭”，一旦你在手机主界面 **「设置（Settings）」最顶部登录了对方的 iCloud**，就等于将你几千上万块 iPhone 的物理控制权与「查找锁定开关」交给了陌生黑产——过去几年大量苹果手机直接被远端锁成砖头勒索钱财！唯一稳妥之道：**花十分钟注册属于自己的纯净海外 Apple ID（如美区免税州），自充 $3–$5 正规礼品卡花 $2.99 永久归属己身。**
2. **红线 B：拒绝第三方掉签企业安装网站**
   苹果官方 App Store 以外的网页版“免越狱直接下载”几乎每隔一两周就集体失效打不开，且开发者拥有高度可疑注入篡改代码权限；正版购买一次即可绑定个人账户更新多年。

### 二、小火箭主页面四个最实用进阶开关与防漏流设定
- **首页顶部「全局路由（Global Routing）」请务必设为 <code>配置（Config）</code>**：千万别错选成 <code>代理（Proxy）</code>！设为配置模式，微信淘宝支付宝全部自动直连省下绝大部分宝贵流量和电量，海外域自动出境。
- **开启「设置 -> 订阅 -> 打开时更新」**：确保机场方更换新机房节点时每次打开小火箭能顺畅在后台把最新地址单拉过来。
- **使用 iCloud 同步备份功能**：在「配置」标签下保存好的精细规则（例如把 Gemini 定向到新加坡、YouTube 定向避开送中节点）可一键同步给手里的 iPad 甚至客厅 Apple TV 端小火箭，彻底告别二次重复编辑。`,
      faq: [
        { q: '刚在美区花 $2.99 买好正版 Shadowrocket 打开却是全英文或者一片空白节点，该怎么接入机场？', a: '小火箭本身是一个“空壳网络传输软件”（类似刚买回来空空如也的路由器），不包含任何内置免费节点！您需要去已完成购买且明确支持小火箭导入的机场官网（如光速云、大佬云、极连云等），点“一键导入 Shadowrocket”按钮，或点右上角 `+` -> 类型选 <code>Subscribe</code> 把订阅链接粘贴进去保存刷新即可！' },
        { q: '为什么我在小火箭点订阅更新老转圈转不出节点，提示超时或 SSL Handshake Error？', a: '极常见的两个原由：一是国内网络环境中途拦截了机场默认的原生订阅域名，先打开机场防失联备用页面换个新订阅域名试试；二是你当前手机刚好连在别的旧失效 VPN 里造成自我回环，先把右上角大开关拨关掉直连网刷新一次往往即可通畅。' },
        { q: '我买的机场套餐写了有 70 多个节点甚至包含 AnyTLS 节点，为什么我的老版本小火箭更新完订阅缺了几个节点？', a: '立刻切回当初买下小火箭的海外 App Store 账号 -> 点右上角头像查看可用更新列表，将 Shadowrocket 升级到当年最新版本号（持续更新的最新版已原生支持 AnyTLS 与 VLESS Reality 等前沿协议；几年前古董版才会漏掉新型协议行）。' },
        { q: '开启小火箭连接成功后，在手机上看本地国内 App（网易云、抖音、国内视频）还是觉得特别慢或者打不开怎么办？', a: '99% 是你在主页把「全局路由」不小心点成了 `代理`！把它切换回 `配置（Config）`，并去顶部「配置」标签下点击「恢复默认配置」或者下载一份包含 <code>CN DIRECT</code> 规则的本地/远程分流配置文件启用即可解决。' },
        { q: '小火箭在 iPhone 上能按国家分开自动分流吗（比如看 YouTube 走香港 20 节点、用 Gemini 自动拐去新加坡 10 节点）？', a: '完全可以！借助小火箭强大的策略组功能（在「配置 -> 规则配置编辑」中添加不同策略组，如把 <code>google-gemini</code> 组指定去新加坡节点、其余常规代理指向香港），一劳永逸全自动分流不切换开关。' },
        { q: '买了美区小火箭以后能在同一账号下的 Apple TV 4K 电视盒子上免费直接用吗？', a: 'Shadowrocket 支持 Apple TV (tvOS)，使用当初购买的同一个海外 Apple ID 登录 Apple TV App Store 即可下载（具体付费版本同步规则以商店实时页面展示为准），配合 iCloud 同步手机规则瞬间打通家庭客厅 4K 大屏网络体验。' }
      ]
    }
  ];

  for (const cfg of coreConfigs) {
    const sections = [
      cfg.platformSpecs,
      `## 二、适合「${cfg.shortTitle}」环境安装的正版/开源主力客户端清单对照\n\n${buildClientsTableRows(
        data.clients.filter((c) => cfg.clientIds.includes(c.id))
      )}`,
      `## 三、针对「${cfg.shortTitle}」生态的推荐与可选机场兼容核查档案\n\n> **${cfg.shortTitle}核心审计提示**：全库 34 家中仅 13 家档案明确标注支持 Clash/Shadowrocket 第三方导入、6 家明确拒绝仅限自研、其余 14 家政策待核。下表围绕 **${cfg.shortTitle}** 列出实查现状：\n\n${buildCompatTableRows(
        data,
        data.brands.filter((b) => cfg.brands.includes(b.id))
      )}\n\n${renderBrandDossiersForTopic(data, cfg.brands, {
        lensName: `在 ${cfg.shortTitle} 环境下导入配置、协议解析稳定度与客户生态开放权重点审计`,
        metricFocusFn: (b, bPlans, bEv) =>
          `接入模式：**${b.clientModeLabel}** · 核心协议：**${b.protocols.join('/') || '常规'}** · 实证截屏：**${bEv.length} 张** · 最低档 ¥${
            [...bPlans].sort((a, c) => a.priceCny - c.priceCny)[0]?.priceCny ?? '?'
          }`,
        riskFocusFn: (b) =>
          b.supportsClash === 'vendor_reported'
            ? `虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **${cfg.shortTitle}** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。`
            : `【开放权限未明确或封闭警示】${b.name} 在站内兼容档案记录为「${b.clientModeLabel}」，在 ${cfg.shortTitle} 选购前请先核实是否支持填入标准配置链接！`,
        actionAdviceFn: (b) =>
          `针对 ${cfg.shortTitle} 使用需求，查看 [${b.name} 完整深度评测](/reviews/${b.slug}/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。`
      })}`,
      `## 四、配套开源核心与「${cfg.shortTitle}」适用热门套餐核算对比\n\n${renderClientCompatDossiers(data, cfg.clientIds.slice(0, 6), {
        lensName: `在「${cfg.shortTitle}」环境中实战性能最佳的六款工具细节比较`,
        clientNoteFn: (c) =>
          `${c.name} 基于 **${c.core}** 引擎打造（适配 ${c.platforms.join('、')}，渠道：${c.channel} / ${c.price}），支持 ${c.protocols.join(
            '、'
          )} 协议家族。在 **${cfg.shortTitle}** 中当前状态：${c.warning || c.maintenanceStatus}——请搭配严格分流白名单规避本地流量绕路损耗。`
      })}\n\n${renderPlanTcoAnalysis(
        data,
        data.plans.filter((p) => cfg.plans.includes(p.id)),
        {
          lensName: `面向 ${cfg.shortTitle} 核心使用者选配的高适配代表性月付/年付/备线包成本测算`,
          planCommentFn: (p, b, unitStr) =>
            `实付 ¥${p.priceCny}/${p.billingCycleLabel}（提供 ${p.trafficDisplay}，约 ${unitStr}）。搭配 **${cfg.shortTitle}** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 ${
              b ? b.name : p.brandName
            } 设备同时在线台数上限及客户端导出规范。`
        }
      )}`,
      `## 五、「${cfg.shortTitle}」跨地区节点分流策略与协议传输适配指南\n\n无论是居家固定宽带还是外地出差热点环境，在 **${cfg.shortTitle}** 上配合现代分流引擎（Rule Mode）按业务流向指派出口地区，才能充分发挥多协议专线实力：\n\n${renderRegionDossiersForTopic(
        data,
        ['hong-kong', 'singapore', 'japan', 'united-states', 'malaysia'],
        {
          lensName: `面向 ${cfg.shortTitle} 用户的五大主流跨境目标节点池调优及规则分流写法指引`,
          regionNoteFn: (r, covRows, histSample) =>
            `${r.name} 在站内共有 **${covRows.length} 家品牌实录**${
              histSample ? `（光速云历史非高峰参照：${histSample.latencyMs}ms / ${histSample.downloadMbps}Mbps）` : ''
            }。在 **${cfg.shortTitle}** 分流策略中，建议把 ${r.name} 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。`
        }
      )}\n\n### 六、${cfg.shortTitle} 六项日常排障与隐私安全核验终极检查表\n1. **彻底清退古董级停更软件防止节点漏显**：如果更新了支持 VLESS Reality 或 AnyTLS（如光速云 61–70 号电信专用组）的最新机场订阅后，${cfg.shortTitle} 里完全不显现部分节点行，第一时间核查当前底层核心是否已更新至活跃维护分支，立即远离早已停更的 2023 年旧内核包。\n2. **严格遵守“系统代理 vs TUN/增强模式”最小权限原则**：仅使用浏览器冲浪时无需强开全盘虚拟网卡接管；只有终端 CLI（如 git / curl / Codex）或大屏直连软件走不到代理端口时，才在 **${cfg.shortTitle}** 内开启标准虚拟网卡服务接管流量。\n3. **启用可信境外暗号加密 DoH/Fake-IP 防止本地 DNS 解析泄露**：在 ${cfg.shortTitle} 分流规则下确保 <code>GEOSITE:cn</code> 与内网段 <code>192.168.0.0/16</code> 精准直连，同时海外域走干净境外解析防送中与地区误判。\n4. **绝对只从官方开源 Release 或正版海外商店下载并核对校验码**：牢记 NekoBox 等谷歌商店第三方同名包安全警示与盗版苹果企业签锁机教训，绝不安装任意陌生下载站提供的一键修改端。
5. **在 ${cfg.shortTitle} 上妥善配置多协议冗余并正确对比电信/联通/移动适配度**：根据站内 2026-08-19 跨三网 2Gbps 与 9Gbps 全量实测截图反馈，同一家机场在不同宽带环境下的首选连接节点池与协议往往各不相同——在 **${cfg.shortTitle}** 中，电信宽带使用者务必确认核心版本足以顺畅解析并优先试连包含抗干扰填充特性的 **AnyTLS（如光速云 61–70 电信组）** 或标准 **Trojan/VLESS+TLS**；北方联通用户则应当将 **新加坡与日本集群** 放在香港前顺位并关闭频繁无意义全节点心跳探测；中国移动用户重点留意规避激进 UDP 发包（如 Hysteria 2 易触发晚间部分城市 QoS 屏蔽）而坚守标准 TLS 加密隧道。
6. **围绕 ${cfg.shortTitle} 构建“日常周期主力 + 一次性不限时备线”的双订阅容灾防线**：在 **${cfg.shortTitle}** 策略组界面内，绝对不应把全副身家押宝于单一机场服务器组。按现代跨境网络运维最佳实践，应以支持通用导出（如光速云、极连云、大佬云等明确开放档案）的月付/年付方案担任日常 99% 负载主力，同时加购一单价格低廉、无到期时间限制的一次性流量池（如 **光速云 147 致敬斯诺克 247GB** 或 **二猫云 ¥99/100GB**）单独配置入 ${cfg.shortTitle} 的 <code>Fallback</code> 故障保底通道（设定合理超时 2500ms 触发切线）。这样一来即便遇到主线突发海缆割接或机场面板域名短暂维护，您的 **${cfg.shortTitle}** 客户端依然可在几秒内平稳接管全部海外学习、AI 对话与跨国远程协同会议，无需人为慌乱干预。此外如需要长期保留自建分流策略避免每次机场自动刷新覆盖配置，记得充分利用现代引擎内置的扩展覆写规则（Merge YAML）或 iCloud/WebDAV 配置同步机制，保证在更换新设备时一键完美还原全部 ${cfg.shortTitle} 调优成果。

### 七、${cfg.shortTitle} 上车验收三步真机实测规范与流量周期防护守则
1. **初次导入配置后切忌盲目跑百线程全局全速下载消耗掉配额**：拿到一份新机场并在 **${cfg.shortTitle}** 启用后，先用单日低消耗动作（开浏览器、测试 ChatGPT 与 Gemini 在新加坡/马来节点的响应、拖动 1080P/4K YouTube 进度条五分钟观察缓冲表现）检验该线路与自己所在地电信/移动/联通家宽是否吻合；一切满意后再开正常日程负载，绝不因为测试兴起把 100GB 月度包在第一天刷空。
2. **定期核对规则模式与国内直连分流避免网银/社交软件受累变卡**：很多用户把国内购物 App、银行网盾、微信语音视频卡顿怪罪给网速慢，实际上九成源自在 **${cfg.shortTitle}** 意外点了全局代理或者未能正确导入最新大陆白名单规则集；每半个月确认一遍远程策略组规则列表保持最新更新状态，确保国内流量零延迟原地直出、仅高价值境外请求踏上专用链路。
3. **养成独立账号体系隔离高风险测试节点的好习惯**：若通过 **${cfg.shortTitle}** 访问跨境电商后台、重要商业邮箱或付费 AI Plus 账号，请务必为其指定单一稳定、不来回跨洲自动跳转的固定分组，并搭配可信的加密 DNS 防泄漏设置，从源头彻底降低跨区风控与频繁验证码弹窗打扰，令日常科研、职场协作与家庭观影获得长久平稳可靠的体验支撑。同时当 **${cfg.shortTitle}** 面对操作系统大版本系统升级、路由器固件替换或新购电子产品迁移时，提前保存在密码管理器里的标准订阅原始链接与防失联导航地址将成为最得力的效率抓手——无需重新折腾全套教程即能于数分钟内平稳复原全天候高速网络访问底座。另外养成定期查看 **${cfg.shortTitle}** 社区发布公告与机场O 客户端知识库更新的良好习惯，也能第一时间跟进上游协议安全性修补动态与多地区路由策略变化，始终站在稳定与透明合规的网络实践最前沿。同时面向同时拥有多台跨系统设备的消费者，建议在配置 **${cfg.shortTitle}** 时就同步建立起一套“本地配置文件定期备份 + 防失联官网最新发布页书签 + 独立不限时备线账户”三位一体保底体系：一旦主力电脑或手机遇到意外系统崩溃、软件更新报错或者主用线路夜间突发海缆维护，您也能在一两分钟内无痛恢复全部代理能力与规则策略，绝不让日常研发代码拉取、AI 对话与重要在线会议因为工具环节链条断档而受任何实质影响。`
    ];

    pages.push({
      rel: `clients/${cfg.slug}/index.md`,
      minZh: 8500,
      content: buildClientsDoc({
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        description: cfg.description,
        schemaType: 'TechArticle',
        statusLabel: cfg.statusLabel,
        h1: cfg.h1,
        answerFirst: cfg.answerFirst,
        sections,
        faq: cfg.faq
      })
    });
  }

  return pages;
}
