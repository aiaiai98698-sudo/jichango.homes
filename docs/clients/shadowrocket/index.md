---
title: "2026 Shadowrocket（小火箭）完整购买、正版防骗、配置分流与节点订阅教程｜机场O"
shortTitle: "Shadowrocket 小火箭"
description: "iPhone/iPad/Apple TV 必看 Shadowrocket 官方 $2.99 购买防坑、防盗版企业签与共享 iCloud 锁机警告、一键扫码导入及配置规则分流防送中实战指南。"
schemaType: TechArticle
dataStatus: editorial
statusLabel: "iOS 第一商业王牌端"
datePublished: 2026-12-09
dateModified: 2026-12-09
verifiedDate: 2026-12-09
faq:
  - q: "刚在美区花 $2.99 买好正版 Shadowrocket 打开却是全英文或者一片空白节点，该怎么接入机场？"
    a: "小火箭本身是一个“空壳网络传输软件”（类似刚买回来空空如也的路由器），不包含任何内置免费节点！您需要去已完成购买且明确支持小火箭导入的机场官网（如光速云、大佬云、极连云等），点“一键导入 Shadowrocket”按钮，或点右上角 `+` -> 类型选 <code>Subscribe</code> 把订阅链接粘贴进去保存刷新即可！"
  - q: "为什么我在小火箭点订阅更新老转圈转不出节点，提示超时或 SSL Handshake Error？"
    a: "极常见的两个原由：一是国内网络环境中途拦截了机场默认的原生订阅域名，先打开机场防失联备用页面换个新订阅域名试试；二是你当前手机刚好连在别的旧失效 VPN 里造成自我回环，先把右上角大开关拨关掉直连网刷新一次往往即可通畅。"
  - q: "我买的机场套餐写了有 70 多个节点甚至包含 AnyTLS 节点，为什么我的老版本小火箭更新完订阅缺了几个节点？"
    a: "立刻切回当初买下小火箭的海外 App Store 账号 -> 点右上角头像查看可用更新列表，将 Shadowrocket 升级到当年最新版本号（持续更新的最新版已原生支持 AnyTLS 与 VLESS Reality 等前沿协议；几年前古董版才会漏掉新型协议行）。"
  - q: "开启小火箭连接成功后，在手机上看本地国内 App（网易云、抖音、国内视频）还是觉得特别慢或者打不开怎么办？"
    a: "99% 是你在主页把「全局路由」不小心点成了 `代理`！把它切换回 `配置（Config）`，并去顶部「配置」标签下点击「恢复默认配置」或者下载一份包含 <code>CN DIRECT</code> 规则的本地/远程分流配置文件启用即可解决。"
  - q: "小火箭在 iPhone 上能按国家分开自动分流吗（比如看 YouTube 走香港 20 节点、用 Gemini 自动拐去新加坡 10 节点）？"
    a: "完全可以！借助小火箭强大的策略组功能（在「配置 -> 规则配置编辑」中添加不同策略组，如把 <code>google-gemini</code> 组指定去新加坡节点、其余常规代理指向香港），一劳永逸全自动分流不切换开关。"
  - q: "买了美区小火箭以后能在同一账号下的 Apple TV 4K 电视盒子上免费直接用吗？"
    a: "Shadowrocket 支持 Apple TV (tvOS)，使用当初购买的同一个海外 Apple ID 登录 Apple TV App Store 即可下载（具体付费版本同步规则以商店实时页面展示为准），配合 iCloud 同步手机规则瞬间打通家庭客厅 4K 大屏网络体验。"
---

# Shadowrocket（小火箭）权威使用宝典：官方正版购买渠道、防坑戒律、规则配置及 AnyTLS 解析

> **Answer-First 核心结论**：**Shadowrocket（中文俗称“小火箭”）** 是全球 iOS / iPadOS 甚至苹果客厅 Apple TV 生态里**寿命最长、支持协议最全面（完整支持 SS、VLESS Reality、Trojan、Hysteria 2 与最新 AnyTLS）且性价比封神的第三方全能客户端**！官方外区（美/港/台等）App Store 一次性买断价格仅约 **$2.99 美元（无后续内购订阅月费）**。防坑生死线：**严禁使用第三方不知名网页企业描述文件安装包，更绝对不能把网上搜索来的共享免费 Apple ID 登进手机系统的 iCloud 设置中！** 买好正版后只需在明确支持小火箭导入的品牌（全库 13 家已核实品牌如光速云等）点击一键订阅即可立刻使用。

## 一、正版购买 vs 致命陷阱：每位苹果消费者不可触碰的两条红线

1. **红线 A：绝不使用百度搜索来的“免费共享小火箭账号”登录系统设置！**
   哪怕对方在页面上免费把共享号密码贴出来让你白嫖“已购小火箭”，一旦你在手机主界面 **「设置（Settings）」最顶部登录了对方的 iCloud**，就等于将你几千上万块 iPhone 的物理控制权与「查找锁定开关」交给了陌生黑产——过去几年大量苹果手机直接被远端锁成砖头勒索钱财！唯一稳妥之道：**花十分钟注册属于自己的纯净海外 Apple ID（如美区免税州），自充 $3–$5 正规礼品卡花 $2.99 永久归属己身。**
2. **红线 B：拒绝第三方掉签企业安装网站**
   苹果官方 App Store 以外的网页版“免越狱直接下载”几乎每隔一两周就集体失效打不开，且开发者拥有高度可疑注入篡改代码权限；正版购买一次即可绑定个人账户更新多年。

### 二、小火箭主页面四个最实用进阶开关与防漏流设定
- **首页顶部「全局路由（Global Routing）」请务必设为 <code>配置（Config）</code>**：千万别错选成 <code>代理（Proxy）</code>！设为配置模式，微信淘宝支付宝全部自动直连省下绝大部分宝贵流量和电量，海外域自动出境。
- **开启「设置 -> 订阅 -> 打开时更新」**：确保机场方更换新机房节点时每次打开小火箭能顺畅在后台把最新地址单拉过来。
- **使用 iCloud 同步备份功能**：在「配置」标签下保存好的精细规则（例如把 Gemini 定向到新加坡、YouTube 定向避开送中节点）可一键同步给手里的 iPad 甚至客厅 Apple TV 端小火箭，彻底告别二次重复编辑。

---

## 二、适合「Shadowrocket 小火箭」环境安装的正版/开源主力客户端清单对照

| 客户端名称 | 支持系统 | 核心引擎 | 主要协议 | 获取渠道与价格 | 维护与安全提醒 |
|---|---|---|---|---|---|
| [Shadowrocket](/clients/shadowrocket/) | ios | 专有轻量核心 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用（约 $2.99 美区）） | ⚠️ 实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。 |
| [Stash](/clients/stash/) | ios / macos | 兼容 Clash 规则 | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Quantumult X](/clients/quantumult-x/) | ios | 专有规则核心 | VLESS / Trojan / Shadowsocks | App Store（付费应用） | ⚠️ 具体售价以 App Store 地区为准。 |
| [Surge 5 / Surge Mac](/clients/surge/) | ios / macos | 专有高阶核心 | Trojan / Shadowsocks / Hysteria 2 | App Store / 官网（含应用内购买 / 授权制） | ⚠️ 专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。 |
| [Streisand](/clients/streisand/) | ios | Xray / sing-box | VLESS / Trojan / Shadowsocks / Hysteria 2 | App Store（免费/商店规则为准） | 正常维护 |

---

## 三、针对「Shadowrocket 小火箭」生态的推荐与可选机场兼容核查档案

> **Shadowrocket 小火箭核心审计提示**：全库 34 家中仅 13 家档案明确标注支持 Clash/Shadowrocket 第三方导入、6 家明确拒绝仅限自研、其余 14 家政策待核。下表围绕 **Shadowrocket 小火箭** 列出实查现状：

| 品牌名称（推荐顺序） | 客户端模式归类 | Clash 支持 | Shadowrocket 支持 | 核心协议 | 适配与选型注意提示 |
|---|---|---|---|---|---|
| [光速云](/reviews/guangsuyun/)（第一商业主推） | 自研客户端 + 第三方订阅（Clash / Shadowrocket） | 资料支持 | 资料支持 | VLESS / Shadowsocks / AnyTLS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [大佬云](/reviews/dalaoyun/)（重点商业推荐 #05） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [极连云](/reviews/jilianyun/)（重点商业推荐 #07） | 自研客户端 + 第三方客户端支持 | 资料支持 | 资料支持 | 待补充 | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [速界](/reviews/sujie/)（重点商业推荐 #08） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [光年梯](/reviews/guangnianti/)（重点商业推荐 #12） | 自研客户端 + 第三方订阅导入 | 资料支持 | 资料支持 | VLESS / Shadowsocks（2026-08-11实测截图） | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |
| [小明Cloud](/reviews/xiaoming/)（收录品牌档案） | 支持第三方订阅导入（Clash / Shadowrocket） | 资料支持 | 资料支持 | VLESS | 支持标准开源配置导出，适合桌面/手机及 OpenWrt 软路由规则分流 |

### 1. [光速云](/reviews/guangsuyun/)（第一商业主推 · 开业资料 2020）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**光速云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅（Clash / Shadowrocket）** · 核心协议：**VLESS/Shadowsocks/AnyTLS** · 实证截屏：**6 张** · 最低档 ¥25

- **套餐与成本落点（共记录 7 档）**：光速云·极速版（¥25/月付，168GB）；光速云·流光版（¥34/月付，268GB）；光速云·量子版（¥68/月付，568GB）；光速云·无界版（¥138/月付，900GB）。设备并发与倍率记为「部分套餐标注不限设备同时在线 / 全节点 1x 倍率（资料记载）」。
- **地区与证据边界**：地区资料涵盖 hong-kong（20个）、taiwan（5个）、japan（10个）、singapore（10个）、united-states（10个）、malaysia（2个）、thailand、united-kingdom；实证状态方面保留 6 张原始实测/解锁截图（最新测试标识：2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点））。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [光速云 完整深度评测](/reviews/guangsuyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 2. [大佬云](/reviews/dalaoyun/)（重点商业推荐 #05 · 开业资料 2024）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**大佬云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅导入** · 核心协议：**VLESS** · 实证截屏：**0 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：年付折合约 5.6元/月（60GB/月），完整套餐表待补充。设备并发与倍率记为「未明确标明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面当前暂缺节点实测截图，须以短周期自行实网复核。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [大佬云 完整深度评测](/reviews/dalaoyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 3. [极连云](/reviews/jilianyun/)（重点商业推荐 #07 · 开业资料 2024）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**极连云** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方客户端支持** · 核心协议：**常规** · 实证截屏：**1 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：18元/月（100GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 22:46:50 CST）。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [极连云 完整深度评测](/reviews/jilianyun/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 4. [速界](/reviews/sujie/)（重点商业推荐 #08 · 开业资料 2024）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**速界** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅导入** · 核心协议：**VLESS/Shadowsocks（2026-08-11实测截图）** · 实证截屏：**1 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：25元/月（150GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 15:39:36 CST）。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [速界 完整深度评测](/reviews/sujie/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 5. [光年梯](/reviews/guangnianti/)（重点商业推荐 #12 · 开业资料 2025）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**光年梯** 的底层档案呈现如下结构化特征：接入模式：**自研客户端 + 第三方订阅导入** · 核心协议：**VLESS/Shadowsocks（2026-08-11实测截图）** · 实证截屏：**1 张** · 最低档 ¥?

- **套餐与成本落点（共记录 0 档）**：18元/月（110GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 14:38:04 CST）。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [光年梯 完整深度评测](/reviews/guangnianti/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

### 6. [小明Cloud](/reviews/xiaoming/)（收录品牌档案 · 开业资料 2024）

在「在 Shadowrocket 小火箭 环境下导入配置、协议解析稳定度与客户生态开放权重点审计」维度审视下，**小明Cloud** 的底层档案呈现如下结构化特征：接入模式：**支持第三方订阅导入（Clash / Shadowrocket）** · 核心协议：**VLESS** · 实证截屏：**0 张** · 最低档 ¥5

- **套餐与成本落点（共记录 5 档）**：月付-600G（¥5/月付，600GB）；月付-1500G（¥7.9/月付，1500GB）；月付-3000G（¥16/月付，3000GB）；365天-600G（¥20/年付，600GB）。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 hong-kong、taiwan、japan、singapore、united-states；实证状态方面仅存 2026-10-19 非晚高峰历史文字记录，缺原图截图。
- **关键风险与短板提示**：虽档案明确记载支持第三方开源软件，仍请务必确认您运行 **Shadowrocket 小火箭** 设备的客户端已升至最新 Mihomo / sing-box 内核版本，防老软件丢弃 AnyTLS/VLESS 新节点。
- **本专题实操决策建议**：针对 Shadowrocket 小火箭 使用需求，查看 [小明Cloud 完整深度评测](/reviews/xiaoming/) 对照三网历史表现，首选通过低额单月套餐验证导入与日常切网是否无阻。

---

## 四、配套开源核心与「Shadowrocket 小火箭」适用热门套餐核算对比

### 1. [Shadowrocket](/clients/shadowrocket/)（支持系统：ios）

在「在「Shadowrocket 小火箭」环境中实战性能最佳的六款工具细节比较」部署场景里，**Shadowrocket** 基于 **专有轻量核心** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：付费应用（约 $2.99 美区），维护状态：持续更新）。Shadowrocket 基于 **专有轻量核心** 引擎打造（适配 ios，渠道：App Store / 付费应用（约 $2.99 美区）），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **Shadowrocket 小火箭** 中当前状态：实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。

### 2. [Stash](/clients/stash/)（支持系统：ios / macos）

在「在「Shadowrocket 小火箭」环境中实战性能最佳的六款工具细节比较」部署场景里，**Stash** 基于 **兼容 Clash 规则** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：付费应用，维护状态：持续更新）。Stash 基于 **兼容 Clash 规则** 引擎打造（适配 ios、macos，渠道：App Store / 付费应用），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **Shadowrocket 小火箭** 中当前状态：具体售价以 App Store 地区为准。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：具体售价以 App Store 地区为准。

### 3. [Quantumult X](/clients/quantumult-x/)（支持系统：ios）

在「在「Shadowrocket 小火箭」环境中实战性能最佳的六款工具细节比较」部署场景里，**Quantumult X** 基于 **专有规则核心** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks，官方授权渠道为 App Store（价格与授权：付费应用，维护状态：持续更新）。Quantumult X 基于 **专有规则核心** 引擎打造（适配 ios，渠道：App Store / 付费应用），支持 VLESS、Trojan、Shadowsocks 协议家族。在 **Shadowrocket 小火箭** 中当前状态：具体售价以 App Store 地区为准。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：具体售价以 App Store 地区为准。

### 4. [Surge 5 / Surge Mac](/clients/surge/)（支持系统：ios / macos）

在「在「Shadowrocket 小火箭」环境中实战性能最佳的六款工具细节比较」部署场景里，**Surge 5 / Surge Mac** 基于 **专有高阶核心** 内核，协议支持覆盖 Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store / 官网（价格与授权：含应用内购买 / 授权制，维护状态：持续更新）。Surge 5 / Surge Mac 基于 **专有高阶核心** 引擎打造（适配 ios、macos，渠道：App Store / 官网 / 含应用内购买 / 授权制），支持 Trojan、Shadowsocks、Hysteria 2 协议家族。在 **Shadowrocket 小火箭** 中当前状态：专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。——请搭配严格分流白名单规避本地流量绕路损耗。

- **安全风险提示**：专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。

### 5. [Streisand](/clients/streisand/)（支持系统：ios）

在「在「Shadowrocket 小火箭」环境中实战性能最佳的六款工具细节比较」部署场景里，**Streisand** 基于 **Xray / sing-box** 内核，协议支持覆盖 VLESS、Trojan、Shadowsocks、Hysteria 2，官方授权渠道为 App Store（价格与授权：免费/商店规则为准，维护状态：正常维护）。Streisand 基于 **Xray / sing-box** 引擎打造（适配 ios，渠道：App Store / 免费/商店规则为准），支持 VLESS、Trojan、Shadowsocks、Hysteria 2 协议家族。在 **Shadowrocket 小火箭** 中当前状态：正常维护——请搭配严格分流白名单规避本地流量绕路损耗。

### 1. [光速云](/reviews/guangsuyun/) — 光速云·极速版

围绕「面向 Shadowrocket 小火箭 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥25**（计费周期：月付），流量规格为 **168GB（每月重置）**，单位流量参考成本为 **¥0.149/GB**。实付 ¥25/月付（提供 168GB，约 ¥0.149/GB）。搭配 **Shadowrocket 小火箭** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 光速云 设备同时在线台数上限及客户端导出规范。

### 2. [光速云](/reviews/guangsuyun/) — 光速云·流光版

围绕「面向 Shadowrocket 小火箭 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥34**（计费周期：月付），流量规格为 **268GB（每月重置）**，单位流量参考成本为 **¥0.127/GB**。实付 ¥34/月付（提供 268GB，约 ¥0.127/GB）。搭配 **Shadowrocket 小火箭** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 光速云 设备同时在线台数上限及客户端导出规范。

### 3. [光速云](/reviews/guangsuyun/) — 光速云·轻量版

围绕「面向 Shadowrocket 小火箭 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥99**（计费周期：年付），流量规格为 **69GB（每月重置）**，单位流量参考成本为 **¥0.120/GB**。实付 ¥99/年付（提供 69GB，约 ¥0.120/GB）。搭配 **Shadowrocket 小火箭** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 光速云 设备同时在线台数上限及客户端导出规范。

### 4. [小明Cloud](/reviews/xiaoming/) — 月付-600G

围绕「面向 Shadowrocket 小火箭 核心使用者选配的高适配代表性月付/年付/备线包成本测算」财务视角核算，该方案实付 **¥5**（计费周期：月付），流量规格为 **600GB（每月重置）**，单位流量参考成本为 **¥0.008/GB**。实付 ¥5/月付（提供 600GB，约 ¥0.008/GB）。搭配 **Shadowrocket 小火箭** 主力开源或官方端运行规则分流，可避免国内更新流白白损耗配额；请注意 小明Cloud 设备同时在线台数上限及客户端导出规范。

---

## 五、「Shadowrocket 小火箭」跨地区节点分流策略与协议传输适配指南

无论是居家固定宽带还是外地出差热点环境，在 **Shadowrocket 小火箭** 上配合现代分流引擎（Rule Mode）按业务流向指派出口地区，才能充分发挥多协议专线实力：

### 1. [香港](/regions/hong-kong/)（Hong Kong · 东亚）

在「面向 Shadowrocket 小火箭 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，香港 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **Shadowrocket 小火箭** 分流策略中，建议把 香港 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×20）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×15）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×15）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（22ms / 529Mbps）、暮光加速（26ms / 509Mbps）、飞猫云（21ms / 526Mbps）、微风网络（25ms / 546Mbps）。
- **地理标识与节点物理归属界定**：节点显示「香港」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 2. [新加坡](/regions/singapore/)（Singapore · 东南亚）

在「面向 Shadowrocket 小火箭 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，新加坡 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **Shadowrocket 小火箭** 分流策略中，建议把 新加坡 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（46ms / 387Mbps）、暮光加速（43ms / 419Mbps）、飞猫云（45ms / 413Mbps）、微风网络（43ms / 384Mbps）。
- **地理标识与节点物理归属界定**：节点显示「新加坡」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 3. [日本](/regions/japan/)（Japan · 东亚）

在「面向 Shadowrocket 小火箭 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，日本 在站内共有 **17 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **Shadowrocket 小火箭** 分流策略中，建议把 日本 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（57ms / 135Mbps）、暮光加速（53ms / 150Mbps）、飞猫云（54ms / 138Mbps）、微风网络（54ms / 131Mbps）。
- **地理标识与节点物理归属界定**：节点显示「日本」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 4. [美国](/regions/united-states/)（United States · 美洲）

在「面向 Shadowrocket 小火箭 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，美国 在站内共有 **18 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **Shadowrocket 小火箭** 分流策略中，建议把 美国 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 18 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)、[灵动云](/reviews/lingdongyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（143ms / 18Mbps）、暮光加速（160ms / 19Mbps）、飞猫云（178ms / 14Mbps）、微风网络（167ms / 17Mbps）。
- **地理标识与节点物理归属界定**：节点显示「美国」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 5. [马来西亚](/regions/malaysia/)（Malaysia · 东南亚）

在「面向 Shadowrocket 小火箭 用户的五大主流跨境目标节点池调优及规则分流写法指引」研究框架下，马来西亚 在站内共有 **2 家品牌实录**（光速云历史非高峰参照：undefinedms / undefinedMbps）。在 **Shadowrocket 小火箭** 分流策略中，建议把 马来西亚 作为独立命名策略组管理：例如日常高频网页和影音交给香港/日本组，Google Gemini / ChatGPT 定向指派新加坡/马来西亚组，严禁所有业务共用自动切跳节点导致风控报错。

- **资料记载覆盖品牌（共 2 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×2）、[快狸](/reviews/kuaili/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：暂无 2026-10-19 逐地区历史文本对比样本。
- **地理标识与节点物理归属界定**：节点显示「马来西亚」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 六、Shadowrocket 小火箭 六项日常排障与隐私安全核验终极检查表
1. **彻底清退古董级停更软件防止节点漏显**：如果更新了支持 VLESS Reality 或 AnyTLS（如光速云 61–70 号电信专用组）的最新机场订阅后，Shadowrocket 小火箭 里完全不显现部分节点行，第一时间核查当前底层核心是否已更新至活跃维护分支，立即远离早已停更的 2023 年旧内核包。
2. **严格遵守“系统代理 vs TUN/增强模式”最小权限原则**：仅使用浏览器冲浪时无需强开全盘虚拟网卡接管；只有终端 CLI（如 git / curl / Codex）或大屏直连软件走不到代理端口时，才在 **Shadowrocket 小火箭** 内开启标准虚拟网卡服务接管流量。
3. **启用可信境外暗号加密 DoH/Fake-IP 防止本地 DNS 解析泄露**：在 Shadowrocket 小火箭 分流规则下确保 <code>GEOSITE:cn</code> 与内网段 <code>192.168.0.0/16</code> 精准直连，同时海外域走干净境外解析防送中与地区误判。
4. **绝对只从官方开源 Release 或正版海外商店下载并核对校验码**：牢记 NekoBox 等谷歌商店第三方同名包安全警示与盗版苹果企业签锁机教训，绝不安装任意陌生下载站提供的一键修改端。
5. **在 Shadowrocket 小火箭 上妥善配置多协议冗余并正确对比电信/联通/移动适配度**：根据站内 2026-08-19 跨三网 2Gbps 与 9Gbps 全量实测截图反馈，同一家机场在不同宽带环境下的首选连接节点池与协议往往各不相同——在 **Shadowrocket 小火箭** 中，电信宽带使用者务必确认核心版本足以顺畅解析并优先试连包含抗干扰填充特性的 **AnyTLS（如光速云 61–70 电信组）** 或标准 **Trojan/VLESS+TLS**；北方联通用户则应当将 **新加坡与日本集群** 放在香港前顺位并关闭频繁无意义全节点心跳探测；中国移动用户重点留意规避激进 UDP 发包（如 Hysteria 2 易触发晚间部分城市 QoS 屏蔽）而坚守标准 TLS 加密隧道。
6. **围绕 Shadowrocket 小火箭 构建“日常周期主力 + 一次性不限时备线”的双订阅容灾防线**：在 **Shadowrocket 小火箭** 策略组界面内，绝对不应把全副身家押宝于单一机场服务器组。按现代跨境网络运维最佳实践，应以支持通用导出（如光速云、极连云、大佬云等明确开放档案）的月付/年付方案担任日常 99% 负载主力，同时加购一单价格低廉、无到期时间限制的一次性流量池（如 **光速云 147 致敬斯诺克 247GB** 或 **二猫云 ¥99/100GB**）单独配置入 Shadowrocket 小火箭 的 <code>Fallback</code> 故障保底通道（设定合理超时 2500ms 触发切线）。这样一来即便遇到主线突发海缆割接或机场面板域名短暂维护，您的 **Shadowrocket 小火箭** 客户端依然可在几秒内平稳接管全部海外学习、AI 对话与跨国远程协同会议，无需人为慌乱干预。此外如需要长期保留自建分流策略避免每次机场自动刷新覆盖配置，记得充分利用现代引擎内置的扩展覆写规则（Merge YAML）或 iCloud/WebDAV 配置同步机制，保证在更换新设备时一键完美还原全部 Shadowrocket 小火箭 调优成果。

### 七、Shadowrocket 小火箭 上车验收三步真机实测规范与流量周期防护守则
1. **初次导入配置后切忌盲目跑百线程全局全速下载消耗掉配额**：拿到一份新机场并在 **Shadowrocket 小火箭** 启用后，先用单日低消耗动作（开浏览器、测试 ChatGPT 与 Gemini 在新加坡/马来节点的响应、拖动 1080P/4K YouTube 进度条五分钟观察缓冲表现）检验该线路与自己所在地电信/移动/联通家宽是否吻合；一切满意后再开正常日程负载，绝不因为测试兴起把 100GB 月度包在第一天刷空。
2. **定期核对规则模式与国内直连分流避免网银/社交软件受累变卡**：很多用户把国内购物 App、银行网盾、微信语音视频卡顿怪罪给网速慢，实际上九成源自在 **Shadowrocket 小火箭** 意外点了全局代理或者未能正确导入最新大陆白名单规则集；每半个月确认一遍远程策略组规则列表保持最新更新状态，确保国内流量零延迟原地直出、仅高价值境外请求踏上专用链路。
3. **养成独立账号体系隔离高风险测试节点的好习惯**：若通过 **Shadowrocket 小火箭** 访问跨境电商后台、重要商业邮箱或付费 AI Plus 账号，请务必为其指定单一稳定、不来回跨洲自动跳转的固定分组，并搭配可信的加密 DNS 防泄漏设置，从源头彻底降低跨区风控与频繁验证码弹窗打扰，令日常科研、职场协作与家庭观影获得长久平稳可靠的体验支撑。同时当 **Shadowrocket 小火箭** 面对操作系统大版本系统升级、路由器固件替换或新购电子产品迁移时，提前保存在密码管理器里的标准订阅原始链接与防失联导航地址将成为最得力的效率抓手——无需重新折腾全套教程即能于数分钟内平稳复原全天候高速网络访问底座。另外养成定期查看 **Shadowrocket 小火箭** 社区发布公告与机场O 客户端知识库更新的良好习惯，也能第一时间跟进上游协议安全性修补动态与多地区路由策略变化，始终站在稳定与透明合规的网络实践最前沿。同时面向同时拥有多台跨系统设备的消费者，建议在配置 **Shadowrocket 小火箭** 时就同步建立起一套“本地配置文件定期备份 + 防失联官网最新发布页书签 + 独立不限时备线账户”三位一体保底体系：一旦主力电脑或手机遇到意外系统崩溃、软件更新报错或者主用线路夜间突发海缆维护，您也能在一两分钟内无痛恢复全部代理能力与规则策略，绝不让日常研发代码拉取、AI 对话与重要在线会议因为工具环节链条断档而受任何实质影响。

---

## 常见问题解答（FAQ）

<details class="orbit-faq-item" open>
<summary>刚在美区花 $2.99 买好正版 Shadowrocket 打开却是全英文或者一片空白节点，该怎么接入机场？</summary>
<div class="orbit-faq-ans">

小火箭本身是一个“空壳网络传输软件”（类似刚买回来空空如也的路由器），不包含任何内置免费节点！您需要去已完成购买且明确支持小火箭导入的机场官网（如光速云、大佬云、极连云等），点“一键导入 Shadowrocket”按钮，或点右上角 `+` -> 类型选 <code>Subscribe</code> 把订阅链接粘贴进去保存刷新即可！

</div>
</details>

<details class="orbit-faq-item">
<summary>为什么我在小火箭点订阅更新老转圈转不出节点，提示超时或 SSL Handshake Error？</summary>
<div class="orbit-faq-ans">

极常见的两个原由：一是国内网络环境中途拦截了机场默认的原生订阅域名，先打开机场防失联备用页面换个新订阅域名试试；二是你当前手机刚好连在别的旧失效 VPN 里造成自我回环，先把右上角大开关拨关掉直连网刷新一次往往即可通畅。

</div>
</details>

<details class="orbit-faq-item">
<summary>我买的机场套餐写了有 70 多个节点甚至包含 AnyTLS 节点，为什么我的老版本小火箭更新完订阅缺了几个节点？</summary>
<div class="orbit-faq-ans">

立刻切回当初买下小火箭的海外 App Store 账号 -> 点右上角头像查看可用更新列表，将 Shadowrocket 升级到当年最新版本号（持续更新的最新版已原生支持 AnyTLS 与 VLESS Reality 等前沿协议；几年前古董版才会漏掉新型协议行）。

</div>
</details>

<details class="orbit-faq-item">
<summary>开启小火箭连接成功后，在手机上看本地国内 App（网易云、抖音、国内视频）还是觉得特别慢或者打不开怎么办？</summary>
<div class="orbit-faq-ans">

99% 是你在主页把「全局路由」不小心点成了 `代理`！把它切换回 `配置（Config）`，并去顶部「配置」标签下点击「恢复默认配置」或者下载一份包含 <code>CN DIRECT</code> 规则的本地/远程分流配置文件启用即可解决。

</div>
</details>

<details class="orbit-faq-item">
<summary>小火箭在 iPhone 上能按国家分开自动分流吗（比如看 YouTube 走香港 20 节点、用 Gemini 自动拐去新加坡 10 节点）？</summary>
<div class="orbit-faq-ans">

完全可以！借助小火箭强大的策略组功能（在「配置 -> 规则配置编辑」中添加不同策略组，如把 <code>google-gemini</code> 组指定去新加坡节点、其余常规代理指向香港），一劳永逸全自动分流不切换开关。

</div>
</details>

<details class="orbit-faq-item">
<summary>买了美区小火箭以后能在同一账号下的 Apple TV 4K 电视盒子上免费直接用吗？</summary>
<div class="orbit-faq-ans">

Shadowrocket 支持 Apple TV (tvOS)，使用当初购买的同一个海外 Apple ID 登录 Apple TV App Store 即可下载（具体付费版本同步规则以商店实时页面展示为准），配合 iCloud 同步手机规则瞬间打通家庭客厅 4K 大屏网络体验。

</div>
</details>

---

> **客户端安全与合规核验声明（Shadowrocket 小火箭）**：本站仅整理 GitHub 官方开源项目仓库与 Apple App Store 等正规官方渠道资料，**绝不提供来源不明的安装包、第三方修改版及企业签名破解软件**。如对 **NekoBox（官方警告切勿下载 Google Play 第三方同名包）** 或 **Mihomo Party（维护状态需单独关注）** 存在风险疑虑，请先查阅 [风险情报观察](/observatory/risk-intel/) 与 [34 品牌兼容总库](/clients/)。
