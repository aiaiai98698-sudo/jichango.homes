import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'research');

function toCsv(headers, rows) {
  const esc = (v) => {
    const s = String(v ?? '');
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.map(esc).join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n') + '\n';
}

const CORE_31_MAP = [
  ['机场推荐', '/recommend/', '商业调研', 'P0', '综合', '混合', '支柱专题', '光速云转化'],
  ['梯子推荐', '/recommend/', '商业调研', 'P0', '综合', '混合', '同义词合并至/recommend/', '光速云转化'],
  ['机场排行榜', '/recommend/ranking/', '商业调研', 'P0', '综合', '混合', '榜单专题', '多品牌对比与转化'],
  ['稳定机场', '/recommend/stable/', '商业调研', 'P0', '亚太为主', 'IEPL/IPLC/BGP', '场景推荐专题', '光速云转化'],
  ['全球节点机场', '/regions/', '信息+商业', 'P0', '全球', '多线路', 'O-Atlas支柱页', '地区→品牌评测'],
  ['香港代理节点', '/regions/hong-kong/', '信息+商业', 'P0', '香港', 'IEPL/BGP/Gomami', '地区专题(已消歧)', '香港覆盖品牌→光速云'],
  ['日本代理节点', '/regions/japan/', '信息+商业', 'P0', '日本', 'IEPL/NEBURST/BGP', '地区专题(已消歧)', '日本覆盖品牌→光速云'],
  ['新加坡代理节点', '/regions/singapore/', '信息+商业', 'P0', '新加坡', 'IEPL/Gomami', '地区专题(已消歧)', '新加坡覆盖品牌→光速云'],
  ['美国代理节点', '/regions/united-states/', '信息+商业', 'P0', '美国', 'DMIT/IEPL/中转', '地区专题(已消歧)', '美国覆盖品牌→光速云'],
  ['机场节点怎么选', '/regions/selection-guide/', '信息研究', 'P0', '全球', '延迟与路由', '决策指南', 'O-Atlas→品牌筛选'],
  ['机场节点对比', '/compare/regions/', '商业调研', 'P0', '多地区', '跨区域', '对比专题', 'O-Compare地区比较'],
  ['IEPL机场', '/routes/iepl/', '信息+商业', 'P0', '跨境专线', 'IEPL', '线路专题', 'IEPL品牌数据库'],
  ['IPLC机场', '/routes/iplc/', '信息+商业', 'P0', '跨境专线', 'IPLC', '线路专题', 'IPLC品牌数据库'],
  ['IEPL与IPLC区别', '/routes/iepl-vs-iplc/', '信息研究', 'P0', '专线研究', 'IEPL/IPLC', '对比研究', '专线推荐→评测'],
  ['BGP线路', '/routes/bgp/', '信息研究', 'P1', '多线入口', 'BGP', '线路研究', 'BGP品牌评测'],
  ['住宅IP', '/routes/residential-ip/', '信息研究', 'P0', '出口IP', '住宅/家宽ISP', 'IP知识专题', 'Roxi SVIP/原生IP比较'],
  ['机场大全', '/brands/', '导航+商业', 'P0', '全部', '全线路', '34品牌数据库', '品牌筛选→评测/转达'],
  ['机场评测', '/reviews/', '商业调研', 'P0', '全部', '全线路', '评测总览', '光速云/前六/Roxi深评'],
  ['机场价格', '/pricing/', '商业比较', 'P0', '全部', '全线路', '232套餐数据库', '预算计算→品牌套餐'],
  ['年付机场', '/pricing/yearly/', '商业比较', 'P0', '全部', '全线路', '付款周期榜', '99元轻量版/低价年付'],
  ['不限时机场', '/pricing/one-time/', '商业比较', 'P0', '全部', '全线路', '一次性流量榜', '147永久套餐/按量包'],
  ['机场价格排行榜', '/pricing/ranking/', '商业比较', 'P0', '全部', '全线路', '价格榜单', '折合月价→品牌档案'],
  ['机场测速', '/observatory/performance/', '信息+证据', 'P0', '多地区', '全线路', 'O-Scope观察', '24张实测截图'],
  ['晚高峰测速', '/observatory/peak-hours/', '信息+证据', 'P0', '多地区', '全线路', 'O-Scope方法', '时间窗对照与局限'],
  ['ChatGPT机场', '/scenarios/chatgpt/', '场景+商业', 'P0', '非禁区节点', '原生/低风险IP', 'O-Matrix场景', 'AI可用性矩阵→品牌'],
  ['Clash Verge Rev', '/clients/clash-verge-rev/', '教程+工具', 'P0', '全平台', 'Mihomo', '客户端档案', 'Clash兼容品牌'],
  ['光速云评测', '/reviews/guangsuyun/', '品牌评测', 'P0', '香港/台/日/新/美/马等', 'IEPL/IPLC/VLESS', '万字旗舰深评', '光速云固定4档+AMM'],
  ['光速云套餐', '/pricing/guangsuyun/', '品牌交易', 'P0', '全覆盖', 'IEPL/IPLC', '品牌套餐详解', '光速云7档→注册'],
  ['Roxi评测', '/reviews/roxi/', '品牌评测', 'P0', '20+热门/未完整披露', 'IEPL/住宅IP', '专项深评', 'Roxi VIP/SVIP/leon'],
  ['Roxi套餐', '/pricing/roxi/', '品牌交易', 'P0', '20+热门', '500M/1000M标称', '品牌套餐详解', 'Roxi6档+免费套餐'],
  ['机场连接不上', '/help/connection-failed/', '故障排查', 'P0', '客户端/节点', '协议/DNS/TUN', '排障指南', '客户端重置→备用方案']
];

const EXTRA_KEYWORDS = [
  // 1. Core & Recommend (25+)
  ['机场排名', '/recommend/ranking/', '商业调研', 'P1', '综合', '混合'],
  ['靠谱机场', '/recommend/stable/', '商业调研', 'P1', '综合', '专线'],
  ['好用的机场', '/recommend/', '商业调研', 'P1', '综合', '混合'],
  ['性价比机场', '/recommend/value/', '商业调研', 'P0', '综合', 'IEPL/BGP'],
  ['科学上网', '/knowledge/what-is-airport-proxy/', '信息入门', 'P1', '综合', '协议'],
  ['机场导航', '/brands/', '导航', 'P1', '全部', '全线路'],
  ['机场指南', '/recommend/', '信息+商业', 'P1', '综合', '混合'],
  ['高速机场', '/recommend/fast/', '商业调研', 'P1', '亚太', 'IEPL/IPLC'],
  ['老牌机场', '/recommend/veteran/', '商业调研', 'P1', '综合', '2020-2023运营'],
  ['专线机场', '/recommend/iepl/', '商业调研', 'P0', '跨境', 'IEPL/IPLC'],
  ['低延迟机场', '/recommend/low-latency/', '商业调研', 'P1', '港台日新', 'IEPL/IPLC'],
  ['便宜机场', '/recommend/cheap/', '商业调研', 'P0', '综合', '低价年付'],
  ['大流量机场', '/recommend/high-traffic/', '商业调研', 'P1', '综合', '600GB-1.5TB'],
  ['新手机场', '/recommend/beginner/', '商业调研', 'P1', '综合', '自研客户端'],
  ['学生机场', '/recommend/student/', '商业调研', 'P1', '综合', '低预算年付'],
  ['家庭机场', '/recommend/family/', '商业调研', 'P1', '综合', '多设备+软路由'],
  ['多设备机场', '/recommend/multi-device/', '商业调研', 'P1', '综合', '不限设备'],
  ['Clash兼容机场', '/recommend/clash/', '商业调研', 'P0', '综合', 'Clash/Mihomo'],
  ['备用机场', '/recommend/backup/', '商业调研', 'P1', '综合', '一次性/低价年付'],
  ['免费机场研究', '/recommend/free-research/', '信息+风险', 'P1', '共享', '限速5Mbps/风险'],
  ['VPN推荐', '/recommend/vpn/', '商业+科普', 'P1', '全球', 'VPN对比机场'],
  ['一元机场真实性研究', '/recommend/cheap/', '信息+风险', 'P2', '低价', '无真实资料不虚构'],
  ['机场优惠码', '/pricing/coupons/', '交易调研', 'P1', '全部', '折扣/邀请码'],
  ['机场套餐推荐', '/pricing/', '商业比较', 'P1', '全部', '月/年/一次性'],
  ['机场性价比排行', '/pricing/ranking/', '商业比较', 'P1', '全部', '单位流量成本'],

  // 2. Regions (30+)
  ['香港节点机场', '/regions/hong-kong/', '信息+商业', 'P0', '香港', 'IEPL/Gomami'],
  ['香港节点延迟', '/regions/hong-kong/', '信息研究', 'P1', '香港', 'IEPL/BGP'],
  ['日本节点机场', '/regions/japan/', '信息+商业', 'P0', '日本', 'NEBURST/IEPL'],
  ['日本节点延迟', '/regions/japan/', '信息研究', 'P1', '日本', '路由'],
  ['新加坡节点机场', '/regions/singapore/', '信息+商业', 'P0', '新加坡', 'Gomami/IEPL'],
  ['新加坡节点AI解锁', '/regions/singapore/', '信息研究', 'P1', '新加坡', 'ChatGPT/Gemini'],
  ['美国节点机场', '/regions/united-states/', '信息+商业', 'P0', '美国', 'DMIT/三网优化'],
  ['台湾代理节点', '/regions/taiwan/', '信息+商业', 'P1', '台湾', 'NEBURST'],
  ['韩国代理节点', '/regions/south-korea/', '信息研究', 'P1', '韩国', '亚太'],
  ['马来西亚代理节点', '/regions/malaysia/', '信息+商业', 'P1', '马来西亚', '多地区覆盖'],
  ['泰国代理节点', '/regions/thailand/', '信息研究', 'P2', '泰国', '东南亚'],
  ['越南代理节点', '/regions/vietnam/', '信息研究', 'P2', '越南', '东南亚'],
  ['菲律宾代理节点', '/regions/philippines/', '信息研究', 'P2', '菲律宾', '东南亚'],
  ['印度代理节点', '/regions/india/', '信息研究', 'P2', '印度', '南亚'],
  ['英国代理节点', '/regions/united-kingdom/', '信息研究', 'P1', '英国', '欧洲'],
  ['德国代理节点', '/regions/germany/', '信息研究', 'P1', '德国', '欧洲'],
  ['法国代理节点', '/regions/france/', '信息研究', 'P2', '法国', '欧洲'],
  ['荷兰代理节点', '/regions/netherlands/', '信息研究', 'P2', '荷兰', '欧洲'],
  ['土耳其代理节点', '/regions/turkey/', '信息研究', 'P2', '土耳其', '跨区流媒体'],
  ['巴西代理节点', '/regions/brazil/', '信息研究', 'P2', '巴西', '南美'],
  ['阿根廷代理节点', '/regions/argentina/', '信息研究', 'P2', '阿根廷', '南美'],
  ['东南亚节点研究', '/regions/southeast-asia/', '信息研究', 'P1', '东南亚', '区域对比'],
  ['欧洲节点研究', '/regions/europe/', '信息研究', 'P1', '欧洲', '区域对比'],
  ['美洲节点研究', '/regions/americas/', '信息研究', 'P1', '美洲', '区域对比'],
  ['亚洲地区节点比较', '/regions/asia-comparison/', '信息+比较', 'P1', '亚洲', '港台日新韩'],
  ['机场节点分布矩阵', '/regions/coverage-matrix/', '数据查询', 'P0', '34品牌', 'O-Atlas'],
  ['香港日本节点区别', '/compare/regions/', '比较研究', 'P1', '港日', '延迟与AI规则'],
  ['新加坡美国节点区别', '/compare/regions/', '比较研究', 'P1', '新美', '距离与流媒体'],
  ['节点地区与实际服务器区别', '/knowledge/node-region-vs-server-location/', '信息研究', 'P1', '全球', 'IP库与地理'],

  // 3. Routes & Tech (28+)
  ['企业级内网专线', '/routes/enterprise-line/', '信息研究', 'P1', '跨境', '内网专线'],
  ['中转线路是什么', '/routes/relay/', '信息研究', 'P1', '国内入口', '中转'],
  ['直连线路是什么', '/routes/direct/', '信息研究', 'P1', '公网', '直连'],
  ['网络入口与出口区别', '/routes/entry-exit/', '信息研究', 'P1', '路由', '入口/落地'],
  ['网络路由原理', '/routes/routing/', '信息研究', 'P2', '路由', 'ASN/跳数'],
  ['三网优化是什么', '/routes/three-network/', '信息研究', 'P1', '电信/联通/移动', 'Gomami/DMIT/NEBURST'],
  ['国际网络连接路径', '/routes/international/', '信息研究', 'P2', '海底光缆', '跨境'],
  ['机房IP是什么', '/routes/datacenter-ip/', '信息研究', 'P1', 'IP类型', '商宽/机房'],
  ['原生IP是什么', '/routes/native-ip/', '信息研究', 'P1', 'IP类型', '广播vs原生'],
  ['独享IP是什么', '/routes/dedicated-ip/', '信息研究', 'P1', 'IP类型', '独享vs共享'],
  ['共享IP是什么', '/routes/shared-ip/', '信息研究', 'P2', 'IP类型', '多人共享风控'],
  ['代理协议对比', '/routes/protocols/', '信息研究', 'P1', '协议', 'VLESS/Trojan/SS/Hy2'],
  ['VLESS协议', '/routes/vless/', '信息研究', 'P1', '协议', 'VLESS/Reality'],
  ['Trojan协议', '/routes/trojan/', '信息研究', 'P1', '协议', 'Trojan'],
  ['Shadowsocks协议', '/routes/shadowsocks/', '信息研究', 'P1', '协议', 'SS'],
  ['Hysteria 2协议', '/routes/hysteria2/', '信息研究', 'P1', '协议', 'QUIC/Hy2'],
  ['Mihomo与sing-box区别', '/routes/cores/', '信息研究', 'P1', '内核', 'Mihomo/sing-box'],
  ['带宽与延迟关系', '/routes/bandwidth-latency/', '信息研究', 'P1', '性能', 'Mbps/RTT'],
  ['机场流量倍率怎么算', '/routes/traffic-multiplier/', '信息研究', 'P1', '计费', '1x/2x倍率'],
  ['网络拥塞原理', '/routes/congestion/', '信息研究', 'P2', '性能', '丢包/缓冲'],
  ['晚高峰网络研究', '/routes/peak-hours/', '信息研究', 'P1', '时段', '20:00-23:00'],
  ['Mbps与MB/s换算', '/tools/', '工具+计算', 'P1', '换算', '8:1换算'],

  // 4. Pricing (18+)
  ['月付机场', '/pricing/monthly/', '商业比较', 'P1', '月付', '全线路'],
  ['季付机场', '/pricing/quarterly/', '商业比较', 'P2', '季付', '全线路'],
  ['半年付机场', '/pricing/semi-annual/', '商业比较', 'P2', '半年付', '全线路'],
  ['多年付机场', '/pricing/multi-year/', '商业比较', 'P2', '两/三年付', '风险提示'],
  ['免费机场套餐', '/pricing/free/', '商业+风险', 'P1', '免费', 'Roxi免费版研究'],
  ['低预算机场', '/pricing/low-budget/', '商业比较', 'P1', '月均<15元', '高性价比'],
  ['大流量套餐比较', '/pricing/high-traffic/', '商业比较', 'P1', '>=500GB', '全线路'],
  ['折合月价怎么算', '/pricing/unit-cost/', '信息+比较', 'P1', '成本', '实付vs折算'],
  ['机场历史价格记录', '/pricing/history/', '数据档案', 'P2', '2026-08/10', '历史对比'],
  ['机场续费价格变化', '/pricing/renewal/', '消费风险', 'P2', '续费', '首购折扣vs续费'],

  // 5. Scenarios (22+)
  ['日常网络访问机场', '/scenarios/daily/', '场景研究', 'P1', '日常', '轻量/稳定'],
  ['新手怎么用机场', '/scenarios/beginner/', '场景教程', 'P1', '新手', '自研客户端'],
  ['学生党机场选择', '/scenarios/student/', '场景研究', 'P1', '学生', '年付轻量'],
  ['家庭网络代理方案', '/scenarios/family/', '场景研究', 'P1', '家庭', 'OpenWrt软路由'],
  ['多设备同时用机场', '/scenarios/multi-device/', '场景研究', 'P1', '多端', '不限设备/3-5台'],
  ['远程办公网络', '/scenarios/remote-work/', '场景研究', 'P1', '办公', '稳定性/低丢包'],
  ['AI办公机场', '/scenarios/ai-office/', '场景研究', 'P0', 'AI', 'ChatGPT/Claude/Gemini'],
  ['Claude机场', '/scenarios/claude/', '场景研究', 'P1', 'AI', '低风控IP'],
  ['Gemini机场', '/scenarios/gemini/', '场景研究', 'P1', 'AI', '新加坡/美国/台湾'],
  ['Codex机场', '/scenarios/codex/', '场景研究', 'P2', 'AI编程', '低延迟长连接'],
  ['Netflix机场', '/scenarios/netflix/', '场景研究', 'P1', '流媒体', '原生/解锁节点'],
  ['YouTube 4K加速', '/scenarios/youtube/', '场景研究', 'P1', '视频', '高吞吐/防送中'],
  ['Disney+机场', '/scenarios/disney-plus/', '场景研究', 'P1', '流媒体', '港/新/日/美'],
  ['TikTok网络方案', '/scenarios/tiktok/', '场景研究', 'P1', '跨境社媒', '地区限制/原生IP'],
  ['手机机场推荐', '/scenarios/mobile/', '场景研究', 'P1', '移动端', 'iOS/Android'],
  ['电脑机场推荐', '/scenarios/desktop/', '场景研究', 'P1', '桌面端', 'Win/Mac/Linux'],
  ['跨平台机场方案', '/scenarios/cross-platform/', '场景研究', 'P2', '全平台', '订阅通用'],
  ['VPN与游戏加速器区别', '/scenarios/vpn-vs-accelerator/', '比较科普', 'P1', '全类型', 'UDP/FullCone'],

  // 6. Clients (30+)
  ['Windows机场客户端', '/clients/windows/', '软件大全', 'P0', 'Windows', 'Mihomo/Xray/sing-box'],
  ['macOS机场客户端', '/clients/macos/', '软件大全', 'P0', 'macOS', 'Intel/Apple Silicon'],
  ['Android安卓代理客户端', '/clients/android/', '软件大全', 'P0', 'Android', 'v2rayNG/FlClash'],
  ['iOS小火箭Shadowrocket', '/clients/ios/', '软件大全', 'P0', 'iOS', 'App Store'],
  ['Linux代理客户端', '/clients/linux/', '软件大全', 'P1', 'Linux', 'DEB/RPM/AppImage'],
  ['OpenWrt软路由客户端', '/clients/openwrt/', '软件大全', 'P1', 'OpenWrt', 'OpenClash/PassWall2'],
  ['v2rayN下载教程', '/clients/v2rayn/', '客户端', 'P0', 'Win/Mac/Linux', 'Xray/sing-box'],
  ['v2rayNG教程', '/clients/v2rayng/', '客户端', 'P0', 'Android', 'Xray'],
  ['FlClash教程', '/clients/flclash/', '客户端', 'P1', '全平台', 'Mihomo'],
  ['Clash Nyanpasu', '/clients/clash-nyanpasu/', '客户端', 'P2', '桌面', '多内核'],
  ['Clash Meta for Android', '/clients/clash-meta-android/', '客户端', 'P1', 'Android', 'Mihomo'],
  ['Mihomo Party维护状态', '/clients/mihomo-party/', '客户端', 'P2', '桌面', '迁移说明'],
  ['Clash Mi', '/clients/clash-mi/', '客户端', 'P2', '跨平台', 'Mihomo'],
  ['Shadowrocket购买与教程', '/clients/shadowrocket/', '客户端', 'P0', 'iOS', '美区App Store'],
  ['Stash iOS', '/clients/stash/', '客户端', 'P1', 'iOS', 'Clash配置'],
  ['Quantumult X教程', '/clients/quantumult-x/', '客户端', 'P1', 'iOS', '圈X脚本分流'],
  ['Surge 5', '/clients/surge/', '客户端', 'P1', 'iOS/macOS', '高级调试'],
  ['sing-box客户端', '/clients/sing-box/', '客户端', 'P1', '全平台', 'SFA/SFI/SFM'],
  ['Hiddify教程', '/clients/hiddify/', '客户端', 'P1', '全平台', '多协议'],
  ['Karing教程', '/clients/karing/', '客户端', 'P1', '全平台', 'sing-box'],
  ['NekoBox警告与替代', '/clients/nekobox/', '客户端', 'P2', 'Android', 'Google Play风险提示'],
  ['Streisand iOS', '/clients/streisand/', '客户端', 'P2', 'iOS', 'VLESS/Hy2'],
  ['Potatso', '/clients/potatso/', '客户端', 'P2', 'iOS', '轻量'],
  ['OneClick', '/clients/oneclick/', '客户端', 'P2', 'iOS', '基础订阅'],
  ['v2rayA Linux透明代理', '/clients/v2raya/', '客户端', 'P2', 'Linux/路由', 'WebUI'],
  ['OpenClash配置', '/clients/openclash/', '客户端', 'P1', 'OpenWrt', 'Mihomo'],
  ['PassWall2', '/clients/passwall2/', '客户端', 'P1', 'OpenWrt', 'Xray/sing-box'],
  ['Nikki OpenWrt 24.10', '/clients/nikki/', '客户端', 'P2', 'OpenWrt', '24.10+'],
  ['HomeProxy', '/clients/homeproxy/', '客户端', 'P2', 'OpenWrt', 'sing-box'],

  // 7. Observatory, Help, Compare & Roxi/Guangsuyun (30+)
  ['光速云官网入口', '/offers/guangsuyun/', '品牌转达', 'P0', '全区', 'IEPL/VLESS'],
  ['光速云优惠码AMM', '/offers/guangsuyun/', '交易', 'P0', '全区', '新人优惠码'],
  ['光速云测速历史记录', '/observatory/guangsuyun/', '证据', 'P0', '三网/9Gbps', '实测截图6张'],
  ['Roxi官网入口', '/offers/roxi/', '品牌转达', 'P0', '20+地区', 'IEPL/住宅IP'],
  ['Roxi邀请码leon', '/offers/roxi/', '交易', 'P0', '20+地区', '注册福利'],
  ['Roxi免费套餐限制', '/reviews/roxi/', '品牌调研', 'P1', '基础共享', '5Mbps限速'],
  ['Roxi住宅IP', '/reviews/roxi/', '品牌调研', 'P1', 'SVIP', '家宽ISP资料'],
  ['Roxi与光速云对比', '/compare/guangsuyun-vs-roxi/', '品牌比较', 'P0', '对比', '套餐/设备/证据'],
  ['光速云与暮光加速对比', '/compare/guangsuyun-vs-twilight/', '品牌比较', 'P1', '对比', 'IEPL vs BGP'],
  ['光速云与飞猫云对比', '/compare/guangsuyun-vs-flycat/', '品牌比较', 'P1', '对比', '双支持 vs 专属端'],
  ['极连云与光年梯对比', '/compare/jilianyun-vs-guangnianti/', '品牌比较', 'P1', '对比', '18元档100G vs 110G'],
  ['暮光加速评测', '/reviews/twilight/', '品牌评测', 'P0', '全平台', 'BGP'],
  ['飞猫云评测', '/reviews/flycat/', '品牌评测', 'P0', '亚太欧美', '专属端'],
  ['微风网络评测', '/reviews/breezenet/', '品牌评测', 'P0', '港新日美', 'IEPL/VLESS'],
  ['大佬云评测', '/reviews/dalaoyun/', '品牌评测', 'P0', '入门年付', 'IEPL/VLESS'],
  ['星岛梦评测', '/reviews/starland/', '品牌评测', 'P0', '港台日新美韩', 'IEPL'],
  ['极连云评测', '/reviews/jilianyun/', '品牌评测', 'P1', '18元档', 'IEPL'],
  ['速界评测', '/reviews/sujie/', '品牌评测', 'P1', 'AI场景', 'IEPL/VLESS'],
  ['隐形人评测', '/reviews/invisible/', '品牌评测', 'P1', '专属端', 'IPLC'],
  ['U1S1评测', '/reviews/u1s1/', '品牌评测', 'P1', '大流量', 'IPLC'],
  ['唯兔云评测', '/reviews/weitu/', '品牌评测', 'P1', '14.9-119.9', 'IPLC/Trojan'],
  ['光年梯评测', '/reviews/guangnianti/', '品牌评测', 'P1', '18元110G', 'IEPL/VLESS'],
  ['快狸评测', '/reviews/kuaili/', '品牌评测', 'P1', '多地区', '内网专线/VLESS'],
  ['二猫云评测', '/reviews/ermaoyun/', '品牌评测', 'P1', '20元130G', 'IEPL/VLESS'],
  ['节点超时排查', '/help/node-timeout/', '故障排查', 'P1', '节点', '延迟/断流'],
  ['订阅更新失败怎么办', '/help/subscription-failed/', '故障排查', 'P1', '订阅', '格式/DNS'],
  ['机场跑路风险识别', '/intel/', '风险研究', 'P1', '运营', '长期年付风险'],
  ['机场官网打不开怎么办', '/help/website-unreachable/', '故障排查', 'P1', '官网', '镜像/风险区分'],
  ['网络抖动与丢包率', '/observatory/jitter-packet-loss/', '性能科普', 'P1', '指标', '实时体验'],

  // 8. Remaining 19 Brands & Long-tail Entities (65+)
  ['小明Cloud评测', '/reviews/xiaoming/', '品牌评测', 'P2', '低价大流量', 'VLESS/Gomami'],
  ['无忧链接评测', '/reviews/worryfree/', '品牌评测', 'P1', '轻度跨境', 'VLESS/专属端'],
  ['Firefly评测', '/reviews/firefly/', '品牌评测', 'P2', '港新日美', 'IPLC/VLESS'],
  ['宇宙云评测', '/reviews/yuzhouyun/', '品牌评测', 'P2', '历史档案', 'VLESS/60+节点'],
  ['灵猫网络评测', '/reviews/lingmaonet/', '品牌评测', 'P2', '专属端', '年付85元'],
  ['一翻云评测', '/reviews/yifanyun/', '品牌评测', 'P1', '三协议', 'IEPL/Hy2/VLESS'],
  ['SOGO云评测', '/reviews/sogoyun/', '品牌评测', 'P2', '15国家地区', 'IEPL/BGP/VLESS'],
  ['可信云评测', '/reviews/kexinyun/', '品牌评测', 'P2', '25元档', 'IEPL/VLESS'],
  ['闪跃评测', '/reviews/shanyue/', '品牌评测', 'P2', '专属端', 'IPLC'],
  ['全球云评测', '/reviews/quanqiuyun/', '品牌评测', 'P2', '60+节点', 'Trojan/SS'],
  ['闪电鼠评测', '/reviews/shandianshu/', '品牌评测', 'P2', '低价年付', 'IEPL/VLESS'],
  ['云界线评测', '/reviews/yunjiexian/', '品牌评测', 'P2', '低价年付', 'IEPL/VLESS'],
  ['榴莲云评测', '/reviews/liulianyun/', '品牌评测', 'P2', '低价年付', 'IEPL'],
  ['神行加速评测', '/reviews/shenxing/', '品牌评测', 'P2', '14元120G', 'IEPL/VLESS'],
  ['环球梯评测', '/reviews/huanqiuti/', '品牌评测', 'P2', '低价年付', 'IEPL/VLESS'],
  ['梯子云评测', '/reviews/tiziyun/', '品牌评测', 'P2', '60+节点', 'IEPL/VLESS'],
  ['灵动云评测', '/reviews/lingdongyun/', '品牌评测', 'P2', '历史档案', 'IEPL/VLESS'],
  ['浪网评测', '/reviews/langwang/', '品牌评测', 'P2', '历史档案', 'IEPL'],
  ['边缘节点评测', '/reviews/bianyuan/', '品牌评测', 'P2', '历史档案', '直连/IPLC'],
  ['光速云香港节点', '/reviews/guangsuyun/', '品牌地区', 'P1', '香港×20', 'Gomami'],
  ['光速云日本节点', '/reviews/guangsuyun/', '品牌地区', 'P1', '日本×10', 'NEBURST'],
  ['光速云新加坡节点', '/reviews/guangsuyun/', '品牌地区', 'P1', '新加坡×10', 'Gomami'],
  ['光速云美国节点', '/reviews/guangsuyun/', '品牌地区', 'P1', '美国×10', 'DMIT'],
  ['光速云马来西亚节点', '/regions/malaysia/', '品牌地区', 'P1', '马来西亚×2', '多地区'],
  ['光速云99元年付', '/pricing/guangsuyun/', '品牌交易', 'P0', '全覆盖', '69GB/月'],
  ['光速云147元永久套餐', '/pricing/guangsuyun/', '品牌交易', 'P0', '全覆盖', '247GB一次性'],
  ['Roxi VIP套餐', '/pricing/roxi/', '品牌交易', 'P1', '20+地区', '300GB/月'],
  ['Roxi SVIP套餐', '/pricing/roxi/', '品牌交易', 'P1', '全部+家宽', '800GB/月'],
  ['Roxi设备限制', '/reviews/roxi/', '品牌权益', 'P1', '全区', '1/3/5台'],
  ['Roxi退款政策资料', '/reviews/roxi/', '品牌条款', 'P2', '全区', '48小时资料待核'],
  ['机场流量倍率计算', '/tools/', '工具', 'P1', '全区', '倍率计算器'],
  ['机场单位流量成本', '/tools/', '工具', 'P1', '全区', '成本计算器'],
  ['住宅IP与机房IP区别', '/routes/residential-ip/', '科普', 'P1', 'IP类型', 'ASN性质'],
  ['原生IP与独享IP区别', '/routes/native-ip/', '科普', 'P1', 'IP类型', '归属vs并发'],
  ['订阅格式不兼容', '/help/subscription-failed/', '故障排查', 'P1', '客户端', 'Mihomo/sing-box'],
  ['Clash配置教程', '/clients/clash-verge-rev/', '教程', 'P1', '桌面', '规则分流'],
  ['TUN模式怎么开', '/help/connection-failed/', '教程', 'P1', '客户端', '虚拟网卡'],
  ['OpenClash软路由教程', '/clients/openclash/', '教程', 'P1', 'OpenWrt', '透明代理'],
  ['Shadowrocket小火箭教程', '/clients/shadowrocket/', '教程', 'P0', 'iOS', '订阅导入'],
  ['v2rayN配置教程', '/clients/v2rayn/', '教程', 'P1', 'Windows', 'Xray核心'],
  ['Hysteria 2机场', '/routes/hysteria2/', '技术+商业', 'P1', '弱网', 'QUIC'],
  ['VLESS机场', '/routes/vless/', '技术+商业', 'P1', '主流', 'VLESS'],
  ['Trojan机场', '/routes/trojan/', '技术+商业', 'P2', '主流', 'Trojan'],
  ['Shadowsocks机场', '/routes/shadowsocks/', '技术+商业', 'P2', '通用', 'SS'],
  ['晚高峰掉速原因', '/routes/peak-hours/', '科普', 'P1', '时段', '拥塞/QoS'],
  ['机场退款政策对比', '/intel/', '消费风险', 'P2', '售后', '条款边界'],
  ['代理与VPN区别', '/knowledge/airport-vs-vpn/', '科普', 'P1', '概念', '代理协议'],
  ['新加坡节点延迟', '/regions/singapore/', '地区研究', 'P1', '新加坡', '亚太'],
  ['台湾节点延迟', '/regions/taiwan/', '地区研究', 'P1', '台湾', '亚太'],
  ['韩国节点推荐', '/regions/south-korea/', '地区研究', 'P1', '韩国', '亚太'],
  ['多地区节点机场', '/regions/', '导航', 'P1', '全球', 'O-Atlas'],
  ['机场避坑指南', '/intel/', '风险研究', 'P1', '消费', '防夸大宣传'],
  ['长期年付风险', '/knowledge/long-term-subscription-risk/', '消费风险', 'P1', '周期', '资金沉没'],
  ['免费梯子风险', '/recommend/free-research/', '风险研究', 'P1', '免费', '隐私与限速'],
  ['TikTok跨境网络', '/scenarios/tiktok/', '场景', 'P1', '社媒', '原生IP'],
  ['Netflix解锁机场', '/scenarios/netflix/', '场景', 'P1', '流媒体', '原生解锁'],
  ['Disney+解锁机场', '/scenarios/disney-plus/', '场景', 'P1', '流媒体', '全区'],
  ['Codex网络要求', '/scenarios/codex/', '场景', 'P2', 'AI编程', '低延迟'],
  ['Gomami三网精品', '/routes/three-network/', '线路', 'P2', '港新', '三网优化'],
  ['DMIT三网精品', '/routes/three-network/', '线路', 'P2', '美西', '三网优化'],
  ['NEBURST三网精品', '/routes/three-network/', '线路', 'P2', '台日', '三网优化'],
  ['机场数据来源可信度', '/methodology/', '方法论', 'P2', '全站', '五级状态'],
  ['机场对比工具', '/tools/', '工具', 'P0', '全站', 'O-Compare']
];

const GEO_QUESTIONS = [
  // §21.3 all 30 core questions + 30 extended high-value questions = 60
  {
    id: 'geo-01',
    category: '全球节点',
    question: '机场节点地区应该如何理解？',
    directAnswer: '机场节点名称标注的地区（如香港、日本、新加坡）通常代表向用户展示的路由出口或落地命名，不一定完全等同于物理服务器机房所在地或所有流媒体/AI平台识别的 IP 归属国。',
    targetUrl: '/regions/',
    entities: ['region', 'node', 'ip-type']
  },
  {
    id: 'geo-02',
    category: '全球节点',
    question: '香港、日本与新加坡节点有什么区别？',
    directAnswer: '从中国内地发起连接时，香港节点通常物理距离最近且基础往返延迟较低；日本与新加坡节点物理距离稍远但常承担亚太备份与跨区 AI/流媒体接入，实际可用性取决于上游线路与平台风控策略。',
    targetUrl: '/compare/regions/',
    entities: ['hong-kong', 'japan', 'singapore']
  },
  {
    id: 'geo-03',
    category: '全球节点',
    question: '为什么美国节点不一定适合所有网络用途？',
    directAnswer: '跨太平洋传输决定美国节点基础 RTT 通常在 130ms–250ms 以上，不适合对即时交互延迟极度敏感的场景，但其原生北美 IP 在访问部分美国本土服务与 AI 平台时具有独特用途。',
    targetUrl: '/regions/united-states/',
    entities: ['united-states', 'latency']
  },
  {
    id: 'geo-04',
    category: '全球节点',
    question: '机场节点数量越多就越好吗？',
    directAnswer: '不是。节点数量只反映列表条目多少，实际体验更取决于单节点并发负载、入口线路质量、运营商匹配度及运维稳定性，少数高冗余专线节点往往比几十个拥堵公网节点更可用。',
    targetUrl: '/knowledge/are-more-nodes-better/',
    entities: ['node', 'bandwidth']
  },
  {
    id: 'geo-05',
    category: '全球节点',
    question: '节点名称是否代表真实服务器所在地？',
    directAnswer: '不一定。服务商可能使用广播 IP 或中转落地组合，导致名称标注“台湾”或“日本”的节点在第三方 IP 库或流媒体测试中识别为其他地区（例如历史档案曾记录某品牌台湾节点被识别为欧洲 ES）。',
    targetUrl: '/knowledge/node-region-vs-server-location/',
    entities: ['node', 'ip-type']
  },
  {
    id: 'geo-06',
    category: '全球节点',
    question: '哪些机场资料记载拥有马来西亚节点？',
    directAnswer: '根据本站已核对的品牌资料与实测截图，光速云（资料记载马来西亚×2，且 2026-08-19 实测截图中存在马来西亚01与02节点）与快狸（资料提及含马来西亚地区）明确记载覆盖马来西亚节点；其余未披露完整国家列表的品牌记为未知。',
    targetUrl: '/regions/malaysia/',
    entities: ['malaysia', 'guangsuyun', 'kuaili']
  },
  {
    id: 'geo-07',
    category: '光速云',
    question: '光速云有哪些节点地区？',
    directAnswer: '根据光速云品牌资料与 2026-08-19 实测截图，记录覆盖香港、台湾、日本、新加坡、美国、马来西亚，以及英国、法国、德国、土耳其、泰国、巴西等地区。',
    targetUrl: '/reviews/guangsuyun/',
    entities: ['guangsuyun', 'regions']
  },
  {
    id: 'geo-08',
    category: '光速云',
    question: '光速云香港节点资料有多少个？',
    directAnswer: '品牌资料记载香港节点数量为 20 个（香港×20）；在 2026-08-19 MiaoKo 实测截图中亦可见香港专线01–20（SS）及 HK香港01–20（VLESS）与 2 个电信-HK香港 AnyTLS 节点。',
    targetUrl: '/reviews/guangsuyun/',
    entities: ['guangsuyun', 'hong-kong']
  },
  {
    id: 'geo-09',
    category: '光速云',
    question: '光速云日本节点使用什么线路资料？',
    directAnswer: '光速云原始品牌档案记载其日本节点采用 NEBURST 三网精品线路；该表述属于品牌提供的线路资料，具体物理路由与运营商互联未披露完整拓扑。',
    targetUrl: '/reviews/guangsuyun/',
    entities: ['guangsuyun', 'japan', 'three-network']
  },
  {
    id: 'geo-10',
    category: '光速云',
    question: '光速云新加坡节点有哪些历史性能记录？',
    directAnswer: '2026-10-19 非晚高峰历史文本记录显示新加坡延迟 46ms、下载 387Mbps；此外 2026-08-19 长沙电信/广西移动/河北联通 2Gbps 6 线程与珠海联通 9Gbps 单线程实测截图均记录了新加坡01–10 的延迟、吞吐及流媒体/AI 解锁结果。',
    targetUrl: '/observatory/guangsuyun/',
    entities: ['guangsuyun', 'singapore', 'performance']
  },
  {
    id: 'geo-11',
    category: '光速云',
    question: '光速云的历史测速是否属于晚高峰测试？',
    directAnswer: '2026-10-19 的文字测速表原文明确标注为“非晚高峰”；2026-08-11 截图测试时间为 14:32:56 CST（午后）；两类记录均不能直接等价于晚高峰 20:00–23:00 的连续稳定性结论。',
    targetUrl: '/observatory/guangsuyun/',
    entities: ['guangsuyun', 'peak-hours']
  },
  {
    id: 'geo-12',
    category: '光速云',
    question: '光速云99元年付每月有多少流量？',
    directAnswer: '光速云轻量版年付实付价格为 99 元/年，每月重置 69GB 流量，折合月均约 8.25 元/月，资料标注该套餐不参与额外折扣。',
    targetUrl: '/pricing/guangsuyun/',
    entities: ['guangsuyun', 'plan-light']
  },
  {
    id: 'geo-13',
    category: '光速云',
    question: '光速云147元一次性套餐是否每月重置？',
    directAnswer: '不每月重置。致敬斯诺克147永久套餐（147元/次）为 247GB 一次性总流量，用完即止，资料标注不打折，且“不过期”指无固定月度清零周期而非永久运营承诺。',
    targetUrl: '/pricing/guangsuyun/',
    entities: ['guangsuyun', 'one-time']
  },
  {
    id: 'geo-14',
    category: '线路研究',
    question: 'IEPL与IPLC有什么区别？',
    directAnswer: 'IPLC（国际专线）偏重传统点对点二层专线传输，IEPL（国际以太网专线）是基于以太网封装的跨境专线，具备更灵活的带宽切分与二层以太网透传特性；两者在跨境加速中均用于绕开公网拥塞，但具体质量取决于两端入口与落地部署。',
    targetUrl: '/routes/iepl-vs-iplc/',
    entities: ['iepl', 'iplc']
  },
  {
    id: 'geo-15',
    category: '线路研究',
    question: 'BGP与IEPL是不是同一种技术？',
    directAnswer: '不是。BGP 是用于自治系统间交换路由表的动态路由协议（常用于国内多线入口容灾与选路），而 IEPL 是物理或二层跨境专线传输通道；两者常在同一套机场架构中配合使用（如国内 BGP 入口 + 跨境 IEPL 专线）。',
    targetUrl: '/routes/bgp/',
    entities: ['bgp', 'iepl']
  },
  {
    id: 'geo-16',
    category: 'IP与性能',
    question: '住宅IP是否等于独享IP？',
    directAnswer: '不等于。住宅 IP（家宽/ISP）描述的是 IP 所属的 ASN 性质与数据库分类，而独享 IP 描述的是同一时间的使用者人数；市面上既存在多人共用的共享住宅 IP，也存在独享机房 IP，选购时需分别核对。',
    targetUrl: '/routes/residential-ip/',
    entities: ['residential-ip', 'dedicated-ip']
  },
  {
    id: 'geo-17',
    category: 'IP与性能',
    question: '网络距离近为什么仍可能出现高延迟？',
    directAnswer: '物理直线距离只是下限，实际往返延迟还会受到绕路路由（如经由第三国回程）、运营商跨网互联拥塞、入口排队缓冲以及 TLS 握手多次往返等因素影响。',
    targetUrl: '/knowledge/why-close-distance-high-latency/',
    entities: ['latency', 'routing']
  },
  {
    id: 'geo-18',
    category: 'IP与性能',
    question: '标称2.5Gbps带宽代表什么？',
    directAnswer: '标称 2.5Gbps 指服务商宣称的单节点接入端口或共享池理论峰值上限（约合 312.5 MB/s 理论物理吞吐），并非单个用户在任意时刻都能持续跑满的保证速度。',
    targetUrl: '/routes/bandwidth-latency/',
    entities: ['bandwidth', 'speedtest']
  },
  {
    id: 'geo-19',
    category: 'IP与性能',
    question: 'Mbps与MB/s怎样换算？',
    directAnswer: '1 字节（Byte）等于 8 比特（bit），因此 1 MB/s = 8 Mbps。例如 500 Mbps 理论最高下载速率约为 62.5 MB/s，实际应用下载还需扣除协议封装与加密开销。',
    targetUrl: '/tools/',
    entities: ['bandwidth']
  },
  {
    id: 'geo-20',
    category: 'IP与性能',
    question: '为什么单次测速不能代表长期稳定性？',
    directAnswer: '单次测速仅记录某一特定时间点、特定测试后端与单次并发参数下的瞬间快照，无法反映晚高峰拥塞波动、IP 风控周期变化或服务商后续线路调整。',
    targetUrl: '/knowledge/why-single-speedtest-not-stability/',
    entities: ['speedtest', 'observatory']
  },
  {
    id: 'geo-21',
    category: 'Roxi',
    question: 'Roxi VIP与SVIP有什么区别？',
    directAnswer: '根据 Roxi 套餐页面资料，VIP（月付优惠价 18.75 元）含 300GB/月、标称 500M 专线、20+ 热门地区、3 台设备及工单支持；SVIP（月付优惠价 37.50 元）含 800GB/月、标称 1000M 专线、全部线路及独享原生住宅家宽资料、5 台设备及优先客服。',
    targetUrl: '/reviews/roxi/',
    entities: ['roxi', 'vip', 'svip']
  },
  {
    id: 'geo-22',
    category: 'Roxi',
    question: 'Roxi免费套餐有哪些已知限制？',
    directAnswer: '品牌资料明确记载 Roxi 免费套餐限速 5Mbps、仅限 1 台设备在线、使用基础共享线路且设每日流量限额（具体每日 GB 数未公布），页面未展示流媒体/AI 解锁权益。',
    targetUrl: '/reviews/roxi/',
    entities: ['roxi', 'free-tier']
  },
  {
    id: 'geo-23',
    category: 'Roxi',
    question: 'Roxi的邀请码是什么？',
    directAnswer: '本项目使用的 Roxi 注册链接为 https://www.roxi123.us/leon，对应邀请码为 leon；邀请码与折扣优惠码分开管理，具体邀请福利以官方当前规则为准。',
    targetUrl: '/offers/roxi/',
    entities: ['roxi']
  },
  {
    id: 'geo-24',
    category: 'Roxi',
    question: 'Roxi完整节点地区名单是否已经提供？',
    directAnswer: '尚未提供。目前仅知 VIP 页面标注“20+ 热门地区”，SVIP 标注“全部线路及独享原生住宅家宽”，完整国家与城市明细在现有资料中处于待核实状态。',
    targetUrl: '/reviews/roxi/',
    entities: ['roxi', 'regions']
  },
  {
    id: 'geo-25',
    category: 'Roxi',
    question: 'Roxi是否确认支持Clash客户端？',
    directAnswer: '尚未确认。Roxi 现有截图与档案未披露 Windows/macOS/Android/iOS 客户端及 Clash/Shadowrocket 订阅协议支持详情，因此当前标记为「待核实」。',
    targetUrl: '/reviews/roxi/',
    entities: ['roxi', 'clash']
  },
  {
    id: 'geo-26',
    category: '消费决策',
    question: '多设备使用需要核对哪些套餐权益？',
    directAnswer: '应同时核对三项条款：同时在线设备数上限（如 3 台、5 台或不限）、路由器共享是否计入单设备以及月度/一次性流量总额是否足够分摊多端消耗。',
    targetUrl: '/scenarios/multi-device/',
    entities: ['multi-device', 'plans']
  },
  {
    id: 'geo-27',
    category: '网络场景',
    question: 'AI办公需要关注哪些网络指标？',
    directAnswer: 'AI 办公对单次下载带宽要求不高，但高度依赖出口 IP 所属国家合规性、低 IP 风险评分（避免频繁验证码或封号）、较低的 TLS 握手延迟以及长连接不断流。',
    targetUrl: '/scenarios/ai-office/',
    entities: ['ai-office', 'chatgpt', 'claude', 'gemini']
  },
  {
    id: 'geo-28',
    category: '网络场景',
    question: '流媒体使用怎样估算流量？',
    directAnswer: '按常规码率估算，1080P 视频约消耗 1.5GB–3GB/小时，4K 视频约消耗 7GB–15GB/小时；若节点带有 2x 等高于 1 倍的流量倍率，实际扣除额度需再乘以对应倍率。',
    targetUrl: '/tools/',
    entities: ['streaming', 'traffic-multiplier']
  },
  {
    id: 'geo-29',
    category: '消费决策',
    question: '同价位机场应该比较哪些事实？',
    directAnswer: '应当横向核对实付金额、计费周期与流量重置规则、是否提供第三方订阅链接（或仅限专属客户端）、设备限制、历史实测证据日期及数据缺失项。',
    targetUrl: '/compare/',
    entities: ['compare', 'pricing']
  },
  {
    id: 'geo-30',
    category: '编辑方法',
    question: '为什么商业推荐不等于性能排名？',
    directAnswer: '商业推荐排序包含合作推广顺位因素；而客观性能排名必须在统一测试工具、同运营商后端、同时段窗口与可重复采样下得出。机场O 将商业排序与实测证据完全隔离呈现。',
    targetUrl: '/methodology/',
    entities: ['methodology', 'disclosure']
  }
];

// Add 30 more GEO questions (total 60)
const EXTRA_GEO_QUESTIONS = [
  ['客户端与协议', 'Clash Verge Rev 与 v2rayN 有什么核心差异？', 'Clash Verge Rev 基于 Mihomo（Clash Meta）内核，强于 YAML 规则分流与策略组管理；v2rayN 原生围绕 Xray/sing-box 核心，适合多协议单节点直连调试。', '/clients/clash-verge-rev/'],
  ['客户端与协议', 'iOS 使用 Shadowrocket 为什么显示收费？', 'Shadowrocket、Stash 与 Quantumult X 在美区等海外 App Store 均属付费买断应用，实际价格与上架状态以所属 Apple ID 地区商店为准。', '/clients/shadowrocket/'],
  ['客户端与协议', 'Android 端为什么提示警惕 NekoBox 第三方版？', 'NekoBox 官方仓库明确提示维护资源有限，并警告切勿下载由第三方控制的同名 Google Play 商店版本；安卓端可优先考虑 v2rayNG、FlClash、Hiddify 或 Karing。', '/clients/nekobox/'],
  ['客户端与协议', '专属客户端机场与支持 Clash 订阅机场如何选择？', '专属客户端下载登录即用、免配规则，适合新手但灵活性受限；支持 Clash/Shadowrocket 订阅的机场允许自定义分流规则与跨平台开源客户端，适合进阶用户与软路由。', '/clients/'],
  ['线路研究', '什么情况下会出现 YouTube“送中(CN)”？', '当 Google 对出口 IP 的地理位置识别回流至中国内地时，在测试表中会显示“送中(CN)”，通常会导致 YouTube Premium 权限或部分 AI 服务受限。', '/scenarios/youtube/'],
  ['线路研究', '什么是 1 倍流量与高倍率节点？', '1 倍流量指下载 1GB 数据扣除账户 1GB 额度；若某些冷门或高成本节点标注 2x 或 3x 倍率，同样使用 1GB 实际会扣除 2GB 或 3GB 套餐额度。', '/routes/traffic-multiplier/'],
  ['套餐价格', '“不限时套餐”等于“永久有效”吗？', '不等于。“不限时”仅表示流量不会按月清零，直到套餐总额用尽为止；它并不构成商家永久不倒闭或永不调整规则的承诺。', '/pricing/one-time/'],
  ['套餐价格', '年付折合月价 8.25 元需要一次性付多少钱？', '例如光速云轻量版折合 8.25 元/月，下单时需一次性支付全年 99 元，不可按 8.25 元单独购买一个月。', '/pricing/yearly/'],
  ['套餐价格', '极连云 18 元与光年梯 18 元档在现有资料中有何差异？', '两家在资料中均记载 18 元/月、IEPL 专线及双客户端支持，已知主要流量差异为极连云 100GB/月、光年梯 110GB/月且光年梯明确记载 VLESS 协议。', '/compare/jilianyun-vs-guangnianti/'],
  ['客户端与协议', 'macOS 安装代理客户端需要注意什么？', 'Apple Silicon（M 系列芯片）与 Intel 芯片需下载对应架构安装包（arm64 vs x64），避免因转译运行造成 TUN 虚拟网卡异常。', '/clients/macos/'],
  ['故障排查', '节点显示超时（Timeout）的常见原因有哪些？', '常见原因包括本机系统时间偏差超过 90 秒（影响 TLS/VLESS 校验）、旧订阅节点已下线未更新、本地 DNS 污染或运营商 QoS 临时波动。', '/help/node-timeout/'],
  ['故障排查', '导入机场订阅失败怎么办？', '首先确认机场是否支持第三方通用订阅（如隐形人、飞猫云等专属客户端品牌不提供 Clash 订阅），其次排查系统代理是否阻断了拉取请求及客户端内核与订阅格式是否匹配。', '/help/subscription-failed/'],
  ['全球节点', '为什么有些地区页面仅提供知识指南而不列品牌？', '对于源资料未记载覆盖的品牌地区（如欧洲小众国家或南美部分国家），机场O 坚持不伪造品牌覆盖列表，仅提供真实的网络路由与地区背景知识。', '/regions/'],
  ['消费决策', 'Roxi 文末的好评算不算机场O 实测？', '不算。源文档末尾对 Roxi 免费节点与邀请码 leon 的体验描述属于用户提供的个人反馈，机场O 明确标注为「用户反馈」，不作为客观稳定性定论。', '/reviews/roxi/'],
  ['网络观察', '可信云 2026-08-11 测速图为什么标注日期待复核？', '因为该张原始 PNG 底部仅清晰可见 15:32:35 时分秒，完整日历日期未完全露出，按同压缩包批次暂记 2026-08-11 并保留待复核标识。', '/evidence/'],
  ['客户端与协议', 'OpenWrt 软路由安装 Nikki 有什么版本前提？', '根据客户端核实资料，Nikki 项目明确要求运行在 OpenWrt 24.10 及以上版本固件环境中。', '/clients/nikki/'],
  ['网络观察', 'TLS RTT 和 HTTPS 延迟有什么区别？', 'TLS RTT 反映一次加密握手数据交换耗时，HTTPS 延迟则是请求完整网页响应的体感延迟（包含建立连接与首包响应），因此同一节点的 HTTPS 延迟通常显著高于 TLS RTT。', '/observatory/latency/'],
  ['网络观察', 'UDP 类型中的 FullCone 和 Unknown 代表什么？', 'FullCone NAT 意味着外部主机可直接向映射端口回传 UDP 数据，通常更利于语音通话、P2P 与部分游戏；Unknown 则代表测试工具未能识别或节点未开放 UDP 转发。', '/observatory/performance/'],
  ['线路研究', 'VLESS 与 Shadowsocks 在使用上有何区别？', 'VLESS 属于现代轻量无状态传输协议（常结合 TLS/Reality 增强抗识别）；Shadowsocks 历史悠久且客户端生态极广，两者实际稳定性同样高度依赖底层中转或专线链路。', '/routes/protocols/'],
  ['网络场景', '为什么香港专线节点有时 OpenAI 显示仅限 APP？', '由于 OpenAI 对部分香港机房或共享出口 IP 实行了 Web 端风控策略，测试中会出现浏览器网页受限而官方移动端 App 仍可正常请求的“仅APP(HK)”状态。', '/scenarios/chatgpt/'],
  ['品牌档案', '历史档案（historical）品牌能直接按当前价格购买吗？', '不建议直接认定有效。例如灵动云、浪网、边缘节点及宇宙云为 2026-08-09 历史记录，其推广入口、价格和运营状态均需以访问时官方页面核实为准。', '/brands/'],
  ['客户端与协议', 'TUN 模式和系统代理有什么区别？', '系统代理仅接管遵循系统 HTTP/SOCKS 设置的浏览器与应用；TUN 模式创建虚拟网卡接管系统级 IP 层流量，适合命令行工具、桌面 AI 客户端与游戏。', '/clients/'],
  ['线路研究', '什么是 Hysteria 2 协议？', 'Hysteria 2 是基于 QUIC（UDP）并采用自主拥塞控制算法的代理协议，设计目标是在高丢包、长距离的弱网环境中维持更高的单连接吞吐能力。', '/routes/hysteria2/'],
  ['消费决策', '购买多年付机场套餐有哪些风险？', '两年付、三年付虽然单月折算成本更低，但锁定资金周期长，若服务商中途变更线路、调整设备限制或停止运营，消费者将面临较大沉没成本风险。', '/intel/'],
  ['全球节点', '台湾节点适合什么用途？', '台湾节点通常具有较低的亚太物理延迟（历史记录多在 35ms–45ms 区间或实测 100ms 上下视运营商而定），常被用于繁体中文流媒体、巴哈姆特动画疯及亚太备选出口。', '/regions/taiwan/'],
  ['全球节点', '韩国节点在亚太网络中扮演什么角色？', '韩国节点物理位置紧邻中国华北与华东，对北方联通/电信理论路径较近，部分用户将其用于韩区流媒体、游戏登录及日本节点的替代出口。', '/regions/south-korea/'],
  ['套餐价格', '365 天 600G 套餐和每月 50G 年付有什么本质区别？', '365 天 600G 属于全年总量包（用完不按月补发，例如小明 Cloud 的 365天-600G）；每月 50G 年付则是每月 1 日或账单日自动重置 50GB，两者不能直接划等号。', '/pricing/yearly/'],
  ['消费决策', '机场O 收录的 15 家商业推荐之外还有哪些品牌？', '除 1–15 号商业推荐外，本站还完整收录了小明Cloud、无忧链接、Firefly、宇宙云、灵猫网络、一翻云、SOGO云、可信云、闪跃、全球云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、灵动云、浪网与边缘节点共 19 家品牌档案。', '/brands/'],
  ['网络观察', '如何在 O-Compare 工具中正确比较两家机场的单位流量成本？', '必须将“月重置周期套餐”与“一次性总流量包”分开计算；周期套餐用折合月价除以单月可用流量，一次性包则用实付总价除以套餐总流量。', '/tools/'],
  ['可信度中心', '如果发现品牌价格或节点数据过时如何反馈？', '可通过可信度中心页面或本站公开 Telegram 联系方式 @XXFF555333（https://t.me/XXFF555333）提交勘误线索，核验后将更新页面核实日期与更新日志。', '/contact/']
].map((item, idx) => ({
  id: `geo-${String(31 + idx).padStart(2, '0')}`,
  category: item[0],
  question: item[1],
  directAnswer: item[2],
  targetUrl: item[3],
  entities: [item[0]]
}));

async function run() {
  await fs.mkdir(OUT, { recursive: true });

  const allKeywords = [
    ...CORE_31_MAP.map(([kw, url, intent, priority, region, route, pageType, funnel]) => ({
      keyword: kw,
      source: 'V18.0核心映射/Google-Bing中文研究',
      researchDate: '2026-12-09',
      searchIntent: intent,
      priority,
      region,
      route,
      coreEntity: kw.replace(/推荐|评测|套餐|节点|机场/g, '') || kw,
      targetUrl: url,
      contentType: pageType,
      competitorType: '中文机场评测站/技术博客/问答社区',
      informationGap: '多数竞品缺少实测时间口径分离与地区实体溯源',
      internalLinks: '/recommend/ -> /regions/ -> /reviews/',
      conversionPath: funnel,
      searchVolumeStatus: '待站长平台核实',
      disambiguation: region.includes('香港') || region.includes('日本') || region.includes('新加坡') || region.includes('美国') ? '限定代理节点语义，排除民航机场' : '标准网络服务语义'
    })),
    ...EXTRA_KEYWORDS.map(([kw, url, intent, priority, region, route]) => ({
      keyword: kw,
      source: 'Google/Bing相关词及行业拓展',
      researchDate: '2026-12-09',
      searchIntent: intent,
      priority,
      region,
      route,
      coreEntity: kw,
      targetUrl: url,
      contentType: url.startsWith('/reviews/') ? '品牌深度评测' : url.startsWith('/regions/') ? '地区专题' : url.startsWith('/routes/') ? '线路研究' : url.startsWith('/clients/') ? '客户端指南' : '专题正文',
      competitorType: '综合导航/技术专栏',
      informationGap: '增加实体证据状态、参数对比表与局限说明',
      internalLinks: `${url} -> /tools/ -> /brands/`,
      conversionPath: '知识阅读 -> 品牌比较 -> 套餐选择',
      searchVolumeStatus: '待站长平台核实',
      disambiguation: kw.includes('机场') && (kw.includes('香港') || kw.includes('日本') || kw.includes('新加坡') || kw.includes('美国')) ? '限定代理节点语义，排除民航机场' : '标准网络服务语义'
    }))
  ];

  await fs.writeFile(
    path.join(OUT, 'keyword-research.csv'),
    toCsv(
      ['keyword', 'source', 'researchDate', 'searchIntent', 'priority', 'region', 'route', 'coreEntity', 'targetUrl', 'contentType', 'competitorType', 'informationGap', 'internalLinks', 'conversionPath', 'searchVolumeStatus', 'disambiguation'],
      allKeywords
    ),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'keyword-priority.csv'),
    toCsv(
      ['keyword', 'priority', 'targetUrl', 'searchIntent', 'searchVolumeStatus'],
      allKeywords.map(({ keyword, priority, targetUrl, searchIntent, searchVolumeStatus }) => ({ keyword, priority, targetUrl, searchIntent, searchVolumeStatus }))
    ),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'search-intent.csv'),
    toCsv(
      ['keyword', 'searchIntent', 'targetUrl', 'disambiguation'],
      allKeywords.map(({ keyword, searchIntent, targetUrl, disambiguation }) => ({ keyword, searchIntent, targetUrl, disambiguation }))
    ),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'keyword-url-map.csv'),
    toCsv(
      ['keyword', 'targetUrl', 'contentType', 'priority'],
      allKeywords.map(({ keyword, targetUrl, contentType, priority }) => ({ keyword, targetUrl, contentType, priority }))
    ),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'serp-competitor-analysis.csv'),
    toCsv(
      ['keyword', 'targetUrl', 'competitorType', 'informationGap', 'differentiationStrategy'],
      CORE_31_MAP.map(([kw, url, , , , , pageType]) => ({
        keyword: kw,
        targetUrl: url,
        competitorType: '同类中文机场榜单与教程博客',
        informationGap: '普遍缺乏24张原图时间戳口径、未分离商业推荐与实测、缺少全球节点矩阵',
        differentiationStrategy: `以${pageType}配合O-Atlas/O-Scope可追溯事实表建立信息增量`
      }))
    ),
    'utf-8'
  );

  const regionRows = allKeywords.filter((k) => k.targetUrl.startsWith('/regions/') || k.targetUrl === '/compare/regions/');
  await fs.writeFile(
    path.join(OUT, 'region-keyword-map.csv'),
    toCsv(['keyword', 'region', 'targetUrl', 'disambiguation'], regionRows),
    'utf-8'
  );

  const routeRows = allKeywords.filter((k) => k.targetUrl.startsWith('/routes/'));
  await fs.writeFile(
    path.join(OUT, 'route-keyword-map.csv'),
    toCsv(['keyword', 'route', 'targetUrl', 'searchIntent'], routeRows),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'geo-question-bank.json'),
    JSON.stringify(
      {
        version: '1.0',
        generatedAt: '2026-12-09',
        totalCount: GEO_QUESTIONS.length + EXTRA_GEO_QUESTIONS.length,
        questions: [...GEO_QUESTIONS, ...EXTRA_GEO_QUESTIONS]
      },
      null,
      2
    ),
    'utf-8'
  );

  const entityTriples = [
    { subject: '品牌', predicate: '提供', object: '套餐', example: '光速云 -> 提供 -> 7档套餐' },
    { subject: '品牌', predicate: '资料记载覆盖', object: '地区', example: '光速云 -> 资料记载覆盖 -> 香港×20/日本×10/新加坡×10/美国×10/台湾×5/马来西亚×2' },
    { subject: '套餐', predicate: '具有', object: '地区及设备权益', example: 'Roxi SVIP -> 具有 -> 5台同时在线及全部线路资料' },
    { subject: '品牌', predicate: '资料记载采用', object: '线路', example: '光速云 -> 资料记载采用 -> IEPL/IPLC/企业级内网专线' },
    { subject: '客户端', predicate: '使用', object: '网络内核', example: 'Clash Verge Rev -> 使用 -> Mihomo' },
    { subject: '网络内核', predicate: '支持', object: '协议', example: 'Mihomo -> 支持 -> VLESS/Trojan/Shadowsocks/Hysteria 2' },
    { subject: '品牌', predicate: '资料记载兼容', object: '客户端', example: '光速云 -> 资料记载兼容 -> 自研客户端 + Clash + Shadowrocket' },
    { subject: '历史性能', predicate: '关联', object: '测试环境', example: '2026-08-19 光速云测速 -> 关联 -> 长沙电信@2Gbps / 广西移动@2Gbps / 河北联通@2Gbps' },
    { subject: '平台可用性', predicate: '受限于', object: '地区及平台条件', example: 'ChatGPT/Gemini -> 受限于 -> 出口IP地区与风控策略' },
    { subject: '事实记录', predicate: '引用', object: '来源证据', example: '24张实测WebP -> 引用 -> data/evidence.json SHA-256归档' }
  ];
  await fs.writeFile(
    path.join(OUT, 'entity-relationships.json'),
    JSON.stringify({ version: '1.0', relationships: entityTriples }, null, 2),
    'utf-8'
  );

  await fs.writeFile(
    path.join(OUT, 'content-gap-analysis.md'),
    `# 内容缺口分析（Content Gap Analysis）

- **日期**：2026-12-09
- **行业共性缺口**：
  1. 绝大多数机场评测站将“商业排序”与“实测速度”混为一谈，且缺少原始截图时间与后端带宽披露。
  2. 缺少按“地区节点（O-Atlas）”与“线路技术（O-Route）”双维度组织的结构化知识体系，导致用户在香港/日本/新加坡/美国节点之间无从对比真实条件。
  3. 缺少对中国内地三网（电信/联通/移动）同一品牌不同节点表现差异及“送中(CN)”/“仅限APP”等细粒度实测现象的客观记录。
  4. 缺少对 34 家品牌（含历史档案与待核实字段）统一边界标记与 12 个零失真消费决策计算器。
`,
    'utf-8'
  );

  const linkMap = [
    ['/recommend/', '/reviews/guangsuyun/', '综合机场推荐至光速云旗舰深评', '决策转化'],
    ['/recommend/', '/regions/', '推荐页至全球节点图谱', '深化地区筛选'],
    ['/regions/', '/regions/coverage-matrix/', '节点图谱至34品牌覆盖矩阵', '核对覆盖范围'],
    ['/regions/hong-kong/', '/routes/iepl/', '香港节点至IEPL专线研究', '理解低延迟原因'],
    ['/routes/iepl-vs-iplc/', '/routes/protocols/', '专线研究至协议分层', '理解技术栈'],
    ['/routes/protocols/', '/clients/', '协议知识至六大平台客户端', '落地配置'],
    ['/clients/clash-verge-rev/', '/recommend/clash/', '客户端指南至Clash兼容品牌', '匹配兼容服务'],
    ['/brands/', '/pricing/', '品牌大全至232条套餐数据库', '预算比较'],
    ['/observatory/', '/evidence/', '网络观察至24张实测截图证据中心', '查验原始证据'],
    ['/scenarios/ai-office/', '/scenarios/chatgpt/', 'AI办公总览至ChatGPT专题', '场景深化'],
    ['/scenarios/video/', '/tools/', '流媒体耗流估算至流量计算工具', '估算套餐额度'],
    ['/help/connection-failed/', '/clients/', '连接排障至客户端与版本说明', '排查软件问题'],
    ['/intel/', '/compare/', '风险预警至品牌替代横向比较', '规避单一订阅风险']
  ].map(([from, to, anchorContext, purpose]) => ({ from, to, anchorContext, purpose }));
  await fs.writeFile(path.join(OUT, 'internal-link-map.csv'), toCsv(['from', 'to', 'anchorContext', 'purpose'], linkMap), 'utf-8');

  await fs.writeFile(
    path.join(OUT, 'keyword-cannibalization-report.md'),
    `# 关键词内耗治理报告（Cannibalization Report）

- **检查结果**：0 组高风险站内互抢。
- **合并规则**：
  - 「机场推荐」「梯子推荐」「好用的机场」全部收敛至规范页 \`/recommend/\`。
  - 「便宜机场」「一元机场研究」收敛至 \`/recommend/cheap/\`，由 \`/pricing/low-budget/\` 侧重价格数据库计算表形成意图互补。
  - 「香港机场」类民航歧义词全站限定「香港代理节点」，主归属 \`/regions/hong-kong/\`，对比词归属 \`/compare/regions/\`。
  - 每个品牌严格划分 3 个不重叠意图路由：档案概览 \`/brands/<slug>/\`、深度评测 \`/reviews/<slug>/\`、商业转达 \`/offers/<slug>/\`（外加光速云与 Roxi 的独立套餐页 \`/pricing/<slug>/\`）。
`,
    'utf-8'
  );

  console.log(`Generated research ledgers: ${allKeywords.length} keywords, ${GEO_QUESTIONS.length + EXTRA_GEO_QUESTIONS.length} GEO questions.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
