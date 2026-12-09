# 关键词内耗治理报告（Cannibalization Report）

- **检查结果**：0 组高风险站内互抢。
- **合并规则**：
  - 「机场推荐」「梯子推荐」「好用的机场」全部收敛至规范页 `/recommend/`。
  - 「便宜机场」「一元机场研究」收敛至 `/recommend/cheap/`，由 `/pricing/low-budget/` 侧重价格数据库计算表形成意图互补。
  - 「香港机场」类民航歧义词全站限定「香港代理节点」，主归属 `/regions/hong-kong/`，对比词归属 `/compare/regions/`。
  - 每个品牌严格划分 3 个不重叠意图路由：档案概览 `/brands/<slug>/`、深度评测 `/reviews/<slug>/`、商业转达 `/offers/<slug>/`（外加光速云与 Roxi 的独立套餐页 `/pricing/<slug>/`）。
