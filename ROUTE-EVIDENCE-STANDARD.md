# ROUTE-EVIDENCE-STANDARD.md｜O-Route 网络线路与协议证据标准

1. **技术分层严禁混同**：
   - **传输线路层**：IEPL、IPLC、BGP 中转、普通公网中转、直连、企业级内网专线。
   - **路由与入口机制**：国内多线 BGP 入口、三网精品优化（如 Gomami、DMIT、NEBURST）、跨境专线传输、海外落地出口。
   - **代理协议层**：VLESS、Trojan、Shadowsocks、Hysteria 2、AnyTLS。
   - **客户端内核层**：Mihomo (Clash Meta)、sing-box、Xray-core。
   - **出口 IP 属性层**：原生 IP、住宅/家宽 ISP IP、机房/数据中心 IP、独享 IP、共享 IP。
2. **概念示意与真实拓扑边界**：
   - `/routes/` 与 `docs/public/diagrams/` 中的 8 张 SVG 原理图一律显式标注「技术原理示意，非特定品牌真实网络拓扑」。
   - 仅当存在对应品牌资料或实测截图（如光速云档案记载的 Gomami/DMIT/NEBURST 三网精品线路描述，或实测截图显示的 ASN 编号如 `HK-LSHIY-AS32167`、`US-KOMI-NET-AS401243`）时，引用并注明来源类型，不擅自推导未披露的物理跳数或运营商合作协议。
3. **禁止绝对化结论**：不得宣称“IEPL 一定比 BGP 快”或“IPLC 永不波动”，所有分析均基于物理链路特征与拥塞条件做条件化表述。
