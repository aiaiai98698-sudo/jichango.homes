---
title: "机场客户端大全：Clash、Shadowrocket及六大操作系统软件教程｜机场O"
shortTitle: "客户端与软件百科"
description: "覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 六大操作系统共 24 款主流代理客户端全解析，含内核分类、官方安全下载渠道及 34 品牌兼容性矩阵。"
schemaType: CollectionPage
dataStatus: editorial
statusLabel: "24 款客户端 × 6 大平台总库"
datePublished: 2026-12-09
dateModified: 2026-12-09
verifiedDate: 2026-12-09
faq:
  - q: "老牌好用的原版 Clash for Windows、ClashX 和 Clash for Android 还能继续下载使用吗？"
    a: "强烈不建议！上述原版 Clash 内核项目早在 2023 年底就已经彻底停止官方开发维护并删库停更，网络上流传的所谓“最新 2026 汉化破解原版”存在极高捆绑木马和旧内核高危漏洞风险，更无法识别光速云等新型 **VLESS Reality 与 AnyTLS** 节点。桌面推荐平替升级至 **Clash Verge Rev / FlClash / v2rayN**，安卓迁移至 **Clash Meta for Android / FlClash / v2rayNG**。"
  - q: "机场O 收录的 34 家机场品牌里，究竟哪几家在资料里明确开放 Clash 与 Shadowrocket 第三方导入？"
    a: "依据 <code>data/compatibility.json</code> 精准审计结果：全库共有 **13 家档案明确标注支持 Clash 与 Shadowrocket 导入**（光速云、大佬云、极连云、速界、光年梯、小明Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云），**1 家有条件支持**（快狸），**6 家明确不支持第三方仅用自研封闭端**（隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云），另有飞猫云/二猫云/无忧链接等 14 家属于自研或第三方订阅细节尚待核实。"
  - q: "同一份订阅链接，“自研官方客户端”和“开源第三方通用软件（Clash/小火箭）”哪个更安全好用？"
    a: "纯小白用单一手机或电脑、怕设置分流规则时，自带一键登录的自研客户端最省心；然而从长期代码审计透明度、自定义 AI/流媒体精确分流（如把 Gemini 指派新加坡、YouTube 指派港日避开送中）、以及家庭 OpenWrt 软路由全屋共享维度来看，能够导进开源 **Mihomo / sing-box** 核心的通用型服务（以光速云双轨模式最具代表性）生命周期与可掌控度遥遥领先。"
  - q: "Google Play 谷歌商店里直接搜出来的“NekoBox”可以直接一键安装吗？"
    a: "严正预警：绝对不可以！站内 <code>data/risk-events.json</code> 已收进官方专项警告——NekoBox 原项目声明维护资源有限，且特别强调 **切勿下载安装 Google Play 商店内由第三方控制的同名 NekoBox 应用**，安卓端请务必仅从对应官方 GitHub Releases 核对 SHA256 校验码后下载安装，或者优选活跃维护的 FlClash / Clash Meta for Android / v2rayNG。"
  - q: "“System Proxy 系统代理”与“TUN 虚拟网卡模式”有什么核心区别，什么时候必须开 TUN？"
    a: "系统代理只在操作系统里写一个本地 HTTP/SOCKS 端口（如 `127.0.0.1:7897`），Chrome/Edge/Firefox 等现代浏览器会自动读取并走代理；但很多命令行工具（Terminal、git、curl、Codex CLI）、微软 UWP 软件、游戏启动器与桌面原生软件根本无视系统代理配置！只有开启客户端内的 **TUN 模式（需管理员权限安装虚拟网卡）** 才能接管全部底层进出网卡报文。"
  - q: "苹果 iPhone/iPad 中国大陆区 App Store 搜不到 Shadowrocket（小火箭）怎么正版安装？"
    a: "请通过合法渠道注册或持有海外港区/美区个人 Apple ID，使用正规渠道美区苹果礼品卡充值大约 $2.99 美元（一次性买断），直接从苹果官方 App Store 下载正版。严厉警告切勿信任任何网盘下载 IPA 或陌生人提供共享账号登录手机 iCloud 导致远程锁机风险！"
---

# 六大平台机场客户端全库百科：24款软件档案、三大网络内核与 34 家品牌兼容矩阵

> **Answer-First 核心结论**：买对高速机场订阅却上不了网、或者买了 **VLESS / AnyTLS** 新节点导入软件却提示一个也解析不出来，九成故障出在 **“选错停更老客户端”或“品牌不开放第三方导入”**！机场O 整理覆盖 **Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt** 六大系统的 **24 款官方正版/开源客户端** 完整档案：桌面最推荐活跃维护的 **[Clash Verge Rev](/clients/clash-verge-rev/)**、**FlClash** 与 **v2rayN**；iOS 首选美区一次买断的 **[Shadowrocket（小火箭）](/clients/shadowrocket/)** 或 **Stash**；OpenWrt 软路由首选 **Nikki / OpenClash / PassWall2**。买机场前务必核实全库只有 **13 家品牌明确资料开放标准导入（以光速云等双轨制为主）、6 家明确拒绝导出仅用专属软件**。

## 一、六大操作系统平台主力客户端首选梯队及官方通道总览

点击任意操作系统专题或具体软件页面，可查看从 0 到 1 安装步骤、分流配置细节与真实协议兼容表现：

| 操作系统平台 | 首选主力开源 / 正版软件 | 替代备用推荐方案 | 底层主要兼容内核 | 核心配置注意事项 |
|---|---|---|---|---|
| **[Windows 电脑](/clients/windows/)** | **Clash Verge Rev** · **v2rayN** | FlClash · Mihomo Party（需关注维护度） · Hiddify | Mihomo / Xray / sing-box | 开启 TUN 需以管理员权限安装系统服务模式；卸载旧版 Clash for Windows |
| **[macOS 苹果电脑](/clients/macos/)** | **Clash Verge Rev** · **FlClash** | Stash · Surge Mac · v2rayN · sing-box | Mihomo / 专有 / sing-box | Apple Silicon (M1–M4) 务必下 <code>arm64</code> 原生包；增强模式权限需系统授权 |
| **[Android 手机平板](/clients/android/)** | **Clash Meta for Android** · **v2rayNG** | FlClash · Karing · Hiddify（警惕 NekoBox 假包） | Mihomo / Xray / sing-box | 国产安卓机务必关闭“智能省电杀后台”并锁住最近任务卡片；防假冒 Play 包 |
| **[iOS / iPadOS](/clients/ios/)** | **Shadowrocket（约 $2.99）** | Stash · Quantumult X · Surge 5 · Streisand | 专有 / Clash兼容 / sing-box | 国区已全面下架，请自持正规外区 Apple ID 购买正版，禁用陌生共享 iCloud 登录 |
| **[Linux 桌面与服务器](/clients/linux/)** | **Clash Verge Rev** · **v2rayA** | sing-box · FlClash · mihomo 无界面守护 | Mihomo / Xray / sing-box | 无桌面服务器采用 CLI 环境变量或 systemd 服务配置；桌面端直接走 AppImage/deb |
| **[OpenWrt 软路由](/clients/openwrt/)** | **OpenClash** · **Nikki** | PassWall2 · HomeProxy · v2rayA | Mihomo / sing-box / Xray | OpenWrt 24.10+ nftables 防火墙优先选 Nikki / PassWall2 / HomeProxy，核对路由器闪存空间 |

---

## 二、全库 24 款在册网络代理客户端完整属性总表（源自 data/clients.json）

| 客户端名称 | 支持系统 | 核心引擎 | 主要协议 | 获取渠道与价格 | 维护与安全提醒 |
|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | windows / macos / linux | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [v2rayN](/clients/v2rayn/) | windows / macos / linux | Xray / sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [FlClash](/clients/flclash/) | windows / macos / android / linux | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | windows / macos / linux | Mihomo / 多内核 | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 正常维护 |
| [Clash Meta for Android](/clients/clash-meta-android/) | android | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [Mihomo Party](/clients/mihomo-party/) | windows / macos / linux | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | ⚠️ 应关注官方仓库当前维护动态，不宜未经核实列为无条件首选。 |
| [Clash Mi](/clients/clash-mi/) | windows / macos / android / ios / linux | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub / App Store（开源/商店规则以地区为准） | 正常维护 |
| [v2rayNG](/clients/v2rayng/) | android | Xray | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [Shadowrocket](/clients/shadowrocket/) | ios | 专有轻量核心 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用（约 $2.99 美区）） | ⚠️ 实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。 |
| [Stash](/clients/stash/) | ios / macos | 兼容 Clash 规则 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Quantumult X](/clients/quantumult-x/) | ios | 专有规则核心 | VLESS / Trojan / Shadowsocks | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Surge 5 / Surge Mac](/clients/surge/) | ios / macos | 专有高阶核心 | Trojan / Shadowsocks / Hysteria 2 | App Store / 官网（含应用内购买 / 授权制） | ⚠️ 专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。 |
| [sing-box (SFA/SFI/SFM)](/clients/sing-box/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 / AnyTLS | 官方文档与 GitHub（免费开源） | 活跃维护 |
| [Hiddify](/clients/hiddify/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [Karing](/clients/karing/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub / App Store（免费） | 活跃维护 |
| [NekoBox for Android](/clients/nekobox/) | android | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 官方发布页（免费开源） | ⚠️ 官方明确警告维护资源有限，且切勿使用 Google Play 商店中已被第三方控制的同名版本。 |
| [Streisand](/clients/streisand/) | ios | Xray / sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（免费/商店规则为准） | 正常维护 |
| [Potatso](/clients/potatso/) | ios | 轻量核心 | Shadowsocks | App Store（基础免费/含增值项） | 正常维护 |
| [OneClick](/clients/oneclick/) | ios | 轻量核心 | Trojan / Shadowsocks | App Store（商店规则为准） | 正常维护 |
| [v2rayA](/clients/v2raya/) | linux / openwrt | Xray / v2ray-core | VLESS / Trojan / Shadowsocks | GitHub 开源项目（免费开源） | 正常维护 |
| [OpenClash](/clients/openclash/) | openwrt | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | ⚠️ 安装前须确认 OpenWrt 固件架构及防火墙（iptables/nftables）依赖。 |
| [PassWall2](/clients/passwall2/) | openwrt | Xray / sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | ⚠️ 需匹配 OpenWrt 架构包管理器。 |
| [Nikki](/clients/nikki/) | openwrt | Mihomo | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | ⚠️ 官方明确要求 OpenWrt 24.10 及以上版本系统，旧版固件不兼容。 |
| [HomeProxy](/clients/homeproxy/) | openwrt | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | ⚠️ 依赖 sing-box 官方包与对应 OpenWrt 固件内核。 |

---

## 三、三大主流开源代理内核（Mihomo / sing-box / Xray）本质差异与选型逻辑

很多用户看着几十款客户端名称眼花缭乱，实际上它们背后的核心数据转发发动机仅仅聚焦于三大开源项目：
1. **Mihomo（原 Clash.Meta 内核）—— 最庞大的规则分流与机场适配生态**
   - **代表软件**：Clash Verge Rev、FlClash、Clash Meta for Android、OpenClash、Nikki、Mihomo Party、Stash（兼容其规则格式）。
   - **核心优势**：绝大多数主流机场（例如光速云、极连云、大佬云等）后台默认生成并推送的「一键导入订阅」就是针对 Clash / Mihomo 标准 YAML 编写的，内含开箱即用的 <code>proxy-groups</code> 选线分组、Fake-IP 快速解析以及完整的 **VLESS Reality、Hysteria 2 与最新 AnyTLS** 协议支持。
2. **sing-box 新生代通用内核 —— 极简高效内存占用与软路由未来方向**
   - **代表软件**：sing-box 官方全端（SFA/SFI/SFM）、Hiddify、Karing、PassWall2（兼容）、HomeProxy（OpenWrt 官方架构原生推进）、NekoBox。
   - **核心优势**：Go 语言高度重整现代化统一内核架构，内存与 CPU 控制极其出色，适合资源吃紧的高负载设备；但在部分只输出老 Clash YAML 的机场处，有时需借助客户端内置转化器或 Sub-Store 中转。
3. **Xray-core 内核 —— VLESS 与 Reality 原始发源基准内核**
   - **代表软件**：v2rayN、v2rayNG、v2rayA、Streisand（兼容）。
   - **核心优势**：永远最快适配上游 Xray VLESS+XTLS+Vision+Reality 最新密码学特征改进，但对全自动复杂机场策略分组 UI 的图形直观程度偏极客手动向，日常切换几十个国家节点不如 Clash 系顺手。

---

## 四、全库 34 家机场品牌客户端开放度与订阅兼容核查真相（绝不自行脑补）

基于建库审计文件 <code>data/compatibility.json</code> 的严密核查，并不是买完任何机场都能往第三方软件和软路由里倒腾！全部 34 家服务商在客户端开放政策上明显裂变成两大阵营及大量待核实区间：

- **第一阵营（资料明确开放 Clash 与 Shadowrocket 导入，共 13 家 + 1 家有条件）**：以第一商业主推 **[光速云](/reviews/guangsuyun/)**（既做自研软件又开放 SS/VLESS/AnyTLS 第三方订阅）为首，还包括大佬云、极连云、速界、光年梯、小明Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云，外加快狸（有条件支持）。
- **第二阵营（资料明确禁用第三方导出，仅使用自研封闭客户端，共 6 家）**：包括隐形人（明确拒绝第三方导出）、Firefly、灵猫网络、SOGO云、闪跃与全球云（另有飞猫云、二猫云与无忧链接归入自研主导且第三方政策尚待证实）。

| 品牌名称（推荐顺序） | 客户端模式归类 | Clash 支持 | Shadowrocket 支持 | 核心协议 | 适配与选型注意提示 |
|---|---|---|---|---|---|
| [光速云](/reviews/guangsuyun/)（第一商业主推） | 自研客户端 + 第三方订阅（Clash / Shadowrocket） | 资料支持 | 资料支持 | VLESS / Shadowsocks / AnyTLS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [大佬云](/reviews/dalaoyun/)（重点商业推荐 #05） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [极连云](/reviews/jilianyun/)（重点商业推荐 #07） | 自研客户端 + 第三方客户端支持 | 资料支持 | 资料支持 | 待补充 | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [速界](/reviews/sujie/)（重点商业推荐 #08） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [光年梯](/reviews/guangnianti/)（重点商业推荐 #12） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [小明Cloud](/reviews/xiaoming/)（收录品牌档案） | 支持第三方订阅导入（Clash / Shadowrocket） | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [可信云](/reviews/kexinyun/)（收录品牌档案） | 支持第三方客户端 | 资料支持 | 资料支持 | VLESS / Shadowsocks（测速截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [闪电鼠](/reviews/shandianshu/)（收录品牌档案） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [云界线](/reviews/yunjiexian/)（收录品牌档案） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [榴莲云](/reviews/liulianyun/)（收录品牌档案） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | 待补充 | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [神行加速](/reviews/shenxing/)（收录品牌档案） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [环球梯](/reviews/huanqiuti/)（收录品牌档案） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [梯子云](/reviews/tiziyun/)（收录品牌档案） | 全平台自研客户端 + 通用订阅双支持 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [隐形人](/reviews/invisible/)（重点商业推荐 #09） | 仅专属客户端登录即用，明确不提供第三方订阅链接 | 明确不支持 | 明确不支持 | 待补充 | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [Firefly](/reviews/firefly/)（收录品牌档案） | 专属客户端登录即用，不提供订阅链接 | 明确不支持 | 明确不支持 | VLESS | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [灵猫网络](/reviews/lingmaonet/)（收录品牌档案） | 专属客户端登录即用，不提供订阅链接 | 明确不支持 | 明确不支持 | Shadowsocks（2026-08-11实测截图） | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [SOGO云](/reviews/sogoyun/)（收录品牌档案） | 自研客户端登录即用（明确注明不提供订阅链接） | 明确不支持 | 明确不支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [闪跃](/reviews/shanyue/)（收录品牌档案） | 专属客户端登录即用，不提供订阅链接 | 明确不支持 | 明确不支持 | 待补充 | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [全球云](/reviews/quanqiuyun/)（收录品牌档案） | 专属客户端登录即用，不提供订阅链接 | 明确不支持 | 明确不支持 | Trojan / Shadowsocks | 仅限官方封闭客户端使用，请勿依赖第三方开源软件或旁路由导入 |
| [暮光加速](/reviews/twilight/)（重点商业推荐 #02） | 支持全平台客户端（具体订阅政策待核实） | 待核实 / 未知 | 待核实 / 未知 | 待补充 | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [飞猫云](/reviews/flycat/)（重点商业推荐 #03） | 专属客户端登录即用（第三方订阅政策未明确） | 待核实 / 未知 | 待核实 / 未知 | Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [微风网络](/reviews/breezenet/)（重点商业推荐 #04） | 支持多平台（第三方订阅细节待核实） | 待核实 / 未知 | 待核实 / 未知 | VLESS | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [星岛梦](/reviews/starland/)（重点商业推荐 #06） | 跨平台支持（具体客户端细节待核实） | 待核实 / 未知 | 待核实 / 未知 | Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [U1S1](/reviews/u1s1/)（重点商业推荐 #10） | 客户端与第三方订阅政策待核实 | 待核实 / 未知 | 待核实 / 未知 | Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |

---

## 五、重点客户端核心对比与常见高发安全陷阱警示

### 1. [Clash Verge Rev](/clients/clash-verge-rev/)（支持系统：windows / macos / linux）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**Clash Verge Rev** 基于 **Mihomo** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：活跃维护）。支持 Mihomo 内核、订阅管理、规则分流与 TUN 模式，兼顾新手图形界面与进阶覆写脚本。 目前处于「活跃维护」，渠道为 GitHub 开源项目（免费开源），是 windows/macos/linux 环境下对接光速云等双轨制商业大厂的优质前端载体。

### 2. [Shadowrocket](/clients/shadowrocket/)（支持系统：ios）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**Shadowrocket** 基于 **专有轻量核心** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：付费应用（约 $2.99 美区），维护状态：持续更新）。【高危安全警告】实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。；维护状态处于「持续更新」，新手建议优先改用 FlClash 或 v2rayNG / CMFA 等活跃分支，切莫盲目信任未知商店搜出的同名产品。

- **安全风险提示**：实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。

### 3. [FlClash](/clients/flclash/)（支持系统：windows / macos / android / linux）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**FlClash** 基于 **Mihomo** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：活跃维护）。基于 Flutter 与 Mihomo 的跨平台规则分流客户端，界面简洁，桌面与安卓体验一致。 目前处于「活跃维护」，渠道为 GitHub 开源项目（免费开源），是 windows/macos/android/linux 环境下对接光速云等双轨制商业大厂的优质前端载体。

### 4. [v2rayNG](/clients/v2rayng/)（支持系统：android）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**v2rayNG** 基于 **Xray** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：活跃维护）。安卓平台最经典的 Xray 系协议客户端，支持单节点链接、二维码及多格式订阅导入。 目前处于「活跃维护」，渠道为 GitHub 开源项目（免费开源），是 android 环境下对接光速云等双轨制商业大厂的优质前端载体。

### 5. [OpenClash](/clients/openclash/)（支持系统：openwrt）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**OpenClash** 基于 **Mihomo** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：活跃维护）。【高危安全警告】安装前须确认 OpenWrt 固件架构及防火墙（iptables/nftables）依赖。；维护状态处于「活跃维护」，新手建议优先改用 FlClash 或 v2rayNG / CMFA 等活跃分支，切莫盲目信任未知商店搜出的同名产品。

- **安全风险提示**：安装前须确认 OpenWrt 固件架构及防火墙（iptables/nftables）依赖。

### 6. [NekoBox for Android](/clients/nekobox/)（支持系统：android）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**NekoBox for Android** 基于 **sing-box** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 官方发布页（价格与授权：免费开源，维护状态：维护资源有限）。【高危安全警告】官方明确警告维护资源有限，且切勿使用 Google Play 商店中已被第三方控制的同名版本。；维护状态处于「维护资源有限」，新手建议优先改用 FlClash 或 v2rayNG / CMFA 等活跃分支，切莫盲目信任未知商店搜出的同名产品。

- **安全风险提示**：官方明确警告维护资源有限，且切勿使用 Google Play 商店中已被第三方控制的同名版本。

### 7. [Mihomo Party](/clients/mihomo-party/)（支持系统：windows / macos / linux）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**Mihomo Party** 基于 **Mihomo** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：维护状态需单独关注）。【高危安全警告】应关注官方仓库当前维护动态，不宜未经核实列为无条件首选。；维护状态处于「维护状态需单独关注」，新手建议优先改用 FlClash 或 v2rayNG / CMFA 等活跃分支，切莫盲目信任未知商店搜出的同名产品。

- **安全风险提示**：应关注官方仓库当前维护动态，不宜未经核实列为无条件首选。

### 8. [Karing](/clients/karing/)（支持系统：windows / macos / android / ios / linux）

在「全网最常用八大热点终端在协议前沿度（AnyTLS/VLESS）、维护健康度与防假冒安全方面的最新审计表现」部署场景里，**Karing** 基于 **sing-box** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub / App Store（价格与授权：免费，维护状态：活跃维护）。基于 sing-box 的全平台客户端，兼容多种订阅格式与新手向配置。 目前处于「活跃维护」，渠道为 GitHub / App Store（免费），是 windows/macos/android/ios/linux 环境下对接光速云等双轨制商业大厂的优质前端载体。

---

## 六、全库其余 10 家品牌客户端政策补全与防坑要点汇总

为确保您查阅全站任意机场都不留盲区，此处补充展示尚未纳入前表其余 10 家待核实与自研主导品牌的开放政策状态：

| 品牌名称（推荐顺序） | 客户端模式归类 | Clash 支持 | Shadowrocket 支持 | 核心协议 | 适配与选型注意提示 |
|---|---|---|---|---|---|
| [唯兔云](/reviews/weitu/)（重点商业推荐 #11） | 客户端政策待核实 | 待核实 / 未知 | 待核实 / 未知 | Trojan / Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [快狸](/reviews/kuaili/)（重点商业推荐 #13） | 自研客户端（Clash / Shadowrocket 资料标注仅限一次性订阅） | 有条件支持 | 有条件支持 | VLESS | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [二猫云](/reviews/ermaoyun/)（重点商业推荐 #14） | 独家定制客户端（第三方订阅政策未明确） | 待核实 / 未知 | 待核实 / 未知 | VLESS / Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [Roxi](/reviews/roxi/)（重点商业推荐 #15） | Windows/macOS/Android/iOS 客户端及 Clash 订阅支持情况待核实 | 待核实 / 未知 | 待核实 / 未知 | 待补充 | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [无忧链接](/reviews/worryfree/)（收录品牌档案） | 专属客户端登录即用（旧汇总曾提及第三方订阅，保留两份记录待核实） | 待核实 / 未知 | 待核实 / 未知 | VLESS（2026-07-18实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [宇宙云](/reviews/yuzhouyun/)（历史收录档案） | 客户端与使用方式未提供 | 待核实 / 未知 | 待核实 / 未知 | VLESS | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [一翻云](/reviews/yifanyun/)（收录品牌档案） | 支持多协议选择（具体订阅规则待核实） | 待核实 / 未知 | 待核实 / 未知 | Hysteria 2 / VLESS-Reality / Shadowsocks | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [灵动云](/reviews/lingdongyun/)（历史收录档案） | 历史资料未明确第三方订阅政策 | 待核实 / 未知 | 待核实 / 未知 | VLESS | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [浪网](/reviews/langwang/)（历史收录档案） | 历史档案未提供客户端及订阅政策 | 待核实 / 未知 | 待核实 / 未知 | 待补充 | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [边缘节点](/reviews/bianyuan/)（历史收录档案） | 历史档案未提供客户端细节 | 待核实 / 未知 | 待核实 / 未知 | 待补充 | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |

## 七、客户端订阅更新、DNS 泄露与跨平台规则同步实战防踩坑清单

无论您使用电脑桌面端的 **Clash Verge Rev / FlClash / v2rayN**，移动端的 **Shadowrocket / CMFA / v2rayNG**，还是客厅 **OpenClash / Nikki** 软路由网关，日常稳定运行均离不开以下四道日常防卡顿守则：
1. **遇到订阅链接刷新失败提示 Timeout / SSL Error 的三秒应急处理法**：极少数情况下机场老订阅分发域会遭局部宽带临时屏蔽；此时第一时间前往该品牌防失联更新页换取备用订阅域链接，或者在刷新订阅前暂时关闭当前报错系统代理开关直连刷新一次订阅网址。
2. **按业务域名实现“AI 走新加坡/马来 · 流媒体走港日美 · 国内微信直连”精准分流**：依靠站内 24 份实测报告提示，切勿默认打开全局（Global）模式或长期锁死自动循环跳节点的测速策略组——在所有主流 Mihomo / Shadowrocket 端开启规则模式（Rule / Config），并将 Google Gemini 与 ChatGPT 单独指派至固定洁净的新加坡/马来西亚/美国子池。
3. **杜绝从搜索结果广告与不明中文下载镜像安装伪装开源安装包**：所有 GitHub 开源项目务必认准开发者原始仓库发布标签，苹果端严禁登录陌生共享 iCloud；谷歌商店中针对 NekoBox 的第三方仿冒应用须保持高度防备。
4. **建立客户端配套代表方案双线容灾心态**：

### 1. [光速云](/reviews/guangsuyun/) — 光速云·极速版

围绕「搭配 Clash Verge Rev / 小火箭 / OpenClash 构成“主力 + 异构备线”全端同步实战投入参考」财务视角核算，该方案实付 **¥25**（计费周期：月付），流量规格为 **168GB（每月重置）**，单位流量参考成本为 **¥0.149/GB**。实付 ¥25/月付（提供 168GB，折约 ¥0.149/GB）。在 **光速云** 规范兼容权限内配合多端云同步规则配置，可显著消除换机重置门槛与单一主线突发维护停网困局。

### 2. [光速云](/reviews/guangsuyun/) — 光速云·轻量版

围绕「搭配 Clash Verge Rev / 小火箭 / OpenClash 构成“主力 + 异构备线”全端同步实战投入参考」财务视角核算，该方案实付 **¥99**（计费周期：年付），流量规格为 **69GB（每月重置）**，单位流量参考成本为 **¥0.120/GB**。实付 ¥99/年付（提供 69GB，折约 ¥0.120/GB）。在 **光速云** 规范兼容权限内配合多端云同步规则配置，可显著消除换机重置门槛与单一主线突发维护停网困局。

### 3. [光速云](/reviews/guangsuyun/) — 光速云·致敬斯诺克147永久套餐

围绕「搭配 Clash Verge Rev / 小火箭 / OpenClash 构成“主力 + 异构备线”全端同步实战投入参考」财务视角核算，该方案实付 **¥147**（计费周期：一次性流量包），流量规格为 **247GB（一次性总流量）**，单位流量参考成本为 **¥0.595/GB**。实付 ¥147/一次性流量包（提供 247GB，折约 ¥0.595/GB）。在 **光速云** 规范兼容权限内配合多端云同步规则配置，可显著消除换机重置门槛与单一主线突发维护停网困局。

### 4. [二猫云](/reviews/ermaoyun/) — 二猫云·不限时套餐

围绕「搭配 Clash Verge Rev / 小火箭 / OpenClash 构成“主力 + 异构备线”全端同步实战投入参考」财务视角核算，该方案实付 **¥99**（计费周期：一次性流量包），流量规格为 **100GB（一次性总流量）**，单位流量参考成本为 **¥0.990/GB**。实付 ¥99/一次性流量包（提供 100GB，折约 ¥0.990/GB）。在 **二猫云** 规范兼容权限内配合多端云同步规则配置，可显著消除换机重置门槛与单一主线突发维护停网困局。

---

## 八、六大核心客户端平台按国际目标区域编排分流规则的黄金范式

无论是在笔记本电脑端运行的桌面客户端、移动随身端的苹果小火箭、还是客厅 24 小时待命的 OpenWrt 软路由，用对同一份通用订阅的最大分水岭就在于是否按业务把节点区拆分清楚：

### 1. [香港](/regions/hong-kong/)（Hong Kong · 东亚）

在「在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责」研究框架下，拥有 17 家品牌实录（参考光速云历史非高峰测值：undefinedms / undefinedMbps）。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×20）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×15）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×15）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（22ms / 529Mbps）、暮光加速（26ms / 509Mbps）、飞猫云（21ms / 526Mbps）、微风网络（25ms / 546Mbps）。
- **地理标识与节点物理归属界定**：节点显示「香港」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 2. [新加坡](/regions/singapore/)（Singapore · 东南亚）

在「在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责」研究框架下，拥有 17 家品牌实录（参考光速云历史非高峰测值：undefinedms / undefinedMbps）。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（46ms / 387Mbps）、暮光加速（43ms / 419Mbps）、飞猫云（45ms / 413Mbps）、微风网络（43ms / 384Mbps）。
- **地理标识与节点物理归属界定**：节点显示「新加坡」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 3. [马来西亚](/regions/malaysia/)（Malaysia · 东南亚）

在「在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责」研究框架下，拥有 2 家品牌实录（参考光速云历史非高峰测值：undefinedms / undefinedMbps）。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。

- **资料记载覆盖品牌（共 2 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×2）、[快狸](/reviews/kuaili/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：暂无 2026-10-19 逐地区历史文本对比样本。
- **地理标识与节点物理归属界定**：节点显示「马来西亚」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 4. [日本](/regions/japan/)（Japan · 东亚）

在「在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责」研究框架下，拥有 17 家品牌实录（参考光速云历史非高峰测值：undefinedms / undefinedMbps）。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（57ms / 135Mbps）、暮光加速（53ms / 150Mbps）、飞猫云（54ms / 138Mbps）、微风网络（54ms / 131Mbps）。
- **地理标识与节点物理归属界定**：节点显示「日本」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 5. [美国](/regions/united-states/)（United States · 美洲）

在「在六大操作系统通用规则组中，五大高频国家各自应当承接的网络业务分流职责」研究框架下，拥有 18 家品牌实录（参考光速云历史非高峰测值：undefinedms / undefinedMbps）。配置规则策略时：高频日用和 YouTube/Disney+ 首指 **香港/日本/美国** 无送中干净节点；Google Gemini 与 ChatGPT 等敏感大模型业务独立切往 **新加坡（SG01–10）/ 马来西亚（MY01–02）/ 美国** 固定手动组，防自动跳线引发风控弹窗。

- **资料记载覆盖品牌（共 18 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)、[灵动云](/reviews/lingdongyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（143ms / 18Mbps）、暮光加速（160ms / 19Mbps）、飞猫云（178ms / 14Mbps）、微风网络（167ms / 17Mbps）。
- **地理标识与节点物理归属界定**：节点显示「美国」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

---

## 常见问题解答（FAQ）

<details class="orbit-faq-item" open>
<summary>老牌好用的原版 Clash for Windows、ClashX 和 Clash for Android 还能继续下载使用吗？</summary>
<div class="orbit-faq-ans">

强烈不建议！上述原版 Clash 内核项目早在 2023 年底就已经彻底停止官方开发维护并删库停更，网络上流传的所谓“最新 2026 汉化破解原版”存在极高捆绑木马和旧内核高危漏洞风险，更无法识别光速云等新型 **VLESS Reality 与 AnyTLS** 节点。桌面推荐平替升级至 **Clash Verge Rev / FlClash / v2rayN**，安卓迁移至 **Clash Meta for Android / FlClash / v2rayNG**。

</div>
</details>

<details class="orbit-faq-item">
<summary>机场O 收录的 34 家机场品牌里，究竟哪几家在资料里明确开放 Clash 与 Shadowrocket 第三方导入？</summary>
<div class="orbit-faq-ans">

依据 <code>data/compatibility.json</code> 精准审计结果：全库共有 **13 家档案明确标注支持 Clash 与 Shadowrocket 导入**（光速云、大佬云、极连云、速界、光年梯、小明Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云），**1 家有条件支持**（快狸），**6 家明确不支持第三方仅用自研封闭端**（隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云），另有飞猫云/二猫云/无忧链接等 14 家属于自研或第三方订阅细节尚待核实。

</div>
</details>

<details class="orbit-faq-item">
<summary>同一份订阅链接，“自研官方客户端”和“开源第三方通用软件（Clash/小火箭）”哪个更安全好用？</summary>
<div class="orbit-faq-ans">

纯小白用单一手机或电脑、怕设置分流规则时，自带一键登录的自研客户端最省心；然而从长期代码审计透明度、自定义 AI/流媒体精确分流（如把 Gemini 指派新加坡、YouTube 指派港日避开送中）、以及家庭 OpenWrt 软路由全屋共享维度来看，能够导进开源 **Mihomo / sing-box** 核心的通用型服务（以光速云双轨模式最具代表性）生命周期与可掌控度遥遥领先。

</div>
</details>

<details class="orbit-faq-item">
<summary>Google Play 谷歌商店里直接搜出来的“NekoBox”可以直接一键安装吗？</summary>
<div class="orbit-faq-ans">

严正预警：绝对不可以！站内 <code>data/risk-events.json</code> 已收进官方专项警告——NekoBox 原项目声明维护资源有限，且特别强调 **切勿下载安装 Google Play 商店内由第三方控制的同名 NekoBox 应用**，安卓端请务必仅从对应官方 GitHub Releases 核对 SHA256 校验码后下载安装，或者优选活跃维护的 FlClash / Clash Meta for Android / v2rayNG。

</div>
</details>

<details class="orbit-faq-item">
<summary>“System Proxy 系统代理”与“TUN 虚拟网卡模式”有什么核心区别，什么时候必须开 TUN？</summary>
<div class="orbit-faq-ans">

系统代理只在操作系统里写一个本地 HTTP/SOCKS 端口（如 `127.0.0.1:7897`），Chrome/Edge/Firefox 等现代浏览器会自动读取并走代理；但很多命令行工具（Terminal、git、curl、Codex CLI）、微软 UWP 软件、游戏启动器与桌面原生软件根本无视系统代理配置！只有开启客户端内的 **TUN 模式（需管理员权限安装虚拟网卡）** 才能接管全部底层进出网卡报文。

</div>
</details>

<details class="orbit-faq-item">
<summary>苹果 iPhone/iPad 中国大陆区 App Store 搜不到 Shadowrocket（小火箭）怎么正版安装？</summary>
<div class="orbit-faq-ans">

请通过合法渠道注册或持有海外港区/美区个人 Apple ID，使用正规渠道美区苹果礼品卡充值大约 $2.99 美元（一次性买断），直接从苹果官方 App Store 下载正版。严厉警告切勿信任任何网盘下载 IPA 或陌生人提供共享账号登录手机 iCloud 导致远程锁机风险！

</div>
</details>

---

> **客户端安全与合规核验声明（客户端与软件百科）**：本站仅整理 GitHub 官方开源项目仓库与 Apple App Store 等正规官方渠道资料，**绝不提供来源不明的安装包、第三方修改版及企业签名破解软件**。如对 **NekoBox（官方警告切勿下载 Google Play 第三方同名包）** 或 **Mihomo Party（维护状态需单独关注）** 存在风险疑虑，请先查阅 [风险情报观察](/observatory/risk-intel/) 与 [34 品牌兼容总库](/clients/)。
