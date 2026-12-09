import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'docs', 'public', 'evidence');
const DATA_DIR = path.join(ROOT, 'data');

const SRC_SPEEDTEST_DIR = process.env.SRC_SPEEDTEST_DIR
  ? path.resolve(process.env.SRC_SPEEDTEST_DIR)
  : path.resolve(ROOT, '..', '机场测速实测资料包_2026-08-11_发布整理版_V2');

const SRC_GSY_DIR = process.env.SRC_GSY_DIR
  ? path.resolve(process.env.SRC_GSY_DIR)
  : path.resolve(ROOT, '..', '光速云测试图解锁图');

const EVIDENCE_ITEMS = [
  {
    id: 'ev-guangsuyun-20260811',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'speedtest',
    srcFile: '光速云-节点测速实测.png',
    outFile: 'guangsuyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T14:32:56+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 14:32:56 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '光速云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 14:32:56（CST）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。',
    alt: '光速云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: [
      '单日非统一时间点快照',
      '未包含 AI 或流媒体解锁测试',
      '不能单独证明长期稳定性或跨品牌横向排名'
    ]
  },
  {
    id: 'ev-guangsuyun-ct-20260819',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'gsy',
    srcFile: 'photo_2026-08-19_12-13-01.jpg',
    outFile: 'guangsuyun-miaoko-ct-2026-08-19.webp',
    category: 'speedtest-unlock',
    testedAt: '2026-08-19T12:13:01+08:00',
    testedDate: '2026-08-19',
    testedTimeLabel: '2026-08-19 归档（长沙电信@2Gbps，6线程）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (A-长沙电信@2Gbps)',
    dateConfidence: '归档文件名标注 2026-08-19，图内为 62/62 节点测速与解锁表',
    title: '光速云 长沙电信 2Gbps 三网测速与流媒体/AI 解锁截图',
    caption: '长沙电信@2Gbps（6 线程，62/62 节点）实测快照，展示 TLS RTT、HTTPS 延迟、平均/最高速度、IP 风险度与 Disney+/Netflix/YouTube/OpenAI/Gemini 解锁状态。',
    alt: '光速云长沙电信 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。',
    limitations: [
      '仅代表测试当时长沙电信 2Gbps 6 线程环境快照',
      '图内速度单位为 MB/s（截图显示为 MB）',
      '香港专线节点在 OpenAI 项显示仅限 APP，Gemini 多显示失败'
    ]
  },
  {
    id: 'ev-guangsuyun-cm-20260819',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'gsy',
    srcFile: 'photo_2026-08-19_12-13-50.jpg',
    outFile: 'guangsuyun-miaoko-cm-2026-08-19.webp',
    category: 'speedtest-unlock',
    testedAt: '2026-08-19T12:13:50+08:00',
    testedDate: '2026-08-19',
    testedTimeLabel: '2026-08-19 归档（广西移动@2Gbps，6线程）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (A-广西移动@2Gbps)',
    dateConfidence: '归档文件名标注 2026-08-19，图内为 62/62 节点测速与解锁表',
    title: '光速云 广西移动 2Gbps 三网测速与流媒体/AI 解锁截图',
    caption: '广西移动@2Gbps（6 线程，62/62 节点）实测快照。图中可见新加坡/日本/香港专线节点均速表现与德国 01 节点 43.08KB 异常低速记录。',
    alt: '光速云广西移动 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。',
    limitations: [
      '仅代表测试当时广西移动 2Gbps 6 线程环境快照',
      '图中存在德国 01 节点 43.08KB/s 低速样本，按原始证据完整保留'
    ]
  },
  {
    id: 'ev-guangsuyun-cu-20260819',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'gsy',
    srcFile: 'photo_2026-08-19_12-20-10.jpg',
    outFile: 'guangsuyun-miaoko-cu-2026-08-19.webp',
    category: 'speedtest-unlock',
    testedAt: '2026-08-19T12:20:10+08:00',
    testedDate: '2026-08-19',
    testedTimeLabel: '2026-08-19 归档（河北联通@2Gbps，6线程）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MiaoKo 4.3.3 (697) / 喵速 SC-2.3.1 (河北联通@2Gbps)',
    dateConfidence: '归档文件名标注 2026-08-19，图内为 62/62 节点测速与解锁表',
    title: '光速云 河北联通 2Gbps 三网测速与流媒体/AI 解锁截图',
    caption: '河北联通@2Gbps（6 线程，62/62 节点）实测快照，记录北方联通网络环境下 62 个节点的延迟分布、平均吞吐与 AI/流媒体可用性。',
    alt: '光速云河北联通 2Gbps 62 节点测速与流媒体 AI 解锁实测截图。',
    limitations: [
      '仅代表测试当时河北联通 2Gbps 6 线程环境快照',
      '同一地区节点在不同运营商出口下的 HTTPS 延迟存在明显差异'
    ]
  },
  {
    id: 'ev-guangsuyun-unlock-vless-20260819',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'gsy',
    srcFile: 'photo_2026-08-19_12-18-40.jpg',
    outFile: 'guangsuyun-miaoko-unlock-vless-2026-08-19.webp',
    category: 'unlock',
    testedAt: '2026-08-19T12:18:40+08:00',
    testedDate: '2026-08-19',
    testedTimeLabel: '2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点）',
    protocolDisplayed: 'VLESS / AnyTLS',
    toolFamily: 'MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)',
    dateConfidence: '归档文件名标注 2026-08-19，图内为 70/70 节点基础流媒体与 OpenAI 测试',
    title: '光速云 70 节点 VLESS/AnyTLS 基础流媒体与 OpenAI 解锁截图',
    caption: '珠海联通 9Gbps 单线程环境下对 60 个 VLESS 与 10 个 AnyTLS 节点的 YouTube、Netflix、Disney+、Bilibili、TikTok、DAZN、Abema、巴哈姆特、OpenAI 与 Steam 货币识别快照。',
    alt: '光速云 70 节点 VLESS 与 AnyTLS 流媒体及 OpenAI 解锁测试截图。',
    limitations: [
      '部分新加坡/台湾节点 YouTube 显示送中(CN)，部分日本/香港节点 TikTok 显示失败',
      '流媒体与 AI 解锁状态随平台风控策略动态变化，不代表永久解锁'
    ]
  },
  {
    id: 'ev-guangsuyun-speed-vless-20260819',
    brandId: 'guangsuyun',
    brandName: '光速云',
    srcDir: 'gsy',
    srcFile: 'photo_2026-08-19_12-13-58.jpg',
    outFile: 'guangsuyun-miaoko-speed-vless-2026-08-19.webp',
    category: 'speedtest',
    testedAt: '2026-08-19T12:13:58+08:00',
    testedDate: '2026-08-19',
    testedTimeLabel: '2026-08-19 归档（珠海联通 9Gbps 单线程，70 节点）',
    protocolDisplayed: 'VLESS',
    toolFamily: 'MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps 单线程)',
    dateConfidence: '归档文件名标注 2026-08-19，图内展示前 60 个 VLESS 节点测速明细',
    title: '光速云 VLESS 单线程 9Gbps 后端订阅速度截图',
    caption: '珠海联通 9Gbps 单线程下 70/70 概要测速（图中列出 1–60 号 VLESS 节点），展示香港/台湾/日本/新加坡/美国平均与最高速度及 FullCone/RestrictedCone/Unknown UDP 类型，美国02出现 1.60KB 异常样本。',
    alt: '光速云 VLESS 单线程 9Gbps 后端节点订阅速度与 UDP 类型实测截图。',
    limitations: [
      '单线程测试受测试机与目标站点单连接窗口限制',
      '美国02节点在该次快照中出现 1.60KB/s 异常低速，忠实保留不删改'
    ]
  },
  {
    id: 'ev-flycat-20260811',
    brandId: 'flycat',
    brandName: '飞猫云',
    srcDir: 'speedtest',
    srcFile: '飞猫云-节点测速实测.png',
    outFile: 'flycat-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T08:52:30+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 08:52:30 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '飞猫云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 08:52:30（CST）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。',
    alt: '飞猫云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单日早间非晚高峰快照', '不能单独证明长期稳定性与解锁能力']
  },
  {
    id: 'ev-breezenet-20260719',
    brandId: 'breezenet',
    brandName: '微风网络',
    srcDir: 'speedtest',
    srcFile: '微风-节点测速实测.png',
    outFile: 'breezenet-speedtest-2026-07-19.webp',
    category: 'speedtest',
    testedAt: '2026-07-19T18:38:20+08:00',
    testedDate: '2026-07-19',
    testedTimeLabel: '2026-07-19 18:38:20 CST',
    protocolDisplayed: 'VLESS',
    toolFamily: 'MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    dateConfidence: '截图底部清晰可见 2026-07-19 18:38:20 (CST)',
    title: '微风网络 2026-07-19 50 节点 VLESS 测速截图',
    caption: '测试时间：2026-07-19 18:38:20（CST）。珠海联通 9Gbps 32 线程下 50/50 个 VLESS 节点测速，包含香港/台湾/新加坡/日本/美国结果及台湾02（0.00B）、日本05（8.00KB）异常记录。',
    alt: '微风网络 2026-07-19 50 节点 VLESS 测速截图，含延迟、速度及 UDP 类型。',
    limitations: ['2026-07-19 历史实验性单次快照', '包含台湾02与日本05失效/低速节点样本']
  },
  {
    id: 'ev-starland-20260811',
    brandId: 'starland',
    brandName: '星岛梦',
    srcDir: 'speedtest',
    srcFile: '星岛梦-节点测速实测.png',
    outFile: 'starland-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T01:48:13+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 01:48:13 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '星岛梦 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 01:48:13（CST）。本图记录凌晨时段当次测试环境下的节点延迟与吞吐结果，不代表晚高峰或长期表现。',
    alt: '星岛梦 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['凌晨时段单次测试快照，不代表晚高峰拥塞表现']
  },
  {
    id: 'ev-jilianyun-20260811',
    brandId: 'jilianyun',
    brandName: '极连云',
    srcDir: 'speedtest',
    srcFile: '极连云-节点测速实测.png',
    outFile: 'jilianyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T22:46:50+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 22:46:50 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '极连云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 22:46:50（CST）。本图记录当次晚间测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: '极连云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次节点测速快照，不能单独证明长期稳定性']
  },
  {
    id: 'ev-sujie-20260811',
    brandId: 'sujie',
    brandName: '速界',
    srcDir: 'speedtest',
    srcFile: '速界-节点测速实测.png',
    outFile: 'sujie-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T15:39:36+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 15:39:36 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '速界 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 15:39:36（CST）。本图记录当次午后测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: '速界 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单日非晚高峰快照，不包含 AI 解锁实测']
  },
  {
    id: 'ev-u1s1-20260811',
    brandId: 'u1s1',
    brandName: 'U1S1',
    srcDir: 'speedtest',
    srcFile: 'U1S1-节点测速实测.png',
    outFile: 'u1s1-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T22:33:29+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 22:33:29 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: 'U1S1 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 22:33:29（CST）。本图记录当次晚间测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: 'U1S1 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次晚间快照，不能直接推导出长期全天稳定性']
  },
  {
    id: 'ev-weitu-20260811',
    brandId: 'weitu',
    brandName: '唯兔云',
    srcDir: 'speedtest',
    srcFile: '唯兔云-节点测速实测.png',
    outFile: 'weitu-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T13:55:08+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 13:55:08 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '唯兔云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 13:55:08（CST）。本图记录当次午后测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: '唯兔云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次午后快照，仅作该时间点参考']
  },
  {
    id: 'ev-guangnianti-20260811',
    brandId: 'guangnianti',
    brandName: '光年梯',
    srcDir: 'speedtest',
    srcFile: '光年梯-节点测速实测.png',
    outFile: 'guangnianti-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T14:38:04+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 14:38:04 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '光年梯 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 14:38:04（CST）。本图记录当次午后测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: '光年梯 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次午后快照，不包含流媒体或 AI 解锁结果']
  },
  {
    id: 'ev-kuaili-20260811',
    brandId: 'kuaili',
    brandName: '快狸',
    srcDir: 'speedtest',
    srcFile: '快狸-节点测速实测.png',
    outFile: 'kuaili-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T19:52:22+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 19:52:22 CST',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A11-32，珠海联通 9Gbps)',
    dateConfidence: '截图底部清晰可见',
    title: '快狸 2026-08-11 VLESS 节点测速截图',
    caption: '测试时间：2026-08-11 19:52:22（CST）。使用 VLESS 协议与 9Gbps 后端测试，与 Shadowsocks 5Gbps 后端批次口径不同，不可直接混排。',
    alt: '快狸 2026-08-11 VLESS 节点测速截图，包含节点地区、延迟和速度结果。',
    limitations: ['与 SS 批次采用不同测试客户端、后端带宽及协议口径']
  },
  {
    id: 'ev-ermaoyun-20260811',
    brandId: 'ermaoyun',
    brandName: '二猫云',
    srcDir: 'speedtest',
    srcFile: '二猫云-节点测速实测.png',
    outFile: 'ermaoyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T10:45:27+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 10:45:27 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '二猫云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 10:45:27（CST）。本图记录当次上午测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路。',
    alt: '二猫云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次上午非晚高峰快照']
  },
  {
    id: 'ev-worryfree-speed-20260718',
    brandId: 'worryfree',
    brandName: '无忧链接',
    srcDir: 'speedtest',
    srcFile: '无忧链接.jpg',
    outFile: 'worryfree-speedtest-2026-07-18.webp',
    category: 'speedtest',
    testedAt: '2026-07-18T21:40:48+08:00',
    testedDate: '2026-07-18',
    testedTimeLabel: '2026-07-18 21:40:48 CST',
    protocolDisplayed: 'VLESS',
    toolFamily: 'MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    dateConfidence: '截图底部清晰可见 2026-07-18 21:40:48 (CST)',
    title: '无忧链接 2026-07-18 50 节点 VLESS 晚间测速截图',
    caption: '测试时间：2026-07-18 21:40:48（CST）。50/50 个 VLESS 节点测速，含香港/台湾/新加坡/日本/美国延迟与吞吐及新加坡02（17.59KB）异常样本。',
    alt: '无忧链接 2026-07-18 50 节点 VLESS 测速截图，含 TLS RTT 与下载速度。',
    limitations: ['2026-07-18 历史实验性单次快照', '包含新加坡SIN-02异常低速样本']
  },
  {
    id: 'ev-worryfree-unlock-20260718',
    brandId: 'worryfree',
    brandName: '无忧链接',
    srcDir: 'speedtest',
    srcFile: '无忧链接2.jpg',
    outFile: 'worryfree-unlock-2026-07-18.webp',
    category: 'unlock',
    testedAt: '2026-07-18T21:47:23+08:00',
    testedDate: '2026-07-18',
    testedTimeLabel: '2026-07-18 21:47:23 CST',
    protocolDisplayed: 'VLESS',
    toolFamily: 'MiaoKo 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    dateConfidence: '截图底部清晰可见 2026-07-18 21:47:23 (CST)',
    title: '无忧链接 2026-07-18 御三家流媒体解锁测试截图',
    caption: '测试时间：2026-07-18 21:47:23（CST）。针对 50 个 VLESS 节点的 YouTube、Netflix、Disney+ 解锁状态快照（其中香港 HKG-01 的 YouTube 显示送中(CN)）。',
    alt: '无忧链接 2026-07-18 YouTube Netflix Disney+ 御三家流媒体解锁测试截图。',
    limitations: ['仅覆盖御三家流媒体，未覆盖 ChatGPT/Claude/Gemini 等 AI 平台']
  },
  {
    id: 'ev-yuzhouyun-20260811',
    brandId: 'yuzhouyun',
    brandName: '宇宙云',
    srcDir: 'speedtest',
    srcFile: '宇宙云-节点测速实测.png',
    outFile: 'yuzhouyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T21:04:24+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 21:04:24 CST',
    protocolDisplayed: 'VLESS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 (A14-1，珠海联通 9Gbps)',
    dateConfidence: '截图底部清晰可见',
    title: '宇宙云 2026-08-11 VLESS 节点测速截图',
    caption: '测试时间：2026-08-11 21:04:24（CST）。使用 VLESS 协议与 9Gbps 后端记录的晚间节点延迟与速度快照。',
    alt: '宇宙云 2026-08-11 VLESS 节点测速截图，包含节点地区、延迟和速度结果。',
    limitations: ['测试客户端与后端带宽不同于 SS 批次，不直接混排']
  },
  {
    id: 'ev-lingmaonet-20260811',
    brandId: 'lingmaonet',
    brandName: '灵猫网络',
    srcDir: 'speedtest',
    srcFile: '灵猫网络-节点测速实测.png',
    outFile: 'lingmaonet-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T18:45:40+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 18:45:40 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '灵猫网络 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 18:45:40（CST）。本图记录当次傍晚测试环境下的节点延迟与吞吐结果。',
    alt: '灵猫网络 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次傍晚快照，不代表长期表现']
  },
  {
    id: 'ev-yifanyun-20260811',
    brandId: 'yifanyun',
    brandName: '一翻云',
    srcDir: 'speedtest',
    srcFile: '一翻云-节点测速实测.png',
    outFile: 'yifanyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T00:21:30+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 00:21:30 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '一翻云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 00:21:30（CST）。本图记录零点时段测试环境下的节点延迟与吞吐结果。',
    alt: '一翻云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['零点时段单次测试快照，不代表晚高峰表现']
  },
  {
    id: 'ev-sogoyun-20260811',
    brandId: 'sogoyun',
    brandName: 'SOGO云',
    srcDir: 'speedtest',
    srcFile: 'SOGO云-节点测速实测.png',
    outFile: 'sogoyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T18:57:59+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 18:57:59 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: 'SOGO云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 18:57:59（CST）。本图记录当次测试环境下的节点延迟与吞吐结果。',
    alt: 'SOGO云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次测试快照，不代表长期表现']
  },
  {
    id: 'ev-kexinyun-20260811',
    brandId: 'kexinyun',
    brandName: '可信云',
    srcDir: 'speedtest',
    srcFile: '可信云-节点测速实测.png',
    outFile: 'kexinyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T15:32:35+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '15:32:35 CST（批次日期暂记 2026-08-11，待复核）',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '图内仅显示 15:32:35，完整日期按压缩包批次推断（需复核）',
    title: '可信云 节点测速截图（批次 2026-08-11）',
    caption: '测试时间：15:32:35 CST（完整日历日期未在图片底部完整显示，按同批次暂记 2026-08-11，已列入待复核清单）。',
    alt: '可信云节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['图片底部未清晰显示完整年月日，日期置信度标注为待复核']
  },
  {
    id: 'ev-quanqiuyun-20260811',
    brandId: 'quanqiuyun',
    brandName: '全球云',
    srcDir: 'speedtest',
    srcFile: '全球云-节点测速实测.png',
    outFile: 'quanqiuyun-speedtest-2026-08-11.webp',
    category: 'speedtest',
    testedAt: '2026-08-11T15:50:43+08:00',
    testedDate: '2026-08-11',
    testedTimeLabel: '2026-08-11 15:50:43 CST',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: 'MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端）',
    dateConfidence: '截图底部清晰可见',
    title: '全球云 2026-08-11 节点测速截图',
    caption: '测试时间：2026-08-11 15:50:43（CST）。本图记录当次午后测试环境下的节点延迟与吞吐结果。',
    alt: '全球云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。',
    limitations: ['单次午后快照，不代表晚高峰与长期稳定性']
  }
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(DATA_DIR, { recursive: true });

  const results = [];
  for (const item of EVIDENCE_ITEMS) {
    const baseDir = item.srcDir === 'gsy' ? SRC_GSY_DIR : SRC_SPEEDTEST_DIR;
    const srcPath = path.join(baseDir, item.srcFile);
    const outPath = path.join(OUT_DIR, item.outFile);

    const srcBuf = await fs.readFile(srcPath);
    const sha256 = crypto.createHash('sha256').update(srcBuf).digest('hex');

    const img = sharp(srcBuf);
    const meta = await img.metadata();
    const targetWidth = meta.width && meta.width > 1400 ? 1400 : meta.width;

    await img
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 84, effort: 4 })
      .toFile(outPath);

    const outMeta = await sharp(outPath).metadata();
    const outStat = await fs.stat(outPath);

    results.push({
      id: item.id,
      brandId: item.brandId,
      brandName: item.brandName,
      file: `/evidence/${item.outFile}`,
      sourceFileName: item.srcFile,
      sourceSha256: sha256,
      width: outMeta.width,
      height: outMeta.height,
      sizeBytes: outStat.size,
      category: item.category,
      dataStatus: 'measured',
      dataStatusLabel: '实测截图',
      reviewStatus: item.id === 'ev-kexinyun-20260811' ? 'review-required' : 'verified-screenshot',
      reviewStatusLabel: item.id === 'ev-kexinyun-20260811' ? '日期待复核' : '原始截图已核对',
      testedAt: item.testedAt,
      testedDate: item.testedDate,
      testedTimeLabel: item.testedTimeLabel,
      timezone: 'Asia/Shanghai',
      protocolDisplayed: item.protocolDisplayed,
      toolFamily: item.toolFamily,
      dateConfidence: item.dateConfidence,
      title: item.title,
      caption: item.caption,
      alt: item.alt,
      limitations: item.limitations
    });
  }

  await fs.writeFile(
    path.join(DATA_DIR, 'evidence.json'),
    JSON.stringify(
      {
        version: '1.0',
        generatedAt: '2026-12-09',
        totalCount: results.length,
        items: results
      },
      null,
      2
    ),
    'utf-8'
  );

  console.log(`Processed ${results.length} evidence images into docs/public/evidence/ and data/evidence.json`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
