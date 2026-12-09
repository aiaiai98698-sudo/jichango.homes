# 上线前 SEO 基础设施审计基线与消缺对照报告

- **目标正式域名**：`https://jichango.homes`
- **构建产物来源**：`docs/.vitepress/dist/`（`352` 个静态 HTML，`351` 个可索引页面）
- **当前阶段定位**：本地全量开发与预发布验证（`stage: local-pass`，尚未公开正式部署上线）

## 一、初始化诊断基线发现与已执行修复项

在执行《上线前搜索引擎 SEO 基础设施初始化 V5.0》全站路由图谱检测时，核查出此前已具备 `351` 个页面 SEO Head、Canonical、JSON-LD、Robots、Sitemap、RSS 与 Apache/Cloudflare 配置，但仍存在以下 **1 项上线前图谱阻塞与 1 项脚本加固点**：

1. **全站内链图谱中曾检出 30 个孤立子页面（入链为 0）+ 1 个正文仅限页脚入口的页面（`/sitemap/`）**：
   - 原因：`recommend/`（13 个子页）、`pricing/`（9 个子页）、`routes/`（6 个子页）、`regions/selection-guide/` 与 `observatory/reports/` 虽然构建生成了万字/深度 HTML 并写入 Sitemap，但各一级支柱页顶部导航卡尚未全部挂载直达 `<a href>`，导致从首页 BFS 不可达。
   - 动作：已在各对应一级支柱页（`recommend`、`regions`、`routes`、`pricing`、`observatory`）及首页 `<main>` 补全全部子专题显式静态链接；当前不可达页面数：**0**，全站孤立页：**0**，正文孤立页：**0**（可索引页面共 **351** 个）。
2. **Head 唯一性、Robots、Sitemap、Schema 与多引擎外链合规校准**：
   - 确认全站所有页面 `<head>` 唯一存在 `1 <title>`、`1 <meta name="description">`、`1 <link rel="canonical">`、`1 <meta name="robots">`（异常数：`0`）。
   - `scripts/indexnow.mjs` 升级支持 `--verify-key`、`--changed-only` 状态追踪、域名主机校验与分批速率控制（保持 `--dry-run` 安全默认）。
