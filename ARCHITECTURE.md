# ARCHITECTURE.md｜机场O VitePress 工程架构

## 一、技术栈选型
- **框架**：VitePress 1.6.x（SSG 静态站点生成）
- **前端**：Vue 3 + TypeScript（严格模式）
- **内容系统**：Markdown + 数据驱动型组件
- **全文搜索**：Pagefind Extended 中文分词（构建后自动生成 `pagefind/`）+ 前端实体直达索引
- **图像处理**：`sharp`（24 张原始实测图无裁切转为优化 WebP，保留真实宽高与 SHA-256 追溯）
- **部署目标**：Cloudflare Pages（`docs/public/_headers`）+ Apache 静态部署（`deployment/apache/`）双轨兼容
- **索引开关**：`data/site-config.json` 中配置 `indexable: true`（`404.html` 固定 `noindex,nofollow`）

## 二、目录结构
```text
├── data/                    # 唯一真实结构化数据底座（JSON）
├── deployment/apache/       # Apache VirtualHost、.htaccess 与部署指南
├── docs/                    # VitePress 站点源码与全量 Markdown 内容矩阵
│   ├── .vitepress/          # VitePress 配置、O-Orbit 主题、TS 类型与 Vue 组件
│   ├── public/              # 静态公开资产（brand/、diagrams/、og/、evidence/、_headers）
│   ├── recommend/           # 机场推荐（一级专题 + 20 个二级专题）
│   ├── regions/             # 全球节点 O-Atlas（一级专题 + 24 个地区专题）
│   ├── reviews/             # 品牌深度评测（34 家独立深度评测）
│   ├── routes/              # 网络线路研究 O-Route（一级专题 + 26 个技术专题）
│   ├── pricing/             # 套餐价格数据库（一级专题 + 周期分类 + 品牌价格）
│   ├── scenarios/           # 网络场景 O-Matrix（一级专题 + 21 个场景专题）
│   ├── clients/             # 六大平台与 24 款客户端百科
│   ├── observatory/         # O-Scope 网络观察与历史性能
│   ├── brands/              # 34 家机场品牌档案库
│   ├── compare/             # 品牌与地区横向比较
│   ├── knowledge/           # 首批 60 篇原创网络知识矩阵
│   ├── tools/               # O-Compare 12 个消费决策工具
│   ├── offers/              # 机场转达与商业介绍页
│   ├── help/                # 故障排查帮助
│   └── ...                  # facts/、evidence/、intel/、methodology/、about/ 等可信度中心
├── reference/               # 内部归档原始文本（不参与构建输出）
├── research/                # SEO/GEO/AEO 关键词与实体治理台账（不参与构建输出）
├── scripts/                 # 证据转换、解析、postbuild（sitemap/robots/rss/pagefind）与审计脚本
└── tests/                   # Vitest 消费工具单元测试
```
