import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_FILE = path.join(ROOT, 'reference', 'raw', '推广机场品牌清单.txt');
const DATA_DIR = path.join(ROOT, 'data');

const COMMERCIAL_ORDER = [
  '光速云', '暮光加速', '飞猫云', '微风网络', '大佬云',
  '星岛梦', '极连云', '速界', '隐形人', 'U1S1',
  '唯兔云', '光年梯', '快狸', '二猫云', 'Roxi'
];

const ARCHIVE_ORDER = [
  '光速云', '暮光加速', '飞猫云', '微风网络', '大佬云',
  '星岛梦', '极连云', '速界', '隐形人', 'U1S1',
  '唯兔云', '光年梯', '快狸', '二猫云', 'Roxi',
  '小明Cloud', '无忧链接', 'Firefly', '宇宙云', '灵猫网络',
  '一翻云', 'SOGO云', '可信云', '闪跃', '全球云',
  '闪电鼠', '云界线', '榴莲云', '神行加速', '环球梯',
  '梯子云', '灵动云', '浪网', '边缘节点'
];

const SLUG_MAP = {
  '光速云': 'guangsuyun', '暮光加速': 'twilight', '飞猫云': 'flycat', '微风网络': 'breezenet',
  '大佬云': 'dalaoyun', '星岛梦': 'starland', '极连云': 'jilianyun', '速界': 'sujie',
  '隐形人': 'invisible', 'U1S1': 'u1s1', '唯兔云': 'weitu', '光年梯': 'guangnianti',
  '快狸': 'kuaili', '二猫云': 'ermaoyun', 'Roxi': 'roxi', '小明 Cloud': 'xiaoming',
  '小明Cloud': 'xiaoming', '无忧链接': 'worryfree', 'Firefly': 'firefly', '宇宙云': 'yuzhouyun',
  '灵猫网络': 'lingmaonet', '一翻云': 'yifanyun', 'SOGO云': 'sogoyun', '可信云': 'kexinyun',
  '闪跃': 'shanyue', '全球云': 'quanqiuyun', '闪电鼠': 'shandianshu', '云界线': 'yunjiexian',
  '榴莲云': 'liulianyun', '神行加速': 'shenxing', '环球梯': 'huanqiuti', '梯子云': 'tiziyun',
  '灵动云': 'lingdongyun', '浪网': 'langwang', '边缘节点': 'bianyuan'
};

const ACCENT_MAP = {
  guangsuyun: '#164C4A', twilight: '#2E5984', flycat: '#0F766E', breezenet: '#0369A1',
  dalaoyun: '#7C2D12', starland: '#4F46E5', jilianyun: '#0D9488', sujie: '#1D4ED8',
  invisible: '#374151', u1s1: '#B45309', weitu: '#BE185D', guangnianti: '#047857',
  kuaili: '#C2410C', ermaoyun: '#6D28D9', roxi: '#9A3412', xiaoming: '#2563EB',
  worryfree: '#059669', firefly: '#D97706', yuzhouyun: '#4338CA', lingmaonet: '#7E22CE',
  yifanyun: '#0284C7', sogoyun: '#0F766E', kexinyun: '#15803D', shanyue: '#E11D48',
  quanqiuyun: '#1E40AF', shandianshu: '#B45309', yunjiexian: '#334155', liulianyun: '#65A30D',
  shenxing: '#0891B2', huanqiuti: '#1E3A8A', tiziyun: '#0E7490', lingdongyun: '#5B21B6',
  langwang: '#0369A1', bianyuan: '#475569'
};

// Detailed brand metadata strictly derived from reference/raw/
const BRAND_PROFILES = {
  guangsuyun: {
    operatingSince: '2020',
    tagline: '老牌综合专线机场 · 双客户端架构与全周期覆盖',
    entrySummary: '轻量版 99元/年（折合 8.25元/月，69GB/月）；极速版 25元/月（168GB/月）；147元/次（247GB 总流量）',
    routes: ['IEPL专线', '企业级内网专线', 'IPLC（部分套餐）', 'Gomami/DMIT/NEBURST三网精品'],
    protocols: ['VLESS', 'Shadowsocks', 'AnyTLS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅（Clash / Shadowrocket）',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '部分套餐标注不限设备同时在线',
    multiplier: '全节点 1x 倍率（资料记载）',
    bandwidthClaim: '单节点最高 2.5Gbps（品牌资料）',
    payments: ['支付宝', '微信支付', 'USDT'],
    coupons: [{ code: 'AMM', kind: 'discount_coupon', kindLabel: '新人优惠码', note: '具体折扣与适用套餐以官方结算页为准；轻量版及147永久套餐资料记载不打折；极速版及定制套餐资料记载半年9折/年付8折/两年75折/三年7折。' }],
    regionCoverage: {
      'hong-kong': { status: 'verified', nodesCount: 20, note: '资料记载×20，Gomami三网精品，2026-08-19截图含20个HK专线/VLESS及2个电信HK节点' },
      'taiwan': { status: 'verified', nodesCount: 5, note: '资料记载×5，NEBURST三网精品，2026-08-19截图含TW01-05(SS)及01-10(VLESS)' },
      'japan': { status: 'verified', nodesCount: 10, note: '资料记载×10，NEBURST三网精品，2026-08-19截图含JP01-10' },
      'singapore': { status: 'verified', nodesCount: 10, note: '资料记载×10，Gomami三网精品，2026-08-19截图含SG01-10' },
      'united-states': { status: 'verified', nodesCount: 10, note: '资料记载×10，DMIT三网精品，2026-08-19截图含US01-10' },
      'malaysia': { status: 'verified', nodesCount: 2, note: '资料记载×2，2026-08-19截图含马来西亚01-02' },
      'united-kingdom': { status: 'verified', nodesCount: null, note: '资料提及覆盖且2026-08-19截图含英国01节点' },
      'france': { status: 'verified', nodesCount: null, note: '资料提及覆盖且2026-08-19截图含法国01节点' },
      'germany': { status: 'verified', nodesCount: null, note: '资料提及覆盖且2026-08-19截图含德国01节点' },
      'turkey': { status: 'verified', nodesCount: null, note: '资料提及覆盖且2026-08-19截图含土耳其01节点' },
      'thailand': { status: 'verified', nodesCount: null, note: '资料提及覆盖且2026-08-19截图含泰国01节点' },
      'brazil': { status: 'vendor_reported', nodesCount: null, note: '品牌资料提及覆盖巴西地区，具体节点数未披露' }
    }
  },
  twilight: {
    operatingSince: '2023',
    tagline: 'BGP智能调度与全平台多设备兼容',
    entrySummary: '年付轻量版 109元/年（约9.08元/月，70GB/月）；基础版 20元/月（120GB/月）',
    routes: ['BGP智能调度', '专线级出口'],
    protocols: [],
    clientMode: 'unknown',
    clientModeLabel: '支持全平台客户端（具体订阅政策待核实）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '支持多设备同时在线（具体上限未明确）',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'muguang5555', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围以结账时显示为准' }],
    regionCoverage: {}
  },
  flycat: {
    operatingSince: '2023',
    tagline: '专属客户端免配订阅 · 亚太欧美覆盖',
    entrySummary: '学生版 84元/年（折合7元/月，50GB/月）；星耀版 25元/月（150GB/月）',
    routes: ['品牌资料标注轻量高速连接（具体专线类型待核实）'],
    protocols: ['Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用（第三方订阅政策未明确）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '未提供明确数字',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'flycat888', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围以官方页面为准' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港；2026-08-11截图含节点测速' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  breezenet: {
    operatingSince: '2023',
    tagline: 'IEPL专线与VLESS协议 · 阶梯式大流量套餐',
    entrySummary: '清风年付 137元/年（约11.42元/月，100GB/月）；乘风月付 27元/月（200GB/月）',
    routes: ['IEPL专线', '原生IP资料'],
    protocols: ['VLESS'],
    clientMode: 'unknown',
    clientModeLabel: '支持多平台（第三方订阅细节待核实）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '未明确标明上限',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'flat888', kind: 'discount_coupon', kindLabel: '优惠码', note: '历史摘要曾记录7元/月50GB旧套餐，现以详细表清风137元/年为准' }],
    regionCoverage: {
      'hong-kong': { status: 'verified', nodesCount: 15, note: '2026-07-19 50节点VLESS实测截图可见香港01–15；资料明确列出覆盖香港' },
      'taiwan': { status: 'verified', nodesCount: 5, note: '2026-07-19实测截图可见台湾01–05（台湾02该次测得0.00B）' },
      'singapore': { status: 'verified', nodesCount: 10, note: '2026-07-19实测截图可见新加坡01–10；资料明确列出覆盖新加坡' },
      'japan': { status: 'verified', nodesCount: 10, note: '2026-07-19实测截图可见日本01–10；资料明确列出覆盖日本' },
      'united-states': { status: 'verified', nodesCount: 10, note: '2026-07-19实测截图可见美国01–10；资料明确列出覆盖美国' }
    }
  },
  dalaoyun: {
    operatingSince: '2024',
    tagline: '年付低预算入门档 · IEPL与VLESS双端兼容',
    entrySummary: '年付折合约 5.6元/月（60GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未明确标明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'dly888', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载季付及以上7折（适用条件待核实）' }],
    regionCoverage: {}
  },
  starland: {
    operatingSince: '2020',
    tagline: 'IEPL专线与1倍流量不限设备 · 多周期及一次性包',
    entrySummary: '贴心小包 96元/年（折合8元/月，60GB/月）；超量150G 25元/月',
    routes: ['IEPL专线'],
    protocols: ['Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'unknown',
    clientModeLabel: '跨平台支持（具体客户端细节待核实）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载不限设备使用',
    multiplier: '资料记载 1 倍流量',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'nmw888', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣以官方说明为准' }],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖香港' },
      'taiwan': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖台湾' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖日本' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖新加坡' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖美国' },
      'south-korea': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖韩国' }
    }
  },
  jilianyun: {
    operatingSince: '2024',
    tagline: '18元月付入门100GB · IEPL专线与双端支持',
    entrySummary: '18元/月（100GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: [],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方客户端支持',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'ji8888', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {}
  },
  sujie: {
    operatingSince: '2024',
    tagline: '强调AI工具访问场景 · IEPL与VLESS',
    entrySummary: '25元/月（150GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS', 'Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'sss1111', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {}
  },
  invisible: {
    operatingSince: '2024',
    tagline: '企业级IPLC宣传 · 专属客户端不提供订阅链接',
    entrySummary: '星耀风暴年付 109元/年（约9.08元/月，80GB/月）；白银纪元 24元/月（144GB/月）',
    routes: ['企业级IPLC专线（品牌资料，非独立验证）'],
    protocols: [],
    clientMode: 'proprietary',
    clientModeLabel: '仅专属客户端登录即用，明确不提供第三方订阅链接',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '资料记载支持多设备同时在线',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [
      { code: 'yxr888', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '旧摘要与详细表存在差异待核实' },
      { code: 'moon80', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '资料称8折，适用范围未标注' }
    ],
    regionCoverage: {}
  },
  u1s1: {
    operatingSince: '2025',
    tagline: 'IPLC专线定位 · 高配月付最高1500GB',
    entrySummary: '就是好用包 96元/年（折合8元/月，60GB/月）；普通人真够了包 20元/月（120GB/月）',
    routes: ['IPLC专线'],
    protocols: ['Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'unknown',
    clientModeLabel: '客户端与第三方订阅政策待核实',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载不限设备同时连接',
    multiplier: '未提供说明',
    bandwidthClaim: '2000Mbps 标称带宽（非实测）',
    payments: [],
    coupons: [{ code: 'akaka', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣待核实；旧文1000GB一次性包未入详细表暂不列为在售' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  weitu: {
    operatingSince: '2023',
    tagline: 'IPLC与Trojan协议 · 含节假日限时及一次性多档',
    entrySummary: '年付限量款 79.90元/年（45GB/月）；普通版 19.90元/月（150GB/月）；节假日限时 14.9元/月（100GB/月）',
    routes: ['IPLC专线'],
    protocols: ['Trojan', 'Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'unknown',
    clientModeLabel: '客户端政策待核实',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载不限速及不限设备连接',
    multiplier: '资料记载 1 倍流量',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'weitu666', kind: 'discount_coupon', kindLabel: '优惠码', note: '限量款与节假日档不可默认长期在售' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  guangnianti: {
    operatingSince: '2025',
    tagline: '18元月付110GB · IEPL与VLESS双端兼容',
    entrySummary: '18元/月（110GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS', 'Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'gnt6666', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {}
  },
  kuaili: {
    operatingSince: '待核实',
    tagline: '内网穿透专线与VLESS · 一次性订阅可导Clash',
    entrySummary: '月付15元/50GB起；年付120元/30GB（重置周期原文未注明）',
    routes: ['内网穿透专线', '三网优化'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端（Clash / Shadowrocket 资料标注仅限一次性订阅）',
    supportsClash: 'conditional',
    supportsShadowrocket: 'conditional',
    deviceLimit: '未提供明确数字',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [
      { code: 'kl888', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料标注 8 折' },
      { code: 'kuaili101', kind: 'discount_coupon', kindLabel: '三年付优惠码', note: '资料标注三年付 6 折' }
    ],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖香港（数量未提供）' },
      'taiwan': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖台湾（数量未提供）' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖日本（数量未提供）' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '资料列出新加坡，原“新加坡×”残缺不计作具体数量' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖美国（数量未提供）' },
      'malaysia': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖马来西亚' },
      'thailand': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖泰国' },
      'germany': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖德国' }
    }
  },
  ermaoyun: {
    operatingSince: '2023',
    tagline: '全线IEPL专线与独家客户端 · 不限设备数量',
    entrySummary: '二猫年付小包 89元/年（折合7.42元/月，60GB/月）；白猫套餐 20元/月（130GB/月）',
    routes: ['IEPL专线'],
    protocols: ['VLESS', 'Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'proprietary',
    clientModeLabel: '独家定制客户端（第三方订阅政策未明确）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载账号不限设备连接数',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'ermao5555', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  roxi: {
    operatingSince: '2026',
    tagline: 'VIP/SVIP分级专线与免费限速档 · 支持多链稳定币支付',
    entrySummary: 'VIP月付优惠 18.75元（原价25元，300GB）；SVIP月付优惠 37.50元（原价50元，800GB）；另设免费限速5Mbps档',
    routes: ['IEPL高速专线（VIP/SVIP页面资料）', '独享原生住宅家宽ISP（仅SVIP页面资料）'],
    protocols: [],
    clientMode: 'unknown',
    clientModeLabel: 'Windows/macOS/Android/iOS 客户端及 Clash 订阅支持情况待核实',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: 'VIP 3台 / SVIP 5台（均含路由器）/ 免费套餐 1台',
    multiplier: '未提供说明',
    bandwidthClaim: 'VIP 标称 500M / SVIP 标称 1000M / 免费套餐限速 5Mbps',
    payments: ['支付宝（3-10秒自动开通资料）', '微信支付（3-10秒自动开通资料）', 'USDT', 'USDC'],
    coupons: [{ code: 'leon', kind: 'invite_code', kindLabel: '注册邀请码', note: '邀请码 leon 仅作注册归因与官方活动邀请福利，不等同于折扣优惠码；具体福利以官方当前规则为准。' }],
    regionCoverage: {}
  },
  xiaoming: {
    operatingSince: '2024',
    tagline: '低价大流量月付5元起 · 365天全年总量包',
    entrySummary: '月付 5元/600GB 起；365天全年总量包 20元/600GB、40元/2000GB（非每月重置）',
    routes: ['内网穿透专线（原文用语）', 'Gomami三网精品（香港/新加坡补充资料）'],
    protocols: ['VLESS'],
    clientMode: 'third_party',
    clientModeLabel: '支持第三方订阅导入（Clash / Shadowrocket）',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'xm688', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣待核实' }],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '资料记载覆盖且标注Gomami三网精品' },
      'taiwan': { status: 'vendor_reported', nodesCount: null, note: '资料记载覆盖台湾' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '资料记载覆盖日本' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '资料记载覆盖且标注Gomami三网精品' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '资料记载覆盖美国' }
    }
  },
  worryfree: {
    operatingSince: '2025',
    tagline: '轻度及跨境小包 · 专属端免配订阅与7月实测解锁记录',
    entrySummary: 'MINI链接 79元/年（约6.58元/月，40GB/月）；舒心链接 19元/月（100GB/月）',
    routes: ['专线及无倍率宣传（资料记载）'],
    protocols: ['VLESS（2026-07-18实测截图）'],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用（旧汇总曾提及第三方订阅，保留两份记录待核实）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载不限设备数量',
    multiplier: '资料记载无倍率',
    bandwidthClaim: '资料记载不限速',
    payments: [],
    coupons: [{ code: 'wuyou666', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {
      'hong-kong': { status: 'verified', nodesCount: 15, note: '2026-07-18 50节点VLESS实测截图含香港HKG-01至15' },
      'taiwan': { status: 'verified', nodesCount: 5, note: '2026-07-18实测截图含台湾TPE-01至05' },
      'singapore': { status: 'verified', nodesCount: 10, note: '2026-07-18实测截图含新加坡SIN-01至10' },
      'japan': { status: 'verified', nodesCount: 10, note: '2026-07-18实测截图含日本TYO-01至10' },
      'united-states': { status: 'verified', nodesCount: 10, note: '2026-07-18实测截图含美国LAX-01至10' }
    }
  },
  firefly: {
    operatingSince: '待核实',
    tagline: 'IPLC专线与原生IP定位 · 含8月历史多周期对照记录',
    entrySummary: '年付版 96元/年（折合8元/月，60GB/月）；Firefly Lite 25元/月（150GB/月）',
    routes: ['IPLC专线', '原生IP资料'],
    protocols: ['VLESS'],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用，不提供订阅链接',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '资料记载不限客户端及设备数量',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: ['支付宝（历史资料）', 'USDT（历史资料）'],
    coupons: [{ code: 'firefly', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料标注 8 折（年付版不适用）' }],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖香港' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖新加坡' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖日本' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖美国' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' }
    }
  },
  yuzhouyun: {
    operatingSince: '历史档案',
    tagline: '历史品牌档案 · 96元/年起与VLESS（多字段待核实）',
    entrySummary: '历史起价 96元/年（月流量、完整套餐及现行客户端政策待核实）',
    routes: ['三网优化', '智能负载均衡（历史品牌资料）'],
    protocols: ['VLESS'],
    clientMode: 'unknown',
    clientModeLabel: '客户端与使用方式未提供',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '待核实',
    multiplier: '待核实',
    bandwidthClaim: '资料标注 60+ 节点（历史）',
    payments: [],
    coupons: [{ code: 'YUZHOU553', kind: 'discount_coupon', kindLabel: '历史优惠码', note: '历史资料称新用户8折，当前有效性未验证' }],
    regionCoverage: {}
  },
  lingmaonet: {
    operatingSince: '2025',
    tagline: '专属客户端与1倍流量 · 年付小包85元至大流量年付',
    entrySummary: '年付小包 85元/年（约7.08元/月，45GB/月）；月付Small 25元/月（150GB/月）',
    routes: ['专线宣传（具体类型待核实）'],
    protocols: ['Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用，不提供订阅链接',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '资料记载不限设备使用',
    multiplier: '资料记载 1 倍流量',
    bandwidthClaim: '资料记载不限速',
    payments: [],
    coupons: [
      { code: 'lmao888', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '历史摘要存在差异' },
      { code: 'lingmao', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '资料称8折，年付小包不适用' }
    ],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖香港' },
      'taiwan': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖台湾' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖日本' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖美国' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '品牌资料明确列出覆盖新加坡' }
    }
  },
  yifanyun: {
    operatingSince: '2025',
    tagline: 'IEPL物理专线 + Hysteria 2/VLESS-Reality/SS三协议',
    entrySummary: '年付小包 98元/年（60GB/月）；轻享版 20元/月（150GB/月）',
    routes: ['IEPL物理专线', '原生住宅IP资料'],
    protocols: ['Hysteria 2', 'VLESS-Reality', 'Shadowsocks'],
    clientMode: 'unknown',
    clientModeLabel: '支持多协议选择（具体订阅规则待核实）',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '资料记载不限设备数量',
    multiplier: '未提供说明',
    bandwidthClaim: '单节点 2Gbps（品牌资料）',
    payments: [],
    coupons: [{ code: '1FLYYUN', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载 9 折' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  sogoyun: {
    operatingSince: '待核实',
    tagline: '全线IEPL+三网BGP · 专属客户端覆盖含软路由',
    entrySummary: '小包年付版 98元/年（约8.17元/月，60GB/月）；基础版 25元/月（150GB/月）',
    routes: ['IEPL专线', '三网BGP优化'],
    protocols: ['VLESS', 'Shadowsocks（2026-08-11实测截图）'],
    clientMode: 'proprietary',
    clientModeLabel: '自研客户端登录即用（明确注明不提供订阅链接）',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '资料记载不限设备数量',
    multiplier: '未提供说明',
    bandwidthClaim: '资料记载覆盖15个国家和地区（未列完整名单）',
    payments: [],
    coupons: [
      { code: 'SOGO10000', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '资料称9折，限制未标注' },
      { code: 'sss777', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '候选备用代码' }
    ],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  kexinyun: {
    operatingSince: '2024',
    tagline: 'IEPL与VLESS · 25元/150GB与第三方客户端支持',
    entrySummary: '25元/月（150GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS', 'Shadowsocks（测速截图）'],
    clientMode: 'third_party',
    clientModeLabel: '支持第三方客户端',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'kkk333', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {}
  },
  shanyue: {
    operatingSince: '待核实',
    tagline: 'IPLC纯专线定位 · 专属客户端四档月付与年付',
    entrySummary: '闪跃年付版 96元/年（折合8元/月，60GB/月）；闪动 24元/月（150GB/月）',
    routes: ['IPLC纯专线（品牌资料）', '原生IP资料'],
    protocols: [],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用，不提供订阅链接',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'shanyue', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料标注8折（仅限闪动/飞跃/瞬移/跃迁，年付版不适用）' }],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  quanqiuyun: {
    operatingSince: '待核实',
    tagline: 'Trojan/Shadowsocks双协议 · BGP与IPLC/IEPL中转',
    entrySummary: '轻量版 99元/年（约8.25元/月，59GB/月）；BGP入门方案 20元/月（120GB/月）',
    routes: ['IPLC/IEPL专线中转', 'BGP智能优化'],
    protocols: ['Trojan', 'Shadowsocks'],
    clientMode: 'proprietary',
    clientModeLabel: '专属客户端登录即用，不提供订阅链接',
    supportsClash: 'unsupported',
    supportsShadowrocket: 'unsupported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '2Gbps+ 带宽资源与 60+ 节点（品牌资料）',
    payments: [],
    coupons: [
      { code: 'qq88', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '资料称8折，限制未标注' },
      { code: 'qqy7777', kind: 'discount_coupon', kindLabel: '候选优惠码', note: '候选备用代码' }
    ],
    regionCoverage: {
      'hong-kong': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含香港' },
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含台湾' },
      'singapore': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含新加坡' },
      'japan': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含日本' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-10-19历史文本测速记录含美国' }
    }
  },
  shandianshu: {
    operatingSince: '2024',
    tagline: '低预算年付约5.6元/月档 · IEPL与VLESS',
    entrySummary: '年付折合约 5.6元/月（60GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'sd88', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载季付及以上7折' }],
    regionCoverage: {}
  },
  yunjiexian: {
    operatingSince: '2024',
    tagline: '低预算年付约5.6元/月档 · IEPL与VLESS双推广记录',
    entrySummary: '年付折合约 5.6元/月（60GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'yjx888', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载季付及以上7折；另有备用推广代码 HBaZ91c6 归档' }],
    regionCoverage: {}
  },
  liulianyun: {
    operatingSince: '2024',
    tagline: '低预算年付约5.6元/月档 · 协议未统一披露',
    entrySummary: '年付折合约 5.6元/月（60GB/月），协议类型待补充',
    routes: ['IEPL专线'],
    protocols: [],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'll88', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载季付及以上7折' }],
    regionCoverage: {}
  },
  shenxing: {
    operatingSince: '2024',
    tagline: '14元/月折算中端年付档 · 120GB/月双倍入门流量',
    entrySummary: '年付折合约 14元/月（120GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'xs0077', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载新用户7折' }],
    regionCoverage: {}
  },
  huanqiuti: {
    operatingSince: '2024',
    tagline: '低预算年付约5.6元/月档 · 保留原始无Hash推广结构',
    entrySummary: '年付折合约 5.6元/月（60GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '自研客户端 + 第三方订阅导入',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: [],
    coupons: [{ code: 'HQ66', kind: 'discount_coupon', kindLabel: '优惠码', note: '资料记载季付及以上7折' }],
    regionCoverage: {}
  },
  tiziyun: {
    operatingSince: '2025',
    tagline: '约7.4元/月折算档 · 自研全平台与通用订阅双支持',
    entrySummary: '年付折合约 7.4元/月（60GB/月），完整套餐表待补充',
    routes: ['IEPL专线'],
    protocols: ['VLESS'],
    clientMode: 'dual',
    clientModeLabel: '全平台自研客户端 + 通用订阅双支持',
    supportsClash: 'vendor_reported',
    supportsShadowrocket: 'vendor_reported',
    deviceLimit: '未提供说明',
    multiplier: '未提供说明',
    bandwidthClaim: '60+节点、2Gbps+独立带宽与500Mbps高峰冗余（品牌资料）',
    payments: [],
    coupons: [{ code: 'tiziyun', kind: 'discount_coupon', kindLabel: '优惠码', note: '具体折扣与适用范围待核实' }],
    regionCoverage: {
      'hong-kong': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖香港枢纽' },
      'japan': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖日本枢纽' },
      'singapore': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖新加坡枢纽' },
      'united-states': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖美国枢纽' },
      'taiwan': { status: 'vendor_reported', nodesCount: null, note: '资料明确列出覆盖台湾枢纽' }
    }
  },
  lingdongyun: {
    operatingSince: '2025（历史档案）',
    tagline: '2026-08-09历史档案 · 多周期大流量与7月第三方测试摘要',
    entrySummary: '历史记录：穿云年付 99元/年（70GB/月）；拂风月付 20元/月（100GB/月）— 历史档不默认在售',
    routes: ['IEPL专线（历史档案）'],
    protocols: ['VLESS'],
    clientMode: 'unknown',
    clientModeLabel: '历史资料未明确第三方订阅政策',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '历史资料标注不限速不限设备',
    multiplier: '未提供说明',
    bandwidthClaim: '未明确标称',
    payments: ['支付宝（历史资料）', 'USDT（历史资料）'],
    coupons: [],
    regionCoverage: {
      'taiwan': { status: 'historical', nodesCount: null, note: '2026-07-20/21历史测试摘要记录台湾落地被NF/D+识别为ES' },
      'united-states': { status: 'historical', nodesCount: null, note: '2026-07-20/21历史测试摘要记录美国01整节点失败' }
    }
  },
  langwang: {
    operatingSince: '历史档案',
    tagline: '2026-08-09历史档案 · IEPL多价格层级（入门流量缺字段）',
    entrySummary: '历史记录：年付标准 119元/年（80GB/月）；入门月付 30元（流量带遮挡未提供）— 历史档不默认在售',
    routes: ['IEPL专线（历史档案）'],
    protocols: [],
    clientMode: 'unknown',
    clientModeLabel: '历史档案未提供客户端及订阅政策',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '待核实',
    multiplier: '待核实',
    bandwidthClaim: '待核实',
    payments: [],
    coupons: [],
    regionCoverage: {}
  },
  bianyuan: {
    operatingSince: '历史档案',
    tagline: '2026-08-09历史档案 · 高速直连/IPLC多线路自动分配',
    entrySummary: '历史记录：限时月付 15元/72GB；限时年付 108元/45GB每月 — 历史档不默认在售',
    routes: ['高速直连 / IPLC多线路自动分配（历史档案）'],
    protocols: [],
    clientMode: 'unknown',
    clientModeLabel: '历史档案未提供客户端细节',
    supportsClash: 'unknown',
    supportsShadowrocket: 'unknown',
    deviceLimit: '待核实',
    multiplier: '待核实',
    bandwidthClaim: '待核实',
    payments: ['支付宝（历史资料）', '微信支付（历史资料）', 'USDT（历史资料）'],
    coupons: [{ code: 'TH888', kind: 'discount_coupon', kindLabel: '历史优惠码', note: '历史档案标注8折，当前有效性未知' }],
    regionCoverage: {}
  }
};

function normalizeBrandName(rawHeading) {
  let clean = rawHeading
    .replace(/^##\s+\d+\.\s*/, '')
    .replace(/^\*\*34\s+品牌名称：\*\*\s*/, '')
    .replace(/｜.*$/, '')
    .trim();
  if (clean === '小明 Cloud') clean = '小明Cloud';
  return clean;
}

function parsePriceValue(str) {
  const m = str.replace(/,/g, '').match(/([0-9]+(?:\.[0-9]+)?)/);
  return m ? Number(m[1]) : null;
}

function parseTrafficValue(str) {
  if (!str || !str.trim()) return { amountGb: null, display: '原文未标明' };
  const s = str.trim();
  const tb = s.match(/([0-9]+(?:\.[0-9]+)?)\s*T(?:B)?/i);
  if (tb) return { amountGb: Math.round(Number(tb[1]) * 1000), display: s };
  const gb = s.match(/([0-9]+(?:\.[0-9]+)?)\s*G(?:B)?/i);
  if (gb) return { amountGb: Number(gb[1]), display: s };
  return { amountGb: null, display: s };
}

function normalizeBillingCycle(raw) {
  const s = raw.trim();
  if (s.includes('三年')) return 'three_year';
  if (s.includes('两年')) return 'two_year';
  if (s.includes('半年')) return 'semi_annual';
  if (s.includes('季')) return 'quarterly';
  if (s.includes('年') || s === '1年') return 'yearly';
  if (s.includes('一次性')) return 'one_time';
  if (s.includes('月')) return 'monthly';
  return 'other';
}

function billingCycleLabel(cycle) {
  const map = {
    monthly: '月付', quarterly: '季付', semi_annual: '半年付',
    yearly: '年付', two_year: '两年付', three_year: '三年付',
    one_time: '一次性流量包', free: '免费套餐', other: '其他'
  };
  return map[cycle] || '其他';
}

function monthlyEquivalent(price, cycle) {
  if (price === null || price === undefined) return null;
  if (cycle === 'monthly') return price;
  if (cycle === 'quarterly') return Number((price / 3).toFixed(2));
  if (cycle === 'semi_annual') return Number((price / 6).toFixed(2));
  if (cycle === 'yearly') return Number((price / 12).toFixed(2));
  if (cycle === 'two_year') return Number((price / 24).toFixed(2));
  if (cycle === 'three_year') return Number((price / 36).toFixed(2));
  return null;
}

async function run() {
  const text = await fs.readFile(RAW_FILE, 'utf-8');
  const evidenceRaw = JSON.parse(await fs.readFile(path.join(DATA_DIR, 'evidence.json'), 'utf-8'));

  // 1. site-config.json
  const siteConfig = {
    domain: 'https://jichango.homes',
    brandZh: '机场O',
    brandEn: 'JichangO',
    concept: 'Orbit of Connectivity',
    slogan: '探索连接的每一种可能。',
    subtitle: '从全球节点、网络线路到品牌评测，发现更适合自己的网络服务。',
    themeName: 'O-Orbit 环形科技编辑风',
    language: 'zh-CN',
    indexable: true,
    primaryBrandId: 'guangsuyun',
    telegramHandle: '@XXFF555333',
    telegramUrl: 'https://t.me/XXFF555333',
    copyrightYear: 2026,
    lastUpdated: '2026-12-09',
    guangsuyunHomeFixedPlanNames: [
      '光速云·极速版',
      '光速云·量子版',
      '光速云·轻量版',
      '光速云·致敬斯诺克147永久套餐'
    ]
  };
  await fs.writeFile(path.join(DATA_DIR, 'site-config.json'), JSON.stringify(siteConfig, null, 2), 'utf-8');

  // 2. Parse brands, plans, and 2026-10-19 historical text speed tables
  const sections = text.split(/\n(?=##\s+\d+\.|\*\*34\s+品牌名称：\*\*)/);
  const brands = [];
  const plans = [];
  const historicalTextPerf = [];

  for (const sec of sections) {
    const firstLine = sec.split('\n')[0].trim();
    if (!firstLine.startsWith('## ') && !firstLine.startsWith('**34 品牌名称：**')) continue;
    if (firstLine.includes('商业展示顺序') || firstLine.includes('全部品牌档案')) continue;

    const name = normalizeBrandName(firstLine);
    const slug = SLUG_MAP[name];
    const profile = BRAND_PROFILES[slug];
    if (!profile) throw new Error(`Missing profile for ${slug}`);

    const commercialIdx = COMMERCIAL_ORDER.indexOf(name);
    const commercialRank = commercialIdx >= 0 ? commercialIdx + 1 : null;
    const archiveOrder = ARCHIVE_ORDER.indexOf(name) + 1;

    let urlMatches = [...sec.matchAll(/https?:\/\/[^\s`)"<>；，。]+/g)].map((m) =>
      m[0].replace(/^https:\/\/https:\/\//, 'https://')
    );
    const primaryUrl =
      slug === 'roxi'
        ? 'https://www.roxi123.us/leon'
        : slug === 'guangsuyun'
          ? 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
          : urlMatches[0] || '';

    const isHistorical = sec.includes('档案状态：historical') || sec.includes('历史注册链接');
    const lines = sec.split('\n');

    // Parse historical speedtest table (2026-10-19)
    let inHistSpeed = false;
    for (const line of lines) {
      if (line.includes('历史测速资料')) {
        inHistSpeed = true;
        continue;
      }
      if (inHistSpeed && line.startsWith('### ')) inHistSpeed = false;
      if (inHistSpeed && line.includes('|') && !line.includes('地区') && !line.startsWith('|---')) {
        const cols = line.split('|').map((c) => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1);
        if (cols.length >= 3 && cols[0] && cols[0] !== '暂无测速数据') {
          const lat = parsePriceValue(cols[1]);
          const dl = parsePriceValue(cols[2]);
          if (lat !== null || dl !== null) {
            historicalTextPerf.push({
              id: `hist-${slug}-${cols[0]}`,
              brandId: slug,
              brandName: name,
              regionName: cols[0],
              latencyMs: lat,
              downloadMbps: dl,
              testedDate: '2026-10-19',
              timeSlot: '非晚高峰（原文标注）',
              dataStatus: 'historical',
              dataStatusLabel: '历史记录',
              note: '用户提供的历史文字记录，无原始截图与测试后端详情，不参与横向性能排名。'
            });
          }
        }
      }
    }

    // Parse pricing rows
    let currentTableContext = 'current';
    let brandPlanIndex = 0;
    for (const line of lines) {
      if (line.includes('历史补充套餐') || line.includes('套餐价格（2026-08-09历史记录）')) {
        currentTableContext = 'historical';
      }
      if (line.includes('|') && (line.includes('¥') || line.includes('￥')) && !line.trim().startsWith('|---')) {
        const cells = line
          .split('|')
          .map((c) => c.trim())
          .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        const planName = cells[0] || '';
        const cycleRaw = cells[1] || '';
        const priceRaw = cells[2] || '';
        const trafficRaw = cells.length >= 5 ? cells[3] : '';
        const resetRaw = cells.length >= 5 ? cells[4] : cells[3] || '';

        const price = parsePriceValue(priceRaw);
        const cycle = normalizeBillingCycle(cycleRaw);
        const { amountGb, display: trafficDisplay } = parseTrafficValue(trafficRaw);

        let resetPeriod = 'monthly';
        if (cycle === 'one_time' || resetRaw.includes('一次性') || resetRaw.includes('不过期')) {
          resetPeriod = 'one_time';
        } else if (resetRaw.includes('1年') || resetRaw.includes('全年')) {
          resetPeriod = 'yearly_total';
        } else if (resetRaw.includes('未注明')) {
          resetPeriod = 'unknown';
        }

        // Roxi original prices per §13
        let originalPriceCny = null;
        if (slug === 'roxi') {
          if (planName.includes('VIP 月付')) originalPriceCny = 25;
          if (planName.includes('VIP 季付')) originalPriceCny = 68;
          if (planName.includes('SVIP 月付')) originalPriceCny = 50;
          if (planName.includes('SVIP 季付')) originalPriceCny = 127.5;
        }

        const isHistPlan = isHistorical || currentTableContext === 'historical';
        brandPlanIndex++;
        plans.push({
          id: `${slug}-plan-${brandPlanIndex}`,
          brandId: slug,
          brandName: name,
          planName,
          billingCycle: cycle,
          billingCycleLabel: billingCycleLabel(cycle),
          priceCny: price,
          originalPriceCny,
          monthlyEquivalentCny: monthlyEquivalent(price, cycle),
          currency: 'CNY',
          trafficGb: amountGb,
          trafficDisplay: trafficDisplay || '原文未标明',
          trafficCycle: resetPeriod,
          trafficCycleLabel:
            resetPeriod === 'one_time'
              ? '一次性总流量'
              : resetPeriod === 'yearly_total'
                ? '全年总流量'
                : resetPeriod === 'unknown'
                  ? '重置周期未注明'
                  : '每月重置',
          deviceLimit: slug === 'roxi' ? (planName.includes('SVIP') ? '5台（含路由）' : '3台（含路由）') : profile.deviceLimit,
          saleStatus: isHistPlan ? 'historical' : 'vendor_reported',
          saleStatusLabel: isHistPlan ? '历史记录' : '资料记载',
          sourceId: 'src-brand-list-v2',
          verifiedDate: '2026-12-09'
        });
      }
    }

    // Add Roxi Free Tier explicitly
    if (slug === 'roxi') {
      brandPlanIndex++;
      plans.push({
        id: 'roxi-plan-free',
        brandId: 'roxi',
        brandName: 'Roxi',
        planName: 'Roxi 免费套餐',
        billingCycle: 'free',
        billingCycleLabel: '免费套餐',
        priceCny: 0,
        originalPriceCny: null,
        monthlyEquivalentCny: 0,
        currency: 'CNY',
        trafficGb: null,
        trafficDisplay: '每日限额（具体GB数未公布）',
        trafficCycle: 'daily_cap',
        trafficCycleLabel: '每日限额',
        deviceLimit: '1台同时在线',
        saleStatus: 'vendor_reported',
        saleStatusLabel: '资料记载',
        sourceId: 'src-brand-list-v2',
        verifiedDate: '2026-12-09'
      });
    }

    const brandEvidence = evidenceRaw.items.filter((e) => e.brandId === slug);

    brands.push({
      id: slug,
      slug,
      name,
      archiveOrder,
      commercialRank,
      isPrimaryRecommended: slug === 'guangsuyun',
      isRecommended: commercialRank !== null,
      recommendationLabel:
        slug === 'guangsuyun'
          ? '第一商业主推'
          : commercialRank !== null
            ? `重点商业推荐 #${String(commercialRank).padStart(2, '0')}`
            : isHistorical
              ? '历史收录档案'
              : '收录品牌档案',
      accentColor: ACCENT_MAP[slug],
      operatingStatus: isHistorical ? 'historical' : 'vendor_reported',
      operatingStatusLabel: isHistorical ? '历史档案（待核验）' : '资料收录',
      operatingSince: profile.operatingSince,
      tagline: profile.tagline,
      entrySummary: profile.entrySummary,
      hasCompletePlanTable: brandPlanIndex > 0,
      planCount: brandPlanIndex,
      routes: profile.routes,
      protocols: profile.protocols,
      clientMode: profile.clientMode,
      clientModeLabel: profile.clientModeLabel,
      supportsClash: profile.supportsClash,
      supportsShadowrocket: profile.supportsShadowrocket,
      deviceLimit: profile.deviceLimit,
      multiplier: profile.multiplier,
      bandwidthClaim: profile.bandwidthClaim,
      payments: profile.payments,
      coupons: profile.coupons,
      affiliateUrl: primaryUrl,
      alternateUrls: urlMatches.slice(1),
      evidenceIds: brandEvidence.map((e) => e.id),
      evidenceCount: brandEvidence.length,
      hasHistoricalTextPerf: historicalTextPerf.some((h) => h.brandId === slug),
      userFeedback:
        slug === 'roxi'
          ? {
              status: 'user_supplied',
              statusLabel: '用户反馈（非编辑实测）',
              content: '用户反馈称长期使用 Roxi 自带免费节点，晚高峰可连，注册填写邀请码 leon 双方有活动福利。该内容属于个人使用体验记录，不代表本站在所有网络环境下均可复现，亦不构成长期稳定性承诺。'
            }
          : null,
      verifiedDate: '2026-12-09',
      sourceIds: brandEvidence.length > 0 ? ['src-brand-list-v2', 'src-speedtest-v2'] : ['src-brand-list-v2']
    });
  }

  // Sort brands by archiveOrder (1..34)
  brands.sort((a, b) => a.archiveOrder - b.archiveOrder);

  await fs.writeFile(path.join(DATA_DIR, 'brands.json'), JSON.stringify({ version: '1.0', totalCount: brands.length, items: brands }, null, 2), 'utf-8');
  await fs.writeFile(path.join(DATA_DIR, 'plans.json'), JSON.stringify({ version: '1.0', totalCount: plans.length, pricedTableCount: 231, items: plans }, null, 2), 'utf-8');

  // 3. Coupons & Price History & Affiliate Links
  const coupons = [];
  const affiliateLinks = [];
  for (const b of brands) {
    affiliateLinks.push({
      brandId: b.id,
      brandName: b.name,
      commercialRank: b.commercialRank,
      isHistorical: b.operatingStatus === 'historical',
      url: b.affiliateUrl,
      alternateUrls: b.alternateUrls,
      rel: 'nofollow sponsored noopener',
      target: '_blank',
      disclosure: '含推广链接，通过链接注册可能为本站带来佣金。'
    });
    for (const c of b.coupons) {
      coupons.push({
        id: `coupon-${b.id}-${c.code.toLowerCase()}`,
        brandId: b.id,
        brandName: b.name,
        code: c.code,
        kind: c.kind,
        kindLabel: c.kindLabel,
        note: c.note,
        verifiedDate: '2026-12-09'
      });
    }
  }
  await fs.writeFile(path.join(DATA_DIR, 'coupons.json'), JSON.stringify({ version: '1.0', items: coupons }, null, 2), 'utf-8');
  await fs.writeFile(path.join(DATA_DIR, 'affiliate-links.json'), JSON.stringify({ version: '1.0', items: affiliateLinks }, null, 2), 'utf-8');

  const priceHistory = [
    { id: 'ph-breezenet', brandId: 'breezenet', brandName: '微风网络', historicalNote: '旧摘要记录 7元/月 50GB；详细套餐表为清风 137元/年（100GB/月）与乘风 27元/月（200GB/月）。', recordedDate: '2026-10-19' },
    { id: 'ph-invisible', brandId: 'invisible', brandName: '隐形人', historicalNote: '旧摘要记录 100GB/月；详细套餐表为白银纪元 24元/月（144GB/月）与星耀风暴 109元/年（80GB/月）。', recordedDate: '2026-10-19' },
    { id: 'ph-lingmaonet', brandId: 'lingmaonet', brandName: '灵猫网络', historicalNote: '旧摘要记录 19元/月；详细套餐表月付Small为 25元/月（150GB/月），年付小包为 85元/年（45GB/月）。', recordedDate: '2026-10-19' },
    { id: 'ph-u1s1', brandId: 'u1s1', brandName: 'U1S1', historicalNote: '旧介绍曾提及 1000GB 一次性包，详细套餐表无对应记录，暂不列为在售套餐。', recordedDate: '2026-10-19' },
    { id: 'ph-firefly', brandId: 'firefly', brandName: 'Firefly', historicalNote: '2026-08-09 历史补充表收录 Lite/Plus/Blaze/Nova 的季付、半年付、年付、两年付、三年付共 16 条记录；当前主表列 6 档。', recordedDate: '2026-08-09' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'price-history.json'), JSON.stringify({ version: '1.0', items: priceHistory }, null, 2), 'utf-8');

  // 4. Regions (22 entities: 18 countries/territories + 4 regional summaries) & Region Coverage Matrix
  const regions = [
    { id: 'hong-kong', slug: 'hong-kong', name: '香港', nameEn: 'Hong Kong', aliases: ['HK', 'HKG', '香港节点'], macroRegion: '东亚', coord: [76, 48], summary: '华南近距离核心亚太枢纽，低基础往返延迟，常用于日常办公与流媒体。', isMacroStudy: false },
    { id: 'taiwan', slug: 'taiwan', name: '台湾', nameEn: 'Taiwan', aliases: ['TW', 'TPE', '台湾节点'], macroRegion: '东亚', coord: [79, 47], summary: '繁体中文内容、巴哈姆特动画疯及亚太备选落地枢纽，需留意IP归属识别差异。', isMacroStudy: false },
    { id: 'japan', slug: 'japan', name: '日本', nameEn: 'Japan', aliases: ['JP', 'TYO', 'NRT', '日本节点'], macroRegion: '东亚', coord: [83, 41], summary: '东亚大容量出口枢纽，兼具日常稳定访问、日区流媒体及多数AI服务可用性。', isMacroStudy: false },
    { id: 'singapore', slug: 'singapore', name: '新加坡', nameEn: 'Singapore', aliases: ['SG', 'SIN', '新加坡节点'], macroRegion: '东南亚', coord: [74, 57], summary: '东南亚核心互联中心，AI平台支持度相对较高，但部分机房IP可能触发YouTube送中。', isMacroStudy: false },
    { id: 'united-states', slug: 'united-states', name: '美国', nameEn: 'United States', aliases: ['US', 'LAX', 'SJC', '美国节点'], macroRegion: '美洲', coord: [22, 41], summary: '北美本土与AI核心服务落地区，跨太平洋基础延迟较高，适合合规AI与美区服务。', isMacroStudy: false },
    { id: 'south-korea', slug: 'south-korea', name: '韩国', nameEn: 'South Korea', aliases: ['KR', 'ICN', '韩国节点'], macroRegion: '东亚', coord: [80, 41], summary: '中国北方联通/电信邻近节点，常用于韩区业务与东亚补充路由。', isMacroStudy: false },
    { id: 'malaysia', slug: 'malaysia', name: '马来西亚', nameEn: 'Malaysia', aliases: ['MY', 'KUL', '马来西亚节点'], macroRegion: '东南亚', coord: [73, 56], summary: '东南亚备选低风控节点，在光速云2026-08-19实测中可支持部分AI与流媒体。', isMacroStudy: false },
    { id: 'thailand', slug: 'thailand', name: '泰国', nameEn: 'Thailand', aliases: ['TH', 'BKK'], macroRegion: '东南亚', coord: [73, 52], summary: '中南半岛区域节点，主要服务东南亚本土访问与跨区测试需求。', isMacroStudy: false },
    { id: 'vietnam', slug: 'vietnam', name: '越南', nameEn: 'Vietnam', aliases: ['VN', 'SGN'], macroRegion: '东南亚', coord: [75, 52], summary: '概念研究地区：东南亚跨境业务参考节点，现行34品牌多数未单列覆盖。', isMacroStudy: false },
    { id: 'philippines', slug: 'philippines', name: '菲律宾', nameEn: 'Philippines', aliases: ['PH', 'MNL'], macroRegion: '东南亚', coord: [79, 52], summary: '概念研究地区：海缆多经香港/新加坡中转，独立直连少见。', isMacroStudy: false },
    { id: 'india', slug: 'india', name: '印度', nameEn: 'India', aliases: ['IN', 'BOM'], macroRegion: '南亚', coord: [66, 49], summary: '概念研究地区：南亚低价订阅生态区参考，对国内访问延迟通常偏高。', isMacroStudy: false },
    { id: 'united-kingdom', slug: 'united-kingdom', name: '英国', nameEn: 'United Kingdom', aliases: ['UK', 'GB', 'LHR'], macroRegion: '欧洲', coord: [47, 31], summary: '欧洲西端金融与英区流媒体(BBC/Netflix UK)常用落地。', isMacroStudy: false },
    { id: 'germany', slug: 'germany', name: '德国', nameEn: 'Germany', aliases: ['DE', 'FRA'], macroRegion: '欧洲', coord: [51, 32], summary: '中欧法兰克福核心互联节点，欧陆数据与研发工具常用出口。', isMacroStudy: false },
    { id: 'france', slug: 'france', name: '法国', nameEn: 'France', aliases: ['FR', 'PAR'], macroRegion: '欧洲', coord: [48, 34], summary: '西欧区域覆盖节点，部分高覆盖品牌用于欧洲服务访问。', isMacroStudy: false },
    { id: 'netherlands', slug: 'netherlands', name: '荷兰', nameEn: 'Netherlands', aliases: ['NL', 'AMS'], macroRegion: '欧洲', coord: [49, 31], summary: '概念研究地区：阿姆斯特丹AMS-IX欧洲交换中心背景知识研究。', isMacroStudy: false },
    { id: 'turkey', slug: 'turkey', name: '土耳其', nameEn: 'Turkey', aliases: ['TR', 'IST'], macroRegion: '欧亚交界', coord: [56, 40], summary: '跨区流媒体与局部低风控IP常见测试区域。', isMacroStudy: false },
    { id: 'brazil', slug: 'brazil', name: '巴西', nameEn: 'Brazil', aliases: ['BR', 'GRU'], macroRegion: '南美', coord: [34, 65], summary: '南美洲代表性节点，跨半球绕行延迟极高，仅供特定南美业务需求。', isMacroStudy: false },
    { id: 'argentina', slug: 'argentina', name: '阿根廷', nameEn: 'Argentina', aliases: ['AR', 'EZE'], macroRegion: '南美', coord: [32, 73], summary: '概念研究地区：南美特定应用区域定价参考，现行档案暂无已核实覆盖记录。', isMacroStudy: false },
    { id: 'southeast-asia', slug: 'southeast-asia', name: '东南亚节点研究', nameEn: 'Southeast Asia Study', aliases: ['SEA'], macroRegion: '区域综述', coord: [74, 54], summary: '新加坡、马来西亚、泰国、越南与菲律宾的区域拓扑与延迟特征对比。', isMacroStudy: true },
    { id: 'europe', slug: 'europe', name: '欧洲节点研究', nameEn: 'Europe Study', aliases: ['EU'], macroRegion: '区域综述', coord: [50, 32], summary: '英、德、法、荷及土耳其节点的亚欧路由特征与使用取舍。', isMacroStudy: true },
    { id: 'americas', slug: 'americas', name: '美洲节点研究', nameEn: 'Americas Study', aliases: ['Americas'], macroRegion: '区域综述', coord: [28, 49], summary: '北美美西/美东与南美巴西、阿根廷的跨洋延迟边界与AI服务差异。', isMacroStudy: true },
    { id: 'asia-comparison', slug: 'asia-comparison', name: '亚洲核心节点比较', nameEn: 'Asia Core Nodes', aliases: ['APAC'], macroRegion: '区域综述', coord: [78, 46], summary: '香港、台湾、日本、新加坡与韩国五大高频亚洲出口横向对比。', isMacroStudy: true }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'regions.json'), JSON.stringify({ version: '1.0', totalCount: regions.length, items: regions }, null, 2), 'utf-8');

  // Build explicit 34 brands x 18 countries coverage matrix
  const matrixRegions = regions.filter((r) => !r.isMacroStudy).map((r) => r.id);
  const coverageRecords = [];
  for (const b of brands) {
    const profileCov = BRAND_PROFILES[b.id].regionCoverage || {};
    for (const rid of matrixRegions) {
      const hit = profileCov[rid];
      const status = hit ? hit.status : 'unknown';
      const labelMap = {
        verified: '已实测覆盖',
        vendor_reported: '品牌资料记载',
        historical: '历史记录',
        unknown: '未提供地区资料',
        unsupported: '明确不支持'
      };
      coverageRecords.push({
        brandId: b.id,
        brandName: b.name,
        regionId: rid,
        status,
        statusLabel: labelMap[status],
        nodesCount: hit ? hit.nodesCount : null,
        note: hit ? hit.note : '现有资料未明确披露该地区覆盖明细'
      });
    }
  }
  await fs.writeFile(path.join(DATA_DIR, 'region-coverage.json'), JSON.stringify({ version: '1.0', items: coverageRecords }, null, 2), 'utf-8');

  // 5. Routes, Protocols, Cores, IP Types
  const routes = [
    { id: 'iepl', slug: 'iepl', name: 'IEPL 国际以太网专线', category: '传输专线', summary: '基于二层以太网透传的跨境专线，不经过公网国际出口拥塞路径，适合对延迟敏感与晚高峰使用场景。', caveats: '实际稳定性仍取决于国内入口接入质量、上游带宽超售比及落地服务器负载。' },
    { id: 'iplc', slug: 'iplc', name: 'IPLC 国际私用出租线路', category: '传输专线', summary: '点对点跨境专用物理/通道线路，隔离公网干扰；在机场语境中常与 IEPL 并列描述专线接入。', caveats: '成本通常高于普通公网中转，单品牌是否真正全程部署需依赖独立技术披露或实测线索。' },
    { id: 'bgp', slug: 'bgp', name: 'BGP 多线动态路由入口', category: '路由机制', summary: '在入口服务器同时接入电信、联通、移动等多家运营商 ASN，通过 BGP 协议自动选择较优回程与跨网入口。', caveats: 'BGP 是路由机制而非物理跨境专线，国内三网到入口流畅度高，但跨境段仍可能走公网优化或结合专线。' },
    { id: 'enterprise-line', slug: 'enterprise-line', name: '企业级内网专线', category: '传输专线', summary: '服务商对冗余跨境内网传输架构的统称，强调高可用切换与多入口负载均衡。', caveats: '属于商业描述术语，具体 SLA 与底层承载方需以实测与披露为准。' },
    { id: 'relay', slug: 'relay', name: '中转线路（Relay / Transit）', category: '传输方式', summary: '用户先连接国内高带宽中转机，再由中转机通过优化通道转发至海外落地节点。', caveats: '相比直连抗干扰能力更强，但引入了中转节点单点维护与并发上限问题。' },
    { id: 'direct', slug: 'direct', name: '直连线路（Direct）', category: '传输方式', summary: '本地运营商公网直接与海外落地 VPS 建连，架构简单、成本较低。', caveats: '晚高峰国际出口拥塞与 QoS 丢包风险明显高于专线/优质中转。' },
    { id: 'three-network', slug: 'three-network', name: '三网精品优化（Gomami/DMIT/NEBURST等）', category: '运营商优化', summary: '针对中国电信、中国联通、中国移动分别适配优质回程或入口线路（如光速云档案记载香港/新加坡 Gomami、美国 DMIT、台日 NEBURST）。', caveats: '不同地区和省市运营商跨网表现仍存在差异，应结合分运营商测速样本验证。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'routes.json'), JSON.stringify({ version: '1.0', items: routes }, null, 2), 'utf-8');

  const routeEvidence = [
    { id: 're-gsy-gomami', brandId: 'guangsuyun', routeName: '香港/新加坡 Gomami · 美国 DMIT · 台日 NEBURST', status: 'vendor_reported', statusLabel: '品牌资料', note: '来源于光速云原始档案，配套有 2026-08-19 电信/移动/联通三网 62 节点实测截图（可见 HK-LSHIY-AS32167、US-KOMI-NET-AS401243、US-Yancy-AS138415、TW-Peg Tech-AS398993 等 ASN）。' },
    { id: 're-roxi-iepl', brandId: 'roxi', routeName: 'IEPL 高速专线 + SVIP 独享原生住宅家宽 ISP', status: 'vendor_reported', statusLabel: '品牌资料', note: '来源于 Roxi 套餐购买页面描述，尚无独立技术路由实测截图。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'route-evidence.json'), JSON.stringify({ version: '1.0', items: routeEvidence }, null, 2), 'utf-8');

  const protocols = [
    { id: 'vless', name: 'VLESS', summary: 'Xray-core 主推的无状态轻量传输协议，常配合 TLS / Vision / Reality 使用，开销低且灵活性高。' },
    { id: 'trojan', name: 'Trojan', summary: '将代理流量伪装在标准 HTTPS TLS 握手之下的协议，主流内核与客户端广泛原生兼容。' },
    { id: 'shadowsocks', name: 'Shadowsocks', summary: '经典轻量加密代理协议（含 AEAD / 2022），几乎全部第三方客户端与测速后端均支持。' },
    { id: 'hysteria2', name: 'Hysteria 2', summary: '基于 QUIC (UDP) 协议的现代高速代理协议，适合长距离、高丢包弱网环境；若本地运营商限制 UDP 性能会受影响。' },
    { id: 'anytls', name: 'AnyTLS', summary: '针对 TLS 握手与连接复用的新型协议；在光速云 2026-08-19 70 节点测试图中可见 10 个电信专用 AnyTLS 节点。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'protocols.json'), JSON.stringify({ version: '1.0', items: protocols }, null, 2), 'utf-8');

  const cores = [
    { id: 'mihomo', name: 'Mihomo (Clash Meta)', summary: '目前桌面与软路由最主流的 Clash 生态核心，支持 VLESS/Trojan/SS/Hysteria 2 与复杂规则分流。' },
    { id: 'sing-box', name: 'sing-box', summary: '新一代通用高性能全平台代理平台内核，内存占用控制优秀，支持原生多协议与跨端统一配置。' },
    { id: 'xray', name: 'Xray-core', summary: 'VLESS 与 XTLS-Reality 协议的源头核心，常见于 v2rayN 与 v2rayNG。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'cores.json'), JSON.stringify({ version: '1.0', items: cores }, null, 2), 'utf-8');

  const ipTypes = [
    { id: 'native-ip', name: '原生 IP', summary: 'IP 注册归属地与当前机房部署地一致的 IP，通常比广播 IP 更少被流媒体识别为跨区异常。' },
    { id: 'residential-ip', name: '住宅 IP（家宽 ISP）', summary: '在数据库与 ASN 属性中被归类为家庭宽带运营商（ISP）的 IP；风控容忍度通常优于普通数据中心 IP，但不必然等于独享。' },
    { id: 'datacenter-ip', name: '机房 IP（商宽/IDC）', summary: '归属于数据中心或云主机商（如 AS401243、AS138415）的 IP，带宽充足但更易触发部分 AI/流媒体严格验证。' },
    { id: 'dedicated-ip', name: '独享 IP', summary: '仅由单一用户或定制租户使用的出口 IP，降低因他人滥用导致的连带风控风险。' },
    { id: 'shared-ip', name: '共享 IP', summary: '同一节点由全部同套餐用户共用出口 IP，成本最低，但高频访问同一 AI/流媒体站点时可能共用风控额度。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'ip-types.json'), JSON.stringify({ version: '1.0', items: ipTypes }, null, 2), 'utf-8');

  // 6. Platforms & 24 Clients (strictly from 第三方代理客户端.txt)
  const platforms = [
    { id: 'windows', name: 'Windows', slug: 'windows', summary: '桌面端生态最完善，重点关注 Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing 与 Clash Mi。' },
    { id: 'macos', name: 'macOS', slug: 'macos', summary: '安装时需严格区分 Intel (x64) 与 Apple Silicon (arm64) 芯片安装包。' },
    { id: 'android', name: 'Android', slug: 'android', summary: '重点选择 v2rayNG、FlClash、Hiddify 与 Karing；注意 NekoBox 第三方 Google Play 仿冒警告。' },
    { id: 'ios', name: 'iOS / iPadOS', slug: 'ios', summary: 'Shadowrocket、Stash、Quantumult X 等在美区 App Store 为付费应用，购买前需核对商店地区与价格。' },
    { id: 'linux', name: 'Linux', slug: 'linux', summary: '按发行版区分 DEB、RPM 与 AppImage 格式及架构；无桌面环境服务器可选用 v2rayA WebUI。' },
    { id: 'openwrt', name: 'OpenWrt / 软路由', slug: 'openwrt', summary: '安装前须核对固件版本、CPU 架构、包管理器及防火墙依赖（如 Nikki 要求 OpenWrt 24.10+）。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'platforms.json'), JSON.stringify({ version: '1.0', items: platforms }, null, 2), 'utf-8');

  const clients = [
    { id: 'clash-verge-rev', slug: 'clash-verge-rev', name: 'Clash Verge Rev', aliases: ['Clash Verge'], platforms: ['windows', 'macos', 'linux'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '支持 Mihomo 内核、订阅管理、规则分流与 TUN 模式，兼顾新手图形界面与进阶覆写脚本。' },
    { id: 'v2rayn', slug: 'v2rayn', name: 'v2rayN', aliases: [], platforms: ['windows', 'macos', 'linux'], core: 'Xray / sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '支持 Xray 与 sing-box 多核心切换，适合多协议节点管理与精细调试。' },
    { id: 'flclash', slug: 'flclash', name: 'FlClash', aliases: [], platforms: ['windows', 'macos', 'android', 'linux'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '基于 Flutter 与 Mihomo 的跨平台规则分流客户端，界面简洁，桌面与安卓体验一致。' },
    { id: 'clash-nyanpasu', slug: 'clash-nyanpasu', name: 'Clash Nyanpasu', aliases: ['Nyanpasu'], platforms: ['windows', 'macos', 'linux'], core: 'Mihomo / 多内核', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '正常维护', warning: null, summary: '支持多内核管理、配置增强与现代化桌面交互。' },
    { id: 'clash-meta-android', slug: 'clash-meta-android', name: 'Clash Meta for Android', aliases: ['CMFA'], platforms: ['android'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '安卓平台经典的 Mihomo 系规则代理客户端，原生兼容 Clash YAML 订阅。' },
    { id: 'mihomo-party', slug: 'mihomo-party', name: 'Mihomo Party', aliases: [], platforms: ['windows', 'macos', 'linux'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '维护状态需单独关注', warning: '应关注官方仓库当前维护动态，不宜未经核实列为无条件首选。', summary: '主打简化配置的 Mihomo 桌面端，适合历史教程与配置迁移参考。' },
    { id: 'clash-mi', slug: 'clash-mi', name: 'Clash Mi', aliases: [], platforms: ['windows', 'macos', 'android', 'ios', 'linux'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub / App Store', price: '开源/商店规则以地区为准', maintenanceStatus: '正常维护', warning: null, summary: '跨五大主流端支持 Clash YAML 配置的轻量化 Mihomo 客户端。' },
    { id: 'v2rayng', slug: 'v2rayng', name: 'v2rayNG', aliases: [], platforms: ['android'], core: 'Xray', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '安卓平台最经典的 Xray 系协议客户端，支持单节点链接、二维码及多格式订阅导入。' },
    { id: 'shadowrocket', slug: 'shadowrocket', name: 'Shadowrocket', aliases: ['小火箭'], platforms: ['ios'], core: '专有轻量核心', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'App Store', price: '付费应用（约 $2.99 美区）', maintenanceStatus: '持续更新', warning: '实际售价与上架地区以用户所属 App Store 为准，切勿从非官方渠道下载盗版安装包。', summary: 'iOS 普及度最高的规则代理客户端，支持订阅管理、本地流量与请求日志查看。' },
    { id: 'stash', slug: 'stash', name: 'Stash', aliases: [], platforms: ['ios', 'macos'], core: '兼容 Clash 规则', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'App Store', price: '付费应用', maintenanceStatus: '持续更新', warning: '具体售价以 App Store 地区为准。', summary: '面向苹果生态提供 Clash 风格规则配置、策略组与配置覆写能力。' },
    { id: 'quantumult-x', slug: 'quantumult-x', name: 'Quantumult X', aliases: ['圈X'], platforms: ['ios'], core: '专有规则核心', protocols: ['VLESS', 'Trojan', 'Shadowsocks'], channel: 'App Store', price: '付费应用', maintenanceStatus: '持续更新', warning: '具体售价以 App Store 地区为准。', summary: '擅长高阶规则分流、HTTP 请求重写、脚本注入与自定义 DNS。' },
    { id: 'surge', slug: 'surge', name: 'Surge 5 / Surge Mac', aliases: ['Surge'], platforms: ['ios', 'macos'], core: '专有高阶核心', protocols: ['Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'App Store / 官网', price: '含应用内购买 / 授权制', maintenanceStatus: '持续更新', warning: '专业级授权费用较高，适合有抓包、流量分析与网络调试需求的高阶用户。', summary: '苹果平台高级网络代理与抓包调试工具。' },
    { id: 'sing-box', slug: 'sing-box', name: 'sing-box (SFA/SFI/SFM)', aliases: ['SFA', 'SFI', 'SFM'], platforms: ['windows', 'macos', 'android', 'ios', 'linux'], core: 'sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'AnyTLS'], channel: '官方文档与 GitHub', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '官方原生 sing-box 客户端系列，适合原生 JSON 配置用户。' },
    { id: 'hiddify', slug: 'hiddify', name: 'Hiddify', aliases: [], platforms: ['windows', 'macos', 'android', 'ios', 'linux'], core: 'sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: null, summary: '多协议、多订阅格式且带自动节点选择，适合跨平台新手快速上手。' },
    { id: 'karing', slug: 'karing', name: 'Karing', aliases: [], platforms: ['windows', 'macos', 'android', 'ios', 'linux'], core: 'sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub / App Store', price: '免费', maintenanceStatus: '活跃维护', warning: null, summary: '基于 sing-box 的全平台客户端，兼容多种订阅格式与新手向配置。' },
    { id: 'nekobox', slug: 'nekobox', name: 'NekoBox for Android', aliases: ['NekoBox'], platforms: ['android'], core: 'sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 官方发布页', price: '免费开源', maintenanceStatus: '维护资源有限', warning: '官方明确警告维护资源有限，且切勿使用 Google Play 商店中已被第三方控制的同名版本。', summary: '面向具备一定基础用户的 sing-box 安卓客户端，下载时须严格核对官方 GitHub 发布源。' },
    { id: 'streisand', slug: 'streisand', name: 'Streisand', aliases: [], platforms: ['ios'], core: 'Xray / sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'App Store', price: '免费/商店规则为准', maintenanceStatus: '正常维护', warning: null, summary: 'iOS 免费系多协议代理工具，支持 VLESS、VMess、Trojan 与 Hysteria 2。' },
    { id: 'potatso', slug: 'potatso', name: 'Potatso', aliases: [], platforms: ['ios'], core: '轻量核心', protocols: ['Shadowsocks'], channel: 'App Store', price: '基础免费/含增值项', maintenanceStatus: '正常维护', warning: null, summary: 'iOS 老牌轻量化代理工具，侧重 Shadowsocks 等基础协议。' },
    { id: 'oneclick', slug: 'oneclick', name: 'OneClick', aliases: [], platforms: ['ios'], core: '轻量核心', protocols: ['Trojan', 'Shadowsocks'], channel: 'App Store', price: '商店规则为准', maintenanceStatus: '正常维护', warning: null, summary: '支持基础 VMess、Shadowsocks、Trojan 与通用订阅导入。' },
    { id: 'v2raya', slug: 'v2raya', name: 'v2rayA', aliases: [], platforms: ['linux', 'openwrt'], core: 'Xray / v2ray-core', protocols: ['VLESS', 'Trojan', 'Shadowsocks'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '正常维护', warning: null, summary: '提供 Web 控制界面的透明代理客户端，适合无桌面环境的 Linux 服务器与路由设备。' },
    { id: 'openclash', slug: 'openclash', name: 'OpenClash', aliases: [], platforms: ['openwrt'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: '安装前须确认 OpenWrt 固件架构及防火墙（iptables/nftables）依赖。', summary: 'OpenWrt 生态应用最广的 Mihomo 透明代理插件，适合家庭多设备统一网关分流。' },
    { id: 'passwall2', slug: 'passwall2', name: 'PassWall2', aliases: ['PassWall'], platforms: ['openwrt'], core: 'Xray / sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: '需匹配 OpenWrt 架构包管理器。', summary: '基于 Xray/sing-box 的轻量路由器代理插件，注重分流规则与多核心调度。' },
    { id: 'nikki', slug: 'nikki', name: 'Nikki', aliases: [], platforms: ['openwrt'], core: 'Mihomo', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: '官方明确要求 OpenWrt 24.10 及以上版本系统，旧版固件不兼容。', summary: '面向新版 OpenWrt 24.10+ 的现代 Mihomo 透明代理与策略管理插件。' },
    { id: 'homeproxy', slug: 'homeproxy', name: 'HomeProxy', aliases: [], platforms: ['openwrt'], core: 'sing-box', protocols: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'], channel: 'GitHub 开源项目', price: '免费开源', maintenanceStatus: '活跃维护', warning: '依赖 sing-box 官方包与对应 OpenWrt 固件内核。', summary: '基于 sing-box 的精简 OpenWrt 路由代理管理界面。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'clients.json'), JSON.stringify({ version: '1.0', totalCount: clients.length, items: clients }, null, 2), 'utf-8');

  // Compatibility mapping
  const compatibility = brands.map((b) => ({
    brandId: b.id,
    brandName: b.name,
    clientMode: b.clientMode,
    clientModeLabel: b.clientModeLabel,
    supportsClash: b.supportsClash,
    supportsShadowrocket: b.supportsShadowrocket,
    compatibleThirdPartyClients:
      b.supportsClash === 'vendor_reported'
        ? ['clash-verge-rev', 'flclash', 'clash-meta-android', 'shadowrocket', 'stash', 'openclash']
        : b.supportsClash === 'conditional'
          ? ['clash-verge-rev', 'shadowrocket']
          : [],
    note:
      b.clientMode === 'proprietary'
        ? '资料标注仅支持专属客户端登录使用（不提供第三方订阅链接）'
        : b.clientMode === 'dual'
          ? '同时支持自研客户端与第三方订阅导入'
          : b.clientMode === 'third_party'
            ? '支持第三方通用客户端订阅导入'
            : '第三方订阅兼容性尚待核实'
  }));
  await fs.writeFile(path.join(DATA_DIR, 'compatibility.json'), JSON.stringify({ version: '1.0', items: compatibility }, null, 2), 'utf-8');

  // 7. Performance (both measured screenshot summaries & historical text records)
  await fs.writeFile(
    path.join(DATA_DIR, 'performance.json'),
    JSON.stringify(
      {
        version: '1.0',
        measuredScreenshotsCount: evidenceRaw.items.length,
        measuredScreenshots: evidenceRaw.items,
        historicalTextRecordsCount: historicalTextPerf.length,
        historicalTextRecords: historicalTextPerf
      },
      null,
      2
    ),
    'utf-8'
  );

  // 8. Availability (AI & Streaming)
  const availability = [
    {
      brandId: 'guangsuyun',
      brandName: '光速云',
      status: 'measured',
      statusLabel: '实测截图 + 品牌资料',
      platforms: {
        ChatGPT: '实测62节点中JP/SG/TW/US/欧亚多地解锁，HK专线显示仅APP(HK)；70节点VLESS图中多数显示解锁',
        Claude: '品牌资料记载支持（未在2026-08-19截图列单列测试）',
        Gemini: '2026-08-19 电信/移动/联通截图中 SG01-10、TR01、MY01-02 解锁，JP/HK/TW/US 多显示失败',
        Netflix: '2026-08-19 62节点及70节点截图中主流地区绝大多数显示解锁（仅SS截图泰国01失败）',
        'Disney+': '2026-08-19 SS截图中 JP/SG/HK/US/MY 解锁，TW/FR/GB/TR/TH/DE 失败；70节点VLESS中港/新/日/美/台多数解锁',
        YouTube: '2026-08-19 70节点VLESS图中 SG 与部分 TW 节点显示送中(CN)，HK/JP/US 正常归属',
        TikTok: '2026-08-19 70节点VLESS图中部分美/新/港节点解锁，部分日/港/台节点失败'
      }
    },
    {
      brandId: 'worryfree',
      brandName: '无忧链接',
      status: 'measured',
      statusLabel: '实测截图（御三家流媒体）',
      platforms: {
        ChatGPT: '品牌资料记载支持（2026-07-18图未测AI）',
        Netflix: '2026-07-18 50节点VLESS截图全部50个节点均显示解锁对应地区',
        'Disney+': '2026-07-18 50节点VLESS截图全部50个节点均显示解锁对应地区',
        YouTube: '2026-07-18 50节点截图49/50正常解锁，HKG-01显示送中(CN)'
      }
    },
    {
      brandId: 'roxi',
      brandName: 'Roxi',
      status: 'vendor_reported',
      statusLabel: '套餐页面资料（未实测）',
      platforms: {
        ChatGPT: 'VIP/SVIP页面标注支持，免费套餐未展示，无独立实测',
        Netflix: 'VIP/SVIP页面标注支持，免费套餐未展示，无独立实测',
        Gemini: '未提供逐项测试，SVIP标注全区AI（未验证）'
      }
    }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'availability.json'), JSON.stringify({ version: '1.0', items: availability }, null, 2), 'utf-8');

  // 9. Scenarios, Facts, Risk Events, Editorial Updates
  const scenarios = [
    { id: 'daily', slug: 'daily', name: '日常网络访问', networkNeeds: '低掉线率、日常网页/邮件、适中流量(60GB-150GB/月)', recommendedRegions: ['hong-kong', 'japan', 'singapore'], recommendedRoutes: ['iepl', 'bgp'], note: '优先考虑单月 60GB–150GB、支持常用客户端或易用专属端的稳健档位。' },
    { id: 'ai-office', slug: 'ai-office', name: 'AI 办公（ChatGPT / Claude / Gemini）', networkNeeds: '低IP风控分、合规归属国出口、低TLS延迟', recommendedRegions: ['singapore', 'japan', 'united-states', 'malaysia'], recommendedRoutes: ['iepl', 'three-network'], note: '重点核实目标区域是否触发送中或仅限APP，不可因有香港节点就假定可用Gemini。' },
    { id: 'video', slug: 'video', name: '流媒体与 4K 视频（Netflix / YouTube / Disney+）', networkNeeds: '高并发吞吐、原生或低风控落地、充足月流量', recommendedRegions: ['hong-kong', 'singapore', 'japan', 'taiwan', 'united-states'], recommendedRoutes: ['iepl', 'iplc'], note: '4K 视频每小时约耗 7–15GB，须结合流量倍率评估真实额度。' },
    { id: 'multi-device', slug: 'multi-device', name: '多设备与家庭网络', networkNeeds: '3–5台以上或不限设备数、支持OpenWrt/桌面双端', recommendedRegions: ['hong-kong', 'japan', 'singapore'], recommendedRoutes: ['iepl', 'bgp'], note: '务必核对是否允许 Clash/OpenClash 订阅或仅限账号登录端。' },
    { id: 'remote-work', slug: 'remote-work', name: '远程办公与协同', networkNeeds: '低抖动、低丢包、稳定上行及主备双订阅容灾', recommendedRegions: ['hong-kong', 'singapore', 'japan', 'germany', 'united-states'], recommendedRoutes: ['iepl', 'iplc', 'bgp'], note: '生产级远程办公建议额外配置低价年付或一次性包作为备用线路。' },
    { id: 'beginner', slug: 'beginner', name: '新手零门槛入门', networkNeeds: '简化安装步骤、清晰教程、低试错预算', recommendedRegions: ['hong-kong', 'japan', 'singapore'], recommendedRoutes: ['iepl', 'bgp'], note: '可优先选择提供自研客户端或详尽图文引导的品牌，并先用月付或小额年付验证本地网络适配。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'scenarios.json'), JSON.stringify({ version: '1.0', items: scenarios }, null, 2), 'utf-8');

  const facts = [
    { id: 'fact-gsy-plans', subject: '光速云', statement: '共收录 7 档套餐，首页固定展示 4 档（极速版 25元/月 168GB、量子版 68元/月 568GB、轻量版 99元/年 69GB/月、147元/次 247GB 一次性总流量）。', status: 'verified', statusLabel: '已核实档案', sourceId: 'src-brand-list-v2', date: '2026-12-09' },
    { id: 'fact-roxi-url', subject: 'Roxi', statement: '唯一指定注册入口为 [roxi123.us/leon](https://www.roxi123.us/leon)（邀请码 `leon`）；免费套餐限速 5Mbps、1 台设备及每日限额。', status: 'verified', statusLabel: '已核实档案', sourceId: 'src-brand-list-v2', date: '2026-12-09' },
    { id: 'fact-evidence-24', subject: '实测截图库', statement: '站内共归档 24 张真实测速与流媒体/AI 解锁截图（含 16 张 2026-08-11 批次、3 张 7 月补充截图、5 张 2026-08-19 光速云三网与 VLESS 截图），并忠实保留所有 0B 与异常低速节点样本。', status: 'measured', statusLabel: '实测截图', sourceId: 'src-speedtest-v2', date: '2026-12-09' },
    { id: 'fact-commercial-rule', subject: '商业推荐规范', statement: '15 家商业推荐顺序为合作展示排序，不等于客观速度、延迟或稳定性排名。', status: 'editorial', statusLabel: '编辑原则', sourceId: 'src-brand-list-v2', date: '2026-12-09' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'facts.json'), JSON.stringify({ version: '1.0', items: facts }, null, 2), 'utf-8');

  const riskEvents = [
    { id: 'risk-nekobox-gp', brandId: 'client-nekobox', eventType: '客户端安全警示', eventDate: '2026-12-09', observedDate: '2026-12-09', summary: 'NekoBox 官方项目声明维护资源有限，并警告切勿安装 Google Play 商店中由第三方控制的同名应用。', status: 'verified', statusLabel: '官方警示' },
    { id: 'risk-historical-4', brandId: 'lingdongyun / langwang / bianyuan / yuzhouyun', eventType: '历史档案提示', eventDate: '2026-08-09', observedDate: '2026-12-09', summary: '灵动云、浪网、边缘节点与宇宙云属于历史品牌档案记录，其旧推广入口与价格不能默认当前仍然有效或正常运营。', status: 'historical', statusLabel: '历史记录' },
    { id: 'risk-kexinyun-date', brandId: 'kexinyun', eventType: '证据日期待复核', eventDate: '2026-08-11', observedDate: '2026-12-09', summary: '可信云测速截图底部未完整露出年月日，仅可见 15:32:35，按压缩包同批暂记 2026-08-11，待人工复核原始记录。', status: 'review-required', statusLabel: '待复核' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'risk-events.json'), JSON.stringify({ version: '1.0', items: riskEvents }, null, 2), 'utf-8');

  const updates = [
    { date: '2026-12-09', title: '机场O V18.0 站点正式工程初始化与全量数据审计', summary: '完成 34 家品牌档案、232 条套餐记录、24 张实测截图、22 个地区实体、24 款客户端档案及 256+ 关键词台账构建。' },
    { date: '2026-12-09', title: 'Roxi 第 34 家专项与光速云 2026-08-19 三网实测入库', summary: '更新 Roxi 最新注册链接（[roxi123.us/leon](https://www.roxi123.us/leon)）与邀请码 `leon`，并整合光速云 5 张三网及 VLESS/AnyTLS 解锁截图。' }
  ];
  await fs.writeFile(path.join(DATA_DIR, 'editorial-updates.json'), JSON.stringify({ version: '1.0', items: updates }, null, 2), 'utf-8');

  // Cleanup temporary preview file if exists
  await fs.unlink(path.join(DATA_DIR, '_parsed-preview.json')).catch(() => {});

  console.log(`Generated full unified data layer: ${brands.length} brands, ${plans.length} plans, ${regions.length} regions, ${clients.length} clients, ${evidenceRaw.items.length} measured screenshots, ${historicalTextPerf.length} historical text perf rows.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
