export interface NavChild {
  label: string;
  href: string;
  desc: string;
}

export interface NavItem {
  label: string;
  href: string;
  summary: string;
  viewAllLabel: string;
  children: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '机场推荐',
    href: '/recommend/',
    summary: '15家商业推荐顺位与多维客观选型矩阵，严格隔离推广与实测口径。',
    viewAllLabel: '进入综合机场推荐支柱页 →',
    children: [
      { label: '综合机场推荐', href: '/recommend/', desc: '15家商业推荐与四步决策法' },
      { label: '机场排行榜', href: '/recommend/ranking/', desc: '分栏对比榜与证据覆盖率' },
      { label: '稳定机场专题', href: '/recommend/stable/', desc: 'IEPL/IPLC专线与老牌运维' },
      { label: '性价比机场', href: '/recommend/value/', desc: '单GB成本与1x倍率筛选' },
      { label: '便宜与低预算', href: '/recommend/cheap/', desc: '5.6–8.25元/月折算及边界' },
      { label: 'IEPL/IPLC专线', href: '/recommend/iepl/', desc: '跨境专线品牌集中汇总' },
      { label: 'Clash 兼容机场', href: '/recommend/clash/', desc: '支持第三方通用订阅清单' },
      { label: '年付机场指南', href: '/recommend/yearly/', desc: '79–180元主流年付核对' },
      { label: '不限时一次性包', href: '/recommend/one-time/', desc: '按量储备与灾备方案' },
      { label: '老牌机场盘点', href: '/recommend/veteran/', desc: '2020–2023年运营档案' }
    ]
  },
  {
    label: '全球节点',
    href: '/regions/',
    summary: 'O-Atlas 全球节点图谱：22 个地区专题、物理延迟边界与 34 品牌覆盖矩阵。',
    viewAllLabel: '进入 O-Atlas 全球节点图谱 →',
    children: [
      { label: 'O-Atlas 节点总览', href: '/regions/', desc: '交互式地区图谱与覆盖查询' },
      { label: '香港代理节点', href: '/regions/hong-kong/', desc: '华南低延迟核心与AI限制' },
      { label: '日本代理节点', href: '/regions/japan/', desc: '东亚大容量枢纽与OpenAI解锁' },
      { label: '新加坡代理节点', href: '/regions/singapore/', desc: '东南亚核心与Gemini解锁分析' },
      { label: '台湾代理节点', href: '/regions/taiwan/', desc: '繁体流媒体与IP归属漂移' },
      { label: '美国代理节点', href: '/regions/united-states/', desc: '跨太平洋延迟与美区生态' },
      { label: '韩国代理节点', href: '/regions/south-korea/', desc: '北方联通/电信邻近路径' },
      { label: '马来西亚节点', href: '/regions/malaysia/', desc: '光速云/快狸覆盖与低风控' },
      { label: '机场节点怎么选', href: '/regions/selection-guide/', desc: '办公/AI/流媒体分流优先序' },
      { label: '34 品牌覆盖矩阵', href: '/regions/coverage-matrix/', desc: '全库覆盖与未知状态明细' }
    ]
  },
  {
    label: '品牌评测',
    href: '/reviews/',
    summary: '34 家品牌深度档案：区分实测截图、历史记录与未核实字段，零虚构评分。',
    viewAllLabel: '查看全部 34 家深度评测 →',
    children: [
      { label: '光速云旗舰深评', href: '/reviews/guangsuyun/', desc: '第一主推 · 万字全析与6张截图' },
      { label: 'Roxi 专项深评', href: '/reviews/roxi/', desc: 'VIP/SVIP/免费档与邀请码leon' },
      { label: '暮光加速评测', href: '/reviews/twilight/', desc: 'BGP智能调度与全平台多端' },
      { label: '飞猫云评测', href: '/reviews/flycat/', desc: '专属端免配订阅与08-11截图' },
      { label: '微风网络评测', href: '/reviews/breezenet/', desc: 'IEPL+VLESS与50节点实测图' },
      { label: '大佬云评测', href: '/reviews/dalaoyun/', desc: '5.6元折算档同质化横比' },
      { label: '星岛梦评测', href: '/reviews/starland/', desc: '2020老牌与1倍不限设备' },
      { label: '极连云 / 光年梯', href: '/reviews/jilianyun/', desc: '18元月付入门同档对比' },
      { label: '34 家机场大全', href: '/brands/', desc: '按线路/协议/状态筛选全库' },
      { label: '品牌横向比较中心', href: '/compare/', desc: '光速云vs暮光/飞猫/Roxi' }
    ]
  },
  {
    label: '线路研究',
    href: '/routes/',
    summary: 'O-Route 四层解耦模型与 8 张原创 SVG 技术原理图，拆解传输与协议边界。',
    viewAllLabel: '进入 O-Route 线路研究中心 →',
    children: [
      { label: 'O-Route 研究总览', href: '/routes/', desc: '四层通信模型与8张原理图' },
      { label: 'IEPL 国际以太网专线', href: '/routes/iepl/', desc: '二层透传与晚高峰抗拥塞' },
      { label: 'IPLC 国际私用专线', href: '/routes/iplc/', desc: '点对点专网结构与成本边界' },
      { label: 'IEPL 与 IPLC 区别', href: '/routes/iepl-vs-iplc/', desc: '技术封装与扩展性对照' },
      { label: 'BGP 多线动态路由', href: '/routes/bgp/', desc: '三网入口调度与专线区分' },
      { label: '三网精品优化', href: '/routes/three-network/', desc: 'Gomami/DMIT/NEBURST解析' },
      { label: '住宅 IP 与独享边界', href: '/routes/residential-ip/', desc: '家宽ISP与共享/独享辨析' },
      { label: '主流加密协议对比', href: '/routes/protocols/', desc: 'VLESS/Trojan/SS/Hy2/AnyTLS' },
      { label: 'Mihomo 与 sing-box', href: '/routes/cores/', desc: '桌面与软路由内核选型' },
      { label: '带宽与延迟换算', href: '/routes/bandwidth-latency/', desc: '2.5Gbps与MB/s真实上限' }
    ]
  },
  {
    label: '套餐价格',
    href: '/pricing/',
    summary: '232 条结构化套餐记录，严格分离实付金额、折合月价与一次性总流量。',
    viewAllLabel: '查看完整 232 条套餐库 →',
    children: [
      { label: '232 套餐总数据库', href: '/pricing/', desc: '多条件筛选与实付价格排序' },
      { label: '月付机场套餐', href: '/pricing/monthly/', desc: '低试错灵活按月订阅' },
      { label: '年付机场套餐', href: '/pricing/yearly/', desc: '年付小包与365天总量区分' },
      { label: '一次性不限时包', href: '/pricing/one-time/', desc: '用完即止无月度清零' },
      { label: '机场价格排行榜', href: '/pricing/ranking/', desc: '实付总价与折算月价规则' },
      { label: '单位流量成本', href: '/pricing/unit-cost/', desc: '周期与按量包独立核算' },
      { label: '光速云 7 档套餐', href: '/pricing/guangsuyun/', desc: '极速/量子/99年付/147永久' },
      { label: 'Roxi VIP/SVIP 套餐', href: '/pricing/roxi/', desc: '6档优惠与免费5Mbps档' },
      { label: '优惠码与邀请码', href: '/pricing/coupons/', desc: 'AMM/leon等折扣规则边界' },
      { label: '免费套餐研究', href: '/pricing/free/', desc: '限速5Mbps与每日限额解析' }
    ]
  },
  {
    label: '网络场景',
    href: '/scenarios/',
    summary: 'O-Matrix 场景关系矩阵：从 AI 办公、4K 流媒体到家庭软路由的网络需求映射。',
    viewAllLabel: '进入 O-Matrix 场景矩阵 →',
    children: [
      { label: 'O-Matrix 场景总览', href: '/scenarios/', desc: '需求指标与平台可用性对照' },
      { label: 'AI 办公网络研究', href: '/scenarios/ai-office/', desc: 'IP风险与合规出口国家要求' },
      { label: 'ChatGPT 网络指南', href: '/scenarios/chatgpt/', desc: '仅APP(HK)实测与分流策略' },
      { label: 'Gemini 网络研究', href: '/scenarios/gemini/', desc: '新加坡/马来西亚/土耳其解锁' },
      { label: 'Claude 与 Codex', href: '/scenarios/claude/', desc: '低风控IP与TUN终端配置' },
      { label: '流媒体与 4K 视频', href: '/scenarios/video/', desc: '码率耗流与流量倍率估算' },
      { label: 'Netflix / Disney+', href: '/scenarios/netflix/', desc: '原生解锁与跨区识别验证' },
      { label: 'YouTube 防送中', href: '/scenarios/youtube/', desc: '送中(CN)成因与节点切换' },
      { label: '多设备与家庭网络', href: '/scenarios/multi-device/', desc: '并发设备上限与软路由网关' },
      { label: '60 篇网络知识百科', href: '/knowledge/', desc: '节点/协议/性能/排障全库' }
    ]
  },
  {
    label: '客户端教程',
    href: '/clients/',
    summary: '六大平台 24 款客户端官方渠道、内核区别、维护警告与基础排障 SOP。',
    viewAllLabel: '进入客户端与教程百科 →',
    children: [
      { label: '六大平台客户端大全', href: '/clients/', desc: '24款软件档案与安全警示' },
      { label: 'Windows 客户端', href: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN / FlClash' },
      { label: 'macOS 客户端', href: '/clients/macos/', desc: 'Intel与Apple Silicon架构区分' },
      { label: 'Android 客户端', href: '/clients/android/', desc: 'v2rayNG与NekoBox仿冒警告' },
      { label: 'iOS / iPadOS 客户端', href: '/clients/ios/', desc: 'Shadowrocket/Stash/圈X商店定价' },
      { label: 'Linux 客户端', href: '/clients/linux/', desc: 'DEB/RPM/AppImage与v2rayA' },
      { label: 'OpenWrt 软路由', href: '/clients/openwrt/', desc: 'OpenClash/PassWall2/Nikki' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', desc: 'Mihomo规则分流与TUN配置' },
      { label: 'Shadowrocket 小火箭', href: '/clients/shadowrocket/', desc: '美区商店购买与订阅导入' },
      { label: '连接故障排查中心', href: '/help/', desc: '节点超时与订阅失败修复' }
    ]
  },
  {
    label: '网络观察',
    href: '/observatory/',
    summary: 'O-Scope 深墨青实验室档案：24 张实测截图、历史记录口径与消费计算工具。',
    viewAllLabel: '进入 O-Scope 网络观察 →',
    children: [
      { label: 'O-Scope 观察总览', href: '/observatory/', desc: '实测证据与历史文本隔离展示' },
      { label: '24 张实测证据中心', href: '/evidence/', desc: 'SHA-256归档与原始局限声明' },
      { label: '光速云三网实测报告', href: '/observatory/guangsuyun/', desc: '2Gbps三网与9Gbps单线程对比' },
      { label: '历史测速总览', href: '/observatory/performance/', desc: '07-18/08-11/08-19多批次' },
      { label: '晚高峰网络研究', href: '/observatory/peak-hours/', desc: '20:00–23:00时间窗可比性' },
      { label: 'AI 与流媒体观察', href: '/observatory/ai-availability/', desc: '实测解锁分布与送中记录' },
      { label: 'O-Compare 12项工具', href: '/tools/', desc: '预算/流量/倍率/换算交互中心' },
      { label: '品牌状态与历史变更', href: '/observatory/brand-status/', desc: '4家历史档案与价格变更追踪' },
      { label: '风险情报与避坑', href: '/intel/', desc: '多年付沉没风险与客户端预警' },
      { label: '评测方法与可信度', href: '/methodology/', desc: '五级数据状态与编辑原则' }
    ]
  }
];
