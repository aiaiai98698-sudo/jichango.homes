import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_FILE = path.join(ROOT, 'reference', 'raw', '推广机场品牌清单.txt');
const DATA_DIR = path.join(ROOT, 'data');

const COMMERCIAL_ORDER = [
  '光速云',
  '暮光加速',
  '飞猫云',
  '微风网络',
  '大佬云',
  '星岛梦',
  '极连云',
  '速界',
  '隐形人',
  'U1S1',
  '唯兔云',
  '光年梯',
  '快狸',
  '二猫云',
  'Roxi'
];

const SLUG_MAP = {
  '光速云': 'guangsuyun',
  '暮光加速': 'twilight',
  '飞猫云': 'flycat',
  '微风网络': 'breezenet',
  '大佬云': 'dalaoyun',
  '星岛梦': 'starland',
  '极连云': 'jilianyun',
  '速界': 'sujie',
  '隐形人': 'invisible',
  'U1S1': 'u1s1',
  '唯兔云': 'weitu',
  '光年梯': 'guangnianti',
  '快狸': 'kuaili',
  '二猫云': 'ermaoyun',
  'Roxi': 'roxi',
  '小明 Cloud': 'xiaoming',
  '小明Cloud': 'xiaoming',
  '无忧链接': 'worryfree',
  'Firefly': 'firefly',
  '宇宙云': 'yuzhouyun',
  '灵猫网络': 'lingmaonet',
  '一翻云': 'yifanyun',
  'SOGO云': 'sogoyun',
  '可信云': 'kexinyun',
  '闪跃': 'shanyue',
  '全球云': 'quanqiuyun',
  '闪电鼠': 'shandianshu',
  '云界线': 'yunjiexian',
  '榴莲云': 'liulianyun',
  '神行加速': 'shenxing',
  '环球梯': 'huanqiuti',
  '梯子云': 'tiziyun',
  '灵动云': 'lingdongyun',
  '浪网': 'langwang',
  '边缘节点': 'bianyuan'
};

const ACCENT_MAP = {
  guangsuyun: '#164C4A',
  twilight: '#3B5998',
  flycat: '#0F766E',
  breezenet: '#0369A1',
  dalaoyun: '#7C2D12',
  starland: '#4F46E5',
  jilianyun: '#0D9488',
  sujie: '#1D4ED8',
  invisible: '#374151',
  u1s1: '#B45309',
  weitu: '#BE185D',
  guangnianti: '#047857',
  kuaili: '#C2410C',
  ermaoyun: '#6D28D9',
  roxi: '#9A3412',
  xiaoming: '#2563EB',
  worryfree: '#059669',
  firefly: '#D97706',
  yuzhouyun: '#4338CA',
  lingmaonet: '#7E22CE',
  yifanyun: '#0284C7',
  sogoyun: '#0F766E',
  kexinyun: '#15803D',
  shanyue: '#E11D48',
  quanqiuyun: '#1E40AF',
  shandianshu: '#B45309',
  yunjiexian: '#334155',
  liulianyun: '#65A30D',
  shenxing: '#0891B2',
  huanqiuti: '#1E3A8A',
  tiziyun: '#0E7490',
  lingdongyun: '#5B21B6',
  langwang: '#0369A1',
  bianyuan: '#475569'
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
  if (!str || !str.trim()) return { amountGb: null, display: '待核实' };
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
    monthly: '月付',
    quarterly: '季付',
    semi_annual: '半年付',
    yearly: '年付',
    two_year: '两年付',
    three_year: '三年付',
    one_time: '一次性流量包',
    free: '免费版',
    other: '其他'
  };
  return map[cycle] || '其他';
}

async function run() {
  const text = await fs.readFile(RAW_FILE, 'utf-8');
  const sections = text.split(/\n(?=##\s+\d+\.|\*\*34\s+品牌名称：\*\*)/);

  const parsedBrands = [];
  const parsedPlans = [];
  let totalPricedTableRows = 0;

  for (const sec of sections) {
    const firstLine = (sec.splitlines ? sec.splitlines()[0] : sec.split('\n')[0]).trim();
    if (!firstLine.startsWith('## ') && !firstLine.startsWith('**34 品牌名称：**')) continue;
    if (firstLine.includes('商业展示顺序') || firstLine.includes('全部品牌档案')) continue;

    const name = normalizeBrandName(firstLine);
    const slug = SLUG_MAP[name];
    if (!slug) {
      throw new Error(`Unknown slug for brand: ${name} (${firstLine})`);
    }

    const commercialRankIdx = COMMERCIAL_ORDER.indexOf(name);
    const commercialRank = commercialRankIdx >= 0 ? commercialRankIdx + 1 : null;

    // Extract URLs
    let urlMatches = [...sec.matchAll(/https?:\/\/[^\s`)"<>；，。]+/g)].map((m) => m[0]);
    // Fix kuaili duplicate https://https:// typo while documenting in conflicts
    urlMatches = urlMatches.map((u) => u.replace(/^https:\/\/https:\/\//, 'https://'));
    const primaryUrl =
      slug === 'roxi'
        ? 'https://www.roxi123.us/leon'
        : slug === 'guangsuyun'
          ? 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
          : urlMatches[0] || '';

    const isHistorical = sec.includes('档案状态：historical') || sec.includes('历史注册链接');

    // Parse table price rows
    const lines = sec.split('\n');
    let currentTableContext = 'current';
    let brandPlanIndex = 0;
    for (const line of lines) {
      if (line.includes('历史补充套餐')) currentTableContext = 'historical';
      if (line.includes('套餐价格（2026-08-09历史记录）')) currentTableContext = 'historical';
      if (line.includes('|') && (line.includes('¥') || line.includes('￥')) && !line.trim().startsWith('|---')) {
        totalPricedTableRows++;
        const cells = line
          .split('|')
          .map((c) => c.trim())
          .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        // Handle normal 5-column rows and Lingdongyun 4-column row
        let planName = cells[0] || '';
        let cycleRaw = cells[1] || '';
        let priceRaw = cells[2] || '';
        let trafficRaw = cells.length >= 5 ? cells[3] : '';
        let resetRaw = cells.length >= 5 ? cells[4] : cells[3] || '';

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

        const isHistoricalPlan = isHistorical || currentTableContext === 'historical';
        brandPlanIndex++;
        parsedPlans.push({
          id: `${slug}-plan-${brandPlanIndex}`,
          brandId: slug,
          brandName: name,
          planName,
          billingCycle: cycle,
          billingCycleLabel: billingCycleLabel(cycle),
          priceCny: price,
          originalPriceCny: null,
          currency: 'CNY',
          trafficGb: amountGb,
          trafficDisplay: trafficDisplay || (resetPeriod === 'unknown' ? '待核实' : '原文未标明'),
          trafficCycle: resetPeriod,
          trafficCycleLabel:
            resetPeriod === 'one_time'
              ? '一次性总流量'
              : resetPeriod === 'yearly_total'
                ? '全年总流量'
                : resetPeriod === 'unknown'
                  ? '重置周期未注明'
                  : '每月重置',
          saleStatus: isHistoricalPlan ? 'historical' : 'vendor_reported',
          saleStatusLabel: isHistoricalPlan ? '历史记录' : '资料记载',
          sourceId: 'src-brand-list-v2',
          verifiedDate: '2026-12-09'
        });
      }
    }

    parsedBrands.push({
      name,
      slug,
      commercialRank,
      isHistorical,
      primaryUrl,
      allUrls: [...new Set(urlMatches)],
      accentColor: ACCENT_MAP[slug] || '#164C4A',
      planCount: brandPlanIndex
    });
  }

  // Write source-registry.json
  const sourceRegistry = {
    version: '1.0',
    auditDate: '2026-12-09',
    sources: [
      {
        id: 'src-brand-list-v2',
        file: 'reference/raw/推广机场品牌清单.txt',
        type: 'curated_archive',
        typeLabel: '整理档案',
        description: '34家机场品牌档案、231条含价格符号套餐记录、15家商业推荐及Roxi第34家品牌资料',
        recordCount: 34
      },
      {
        id: 'src-gsy-main',
        file: 'reference/raw/主推光速云品牌信息.txt',
        type: 'vendor_dossier',
        typeLabel: '主推品牌档案',
        description: '光速云核心背景、4档重点套餐、线路、协议、优惠码AMM与推广链接',
        recordCount: 1
      },
      {
        id: 'src-clients-db',
        file: 'reference/raw/第三方代理客户端.txt',
        type: 'client_reference',
        typeLabel: '客户端资料库',
        description: 'Windows/Android/iOS/macOS/Linux/OpenWrt六大平台24款代理客户端与维护警示',
        recordCount: 24
      },
      {
        id: 'src-chart-spec',
        file: 'reference/raw/机场品牌图表样式.txt',
        type: 'design_spec',
        typeLabel: '图表样式规范',
        description: 'O-Scope深海网络观察报告视觉规范与系统状态语言规范',
        recordCount: 1
      },
      {
        id: 'src-content-matrix',
        file: 'reference/raw/内容矩阵.txt',
        type: 'editorial_spec',
        typeLabel: '内容矩阵规范',
        description: '机场品牌库、内容大纲、SEO/GEO要求与内部链接矩阵规范',
        recordCount: 1
      },
      {
        id: 'src-speedtest-v2',
        file: 'reference/raw/speedtest-manifest.json',
        type: 'measured_screenshots',
        typeLabel: '实测截图包',
        description: '2026-08-11 16家机场节点测速PNG原始清单及局限声明',
        recordCount: 16
      },
      {
        id: 'src-speedtest-extra-3',
        file: 'docs/public/evidence/',
        type: 'measured_screenshots',
        typeLabel: '补充实测截图',
        description: '微风网络(2026-07-19)、无忧链接测速与解锁(2026-07-18)共3张补充实测截图',
        recordCount: 3
      },
      {
        id: 'src-gsy-miaoko-5',
        file: 'docs/public/evidence/',
        type: 'measured_screenshots',
        typeLabel: '光速云三网与解锁截图',
        description: '2026-08-19归档光速云电信/移动/联通三网测速及VLESS/AnyTLS流媒体AI解锁5张实测截图',
        recordCount: 5
      }
    ]
  };
  await fs.writeFile(path.join(DATA_DIR, 'source-registry.json'), JSON.stringify(sourceRegistry, null, 2), 'utf-8');

  // Write data-conflicts.json
  const dataConflicts = {
    version: '1.0',
    auditDate: '2026-12-09',
    conflicts: [
      {
        id: 'conflict-commercial-count',
        severity: 'resolved',
        field: 'commercialRank',
        description: '源清单顶部标题写“第一主推＋12家重点推荐”，但实际列出 1–15 共 15 家品牌。',
        resolution: '按明确名单执行：第 1 主推光速云 + 14 家重点商业推荐（第 7 极连云、第 12 光年梯、第 15 Roxi）。'
      },
      {
        id: 'conflict-roxi-link-and-feedback',
        severity: 'resolved',
        field: 'roxi.affiliateUrl',
        description: 'Roxi 为第 34 家新增档案；旧项目曾用其他推广链接；原文末尾个人体验不可改写为编辑实测；免费套餐存在 5Mbps 限速与每日限额。',
        resolution: '统一锁定 `https://www.roxi123.us/leon` 与邀请码 `leon`；末尾体验标注「用户反馈」；免费套餐明确标注限速与限额条件；年付不推算未标明的划线原价。'
      },
      {
        id: 'conflict-kuaili-double-https',
        severity: 'resolved',
        field: 'kuaili.affiliateUrl',
        description: '源档案中快狸原始新增资料出现双前缀笔误 `https://https://work.kuailicloud.cc/#/?code=AiqyM8oG`，且“新加坡×”缺少数量。',
        resolution: '规范化推广链接为 `https://work.kuailicloud.cc/#/?code=AiqyM8oG`；新加坡节点数量标注为未知（null），不伪造数字；年付 30GB 重置周期标注为未注明。'
      },
      {
        id: 'conflict-multi-affiliate-codes',
        severity: 'recorded',
        field: 'firefly / yunjiexian',
        description: 'Firefly 记录两个推广代码（2n7VURre 与历史 jTp9wSgZ）；云界线记录两个推广代码（aycnwNUi 与 HBaZ91c6）。',
        resolution: '主推采用首要入口 A（2n7VURre 与 aycnwNUi），并在数据来源审计中保留候选 B 记录；云界线与环球梯保留原始无 Hash URL 格式。'
      },
      {
        id: 'conflict-guangsuyun-plan-count',
        severity: 'resolved',
        field: 'guangsuyun.plans',
        description: '《主推光速云品牌信息》列 4 档套餐，而《推广机场品牌清单》完整记录 7 档套餐（含流光版 34元、量子版 68元、无界版 138元）。',
        resolution: '全站数据库完整收录全部 7 档套餐；首页固定仅展示 4 档（极速版→量子版→轻量版→致敬斯诺克147永久套餐）。'
      },
      {
        id: 'conflict-kexinyun-screenshot-date',
        severity: 'review-required',
        field: 'evidence.ev-kexinyun-20260811',
        description: '可信云测速截图底部仅清晰显示 15:32:35，完整年月日未完全显示。',
        resolution: '按压缩包同批次暂记 2026-08-11，状态标为「日期待复核」，并在证据说明与审计台账中显式提示。'
      },
      {
        id: 'conflict-measured-vs-text-speedtest',
        severity: 'resolved',
        field: 'performance',
        description: '源档案中部分品牌列有 2026-10-19 非晚高峰文字测速表（无原图），与 24 张实测截图（2026-07-18/19、2026-08-11、2026-08-19）及标称带宽（如 2.5Gbps、500M/1000M）属于不同证据层级；原文多处含“亲测”“独立实测”字样需重分类。',
        resolution: '严格分离四类口径：实测截图、历史文本记录、品牌资料/标称规格、用户反馈；飞猫云图表样式示例明确排除在真实数据外。'
      },
      {
        id: 'conflict-lingdong-langwang-missing-cells',
        severity: 'recorded',
        field: 'plans',
        description: '灵动云·至尊私人定制（¥620）原表缺流量列；浪网·入门（¥30–810）原表流量栏空白（遮挡）。',
        resolution: '缺失流量字段保留 null 与「原文未标明/待核实」，不自行推算或补齐。'
      }
    ]
  };
  await fs.writeFile(path.join(DATA_DIR, 'data-conflicts.json'), JSON.stringify(dataConflicts, null, 2), 'utf-8');

  // Write temporary extracted summary for verification
  await fs.writeFile(
    path.join(DATA_DIR, '_parsed-preview.json'),
    JSON.stringify(
      {
        brandCount: parsedBrands.length,
        commercialCount: parsedBrands.filter((b) => b.commercialRank !== null).length,
        totalPricedTableRows,
        parsedPlanCount: parsedPlans.length,
        brands: parsedBrands
      },
      null,
      2
    ),
    'utf-8'
  );

  console.log(`Parsed ${parsedBrands.length} brands (${parsedBrands.filter((b) => b.commercialRank !== null).length} commercial), ${totalPricedTableRows} priced table rows.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
