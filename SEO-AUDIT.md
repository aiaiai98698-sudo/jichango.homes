# SEO-AUDIT.md｜机场O (`jichango.homes`) 技术 SEO、GEO 与 AEO 验收报告

- **审计日期**：2026-12-09
- **规范域名**：`https://jichango.homes`
- **收录开关**：`indexable: true`（由 `data/site-config.json` 动态控制）

## 一、全站索引与抓取基础设施

| 检查项 | 实际状态 | 验证结果 |
|---|---|---|
| `robots.txt` | `Allow: /` + `Sitemap: https://jichango.homes/sitemap.xml` | 通过 |
| `docs/public/_headers` & `dist/_headers` | 安全头完整，0 个 `X-Robots-Tag: noindex` | 通过 |
| `sitemap.xml` | **351 个** 规范 URL，按页读取真实 `dateModified` 写入 `<lastmod>` | 通过 |
| `rss.xml` | RSS 2.0 有效，包含 **40 条** 核心评测与专题更新 | 通过 |
| `404.html` | 独立输出 `<meta name="robots" content="noindex,nofollow">` | 通过 |
| 私有资料隔离 | `reference/`、`research/`、`scripts/`、内部 `.md` 台账 0 泄漏至 `dist/` | 通过 |

## 二、页面元信息、Schema 与排版卫生

- **页面总数**：**352 个** 静态 HTML（351 个可索引页面 + `404.html`）。
- **Title / Description / Canonical / H1**：351 个可索引页面全部具备唯一 `<title>`、唯一 `<meta name="description">`、规范 `<link rel="canonical">` 与唯一 `<h1>`。
- **JSON-LD 语义图谱**：全站注入 `@graph`（`Organization` `#organization`、`WebSite` `#website`、`BreadcrumbList` 与语义细分 `CollectionPage` / `WebApplication` / `TechArticle` / `Article` / `Dataset` / `WebPage`），**0 虚构 `AggregateRating`**。
- **`FAQPage` 逐字一致审计**：全站 `349` 个含 FAQ 页面已统一升级原生 `<details class="orbit-faq-item"><summary>` 语义结构，与 JSON-LD 问题文本 100% 逐字匹配（错位数 = **0**）。
- **图片/SVG 显式尺寸**：正文中全部 `<img>` 与 `<svg>` 均显式声明 `width` 与 `height`（缺失数 = **0**），24 张实测 WebP 优化至总计 `4.38MB`。
- **CJK Markdown 与链接卫生**：0 未解析 `**`、0 同页重复 `<h2>`、0 同构 H2 模板指纹（>=3 页）、0 偶发 Punycode 外链、0 裸 URL 紧贴中文标点、0 中文紧贴半角括号 `<title>`、0 原始 `T00:00:00.000Z`、0 未汉化英文状态枚举；30,777 条站内/外链 0 死链，推广链接 100% 携带 `rel="nofollow sponsored noopener"`，Telegram 全站外链 100% 携带 `nofollow`。
- **分级深度内容规模与防重复治理**：全站 **351/351 可索引页面均 >= 2,000 可见字符**（0 薄内容页），8 个一级核心专题 >=8,000 汉字、46 个核心二级专题 >=8,000 汉字、104 个其余二级专题 >=3,500 汉字，全部 34 家独立评测达标（光速云 >=12,000、Top 5 >=8,000、Roxi >=6,000、其余 27 家深度补齐），且任意同簇兄弟页面共享长段落数 `<= 2`（0 碰撞）。

## 三、Pagefind Extended 中文全文搜索验证（16 个必测词）

- **索引规模**：351 个索引页面、**88,090 个分词词条**（`zh-cn`）。
- **16 词实测命中数**：`光速云` (295)、`Roxi` (189)、`二猫云` (204)、`极连云` (144)、`香港节点` (205)、`日本节点` (180)、`新加坡节点` (196)、`马来西亚节点` (59)、`IEPL` (216)、`IPLC` (181)、`BGP` (116)、`住宅IP` (101)、`Clash Verge Rev` (206)、`Shadowrocket` (239)、`年付机场` (331)、`节点超时` (202)。
