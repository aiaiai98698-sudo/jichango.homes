---
title: "2026 iPhone / iPad iOS 机场客户端推荐：Shadowrocket（小火箭）/ Stash / Quantumult X｜机场O"
shortTitle: "iOS / iPadOS 客户端"
description: "苹果 iOS 与 iPadOS 完整软件矩阵对比：详述 Shadowrocket $2.99 官方购买指南、Stash / Quantumult X / Surge 5 区别及免费开源 SFA/SFI/Potatso/Streisand 通道。"
schemaType: TechArticle
dataStatus: editorial
statusLabel: "iOS 生态专项"
datePublished: 2026-12-09
dateModified: 2026-12-09
verifiedDate: 2026-12-09
faq:
  - q: "为什么大家千叮咛万嘱咐千万不要用别人发在微博/小红书上的“共享外区 Apple ID”登录手机「设置 -> iCloud」？"
    a: "因为只要你把陌生人的 Apple ID 登进了手机系统最底层的「设置 -> iCloud（查找我的 iPhone）」，对方立刻就能在远端云端网页一键开启“丢失模式锁死变砖”并勒索赎金！正确的做法只允许用自己的账号，或者退一步万一临时借号也只能且仅限在 **「App Store 应用商店右上角头像」** 内切换下载，绝不登录系统 iCloud 设置！"
  - q: "机场文档写着“不支持 Clash 或不支持第三方”，在 iPhone 上能装进 Shadowrocket 用吗？"
    a: "不能保证，甚至多半会受限！依据站内 <code>data/compatibility.json</code>：诸如隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云均明确标注为「不支持 Shadowrocket/Clash 第三方导出」；而光速云、大佬云、极连云、速界等 13 家品牌则公开标注兼容 Shadowrocket 一键导入。"
  - q: "买了 Shadowrocket 之后切换回国区日常 Apple ID，会影响小火箭正常连接使用吗？"
    a: "完全不影响！外区软件只要通过商店正版买断下载落入手机，切换回你平时付款买微信会员、国内银行的国区账号一样可以丝滑一直用；唯有后续需要软件更新新版本支持新协议（如更新支持 AnyTLS）时，再在商店右上角切换一次原买号点一下更新即可。"
  - q: "iPhone 锁屏之后代理老是断开导致收不到 Telegram 或国外工作消息推送怎么办？"
    a: "iOS 本身在未锁定时后台推送走苹果统一 APNs 通道通常能收；如果确有持久后台需求，建议在 Shadowrocket 设置里核对「按需连接（On Demand）」配置并选择“仅在 Wi-Fi/蜂窝状态断开时才重建”，同时不要随意乱开极端省电模式。"
  - q: "Roxi 的档案是否支持 iOS Shadowrocket？"
    a: "Roxi 当前仅重点公布了 VIP/SVIP 价格和设备数量限制（3台/5台），官网文档对三方客户端小火箭的详细兼容支持记录尚属待核实状态；果粉在下单前应先确认客服或使用免费低配验证导出流程。"
  - q: "想买一把抓所有苹果设备的（iPhone + iPad + MacBook + Apple TV 4K），哪种软件最省事？"
    a: "强烈对比 **Shadowrocket（买断一次带全套 iOS/iPadOS/tvOS Apple TV，且支持 iCloud 同步规则列表）** 与 **Stash**（完整兼容电脑端 Clash 规则生态）。"
---

# iPhone 与 iPad iOS 客户端全家桶指南：Shadowrocket 小火箭、Stash、Surge 与免费外区软件对照

> **Answer-First 核心结论**：在 iOS / iPadOS 封闭商店生态里，**全部代理类应用均已从中国大陆区 App Store 下架**——千万不要在微信群或贴吧买来源不明的“免越狱企业签安装包”（随时掉签加暗藏木马锁机隐患）！持有个人海外（美/港/台）Apple ID 后，**性价比最传奇的王牌首选仍是一次性付费约 $2.99 美元买断的 [Shadowrocket（俗称小火箭）](/clients/shadowrocket/)**；苹果全家桶追求优雅兼容 Clash YAML 规则选 **Stash**；追求高阶脚本抓包玩机选 **Quantumult X** 或顶级 **Surge 5**；零元白嫖外区正版也有免费官方开源的 **sing-box (SFI)、Karing、Hiddify 及 Streisand**。

## 一、iOS 生态五大正版客户端选型象限（按买断费用 vs 功能上限划分）

| 软件名称 | 官方外区定价基准 | 内核及规则兼容性 | 最精准适合人群 | 独特技术优势 |
|---|---|---|---|---|
| **[Shadowrocket](/clients/shadowrocket/)** | 一次性约 **$2.99 USD** | 专有极轻量高速内核（全协议解析极其敏捷） | 95% 普通果粉首选 | 全网机场一键导入兼容王、支持 AnyTLS/VLESS Reality、省电、可装 Apple TV |
| **[Stash](/clients/stash/)** | 一次性付费应用 | **Clash 规则架构兼容** | 电脑端已调好 Clash YAML 规则用户 | 原生适配所有 Clash 分流写法与精美统计界面、Mac/iPhone/Apple TV 多端打通 |
| **[Quantumult X](/clients/quantumult-x/)** | 一次性付费应用 | 专有核心（偏圈 X 自定义规则脚本） | 偏好 UI 重写去广告及细颗粒抓包玩家 | 极致灵活 HTTP Rewrite 脚本库、策略组美观 |
| **[Surge 5](/clients/surge/)** | 高阶年度授权 / 内购 | 顶级自研网络工程核心 | 移动网络极致稳定性、重度开发者 | 行业级网络诊断仪表板、Ponte 内网组网、极度稳定无缝切网体验 |
| **[Streisand / Karing / SFI](/clients/streisand/)** | 商店免费/开源规则为准 | sing-box / Xray 开源底座 | 只持美区零余额账号且需要立即上网的用户 | 零花钱即可先装上官方合法正版应用验证 VLESS/SS 等主流节点 |

---

## 二、适合「iOS / iPadOS 客户端」环境安装的正版/开源主力客户端清单对照

| 客户端名称 | 支持系统 | 核心引擎 | 主要协议 | 获取渠道与价格 | 维护与安全提醒 |
|---|---|---|---|---|---|
| [Shadowrocket](/clients/shadowrocket/) | ios | 专有轻量核心 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用（约 $2.99 美区）） | ⚠️ 实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。 |
| [Stash](/clients/stash/) | ios / macos | 兼容 Clash 规则 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Quantumult X](/clients/quantumult-x/) | ios | 专有规则核心 | VLESS / Trojan / Shadowsocks | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Surge 5 / Surge Mac](/clients/surge/) | ios / macos | 专有高阶核心 | Trojan / Shadowsocks / Hysteria 2 | App Store / 官网（含应用内购买 / 授权制） | ⚠️ 专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。 |
| [sing-box (SFA/SFI/SFM)](/clients/sing-box/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 / AnyTLS | 官方文档与 GitHub（免费开源） | 活跃维护 |
| [Hiddify](/clients/hiddify/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub 开源项目（免费开源） | 活跃维护 |
| [Karing](/clients/karing/) | windows / macos / android / ios / linux | sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | GitHub / App Store（免费） | 活跃维护 |
| [Streisand](/clients/streisand/) | ios | Xray / sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（免费/商店规则为准） | 正常维护 |
| [Potatso](/clients/potatso/) | ios | 轻量核心 | Shadowsocks | App Store（基础免费/含增值项） | 正常维护 |
| [OneClick](/clients/oneclick/) | ios | 轻量核心 | Trojan / Shadowsocks | App Store（商店规则为准） | 正常维护 |

---

## 三、针对「iOS / iPadOS 客户端」生态的推荐与可选机场兼容核查档案

> **iOS / iPadOS 客户端核心审计提示**：全库 34 家中仅 13 家档案明确标注支持 Clash/Shadowrocket 第三方导入、6 家明确拒绝仅限自研、其余 14 家政策待核。下表围绕 **iOS / iPadOS 客户端** 列出实查现状：

| 品牌名称（推荐顺序） | 客户端模式归类 | Clash 支持 | Shadowrocket 支持 | 核心协议 | 适配与选型注意提示 |
|---|---|---|---|---|---|
| [光速云](/reviews/guangsuyun/)（第一商业主推） | 自研客户端 + 第三方订阅（Clash / Shadowrocket） | 资料支持 | 资料支持 | VLESS / Shadowsocks / AnyTLS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [飞猫云](/reviews/flycat/)（重点商业推荐 #03） | 专属客户端登录即用（第三方订阅政策未明确） | 待核实 / 未知 | 待核实 / 未知 | Shadowsocks（2026-08-11实测截图） | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |
| [大佬云](/reviews/dalaoyun/)（重点商业推荐 #05） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [极连云](/reviews/jilianyun/)（重点商业推荐 #07） | 自研客户端 + 第三方客户端支持 | 资料支持 | 资料支持 | 待补充 | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [速界](/reviews/sujie/)（重点商业推荐 #08） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [Roxi](/reviews/roxi/)（重点商业推荐 #15） | Windows/macOS/Android/iOS 客户端及 Clash 订阅支持情况待核实 | 待核实 / 未知 | 待核实 / 未知 | 待补充 | 第三方订阅导入条款待确认，购前建议按单月档先行核查面板后台说明 |

### 1. [光速云](/reviews/guangsuyun/)（第一商业主推 · 开业资料 2020）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**光速云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅（Clash / Shadowrocket）** · 核心协议：**VLESS/Shadowsocks/AnyTLS** · 实证截屏：**6 张** · 最低档 ¥25

- **套餐与成本落点（共记录 7 档）**：光速云·极速版（¥25/月付，168GB）；光速云·流光版（¥34/月付，268GB）；光速云·量子版（¥68/月付，568GB）；光速云·无界版（¥138/月付，900GB）。设备并发与倍率记为「部分套餐标注不限设备同时在线 / 全节点 1x 倍率（资料记载）」。
- **地区与证据边界**：地区资料涵盖 hong-kong（20个）、taiwan（5个）、japan（10个）、singapore（10个）、united-states（10个）、malaysia（2个）、thailand、united-kingdom；实证状态方面保留 6 张原始实测/解锁截图（最新测试标识：2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点））。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **iOS / iPadOS 客户端** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [光速云 完整深度评测](/reviews/guangsuyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 2. [大佬云](/reviews/dalaoyun/)（重点商业推荐 #05 · 开业资料 2024）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**大佬云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅导入** · 核心协议：**VLESS** · 实证截屏：**0 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：年付折合约 5.6元/月（60GB/月），完整套餐表待补充。设备并发与倍率记为「未明确标明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面当前暂缺节点实测截图，须以短周期自行实网复核。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **iOS / iPadOS 客户端** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [大佬云 完整深度评测](/reviews/dalaoyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 3. [极连云](/reviews/jilianyun/)（重点商业推荐 #07 · 开业资料 2024）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**极连云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方客户端支持** · 核心协议：**常规** · 实证截屏：**1 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：18元/月（100GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 22:46:50 CST）。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **iOS / iPadOS 客户端** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [极连云 完整深度评测](/reviews/jilianyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 4. [速界](/reviews/sujie/)（重点商业推荐 #08 · 开业资料 2024）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**速界** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅导入** · 核心协议：**VLESS/Shadowsocks（2026-08-11实测截图）** · 实证截屏：**1 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：25元/月（150GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 15:39:36 CST）。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **iOS / iPadOS 客户端** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [速界 完整深度评测](/reviews/sujie/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 5. [Roxi](/reviews/roxi/)（重点商业推荐 #15 · 开业资料 2026）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**Roxi** 的底层档案呈现如下结构化特征：接入模式：**Windows/macOS/Android/iOS 客户端及 Clash 订阅支持情况待核实** · 核心协议：**常规** · 实证截屏：**0 张** · 最低档 ¥0

- **套餐与成本落点（共记录 7 档）**：VIP 月付（¥18.75/月付，300GB）；VIP 季付（¥51/季付，300GB/月）；VIP 年付（¥180/年付，300GB/月）；SVIP 月付（¥37.5/月付，800GB）。设备并发与倍率记为「VIP 3台 / SVIP 5台（均含路由器）/ 免费套餐 1台 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面当前暂缺节点实测截图，须以短周期自行实网复核。
- **关键风险与短板提示**：【开放权限未明确或封闭警示】Roxi 在站内兼容档案记录为「Windows/macOS/Android/iOS 客户端及 Clash 订阅支持情况待核实」，在 iOS / iPadOS 客户端 选购前请先核实是否支持填入标准配置链接！
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [Roxi 完整深度评测](/reviews/roxi/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 6. [飞猫云](/reviews/flycat/)（重点商业推荐 #03 · 开业资料 2023）

在「在 iOS / iPadOS 客户端 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**飞猫云** 的底层档案呈现如下结构化特征：接入模式：**专属客户端登录即用（第三方订阅政策未明确）** · 核心协议：**Shadowsocks（2026-08-11实测截图）** · 实证截屏：**1 张** · 最低档 ¥25

- **套餐与成本落点（共记录 7 档）**：飞猫·星耀版（¥25/月付，150GB）；飞猫·星环版（¥45/月付，300GB）；飞猫·银河版（¥85/月付，600GB）；飞猫·宇宙版（¥150/月付，1000GB）。设备并发与倍率记为「未提供明确数字 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 hong-kong、taiwan、japan、singapore、united-states；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 08:52:30 CST）。
- **关键风险与短板提示**：【开放权限未明确或封闭警示】飞猫云 在站内兼容档案记录为「专属客户端登录即用（第三方订阅政策未明确）」，在 iOS / iPadOS 客户端 选购前请先核实是否支持填入标准配置链接！
- **本专题实操决策建议**：针对 iOS / iPadOS 客户端 使用需求，查看 [飞猫云 完整深度评测](/reviews/flycat/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

---

## 四、配套开源核心与「iOS / iPadOS 客户端」适用热门套餐核算对比

### 1. [Shadowrocket](/clients/shadowrocket/)（支持系统：ios）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**Shadowrocket** 基于 **专有轻量核心** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：付费应用（约 $2.99 美区），维护状态：持续更新）。Shadowrocket 基于 **专有轻量核心** 引擎打造（适配 ios，渠道：App Store / 付费应用（约 $2.99 美区）），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。

### 2. [Stash](/clients/stash/)（支持系统：ios / macos）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**Stash** 基于 **兼容 Clash 规则** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：付费应用，维护状态：持续更新）。Stash 基于 **兼容 Clash 规则** 引擎打造（适配 ios、macos，渠道：App Store / 付费应用），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：具体售价以 App Store 地区为准。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：具体售价以 App Store 地区为准。

### 3. [Quantumult X](/clients/quantumult-x/)（支持系统：ios）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**Quantumult X** 基于 **专有规则核心** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks，官方授权渠道为 App Store（价格与授权：付费应用，维护状态：持续更新）。Quantumult X 基于 **专有规则核心** 引擎打造（适配 ios，渠道：App Store / 付费应用），支持 VLESS、Trojan、Shadowsocks 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：具体售价以 App Store 地区为准。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：具体售价以 App Store 地区为准。

### 4. [Surge 5 / Surge Mac](/clients/surge/)（支持系统：ios / macos）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**Surge 5 / Surge Mac** 基于 **专有高阶核心** 内核，协议支持覆盖 Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store / 官网（价格与授权：含应用内购买 / 授权制，维护状态：持续更新）。Surge 5 / Surge Mac 基于 **专有高阶核心** 引擎打造（适配 ios、macos，渠道：App Store / 官网 / 含应用内购买 / 授权制），支持 Trojan、Shadowsocks、Hysteria 2 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。

### 5. [sing-box (SFA/SFI/SFM)](/clients/sing-box/)（支持系统：windows / macos / android / ios / linux）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**sing-box (SFA/SFI/SFM)** 基于 **sing-box** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2、AnyTLS，官方授权渠道为 官方文档与 GitHub（价格与授权：免费开源，维护状态：活跃维护）。sing-box (SFA/SFI/SFM) 基于 **sing-box** 引擎打造（适配 windows、macos、android、ios、linux，渠道：官方文档与 GitHub / 免费开源），支持 VLESS、Trojan、Shadowsocks、Hysteria 2、AnyTLS 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：活跃维护——请搭配严格分流白名单规避本地流量绕路损耗。

### 6. [Hiddify](/clients/hiddify/)（支持系统：windows / macos / android / ios / linux）

在「在「iOS / iPadOS 客户端」环境中实战性能最佳的六款工具细节比较」部署场景里，**Hiddify** 基于 **sing-box** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 GitHub 开源项目（价格与授权：免费开源，维护状态：活跃维护）。Hiddify 基于 **sing-box** 引擎打造（适配 windows、macos、android、ios、linux，渠道：GitHub 开源项目 / 免费开源），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **iOS / iPadOS 客户端** 中当前状态：活跃维护——请搭配严格分流白名单规避本地流量绕路损耗。

### 1. [光速云](/reviews/guangsuyun/) — 光速云·极速版

围绕「面向 iOS / iPadOS 客户端 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥25**（计费周期：月付），流量规格为 **168GB（每月重置）**，单位流量参考成本为 **¥0.149/GB**。实付 ¥25/月付（提供 168GB，约 ¥0.149/GB）。搭配 **iOS / iPadOS 客户端** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 光速云 设备同时在线台数上限及客户端导出规范。

### 2. [光速云](/reviews/guangsuyun/) — 光速云·轻量版

围绕「面向 iOS / iPadOS 客户端 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥99**（计费周期：年付），流量规格为 **69GB（每月重置）**，单位流量参考成本为 **¥0.120/GB**。实付 ¥99/年付（提供 69GB，约 ¥0.120/GB）。搭配 **iOS / iPadOS 客户端** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 光速云 设备同时在线台数上限及客户端导出规范。

### 3. [Roxi](/reviews/roxi/) — VIP 月付

围绕「面向 iOS / iPadOS 客户端 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥18.75**（计费周期：月付），流量规格为 **300GB（每月重置）**，单位流量参考成本为 **¥0.063/GB**。实付 ¥18.75/月付（提供 300GB，约 ¥0.063/GB）。搭配 **iOS / iPadOS 客户端** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 Roxi 设备同时在线台数上限及客户端导出规范。

---

## 五、「iOS / iPadOS 客户端」跨地区节点分流策略与协议传输适配指南

无论是居家固定宽带还是外地出差热点环境，在 **iOS / iPadOS 客户端** 上配合现代分流引擎（Rule Mode）按业务流向指派出口地区，才能充分发挥多协议专线实力：

### 1. [香港](/regions/hong-kong/)（Hong Kong · 东亚）

在「面向 iOS / iPadOS 客户端 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，香港 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **iOS / iPadOS 客户端** 分流策略中，建议把 香港 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×20）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×15）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×15）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（22ms / 529Mbps）、暮光加速（26ms / 509Mbps）、飞猫云（21ms / 526Mbps）、微风网络（25ms / 546Mbps）。
- **地理标识与节点物理归属界定**：节点显示「香港」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 2. [新加坡](/regions/singapore/)（Singapore · 东南亚）

在「面向 iOS / iPadOS 客户端 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，新加坡 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **iOS / iPadOS 客户端** 分流策略中，建议把 新加坡 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（46ms / 387Mbps）、暮光加速（43ms / 419Mbps）、飞猫云（45ms / 413Mbps）、微风网络（43ms / 384Mbps）。
- **地理标识与节点物理归属界定**：节点显示「新加坡」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 3. [日本](/regions/japan/)（Japan · 东亚）

在「面向 iOS / iPadOS 客户端 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，日本 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **iOS / iPadOS 客户端** 分流策略中，建议把 日本 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（57ms / 135Mbps）、暮光加速（53ms / 150Mbps）、飞猫云（54ms / 138Mbps）、微风网络（54ms / 131Mbps）。
- **地理标识与节点物理归属界定**：节点显示「日本」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 4. [美国](/regions/united-states/)（United States · 美洲）

在「面向 iOS / iPadOS 客户端 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，美国 在站内共有 **18 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **iOS / iPadOS 客户端** 分流策略中，建议把 美国 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 18 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)、[灵动云](/reviews/lingdongyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（143ms / 18Mbps）、暮光加速（160ms / 19Mbps）、飞猫云（178ms / 14Mbps）、微风网络（167ms / 17Mbps）。
- **地理标识与节点物理归属界定**：节点显示「美国」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 5. [马来西亚](/regions/malaysia/)（Malaysia · 东南亚）

在「面向 iOS / iPadOS 客户端 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，马来西亚 在站内共有 **2 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **iOS / iPadOS 客户端** 分流策略中，建议把 马来西亚 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 2 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×2）、[快狸](/reviews/kuaili/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：暂无 2026-10-19 逐地区历史文本对比样本。
- **地理标识与节点物理归属界定**：节点显示「马来西亚」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 六、iOS / iPadOS 客户端 六项日常排障与隐私安全核验终极检查表
1. **彻底清退古董级停更软件防止节点漏显**：如果更新了支持 VLESS Reality 或 AnyTLS（如光速云 61–70 号电信专用组）的最新机场订阅后，iOS / iPadOS 客户端 里完全不显现部分节点行，第一时间核查当前底层核心是否已更新至活跃维护分支，立即远离早已停更的 2023 年旧内核包。
2. **严格遵守“系统代理 vs TUN/增强模式”最小权限原则**：仅使用浏览器冲浪时无需强开全盘虚拟网卡接管；只有终端 CLI（如 git / curl / Codex）或大屏直连软件走不到代理端口时，才在 **iOS / iPadOS 客户端** 内开启标准虚拟网卡服务接管流量。
3. **启用可信境外暗号加密 DoH/Fake-IP 防止本地 DNS 解析泄露**：在 iOS / iPadOS 客户端 分流规则下确保 <code>GEOSITE:cn</code> 与内网段 <code>192.168.0.0/16</code> 精准直连，同时海外域走干净境外解析防送中与地区误判。
4. **绝对只从官方开源 Release 或正版海外商店下载并核对校验码**：牢记 NekoBox 等谷歌商店第三方同名包安全警示与盗版苹果企业签锁机教训，绝不安装任意陌生下载站提供的一键修改端。
5. **在 iOS / iPadOS 客户端 上妥善配置多协议冗余并正确对比电信/联通/移动适配度**：根据站内 2026-08-19 跨三网 2Gbps 与 9Gbps 全量实测截图反馈，同一家机场在不同宽带环境下的首选连接节点池与协议往往各不相同——在 **iOS / iPadOS 客户端** 中，电信宽带使用者务必确认核心版本足以顺畅解析并优先试连包含抗干扰填充特性的 **AnyTLS（如光速云 61–70 电信组）** 或标准 **Trojan/VLESS+TLS**；北方联通用户则应当将 **新加坡与日本集群** 放在香港前顺位并关闭频繁无意义全节点心跳探测；中国移动用户重点留意规避激进 UDP 发包（如 Hysteria 2 易触发晚间部分城市 QoS 屏蔽）而坚守标准 TLS 加密隧道。
6. **围绕 iOS / iPadOS 客户端 构建“日常周期主力 + 一次性不限时备线”的双订阅容灾防线**：在 **iOS / iPadOS 客户端** 策略组界面内，绝对不应把全副身家押宝于单一机场服务器组。按现代跨境网络运维最佳实践，应以支持通用导出（如光速云、极连云、大佬云等明确开放档案）的月付/年付方案担任日常 99% 负载主力，同时加购一单价格低廉、无到期时间限制的一次性流量池（如 **光速云 147 致敬斯诺克 247GB** 或 **二猫云 ¥99/100GB**）单独配置入 iOS / iPadOS 客户端 的 <code>Fallback</code> 故障保底通道（设定合理超时 2500ms 触发切线）。这样一来即便遇到主线突发海缆割接或机场面板域名短暂维护，您的 **iOS / iPadOS 客户端** 客户端依然可在几秒内平稳接管全部海外学习、AI 对话与跨国远程协同会议，无需人为慌乱干预。此外如需要长期保留自建分流策略避免每次机场自动刷新覆盖配置，记得充分利用现代引擎内置的扩展覆写规则（Merge YAML）或 iCloud/WebDAV 配置同步机制，保证在更换新设备时一键完美还原全部 iOS / iPadOS 客户端 调优成果。

### 七、iOS / iPadOS 客户端 上车验收三步真机实测规范与流量周期防护守则
1. **初次导入配置后切忌盲目跑百线程全局全速下载消耗掉配额**：拿到一份新机场并在 **iOS / iPadOS 客户端** 启用后，先用单日低消耗动作（开浏览器、测试 ChatGPT 与 Gemini 在新加坡/马来节点的响应、拖动 1080P/4K YouTube 进度条五分钟观察缓冲表现）检验该线路与自己所在地电信/移动/联通家宽是否吻合；一切满意后再开正常日程负载，绝不因为测试兴起把 100GB 月度包在第一天刷空。
2. **定期核对规则模式与国内直连分流避免网银/社交软件受累变卡**：很多用户把国内购物 App、银行网盾、微信语音视频卡顿怪罪给网速慢，实际上九成源自在 **iOS / iPadOS 客户端** 意外点了全局代理或者未能正确导入最新大陆白名单规则集；每半个月确认一遍远程策略组规则列表保持最新更新状态，确保国内流量零延迟原地直出、仅高价值境外请求踏上专用链路。
3. **养成独立账号体系隔离高风险测试节点的好习惯**：若通过 **iOS / iPadOS 客户端** 访问跨境电商后台、重要商业邮箱或付费 AI Plus 账号，请务必为其指定单一稳定、不来回跨洲自动跳转的固定分组，并搭配可信的加密 DNS 防泄漏设置，从源头彻底降低跨区风控与频繁验证码弹窗打扰，令日常科研、职场协作与家庭观影获得长久平稳可靠的体验支撑。同时当 **iOS / iPadOS 客户端** 面对操作系统大版本系统升级、路由器固件替换或新购电子产品迁移时，提前保存在密码管理器里的标准订阅原始链接与防失联导航地址将成为最得力的效率抓手——无需重新折腾全套教程即能于数分钟内平稳复原全天候高速网络访问底座。另外养成定期查看 **iOS / iPadOS 客户端** 社区发布公告与机场O 客户端知识库更新的良好习惯，也能第一时间跟进上游协议安全性修补动态与多地区路由策略变化，始终站在稳定与透明合规的网络实践最前沿。同时面向同时拥有多台跨系统设备的消费者，建议在配置 **iOS / iPadOS 客户端** 时就同步建立起一套“本地配置文件定期备份 + 防失联官网最新发布页书签 + 独立不限时备线账户”三位一体保底体系：一旦主力电脑或手机遇到意外系统崩溃、软件更新报错或者主用线路夜间突发海缆维护，您也能在一两分钟内无痛恢复全部代理能力与规则策略，绝不让日常研发代码拉取、AI 对话与重要在线会议因为工具环节链条断档而受任何实质影响。

---

## 常见问题解答（FAQ）

<details class="orbit-faq-item" open>
<summary>为什么大家千叮咛万嘱咐千万不要用别人发在微博/小红书上的“共享外区 Apple ID”登录手机「设置 -> iCloud」？</summary>
<div class="orbit-faq-ans">

因为只要你把陌生人的 Apple ID 登进了手机系统最底层的「设置 -> iCloud（查找我的 iPhone）」，对方立刻就能在远端云端网页一键开启“丢失模式锁死变砖”并勒索赎金！正确的做法只允许用自己的账号，或者退一步万一临时借号也只能且仅限在 **「App Store 应用商店右上角头像」** 内切换下载，绝不登录系统 iCloud 设置！

</div>
</details>

<details class="orbit-faq-item">
<summary>机场文档写着“不支持 Clash 或不支持第三方”，在 iPhone 上能装进 Shadowrocket 用吗？</summary>
<div class="orbit-faq-ans">

不能保证，甚至多半会受限！依据站内 <code>data/compatibility.json</code>：诸如隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云均明确标注为「不支持 Shadowrocket/Clash 第三方导出」；而光速云、大佬云、极连云、速界等 13 家品牌则公开标注兼容 Shadowrocket 一键导入。

</div>
</details>

<details class="orbit-faq-item">
<summary>买了 Shadowrocket 之后切换回国区日常 Apple ID，会影响小火箭正常连接使用吗？</summary>
<div class="orbit-faq-ans">

完全不影响！外区软件只要通过商店正版买断下载落入手机，切换回你平时付款买微信会员、国内银行的国区账号一样可以丝滑一直用；唯有后续需要软件更新新版本支持新协议（如更新支持 AnyTLS）时，再在商店右上角切换一次原买号点一下更新即可。

</div>
</details>

<details class="orbit-faq-item">
<summary>iPhone 锁屏之后代理老是断开导致收不到 Telegram 或国外工作消息推送怎么办？</summary>
<div class="orbit-faq-ans">

iOS 本身在未锁定时后台推送走苹果统一 APNs 通道通常能收；如果确有持久后台需求，建议在 Shadowrocket 设置里核对「按需连接（On Demand）」配置并选择“仅在 Wi-Fi/蜂窝状态断开时才重建”，同时不要随意乱开极端省电模式。

</div>
</details>

<details class="orbit-faq-item">
<summary>Roxi 的档案是否支持 iOS Shadowrocket？</summary>
<div class="orbit-faq-ans">

Roxi 当前仅重点公布了 VIP/SVIP 价格和设备数量限制（3台/5台），官网文档对三方客户端小火箭的详细兼容支持记录尚属待核实状态；果粉在下单前应先确认客服或使用免费低配验证导出流程。

</div>
</details>

<details class="orbit-faq-item">
<summary>想买一把抓所有苹果设备的（iPhone + iPad + MacBook + Apple TV 4K），哪种软件最省事？</summary>
<div class="orbit-faq-ans">

强烈对比 **Shadowrocket（买断一次带全套 iOS/iPadOS/tvOS Apple TV，且支持 iCloud 同步规则列表）** 与 **Stash**（完整兼容电脑端 Clash 规则生态）。

</div>
</details>

---

> **客户端安全与合规核验声明（iOS / iPadOS 客户端）**：本站仅整理 GitHub 官方开源项目仓库与 Apple App Store 等正规官方渠道资料，**绝不提供来源不明的安装包、第三方修改版及企业签名破解软件**。如对 **NekoBox（官方警告切勿下载 Google Play 第三方同名包）** 或 **Mihomo Party（维护状态需单独关注）** 存在风险疑虑，请先查阅 [风险情报观察](/observatory/risk-intel/) 与 [34 品牌兼容总库](/clients/)。
