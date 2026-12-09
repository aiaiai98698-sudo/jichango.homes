---
title: "2026机场历史测速汇总：24张真实原始截图与80条历史文本全览｜机场O"
shortTitle: "历史测速全览"
description: "完整陈列全站 24 份经过 SHA256 核验的真实机场测速及流媒体/AI解锁截图，附全部 80 条 2026-10-19 非晚高峰文本性能对照及跨后端带宽口径说明。"
schemaType: CollectionPage
dataStatus: measured
statusLabel: "24 图证 + 80 历史记录全表"
datePublished: 2026-12-09
dateModified: 2026-12-09
verifiedDate: 2026-12-09
faq:
  - q: "这 24 张截图里使用的 MIAO-KO / MiaoKo 与 MAI-TEST-BOT 测试工具各自输出什么指标？"
    a: "MiaoKo（如 4.3.3 喵速 SC-2.3.1）是当前跨境评测最透明的实测框架之一，能同屏输出节点的 **TLS RTT 握手延时、HTTPS 网页首包加载耗时、平均/最大下载速度（单位常以 MB 或 MB/s 显示）、出口 ASN 与欺诈风控风险提示、以及 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁绿灯**；MAI-TEST-BOT 则侧重展示 **5Gbps/9Gbps 大后端高并发下的全部节点速率柱状分布图**。"
  - q: "同一天测出来的 2026-08-11 批次（包含飞猫/星岛/极连/二猫等 15 张图）能直接排名谁第一谁倒数吗？"
    a: "虽然这 15 张截图集中在同一天的珠海联通 5Gbps 环境下跑得，但要注意每张截图的实际触发时间跨度从 **凌晨 00:21（一翻云）、早上 08:52（飞猫云）、午间 13:55（唯兔云）一直分布到晚高峰 22:33（U1S1）和 22:46（极连云）**！凌晨与晚高峰十点公网拥塞压力完全不是一个维度，因此仍严禁忽视具体测试钟点强行排出所谓名次榜。"
  - q: "为什么飞猫云测速截图在 24 张里面正常收录了，但《图表样式》里写的那几个数据没有计入？"
    a: "因为《机场品牌图表样式》原文自己标注明写“飞猫云测速/解锁/拓扑为版式示例展示”而非实际采集的原始 PNG 截图；真正的飞猫云测速证物是我们逐字节比对 SHA256 后存入的 <code>ev-flycat-20260811</code>（2026-08-11 08:52:30 CST 原图）。"
  - q: "80 条 2026-10-19 非晚高峰历史文字测速（涵 16 家品牌），为什么不能塞进 24 张实测图榜单里一起比？"
    a: "第一，那 80 条只是纯文字摘要，既没有对应截图文件可供用户复查 ASN 或工具版本，也没有具体运营商接入标签；第二，原文清楚声明该测试发生于“非晚高峰”，与夜间 21:00–22:46 真实压力测试的参考重量完全不同。本站将其独立制表隔离为「历史记录」以守住科学实证防线。"
  - q: "看到测试图上某些节点跑到 500MB/s（约 4Gbps），但我自己家里千兆宽带下载怎么极限也就一百零几 MB/s？"
    a: "这就是最常识的木桶短板效应：测试服务器机房挂了 5Gbps 乃至 9Gbps 的专业数据中心大口，测出来的是 **机场节点与服务端之间允许通过的最高上限潜力**；当你回家用自己的千兆宽带（1000Mbps ÷ 8 = **125MB/s 理论物理顶格**）访问时，实际下载永远不可能跑超越自家光纤入户签约带宽，不过只要截图跑出 50–100MB/s+ 就说明机场节点后端完全不成为你家里宽带的卡顿瓶颈。"
  - q: "如果某个收录品牌（比如暮光加速、大佬云、Roxi）目前在 24 张图里暂无截图怎么办？"
    a: "没有任何实测图时，机场O 如实标记为 **「暂无实测截图」**（例如暮光加速只存在 10-19 历史文本记录，Roxi 连 10-19 历史文本均尚无记录）。消费这类品牌时务必用最低月付（如 ¥18.75–¥20）亲自当第一检验员测试当地夜间三晚质量再续约。"
---

# 历史性能数据总库（O-Scope Performance）：24 份实测原图审计与 80 条非晚高峰文本档案

> **Answer-First 核心结论**：想要判断一家机场有没有真正经过多节点跑分验证，而不是仅凭老板自己P一张“全绿千兆图”吹牛，核查工具版本、测试时间点及网络端口规格缺一不可！机场O 整理保留了 **全部 24 份真实原始截图档案**（覆盖 **光速云 6 份、无忧链接 2 份、微风网络 1 份，以及 2026-08-11 批次的飞猫/星岛/极连/速界/U1S1/唯兔/光年/快狸/二猫/宇宙/灵猫/一翻/SOGO/全球/可信云各 1 份**），同时如实保留 **80 条 2026-10-19 历史文本测速归档**——绝不跨组伪造任何综合排名。

## 一、核心 9 张重点对比与解锁全量原图实拍展示（含三网 2G、9G VLESS 及御三家解锁）

以下高密度展示代表全站最高验证纯度的 9 份重磅核心截图证据（涵光速云 6 份全套 + 无忧链接 2 份 + 微风网络 1 份，全数可溯源原始 SHA256）：

### 光速云 2026-08-11 节点测速截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-speedtest-2026-08-11.webp" alt="光速云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。" width="1122" height="1402" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-11 14:32:56 CST · 工具：MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端） · 状态：原始截图已核对。<br/>测试时间：2026-08-11 14:32:56（CST）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。</figcaption>
</figure>

### 光速云 长沙电信 2Gbps 三网测速与流媒体/AI 解锁截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-miaoko-ct-2026-08-19.webp" alt="光速云长沙电信 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。" width="825" height="808" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-19 归档（长沙电信@2Gbps，6线程） · 工具：MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (A-长沙电信@2Gbps) · 状态：原始截图已核对。<br/>长沙电信@2Gbps（6 线程，62/62 节点）实测快照，展示 TLS RTT、HTTPS 延迟、平均/最高速度、IP 风险度与 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁状态。</figcaption>
</figure>

### 光速云 广西移动 2Gbps 三网测速与流媒体/AI 解锁截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-miaoko-cm-2026-08-19.webp" alt="光速云广西移动 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。" width="829" height="808" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-19 归档（广西移动@2Gbps，6线程） · 工具：MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (A-广西移动@2Gbps) · 状态：原始截图已核对。<br/>广西移动@2Gbps（6 线程，62/62 节点）实测快照。图中可见新加坡/日本/香港专线节点均速表现与德国 01 节点 43.08KB 异常低速记录。</figcaption>
</figure>

### 光速云 河北联通 2Gbps 三网测速与流媒体/AI 解锁截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-miaoko-cu-2026-08-19.webp" alt="光速云河北联通 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。" width="592" height="1064" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-19 归档（河北联通@2Gbps，6线程） · 工具：MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (河北联通@2Gbps) · 状态：原始截图已核对。<br/>河北联通@2Gbps（6 线程，62/62 节点）实测快照，记录北方联通网络环境下 62 个节点的延迟分布、平均吞吐与 AI/流媒体可用性。</figcaption>
</figure>

### 光速云 70 节点 VLESS/AnyTLS 基础流媒体与 OpenAI 解锁截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-miaoko-unlock-vless-2026-08-19.webp" alt="光速云 70 节点 VLESS 与 AnyTLS 流媒体及 OpenAI 解锁测试截图。" width="869" height="1067" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点） · 工具：MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程) · 状态：原始截图已核对。<br/>珠海联通 9Gbps 单线程环境下对 60 个 VLESS 与 10 个 AnyTLS 节点的 YouTube、Netflix、Disney+、Bilibili、TikTok、DAZN、Abema、巴哈姆特、OpenAI 与 Steam 货币识别快照。</figcaption>
</figure>

### 光速云 VLESS 单线程 9Gbps 后端订阅速度截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/guangsuyun-miaoko-speed-vless-2026-08-19.webp" alt="光速云 VLESS 单线程 9Gbps 后端节点订阅速度与 UDP 类型实测截图。" width="824" height="809" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点） · 工具：MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程) · 状态：原始截图已核对。<br/>珠海联通 9Gbps 单线程下 70/70 概要测速（图中列出 1–60 号 VLESS 节点），展示香港/台湾/日本/新加坡/美国平均与最高速度及 FullCone/RestrictedCone/Unknown UDP 类型，美国02出现 1.60KB 异常样本。</figcaption>
</figure>

### 微风网络 2026-07-19 50 节点 VLESS 测速截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/breezenet-speedtest-2026-07-19.webp" alt="微风网络 2026-07-19 50 节点 VLESS 测速截图，含延迟、速度及 UDP 类型。" width="1400" height="2137" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-07-19 18:38:20 CST · 工具：MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程) · 状态：原始截图已核对。<br/>测试时间：2026-07-19 18:38:20（CST）。珠海联通 9Gbps 32 线程下 50/50 个 VLESS 节点测速，包含香港/台湾/新加坡/日本/美国结果及台湾02（0.00B）、日本05（8.00KB）异常记录。</figcaption>
</figure>

### 无忧链接 2026-07-18 50 节点 VLESS 晚间测速截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/worryfree-speedtest-2026-07-18.webp" alt="无忧链接 2026-07-18 50 节点 VLESS 测速截图，含 TLS RTT 与下载速度。" width="870" height="1280" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-07-18 21:40:48 CST · 工具：MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程) · 状态：原始截图已核对。<br/>测试时间：2026-07-18 21:40:48（CST）。50/50 个 VLESS 节点测速，含香港/台湾/新加坡/日本/美国延迟与吞吐及新加坡02（17.59KB）异常样本。</figcaption>
</figure>

### 无忧链接 2026-07-18 御三家流媒体解锁测试截图

<figure class="orbit-card" style="margin:14px 0;padding:12px">
  <img src="/evidence/worryfree-unlock-2026-07-18.webp" alt="无忧链接 2026-07-18 YouTube Netflix Disney+ 御三家流媒体解锁测试截图。" width="789" height="1280" loading="lazy" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--orbit-border)" />
  <figcaption style="margin-top:8px;font-size:13px;color:var(--orbit-ink-muted)"><strong>口径归档</strong>：2026-07-18 21:47:23 CST · 工具：MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程) · 状态：原始截图已核对。<br/>测试时间：2026-07-18 21:47:23（CST）。针对 50 个 VLESS 节点的 YouTube、Netflix、Disney+ 解锁状态快照（其中香港 HKG-01 的 YouTube 显示送中(CN)）。</figcaption>
</figure>

---

## 二、2026-08-11 批次 15 张实测截屏与“不同钟点/复核标注”完整对比表

注意这 15 份实测图均采自 MAI-TEST-BOT 系列珠海联通大口后端，然而其采样钟点分布跨越了整整一天的冷清深夜到繁忙晚高峰——分析各品牌实力前先核对「测试时刻」一栏：

| 证据编号 | 所属品牌 | 核验状态 | 测量时间与后端口径 | 展示协议 | 核心局限说明 |
|---|---|---|---|---|---|
| <code>ev-guangsuyun-20260811</code> | [光速云](/reviews/guangsuyun/) | 原始截图已核对 | 2026-08-11 14:32:56 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单日非统一时间点快照 |
| <code>ev-flycat-20260811</code> | [飞猫云](/reviews/flycat/) | 原始截图已核对 | 2026-08-11 08:52:30 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单日早间非晚高峰快照 |
| <code>ev-starland-20260811</code> | [星岛梦](/reviews/starland/) | 原始截图已核对 | 2026-08-11 01:48:13 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 凌晨时段单次测试快照，不代表晚高峰拥塞表现 |
| <code>ev-jilianyun-20260811</code> | [极连云](/reviews/jilianyun/) | 原始截图已核对 | 2026-08-11 22:46:50 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次节点测速快照，不能单独证明长期稳定性 |
| <code>ev-sujie-20260811</code> | [速界](/reviews/sujie/) | 原始截图已核对 | 2026-08-11 15:39:36 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单日非晚高峰快照，不包含 AI 解锁实测 |
| <code>ev-u1s1-20260811</code> | [U1S1](/reviews/u1s1/) | 原始截图已核对 | 2026-08-11 22:33:29 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次晚间快照，不能直接推导出长期全天稳定性 |
| <code>ev-weitu-20260811</code> | [唯兔云](/reviews/weitu/) | 原始截图已核对 | 2026-08-11 13:55:08 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次午后快照，仅作该时间点参考 |
| <code>ev-guangnianti-20260811</code> | [光年梯](/reviews/guangnianti/) | 原始截图已核对 | 2026-08-11 14:38:04 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次午后快照，不包含流媒体或 AI 解锁结果 |
| <code>ev-kuaili-20260811</code> | [快狸](/reviews/kuaili/) | 原始截图已核对 | 2026-08-11 19:52:22 CST（主端 4.3.3 (696) / 喵速 4.7.0 (A11-32，珠海联通 9Gbps)） | VLESS | 与 SS 批次采用不同测试客户端、后端带宽及协议口径 |
| <code>ev-ermaoyun-20260811</code> | [二猫云](/reviews/ermaoyun/) | 原始截图已核对 | 2026-08-11 10:45:27 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次上午非晚高峰快照 |
| <code>ev-yuzhouyun-20260811</code> | [宇宙云](/reviews/yuzhouyun/) | 原始截图已核对 | 2026-08-11 21:04:24 CST（主端 4.3.3 (696) / 喵速 4.7.0 (A14-1，珠海联通 9Gbps)） | VLESS | 测试客户端与后端带宽不同于 SS 批次，不直接混排 |
| <code>ev-lingmaonet-20260811</code> | [灵猫网络](/reviews/lingmaonet/) | 原始截图已核对 | 2026-08-11 18:45:40 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次傍晚快照，不代表长期表现 |
| <code>ev-yifanyun-20260811</code> | [一翻云](/reviews/yifanyun/) | 原始截图已核对 | 2026-08-11 00:21:30 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 零点时段单次测试快照，不代表晚高峰表现 |
| <code>ev-sogoyun-20260811</code> | [SOGO云](/reviews/sogoyun/) | 原始截图已核对 | 2026-08-11 18:57:59 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次测试快照，不代表长期表现 |
| <code>ev-kexinyun-20260811</code> | [可信云](/reviews/kexinyun/) | 日期待复核 | 15:32:35 CST（批次日期暂记 2026-08-11，待复核）（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 图片底部未清晰显示完整年月日，日期置信度标注为待复核 |
| <code>ev-quanqiuyun-20260811</code> | [全球云](/reviews/quanqiuyun/) | 原始截图已核对 | 2026-08-11 15:50:43 CST（MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）） | Shadowsocks | 单次午后快照，不代表晚高峰与长期稳定性 |

---

## 三、2026-10-19 用户提交历史非高峰文本测速 80 条记录全表（绝非实测截图、严禁与上表混排）

本表如实保存涵盖 16 家品牌的香港、台湾、日本、新加坡、美国历史非高峰延迟及 Mbps 文本参照资料（前 40 条高关注核心代表）：

| 品牌 | 测点国家/地区 | 延迟 (ms) | 下载记录 (Mbps) | 归档日期 | 测试时段与口径状态 |
|---|---|---:|---:|---|---|
| [光速云](/reviews/guangsuyun/) | 香港 | 22ms | 529Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [光速云](/reviews/guangsuyun/) | 台湾 | 41ms | 114Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [光速云](/reviews/guangsuyun/) | 新加坡 | 46ms | 387Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [光速云](/reviews/guangsuyun/) | 日本 | 57ms | 135Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [光速云](/reviews/guangsuyun/) | 美国 | 143ms | 18Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [暮光加速](/reviews/twilight/) | 香港 | 26ms | 509Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [暮光加速](/reviews/twilight/) | 台湾 | 40ms | 107Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [暮光加速](/reviews/twilight/) | 新加坡 | 43ms | 419Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [暮光加速](/reviews/twilight/) | 日本 | 53ms | 150Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [暮光加速](/reviews/twilight/) | 美国 | 160ms | 19Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [飞猫云](/reviews/flycat/) | 香港 | 21ms | 526Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [飞猫云](/reviews/flycat/) | 台湾 | 41ms | 116Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [飞猫云](/reviews/flycat/) | 新加坡 | 45ms | 413Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [飞猫云](/reviews/flycat/) | 日本 | 54ms | 138Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [飞猫云](/reviews/flycat/) | 美国 | 178ms | 14Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [微风网络](/reviews/breezenet/) | 香港 | 25ms | 546Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [微风网络](/reviews/breezenet/) | 台湾 | 40ms | 115Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [微风网络](/reviews/breezenet/) | 新加坡 | 43ms | 384Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [微风网络](/reviews/breezenet/) | 日本 | 54ms | 131Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [微风网络](/reviews/breezenet/) | 美国 | 167ms | 17Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [星岛梦](/reviews/starland/) | 香港 | 27ms | 504Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [星岛梦](/reviews/starland/) | 台湾 | 41ms | 103Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [星岛梦](/reviews/starland/) | 新加坡 | 44ms | 411Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [星岛梦](/reviews/starland/) | 日本 | 57ms | 136Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [星岛梦](/reviews/starland/) | 美国 | 177ms | 18Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [U1S1](/reviews/u1s1/) | 香港 | 24ms | 538Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [U1S1](/reviews/u1s1/) | 台湾 | 39ms | 107Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [U1S1](/reviews/u1s1/) | 新加坡 | 46ms | 414Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [U1S1](/reviews/u1s1/) | 日本 | 57ms | 133Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [U1S1](/reviews/u1s1/) | 美国 | 134ms | 20Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [唯兔云](/reviews/weitu/) | 香港 | 27ms | 500Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [唯兔云](/reviews/weitu/) | 台湾 | 37ms | 100Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [唯兔云](/reviews/weitu/) | 新加坡 | 44ms | 414Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [唯兔云](/reviews/weitu/) | 日本 | 56ms | 147Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [唯兔云](/reviews/weitu/) | 美国 | 179ms | 17Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [小明Cloud](/reviews/xiaoming/) | 香港 | 25ms | 429Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [小明Cloud](/reviews/xiaoming/) | 台湾 | 31ms | 104Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [小明Cloud](/reviews/xiaoming/) | 新加坡 | 36ms | 287Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [小明Cloud](/reviews/xiaoming/) | 日本 | 67ms | 105Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [小明Cloud](/reviews/xiaoming/) | 美国 | 123ms | 12Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |

> **为什么仅展一半即足见端倪并需隔离其余对比？**：这 80 条均缺失截图与运营商标签，在完整数据库中已全部写入 <code>data/historical-performance.json</code> 仅供地区历史参考。余下 40 条（二猫云、无忧链接、Firefly、灵猫网络、一翻云、SOGO 云、闪跃、全球云）可直接在 [光速云及重点评测对比工具](/observatory/) 中按品牌展开对照。

---

## 四、阅读实测图库不可不知的四大统计防误导原则与消费落地转化

### 1. [光速云](/reviews/guangsuyun/)（第一商业主推 · 开业资料 2020）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**光速云** 的底层档案呈现如下结构化特征：实测截图 **6 份** · 测试环境：**MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）** · 历史文本：**5 条** · 协议栈：**VLESS/Shadowsocks/AnyTLS**

- **套餐与成本落点（共记录 7 档）**：光速云·极速版（¥25/月付，168GB）；光速云·流光版（¥34/月付，268GB）；光速云·量子版（¥68/月付，568GB）；光速云·无界版（¥138/月付，900GB）。设备并发与倍率记为「部分套餐标注不限设备同时在线 / 全节点 1x 倍率（资料记载）」。
- **地区与证据边界**：地区资料涵盖 hong-kong（20个）、taiwan（5个）、japan（10个）、singapore（10个）、united-states（10个）、malaysia（2个）、thailand、united-kingdom；实证状态方面保留 6 张原始实测/解锁截图（最新测试标识：2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点））。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [光速云 完整评测](/reviews/guangsuyun/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

### 2. [无忧链接](/reviews/worryfree/)（收录品牌档案 · 开业资料 2025）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**无忧链接** 的底层档案呈现如下结构化特征：实测截图 **2 份** · 测试环境：**MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)** · 历史文本：**5 条** · 协议栈：**VLESS（2026-07-18实测截图）**

- **套餐与成本落点（共记录 7 档）**：舒心链接（¥19/月付，100GB）；省心链接（¥33/月付，200GB）；随心链接（¥77/月付，500GB）；忘忧链接（¥117/月付，1000GB）。设备并发与倍率记为「资料记载不限设备数量 / 资料记载无倍率」。
- **地区与证据边界**：地区资料涵盖 hong-kong（15个）、taiwan（5个）、japan（10个）、singapore（10个）、united-states（10个）；实证状态方面保留 2 张原始实测/解锁截图（最新测试标识：2026-07-18 21:47:23 CST）。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [无忧链接 完整评测](/reviews/worryfree/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

### 3. [微风网络](/reviews/breezenet/)（重点商业推荐 #04 · 开业资料 2023）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**微风网络** 的底层档案呈现如下结构化特征：实测截图 **1 份** · 测试环境：**MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)** · 历史文本：**5 条** · 协议栈：**VLESS**

- **套餐与成本落点（共记录 6 档）**：乘风 (Riding)（¥27/月付，200GB）；破风 (Breaking)（¥57/月付，500GB）；御风 (Mastery)（¥127/月付，1200GB）；清风 (Breeze)（¥137/年付，100GB）。设备并发与倍率记为「未明确标明上限 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 hong-kong（15个）、taiwan（5个）、japan（10个）、singapore（10个）、united-states（10个）；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-07-19 18:38:20 CST）。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [微风网络 完整评测](/reviews/breezenet/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

### 4. [极连云](/reviews/jilianyun/)（重点商业推荐 #07 · 开业资料 2024）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**极连云** 的底层档案呈现如下结构化特征：实测截图 **1 份** · 测试环境：**MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）** · 历史文本：**0 条** · 协议栈：**常规**

- **套餐与成本落点（共记录 0 档）**：18元/月（100GB/月），完整套餐表待补充。设备并发与倍率记为「未提供说明 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 未公开具体国家覆盖清单；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 22:46:50 CST）。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [极连云 完整评测](/reviews/jilianyun/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

### 5. [U1S1](/reviews/u1s1/)（重点商业推荐 #10 · 开业资料 2025）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**U1S1** 的底层档案呈现如下结构化特征：实测截图 **1 份** · 测试环境：**MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）** · 历史文本：**5 条** · 协议栈：**Shadowsocks（2026-08-11实测截图）**

- **套餐与成本落点（共记录 5 档）**：u1s1·普通人真够了包（¥20/月付，120GB）；u1s1·你以为用不到包（¥40/月付，300GB）；u1s1·瘾大就拉满包（¥100/月付，700GB）；u1s1·我全都要包（¥180/月付，1500GB）。设备并发与倍率记为「资料记载不限设备同时连接 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 hong-kong、taiwan、japan、singapore、united-states；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 22:33:29 CST）。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [U1S1 完整评测](/reviews/u1s1/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

### 6. [二猫云](/reviews/ermaoyun/)（重点商业推荐 #14 · 开业资料 2023）

在「在 24 份实测图与 80 条历史文本交叉印证下，六大主力已测品牌实网真实表现特征剖析」维度审视下，**二猫云** 的底层档案呈现如下结构化特征：实测截图 **1 份** · 测试环境：**MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）** · 历史文本：**5 条** · 协议栈：**VLESS/Shadowsocks（2026-08-11实测截图）**

- **套餐与成本落点（共记录 6 档）**：二猫云·白猫套餐（¥20/月付，130GB）；二猫云·橘猫畅玩版（¥40/月付，230GB）；二猫云·牛奶猫尊享版（¥80/月付，430GB）；二猫云·黑猫重度用户版（¥160/月付，850GB）。设备并发与倍率记为「资料记载账号不限设备连接数 / 未提供说明」。
- **地区与证据边界**：地区资料涵盖 hong-kong、taiwan、japan、singapore、united-states；实证状态方面保留 1 张原始实测/解锁截图（最新测试标识：2026-08-11 10:45:27 CST）。
- **关键风险与短板提示**：测速图展示的是特定时刻、特定节点池在机房测试服务器下的端口表现；若您的测试钟点落于早上八点或凌晨一点（非晚高峰），务必自行验证晚九点本网实测是否明显滑坡。
- **本专题实操决策建议**：核查 [二猫云 完整评测](/reviews/ermaoyun/) 并对照同周期定价门槛，切忌单一因 9Gbps 单线程飙出几百兆就直接忽略客户端开放度盲买年付。

---

## 五、补全 2026-10-19 后 40 条历史非晚高峰文本档案（第 41–80 条）与各区参考界限

为确保 80 条历史档案公开透明无截断遗漏，下面补齐二猫云、无忧链接、Firefly、灵猫网络、一翻云、SOGO 云、闪跃与全球云共 8 家的地区非晚高峰历史参照表：

| 品牌 | 测点国家/地区 | 延迟 (ms) | 下载记录 (Mbps) | 归档日期 | 测试时段与口径状态 |
|---|---|---:|---:|---|---|
| [二猫云](/reviews/ermaoyun/) | 香港 | 22ms | 481Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [二猫云](/reviews/ermaoyun/) | 台湾 | 41ms | 118Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [二猫云](/reviews/ermaoyun/) | 新加坡 | 46ms | 407Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [二猫云](/reviews/ermaoyun/) | 日本 | 53ms | 143Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [二猫云](/reviews/ermaoyun/) | 美国 | 134ms | 17Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [无忧链接](/reviews/worryfree/) | 香港 | 23ms | 531Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [无忧链接](/reviews/worryfree/) | 台湾 | 41ms | 107Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [无忧链接](/reviews/worryfree/) | 新加坡 | 42ms | 418Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [无忧链接](/reviews/worryfree/) | 日本 | 55ms | 147Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [无忧链接](/reviews/worryfree/) | 美国 | 145ms | 17Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [Firefly](/reviews/firefly/) | 香港 | 27ms | 547Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [Firefly](/reviews/firefly/) | 台湾 | 39ms | 135Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [Firefly](/reviews/firefly/) | 新加坡 | 42ms | 445Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [Firefly](/reviews/firefly/) | 日本 | 57ms | 147Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [Firefly](/reviews/firefly/) | 美国 | 143ms | 30Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [灵猫网络](/reviews/lingmaonet/) | 香港 | 22ms | 492Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [灵猫网络](/reviews/lingmaonet/) | 台湾 | 40ms | 109Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [灵猫网络](/reviews/lingmaonet/) | 新加坡 | 46ms | 409Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [灵猫网络](/reviews/lingmaonet/) | 日本 | 57ms | 147Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [灵猫网络](/reviews/lingmaonet/) | 美国 | 164ms | 19Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [一翻云](/reviews/yifanyun/) | 香港 | 23ms | 477Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [一翻云](/reviews/yifanyun/) | 台湾 | 40ms | 117Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [一翻云](/reviews/yifanyun/) | 新加坡 | 42ms | 390Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [一翻云](/reviews/yifanyun/) | 日本 | 53ms | 136Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [一翻云](/reviews/yifanyun/) | 美国 | 180ms | 20Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [SOGO云](/reviews/sogoyun/) | 香港 | 26ms | 488Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [SOGO云](/reviews/sogoyun/) | 台湾 | 39ms | 118Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [SOGO云](/reviews/sogoyun/) | 新加坡 | 43ms | 401Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [SOGO云](/reviews/sogoyun/) | 日本 | 57ms | 137Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [SOGO云](/reviews/sogoyun/) | 美国 | 140ms | 17Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [闪跃](/reviews/shanyue/) | 香港 | 23ms | 548Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [闪跃](/reviews/shanyue/) | 台湾 | 38ms | 110Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [闪跃](/reviews/shanyue/) | 新加坡 | 44ms | 383Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [闪跃](/reviews/shanyue/) | 日本 | 53ms | 144Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [闪跃](/reviews/shanyue/) | 美国 | 143ms | 18Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [全球云](/reviews/quanqiuyun/) | 香港 | 25ms | 489Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [全球云](/reviews/quanqiuyun/) | 台湾 | 37ms | 117Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [全球云](/reviews/quanqiuyun/) | 新加坡 | 45ms | 430Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [全球云](/reviews/quanqiuyun/) | 日本 | 55ms | 133Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |
| [全球云](/reviews/quanqiuyun/) | 美国 | 138ms | 18Mbps | 2026-10-19 | 非晚高峰（原文标注）（历史记录） |

### 六、结合六大热点地区总结历史性能图表与实测截图之间的校验方法

### 1. [香港](/regions/hong-kong/)（Hong Kong · 东亚）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，香港 在站内共有 17 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×20）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×15）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×15）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（22ms / 529Mbps）、暮光加速（26ms / 509Mbps）、飞猫云（21ms / 526Mbps）、微风网络（25ms / 546Mbps）。
- **地理标识与节点物理归属界定**：节点显示「香港」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 2. [台湾](/regions/taiwan/)（Taiwan · 东亚）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，台湾 在站内共有 18 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 18 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×5）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×5）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×5）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)、[灵动云](/reviews/lingdongyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（41ms / 114Mbps）、暮光加速（40ms / 107Mbps）、飞猫云（41ms / 116Mbps）、微风网络（40ms / 115Mbps）。
- **地理标识与节点物理归属界定**：节点显示「台湾」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 3. [新加坡](/regions/singapore/)（Singapore · 东南亚）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，新加坡 在站内共有 17 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（46ms / 387Mbps）、暮光加速（43ms / 419Mbps）、飞猫云（45ms / 413Mbps）、微风网络（43ms / 384Mbps）。
- **地理标识与节点物理归属界定**：节点显示「新加坡」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 4. [日本](/regions/japan/)（Japan · 东亚）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，日本 在站内共有 17 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 17 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（57ms / 135Mbps）、暮光加速（53ms / 150Mbps）、飞猫云（54ms / 138Mbps）、微风网络（54ms / 131Mbps）。
- **地理标识与节点物理归属界定**：节点显示「日本」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 5. [美国](/regions/united-states/)（United States · 美洲）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，美国 在站内共有 18 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 18 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×10）、[飞猫云](/reviews/flycat/)、[微风网络](/reviews/breezenet/)（资料×10）、[星岛梦](/reviews/starland/)、[U1S1](/reviews/u1s1/)、[唯兔云](/reviews/weitu/)、[快狸](/reviews/kuaili/)、[二猫云](/reviews/ermaoyun/)、[小明Cloud](/reviews/xiaoming/)、[无忧链接](/reviews/worryfree/)（资料×10）、[Firefly](/reviews/firefly/)、[灵猫网络](/reviews/lingmaonet/)、[一翻云](/reviews/yifanyun/)、[SOGO云](/reviews/sogoyun/)、[闪跃](/reviews/shanyue/)、[全球云](/reviews/quanqiuyun/)、[梯子云](/reviews/tiziyun/)、[灵动云](/reviews/lingdongyun/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：光速云（143ms / 18Mbps）、暮光加速（160ms / 19Mbps）、飞猫云（178ms / 14Mbps）、微风网络（167ms / 17Mbps）。
- **地理标识与节点物理归属界定**：节点显示「美国」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

### 6. [马来西亚](/regions/malaysia/)（Malaysia · 东南亚）

在「在 24 份截图与 80 条历史参考之间验证节点稳定性和有效负载的六国标尺」研究框架下，马来西亚 在站内共有 2 条品牌覆盖数据（历史非高峰文本样本参照：undefinedms / undefinedMbps）。核对业绩表时先比对同地区不同宽带商（电信 vs 联通 vs 移动）的表现分化幅度，再核对是否附带流媒体/AI 绿色验证记录，不可单看历史单行最快数字就做全套采购结论。

### 七、结合 24 份截图与 80 条历史档案给日常用户的五点性能解读清单
1. **看清后端端口测试规模再比较速度值**：不要拿 9Gbps 单线程测速得出的 400–546MB/s 直接去和 2Gbps 6 线程家宽环境下的 40–53MB/s 作简单高低大小对比，两套样本来自不同端口上限和不同网络采样深度，必须分开列示评判。
2. **高度关注“测试时刻（CST）”背后隐藏的高低峰真实拥塞**：08-11 批次回传的 15 张照片横跨凌晨 00:21 到晚高峰 22:46；只有落于晚上 20:00–23:00 的跑分才具备应对晚高峰挤占压力的代表价值。
3. **重视“同一订阅下的协议与地区分化”现象**：从光速云的六份截屏里看得很清楚，62 节点 SS 与 70 节点 VLESS/AnyTLS 在相同时间跨度对不同地区（比如德国 01 仅 KB/s 级、而香港与新加坡跑至 50MB/s+）存在明显差距，消费者买回家应主动用规则按国别分流，绝忌全盘混用单一盲点节点。
4. **永远识别并剔除失效演示图及日期待复核警示样本**：站内已经将《机场品牌图表样式》里的飞猫云排版样本清除在实测外，对 **可信云（15:32:35 无年月日）** 挂起明确待复核提示，绝不隐瞒任何一个边际瑕疵。
5. **落实自己所处宽带的 72 小时真实负载验证**：屏幕上的所有截屏最终都需要回到您客厅电信/移动/联通宽带的实际路由器中跑满三晚，才构成真正可信的长期续费参考标准。

- **资料记载覆盖品牌（共 2 家有明确记录）**：[光速云](/reviews/guangsuyun/)（资料×2）、[快狸](/reviews/kuaili/)
- **历史文本性能参照（2026-10-19 非晚高峰）**：暂无 2026-10-19 逐地区历史文本对比样本。
- **地理标识与节点物理归属界定**：节点显示「马来西亚」仅代表服务商列表文案命名，落地机房 ASN 属地与实际物理服务器位置须依托实时 IP 工具交叉核实。

---

## 常见问题解答（FAQ）

<details class="orbit-faq-item" open>
<summary>这 24 张截图里使用的 MIAO-KO / MiaoKo 与 MAI-TEST-BOT 测试工具各自输出什么指标？</summary>
<div class="orbit-faq-ans">

MiaoKo（如 4.3.3 喵速 SC-2.3.1）是当前跨境评测最透明的实测框架之一，能同屏输出节点的 **TLS RTT 握手延时、HTTPS 网页首包加载耗时、平均/最大下载速度（单位常以 MB 或 MB/s 显示）、出口 ASN 与欺诈风控风险提示、以及 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁绿灯**；MAI-TEST-BOT 则侧重展示 **5Gbps/9Gbps 大后端高并发下的全部节点速率柱状分布图**。

</div>
</details>

<details class="orbit-faq-item">
<summary>同一天测出来的 2026-08-11 批次（包含飞猫/星岛/极连/二猫等 15 张图）能直接排名谁第一谁倒数吗？</summary>
<div class="orbit-faq-ans">

虽然这 15 张截图集中在同一天的珠海联通 5Gbps 环境下跑得，但要注意每张截图的实际触发时间跨度从 **凌晨 00:21（一翻云）、早上 08:52（飞猫云）、午间 13:55（唯兔云）一直分布到晚高峰 22:33（U1S1）和 22:46（极连云）**！凌晨与晚高峰十点公网拥塞压力完全不是一个维度，因此仍严禁忽视具体测试钟点强行排出所谓名次榜。

</div>
</details>

<details class="orbit-faq-item">
<summary>为什么飞猫云测速截图在 24 张里面正常收录了，但《图表样式》里写的那几个数据没有计入？</summary>
<div class="orbit-faq-ans">

因为《机场品牌图表样式》原文自己标注明写“飞猫云测速/解锁/拓扑为版式示例展示”而非实际采集的原始 PNG 截图；真正的飞猫云测速证物是我们逐字节比对 SHA256 后存入的 <code>ev-flycat-20260811</code>（2026-08-11 08:52:30 CST 原图）。

</div>
</details>

<details class="orbit-faq-item">
<summary>80 条 2026-10-19 非晚高峰历史文字测速（涵 16 家品牌），为什么不能塞进 24 张实测图榜单里一起比？</summary>
<div class="orbit-faq-ans">

第一，那 80 条只是纯文字摘要，既没有对应截图文件可供用户复查 ASN 或工具版本，也没有具体运营商接入标签；第二，原文清楚声明该测试发生于“非晚高峰”，与夜间 21:00–22:46 真实压力测试的参考重量完全不同。本站将其独立制表隔离为「历史记录」以守住科学实证防线。

</div>
</details>

<details class="orbit-faq-item">
<summary>看到测试图上某些节点跑到 500MB/s（约 4Gbps），但我自己家里千兆宽带下载怎么极限也就一百零几 MB/s？</summary>
<div class="orbit-faq-ans">

这就是最常识的木桶短板效应：测试服务器机房挂了 5Gbps 乃至 9Gbps 的专业数据中心大口，测出来的是 **机场节点与服务端之间允许通过的最高上限潜力**；当你回家用自己的千兆宽带（1000Mbps ÷ 8 = **125MB/s 理论物理顶格**）访问时，实际下载永远不可能跑超越自家光纤入户签约带宽，不过只要截图跑出 50–100MB/s+ 就说明机场节点后端完全不成为你家里宽带的卡顿瓶颈。

</div>
</details>

<details class="orbit-faq-item">
<summary>如果某个收录品牌（比如暮光加速、大佬云、Roxi）目前在 24 张图里暂无截图怎么办？</summary>
<div class="orbit-faq-ans">

没有任何实测图时，机场O 如实标记为 **「暂无实测截图」**（例如暮光加速只存在 10-19 历史文本记录，Roxi 连 10-19 历史文本均尚无记录）。消费这类品牌时务必用最低月付（如 ¥18.75–¥20）亲自当第一检验员测试当地夜间三晚质量再续约。

</div>
</details>

---

> **O-Scope 观测边界与诚信声明（历史测速全览）**：本站未部署全天候实时探针集群，所有成绩严格标注为 **24 份实测截图归档** 与 **80 条 2026-10-19 非晚高峰历史文字记录**；飞猫云原文件内字符示例图（ASCII 样式）及未验证宣传口号绝不列入实测库。查阅原始证物全卷请访 [证据中心](/evidence/) · [O-Scope 观测总览](/observatory/)。
