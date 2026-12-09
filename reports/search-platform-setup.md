# 多搜索引擎平台接入验证与上线人工操作指引（https://jichango.homes）

> **声明**：当前网站处于本地预发布就绪阶段（未执行正式服务器上线），站点所有权验证、DNS 配置与搜索引擎平台提交均需要您在网站正式域名上线并返回正常 HTTP `200` 后按本清单操作。本站不包含任何虚构验证令牌或虚假收录结果。

## 一、多平台 Meta 环境变量无侵入接入能力（已预埋支持）

`docs/.vitepress/config.ts` 已支持通过环境变量按需注入官方所有权验证标签（未配置环境变量时不生成任何占位或空标签）：

| 搜索平台 | 环境变量名 | 自动注入到 `<head>` 的真实 HTML 标签 | 验证前提与平台能力注记 |
| :--- | :--- | :--- | :--- |
| **Google Search Console** | `SITE_VERIFY_GOOGLE` | `<meta name="google-site-verification" content="...">` | 适用于“网址前缀（`https://jichango.homes`）”方式验证；若选“网域（Domain）”则须配置 DNS TXT 记录 |
| **Bing Webmaster Tools** | `SITE_VERIFY_BING` | `<meta name="msvalidate.01" content="...">` | 亦支持上传 BingSiteAuth XML 至 `docs/public/` 或从已验证 Google GSC 一键导入 |
| **百度搜索资源平台** | `SITE_VERIFY_BAIDU` | `<meta name="baidu-site-verification" content="...">` | 须先行确保线上 Cloudflare/Apache 规则允许 `Baiduspider` 正常抓到 HTTP 200 与 HTML 文件 |
| **神马搜索站长平台** | `SITE_VERIFY_SHENMA` | `<meta name="shenma-site-verification" content="...">` | **仅在平台实际向当前账号提供该 Meta 字段时传入**；否则以平台现行文件/CNAME 验证方式为准 |

带验证标签构建命令示例（正式发布时填入真实 token 后执行）：
```bash
SITE_VERIFY_GOOGLE="实际令牌" SITE_VERIFY_BING="实际令牌" SITE_VERIFY_BAIDU="实际令牌" npm run build
```

## 二、IndexNow 协议准备与变更增量提交

1. 生成 32 位十六进制公开验证 Key（仅是 IndexNow 协议要求公开的域名归属校验文件，非私有登录凭证），并同时写入 `docs/public/<KEY>.txt`（文件内容仅一行纯文本 `<KEY>`）重新打包部署；
2. 确认 `https://jichango.homes/<KEY>.txt` 线上可直接返回 HTTP `200` 且内容一致；
3. 本地安全预演检查：
   ```bash
   npm run indexnow
   ```
4. 上线后确需触发仅变更页面推送时，按以下带 Key 校验模式执行：
   ```bash
   INDEXNOW_KEY="你的Key" npm run indexnow -- --submit --verify-key --changed-only
   ```

## 三、人工上线后平台提交检查清单（待办）

- [ ] **第 1 步（部署与 HTTPS）**：将 `docs/.vitepress/dist/` 同步至正式生产环境（Apache 或 Cloudflare Pages），验证 `http://` 与 `www.` 严格 `301` 跳至 `https://jichango.homes/`，验证 `/sitemap.xml`、`/robots.txt`、`/rss.xml` 与 `/non-existent-test-404` 分别返回真实 `200` 与 `404`。
- [ ] **第 2 步（Google Search Console）**：访问 https://search.google.com/search-console 添加 `https://jichango.homes` → 完成 DNS TXT 或 Meta 验证 → 提交 Sitemap `https://jichango.homes/sitemap.xml` → 使用网址检查抽查首页、`/reviews/guangsuyun/` 与 `/regions/hong-kong/`。
- [ ] **第 3 步（Bing Webmaster Tools）**：访问 https://www.bing.com/webmasters 导入或验证 `https://jichango.homes` → 提交 Sitemap `https://jichango.homes/sitemap.xml` → 可选启用 IndexNow 推送。
- [ ] **第 4 步（百度 / 神马 & UC 夸克）**：访问 https://ziyuan.baidu.com 与当前可用官方渠道验证站点权属并按账号权限提交 `sitemap.xml`；若平台仅提供手动配额推送，按真实配额提交重点支柱页，不将未验证成功视作已收录。
