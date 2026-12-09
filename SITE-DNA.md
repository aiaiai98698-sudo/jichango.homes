# SITE-DNA.md｜机场O (`jichango.homes`) 原创 O-Orbit 品牌与视觉规范

- **正式域名**：`https://jichango.homes`
- **中文品牌**：机场O（字母 O 必须为大写英文字母，不得替换为数字 0 或汉字“欧”）
- **英文品牌**：JichangO
- **品牌概念**：Orbit of Connectivity（连接轨道）— Orbit / Overview / Observation / Open
- **品牌 Slogan**：探索连接的每一种可能。
- **副标题**：从全球节点、网络线路到品牌评测，发现更适合自己的网络服务。
- **独立定位**：全球网络连接研究、全球节点地区图谱（O-Atlas）、网络线路研究中心（O-Route）、网络观察（O-Scope）、场景关系矩阵（O-Matrix）与 34 品牌消费决策门户。

## 一、O-Orbit 色彩体系（Orbital Technology Editorial）

| CSS 变量 | Hex 色值 | 用途定位 |
|---|---|---|
| `--orbit-bg-page` | `#F8F9F6` | 全站简白阅读主背景 |
| `--orbit-bg-surface` | `#FFFFFF` | 卡片、数据表、正文容器背景 |
| `--orbit-primary` | `#164C4A` | 深海青：品牌标识、主导航、主要 CTA、重点研究区 |
| `--orbit-accent` | `#B08A42` | 琥珀金：轨道线条、连接节点、重点标注 |
| `--orbit-ink` | `#173A38` | 深墨青：主标题、高对比度正文 |
| `--orbit-mist` | `#E8EFEB` | 雾青灰：次级卡片、标签底色、表格斑马纹 |
| `--orbit-gold-tint` | `#EDE6D5` | 浅金背景：提醒卡、优惠码框、关键事实摘要 |
| `--orbit-muted` | `#647C75` | 辅助文字、元信息、图注 |
| `--orbit-border` | `#CCD9D3` | 细线条边框（1px 出版物网格感） |
| `--orbit-scope-bg` | `#152E30` | O-Scope 深色网络观察报告区专用背景 |

## 二、视觉与交互约束

- 全站保持简白阅读基调，仅 O-Scope 观察报告区使用 `#152E30` 深墨青报告风格。
- 严禁大面积霓虹、传统 VPN 广告海报、游戏 HUD、夸张发光及未授权的 3D WebGL 地球依赖。
- 全部交互动效（O 形轨道缓慢旋转、SVG 节点连线、卡片悬停、读取进度、抽屉对比）遵循 `@media (prefers-reduced-motion: reduce)`。
- 所有 `<img>` 和 `<svg>` 必须显式声明 `width` 与 `height` 属性，保障 `CLS = 0`。
- 所有面向用户的状态徽标与日期（`YYYY-MM-DD`）均完全中文化。
