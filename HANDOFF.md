# HANDOFF.md｜机场O 运维与部署交接文档

- **项目仓库**：`jichango.homes`（`Node.js >= 20`）
- **正式域名**：`https://jichango.homes`
- **构建产物目录**：`docs/.vitepress/dist/`

## 一、常用运维与校验命令

```bash
npm install             # 安装依赖
npm run dev             # 启动本地开发调试服务器
npm run build           # VitePress SSG 构建 + Sitemap/Robots/RSS/_headers + Pagefind 中文索引
npm run preview         # 启动本地静态产物预览（默认端口 4173）
npm run verify          # 执行全套 11 项自动化校验与 Playwright 5 视口验收
npm run indexnow        # IndexNow 预检（默认 --dry-run，不会主动推送）
```

## 二、双端部署配置状态

1. **Cloudflare Pages**（开箱即用）：
   - Build command：`npm run build`
   - Build output directory：`docs/.vitepress/dist`
   - Env：`NODE_VERSION=22`
   - 安全与缓存响应头由 `docs/public/_headers` 自动部署（严禁添加 `X-Robots-Tag: noindex`）。
2. **Apache 静态部署**（配置已就绪，等待用户授权上线）：
   - 配置文件位于 `deployment/apache/jichango.homes.conf`、`deployment/apache/.htaccess` 与 `deployment/apache/DEPLOY.md`。
   - **重要提示**：当前仅完成本地静态构建与全项验收，**未经用户明确授权，未执行任何远程部署或搜索引擎主动提交**。

## 三、站长验证与数据更新指引

- 如需输出站长验证 Meta 标签，请在构建环境变量中设置 `SITE_VERIFY_GOOGLE`、`SITE_VERIFY_BING`、`SITE_VERIFY_BAIDU`、`SITE_VERIFY_SHENMA`（未设置时不生成占位标签）。
- 后续更新品牌价格或新增实测截图时，请同步维护 `data/*.json` 与 `data/evidence.json` 后重新运行 `npm run build && npm run verify`。
