# QA-REPORT.md｜机场O 全站质量保证与自动化测试报告

- **验收日期**：2026-12-09
- **运行环境**：`Node.js >= 20`（本地实测 v24.11.1 + VitePress v1.6.4 + Pagefind v1.6.0）

## 一、自动化验收总表（`npm run verify`）

| 检查脚本 | 覆盖范围 | 结果 |
|---|---|---|
| `npm run typecheck` | VitePress 配置、Vue 3 组件、TS 类型与计算器纯函数 | **通过（0 错误）** |
| `npm run audit:data` | 34 品牌、15 商业顺位、232 套餐、光速云 7 档、Roxi 新链接与 `leon` | **通过** |
| `npm run audit:regions` | 22 地区实体、612 覆盖单元格、0 虚构节点数 | **通过** |
| `npm run audit:routes` | 7 线路、5 协议、3 内核、5 IP 类型、24 客户端、8 张 SVG 原理图 | **通过** |
| `npm run audit:evidence` | 24 张 WebP 实测截图存在性、宽高、SHA-256、局限声明与可信云复核标志 | **通过** |
| `npm run audit:content` | 352 HTML 与全仓文件：0 本机路径、0 裸 URL 紧贴中文标点、0 `**`、0 重复 `<h2>`、0 原始 ISO、0 未汉化枚举、0 偶发 Punycode 外链；全站 351/351 可索引页面均 >=2000 非空白字符（0 薄内容）、0 同构 H2 指纹集群 (>=3 页)、8 一级支柱 >=8000 字、46 核心二级 >=8000 字、104 标准二级 >=3500 字、全部 34 家独立评测 >=2500 字（光速云 >=12000、Top5 >=8000、Roxi >=6000）、0 同簇兄弟重复段落 (>2) | **通过** |
| `npm run audit:seo` | 352 HTML、351 Sitemap URL、动态 `indexable=true`、349 个 FAQPage 全部使用原生 `<details class="orbit-faq-item">` 且 0 错位、0 中文紧贴半角括号 `<title>`、0 缺尺寸、0 隐私泄漏 | **通过** |
| `npm run audit:links` | 30,777 条链接全站扫描、0 死链、122 条推广外链 100% 携带 `rel="nofollow sponsored noopener"`、全站 354 处 Telegram 联络外链 100% 携带 `nofollow` | **通过** |
| `npm run audit:search` | Pagefind Extended 16 组核心中英文检索词实测（88,090 个分词词条） | **通过（16/16 命中）** |
| `npm test` | Vitest 单元测试（预算、单位流量、需求估算、倍率、带宽换算与异常边界） | **通过（7/7）** |
| `npm run audit:browser` | Playwright Chrome：16 核心页 + 5 视口（375/390/768/1280/1440）+ 全 8 项双栏 Mega-Menu 悬停边界校验 + 交互与真实 404 | **通过** |

## 二、开发期自检发现并已修复的问题

1. **裸 URL 紧贴中文标点**：修复 `facts/index.md` 与 `changelog/index.md` 中 3 处裸 URL 紧贴中文逗号/右括号问题，改为规范 Markdown 链接与行内代码。
2. **CJK 加粗边界未解析**：修复多处中文引号/括号紧贴 `**` 导致 CommonMark 未解析的问题（如 `about`、`recommend`、`routes`、`observatory/guangsuyun` 等）。
3. **未汉化内部枚举泄露**：清除可见正文中的英文状态枚举字符，统一为中文规范标签。
4. **图片缺失显式尺寸与断链排查**：为全部原理图与实测图补齐显式 `width`/`height`，并将 30,029 条锚点链接全部校验为 0 死链。
5. **桌面双栏 Mega-Menu 与万字深度分级达标**：升级桌面导航 8 项为 504px 双栏矩阵并对右侧菜单项施加 `.is-right` 对齐；在 `audit:content` 与 `audit:browser` 中写入全站 HTML `<main>` 分级汉字长度验收与同簇兄弟 `<p>` 去重校验（0 碰撞）。
6. **高级预防性 SEO & GEO 全站加固与表格/媒体优化**：升级剩余 27 家品牌深度评测（#07–#14 + #17 无忧链接 + 18 家对照/历史品牌）、60 篇 `knowledge/*`、E-E-A-T 可信度中心及 `/compare/` `/help/` `/brands/` `/offers/`，全站 `351/351` 内容页突破 2,000 字符门槛，全同 H2 模板指纹清零（0 组）、全站 349 页 FAQ 统一原生 `<details class="orbit-faq-item">` 语义化折叠结构、`docs/public/evidence/*.webp` 再压降至 `4.38MB`（降幅 25.1%，保持原像素尺寸与 SHA-256），并为宽数据表引入 `.vp-doc td:first-child` 移动端/1280px 响应式左列固定。

## 三、待人工核实项（诚实保留，不作虚假通过）

- **可信云截图日历日期**：`docs/public/evidence/kexinyun-speedtest-2026-08-11.webp` 底部仅完整显示 `15:32:35`，年月日按同批暂记 `2026-08-11`，已标注「日期待复核」。
- **19 家与部分品牌缺项**：如 Roxi 完整国家名单/客户端支持/48小时退款细则、快狸年付 30GB 重置周期、浪网入门流量与 4 家 2026-08-09 历史档案当前在售状态，均按「待核实/历史记录」如实披露。
- **实测现场性能**：受限于本地离线环境与未授权远程上线，LCP/INP/CLS 实测现场数据（CrUX）尚未采集，仅确认本地布局无水平溢出、无阻断图片及显式宽高保障。
