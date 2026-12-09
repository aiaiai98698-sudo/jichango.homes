<div align="center">
  <br />
  <a href="https://jichango.homes">
    <img src="docs/public/brand/horizontal-logo.svg" alt="机场O JichangO Logo" width="240" height="48" />
  </a>
  <h1>机场O · JichangO</h1>
  <p><strong>Orbit of Connectivity · 探索连接的每一种可能</strong></p>
  <p>从全球节点、网络线路到品牌评测，发现更适合自己的网络服务。</p>
  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6-164C4A?style=flat-square" alt="VitePress 1.6" />
    <img src="https://img.shields.io/badge/Vue%203-TypeScript-0F766E?style=flat-square" alt="Vue 3 + TypeScript" />
    <img src="https://img.shields.io/badge/Pagefind-zh--cn-173A38?style=flat-square" alt="Pagefind Chinese Search" />
    <img src="https://img.shields.io/badge/Indexable-true-B08A42?style=flat-square" alt="Indexable: true" />
    <img src="https://img.shields.io/badge/HTML%20Pages-352%20(351%20Indexed)-164C4A?style=flat-square" alt="352 HTML Pages" />
    <img src="https://img.shields.io/badge/Orphan%20Pages-0-166534?style=flat-square" alt="0 Orphan Pages" />
    <img src="https://img.shields.io/badge/Verify%20Checks-12%20Passed-166534?style=flat-square" alt="12 Automated Checks Passed" />
  </p>
</div>

---

## 一、项目简介与独立定位

**[机场O（jichango.homes）](https://jichango.homes)** 是基于 `VitePress + Vue 3 + TypeScript + Pagefind` 构建的中文全球网络连接研究与机场消费决策门户，采用原创 **O-Orbit（环形科技编辑风）** 视觉体系（主色深海青 `#164C4A`、强调琥珀金 `#B08A42`、简白阅读底色 `#F8F9F6`）。

字母 **O** 代表四项核心产品理念：

- **Orbit（全球连接轨道）**：通过地区节点与线路关系理解跨境网络路径，而非仅比较宣传口号。
- **Overview（多维服务概览）**：将价格、周期、流量、设备限制与客户端兼容性统一至同一数据底座。
- **Observation（事实研究与网络观察）**：明确区分已验证历史截图、用户反馈记录、厂商标称规格与待核实字段。
- **Open（透明知识与检索）**：全部核心正文、数据表、FAQ 与来源披露均以静态 HTML 直出，支持 Pagefind 中文全文检索。

### 四大核心工程引擎

| 引擎 | 核心定位 | 关键能力 |
| :--- | :--- | :--- |
| **O-Atlas 全球节点图谱** | 地区覆盖与节点差异研究 | `22` 个地区实体、`612` 条品牌地区覆盖记录与交互式 SVG 地区概览（附完整无障碍表格替代） |
| **O-Route 网络线路研究** | 专线、路由与协议原理科普 | 覆盖 IEPL / IPLC / BGP / 中转 / 直连、`5` 种协议、`3` 种内核、`5` 类 IP 知识及 `8` 张原创 SVG 概念图 |
| **O-Scope 网络观察中心** | 历史性能资料与事实证据归档 | `24` 张原始测速/解锁 WebP 实证截图（含 SHA-256 与明确测试条件局限），零虚构实时监控曲线 |
| **O-Matrix & O-Compare** | 场景决策与消费计算工具 | `12` 项可交互工具：品牌横向比较、地区覆盖比较、预算折算、单位流量成本、流量倍率及带宽单位换算 |

---

## 二、已核实工程与数据规模

以下数据来自 [prelaunch-seo-validation.json](reports/prelaunch-seo-validation.json) 与各自动化审计脚本实测统计：

| 维度 | 核实规模 | 治理约束与事实说明 |
| :--- | ---: | :--- |
| **静态页面与索引** | `352` 页 | `351` 个可索引规范 URL 写入 `sitemap.xml`，`404.html` 保持 `noindex,nofollow`；RSS 含 `40` 条更新 |
| **机场品牌档案** | `34` 家 | 固定商业推荐排序（第 1 主推光速云 + `14` 家重点推荐 + `19` 家扩展收录，含 Roxi 第 `34` 家） |
| **结构化套餐库** | `232` 条 | 含 `231` 条原始含价记录与 `1` 条 Roxi 免费套餐；区分实付价格与年付折合月价，固定展示顺序不搞动态推荐 |
| **实测截图证据** | `24` 张 | 全部本地 WebP 归档，附图片尺寸、SHA-256 指纹与适用限制声明；禁止未实测品牌伪造测速结果 |
| **客户端与知识库** | `24` 款 / `60` 篇 | 客户端覆盖 Windows / macOS / Android / iOS / Linux / OpenWrt；知识库分节点、线路、IP/性能与消费四大主题 |
| **全站内链与深广度** | `30,840` 条 | 有效锚点 `0` 死链、`0` 空 `href`；全站/正文孤立页 **`= 0`**，首页 BFS 不可达页 **`= 0`**（最大点击深度 `<= 3`） |
| **商业外链合规** | `122` 条 | `100%` 标注 `rel="nofollow sponsored noopener"` 并配独立佣金披露与推广链接集中治理表 |
| **结构化 Schema 与 FAQ** | `349` 页 | 全库 `FAQPage` JSON-LD 与页面原生 `<details>`/`<h3>` 问答文本逐字一致，错位数为 `0` |

---

## 三、全站内容架构

| 一级导航 / 栏目 | 路径前缀 | 内容定位 |
| :--- | :--- | :--- |
| **机场推荐** | `/recommend/` | 综合选型指南、稳定/专线/高性价比/Clash 兼容等分栏与选型策略 |
| **全球节点** | `/regions/` | 香港、台湾、日本、新加坡、美国、马来西亚等 `22` 个地区及区域节点对比与 `34` 品牌覆盖矩阵 |
| **品牌评测** | `/reviews/` | `34` 家品牌独立深度评测（含光速云旗舰万字评测与 Roxi VIP/SVIP 专项研究） |
| **线路研究** | `/routes/` | IEPL、IPLC、BGP、中转直连、住宅/原生 IP 与主流协议内核技术专题 |
| **套餐价格** | `/pricing/` | 完整 `232` 档套餐检索、月付/季付/年付/一次性流量包榜单及单位流量成本对照 |
| **网络场景** | `/scenarios/` | AI 办公（ChatGPT / Claude / Gemini / Codex）、流媒体（Netflix / YouTube / Disney+ / TikTok）与多设备 |
| **客户端教程** | `/clients/` | `24` 款主流代理客户端安装、订阅导入、TUN 模式、分流及 DNS 排查指南 |
| **网络观察** | `/observatory/` | 历史性能报告、AI/流媒体可用性档案、实测证据中心与方法论说明 |
| **辅助决策中心** | `/brands/` `/compare/` `/tools/` `/knowledge/` `/help/` `/offers/` | 品牌大全、O-Compare 比较工具、计算器、百科矩阵、故障排查、机场转达与 HTML 网站地图 (`/sitemap/`) |

---

## 四、仓库目录结构

```text
.
├── data/                     # 统一 JSON 数据底座（品牌、套餐、地区、线路、协议、客户端、证据、外链）
├── deployment/apache/        # Apache VirtualHost、.htaccess（含 301/404 与安全规则）及部署说明
├── docs/
│   ├── .vitepress/           # VitePress 配置（动态 canonical / SEO Head / JSON-LD @graph）与 O-Orbit 主题组件
│   ├── public/               # 静态品牌 SVG、技术原理图、OG 图、压缩 WebP 证据图与 Cloudflare _headers
│   └── */                    # 352 个源 Markdown 页面（推荐、节点、评测、线路、价格、场景、客户端、观察、可信度中心）
├── reference/                # 原始文本资料与清单（仅本地治理参考，不进入 dist 静态产物）
├── reports/                  # 上线前 SEO 基础设施验收快照、全站 URL 清单、内容深度审计及接入指引
├── research/                 # SEO / GEO / AEO 关键词矩阵、实体关系与内链治理台账
├── scripts/                  # 证据处理、深度页面生成、postbuild（Sitemap/Robots/RSS/Pagefind）、IndexNow 与审计套件
├── tests/                    # Vitest 消费计算工具边界单元测试
├── package.json              # 构建、预演与 12 项自动化验证入口
└── tsconfig.json             # TypeScript 编译校验配置
```

---

## 五、本地开发与 12 项全量验证

环境要求：**`Node.js >= 20`**（推荐 `Node 22`）及 `npm`。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 生产构建（SSG 构建 + Sitemap/Robots/RSS/_headers 后处理 + Pagefind 中文索引）
npm run build

# 4. 启动本地构建产物预览
npm run preview
```

### 全站自动化验收命令（`npm run verify`）

项目内置完整的 **12 项连环门禁测试**，任何数据失真、内链断档或页面溢出都会直接阻断：

```bash
npm run verify
```

涵盖校验步骤：
1. `npm run typecheck` — TypeScript 严格类型校验（`tsc --noEmit`）
2. `npm run audit:data` — `34` 品牌、`15` 推荐序、`232` 套餐及光速云/Roxi 核心规则校验
3. `npm run audit:regions` — `22` 地区实体、`612` 覆盖格与非虚构数量校验
4. `npm run audit:routes` — 线路、协议、内核、IP 类型、客户端与 SVG 概念图校验
5. `npm run audit:evidence` — 本地 `24` 张 WebP 实证尺寸、SHA-256 哈希与限制字段核验
6. `npm run audit:content` — 全站 `352` 页正文深度、同构 H2 模板去重、路径泄露与中文 Markdown 规范校验
7. `npm run audit:seo` — `<head>` 唯一标签、`robots.txt`、`sitemap.xml` 与 `FAQPage` 逐字一致性校验
8. `npm run audit:links` — 全站 `30,840` 条链接死链排查与推广外链 `rel` 属性合规校验
9. `npm run audit:search` — Pagefind 中文分词检索抽样校验（`16` 组核心词全量命中）
10. `npm run test` — Vitest 消费计算工具（预算、单位流量成本、倍率、单位换算及非法输入）单元测试
11. `npm run audit:browser` — Playwright 多路由 × 多视口（桌面及移动端）控制台报错、横向溢出、图片加载及交互验收
12. `npm run audit:prelaunch` — 全站静态产物点击深度（`<= 3`）、孤立页排查及生成 `reports/` 预发布审计交付文件

### IndexNow 安全预演工具

默认仅执行本地 `--dry-run`，绝不擅自向外推送请求：

```bash
npm run indexnow
```

---

## 六、部署与搜索引擎接入说明

> **当前项目阶段**：已完成本地全量构建与预发布验证（`stage: local-pass`），处于 **`awaiting-deployment`** 状态（未正式上线，未配置线上验证令牌）。

### 1. Cloudflare Pages 部署默认配置

- **Build command**：`npm run build`
- **Build output directory**：`docs/.vitepress/dist`
- **Environment variable**：`NODE_VERSION=22`
- **缓存与安全头**：由 [docs/public/_headers](docs/public/_headers) 自动提供（含安全响应头、`/robots.txt` 300s 缓存、`/sitemap.xml` 与 `/rss.xml` 零缓存及 `/assets/*` 不可变长缓存，且不包含 `X-Robots-Tag: noindex`）。

### 2. Apache 静态部署

完整 `VirtualHost` 配置、`http -> https` 与 `www -> 裸域` 301 重定向规则及真实 `404` 响应配置详见 [deployment/apache/DEPLOY.md](deployment/apache/DEPLOY.md)。

### 3. 多搜索引擎平台验证（上线后按需配置）

[docs/.vitepress/config.ts](docs/.vitepress/config.ts) 预留了零占位符环境变量验证钩子（未配置时不渲染空标签）：

| 平台 | 环境变量名 | 注入标签 |
| :--- | :--- | :--- |
| **Google Search Console** | `SITE_VERIFY_GOOGLE` | `<meta name="google-site-verification" content="...">` |
| **Bing Webmaster Tools** | `SITE_VERIFY_BING` | `<meta name="msvalidate.01" content="...">` |
| **百度搜索资源平台** | `SITE_VERIFY_BAIDU` | `<meta name="baidu-site-verification" content="...">` |
| **神马搜索站长平台** | `SITE_VERIFY_SHENMA` | `<meta name="shenma-site-verification" content="...">`（仅在平台实际提供 Meta 验证时使用） |

正式上线后完整核查清单与平台提交指引请参阅 [reports/search-platform-setup.md](reports/search-platform-setup.md) 及 [reports/prelaunch-final-report.md](reports/prelaunch-final-report.md)。

---

## 七、联系与披露

- **站点主域**：[https://jichango.homes](https://jichango.homes)
- **编辑反馈与联系（Telegram）**：[@XXFF555333](https://t.me/XXFF555333)
- **商业披露与编辑原则**：商业推荐排序与客观性能、价格分析相互独立；站点内容与数据来源边界详参 [about](docs/about/index.md)、[editorial-policy](docs/editorial-policy/index.md) 与 [disclosure](docs/disclosure/index.md)。
