# CONTENT-STANDARD.md｜机场O 原创内容、GEO/AEO 与中文排版规范

1. **Answer-First（先结论后展开）结构**：每篇知识、评测、地区与线路专题开篇提供直接答案卡（明确主体、具体数字、单位、数据日期与适用条件），随后展开概念定义、数据表格、条件限制、对比分析、相关实体内链、数据源与逐字同步 FAQ。
2. **中文 Markdown 排版卫生**：
   - 严禁裸 URL 紧邻中文标点（如 `https://example.com。`），必须写为 `[链接文字](https://...)`。
   - 普通外部链接统一 `rel="noopener noreferrer"`；商业推广链接强制 `target="_blank" rel="nofollow sponsored noopener"` 并配商业披露提示。
   - 严禁出现未解析的 `**` 字符（注意中文标点与 `**` 边界）。
   - 同一页面内严禁出现重复的 `<h2>` 标题文本。
3. **日期与状态中文化**：
   - 所有界面及正文元信息日期统一 `YYYY-MM-DD`（禁止输出 `T00:00:00.000Z`）。
   - 所有页面徽标及状态标签一律使用规范中文，禁止向读者泄露内部英文枚举词。
4. **Schema 语义与 FAQ 零错位**：
   - 按页面意图区分 `CollectionPage`、`WebApplication`、`WebPage`、`TechArticle`、`Article`、`Dataset`、`ItemList`、`BreadcrumbList`，严禁虚构 `Review` 或 `AggregateRating`。
   - 含 `FAQPage` 结构化数据的页面，JSON-LD 中的 `name`（问题）必须与页面可见 `<h3>` 文本逐字一致。
5. **严禁注水与模板换词**：每篇文章聚焦独立搜索意图与证据边界，信息不足的品牌不硬凑字数，如实列出待核实清单。
