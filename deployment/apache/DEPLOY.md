# 机场O (`jichango.homes`) 双端部署指南

> 生产构建产物目录：`docs/.vitepress/dist/`（需要 `Node.js >= 20`）。未经用户明确授权，本地构建后请勿擅自推送或上线至正式服务器。

## 一、Cloudflare Pages 部署配置
- **Build command**: `npm run build`
- **Build output directory**: `docs/.vitepress/dist`
- **Environment variable**: `NODE_VERSION=22`
- 安全与缓存响应头由 `docs/public/_headers` 自动随产物部署，严禁设置 `X-Robots-Tag: noindex`。

## 二、Apache 静态部署与备份回滚
1. 将 `docs/.vitepress/dist/` 全量同步至目标服务器 Web 根目录（例如 `/var/www/jichango.homes/dist/`）。
2. 复制 `deployment/apache/.htaccess` 至 Web 根目录并载入 `deployment/apache/jichango.homes.conf` 虚拟主机配置。
3. 确认已启用 Apache 模块：`mod_rewrite`、`mod_ssl`、`mod_headers`、`mod_deflate`、`mod_mime`。
4. **发布备份与回滚**：每次覆盖发布前保留上一版本目录快照（如 `dist.prev`）；若验收异常，重命名回滚 `dist.prev -> dist` 并执行 `apachectl graceful`。
5. **验收重点**：
   - `/sitemap.xml`、`/robots.txt`、`/rss.xml` 与 `/pagefind/pagefind.js` 均返回 HTTP 200。
   - 不存在的路径（如 `/non-existent-test`）必须返回真实 HTTP `404`（禁止重写为首页 `200`）。

## 三、搜索引擎站长验证钩子
构建阶段可通过环境变量零占位符注入验证 Meta 标签（未配置时不生成任何空标签）：
- `SITE_VERIFY_GOOGLE`
- `SITE_VERIFY_BING`
- `SITE_VERIFY_BAIDU`
- `SITE_VERIFY_SHENMA`
- IndexNow 默认安全测试命令：`npm run indexnow`（`--dry-run`）。
