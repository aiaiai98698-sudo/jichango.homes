import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, 'docs', 'public', 'brand');
const OG_DIR = path.join(ROOT, 'docs', 'public', 'og');
const DIAG_DIR = path.join(ROOT, 'docs', 'public', 'diagrams');

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
  <rect width="48" height="48" rx="12" fill="#164C4A"/>
  <circle cx="24" cy="24" r="13.5" stroke="#F8F9F6" stroke-width="2.5"/>
  <ellipse cx="24" cy="24" rx="18" ry="8.5" transform="rotate(-24 24 24)" stroke="#B08A42" stroke-width="2"/>
  <circle cx="38.5" cy="17.5" r="3" fill="#B08A42"/>
  <circle cx="9.5" cy="30.5" r="2.2" fill="#EDE6D5"/>
</svg>`;

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 48 48" fill="none">
  <rect width="48" height="48" rx="10" fill="#164C4A"/>
  <circle cx="24" cy="24" r="13" stroke="#FFFFFF" stroke-width="3"/>
  <ellipse cx="24" cy="24" rx="18.5" ry="8.5" transform="rotate(-24 24 24)" stroke="#B08A42" stroke-width="2.4"/>
  <circle cx="38.5" cy="17.5" r="3.4" fill="#B08A42"/>
</svg>`;

const HORIZONTAL_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44" fill="none">
  <rect x="2" y="4" width="36" height="36" rx="10" fill="#164C4A"/>
  <circle cx="20" cy="22" r="9.5" stroke="#F8F9F6" stroke-width="2.2"/>
  <ellipse cx="20" cy="22" rx="13.5" ry="6" transform="rotate(-24 20 22)" stroke="#B08A42" stroke-width="1.8"/>
  <circle cx="31" cy="17" r="2.3" fill="#B08A42"/>
  <text x="48" y="21" fill="#173A38" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="16" font-weight="700">机场O</text>
  <text x="102" y="21" fill="#164C4A" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600">JichangO</text>
  <text x="48" y="36" fill="#647C75" font-family="system-ui,-apple-system,sans-serif" font-size="10" letter-spacing="1.2">ORBIT OF CONNECTIVITY</text>
</svg>`;

const DARK_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44" fill="none">
  <rect x="2" y="4" width="36" height="36" rx="10" fill="#152E30" stroke="#B08A42" stroke-width="1.4"/>
  <circle cx="20" cy="22" r="9.5" stroke="#F8F9F6" stroke-width="2.2"/>
  <ellipse cx="20" cy="22" rx="13.5" ry="6" transform="rotate(-24 20 22)" stroke="#B08A42" stroke-width="1.8"/>
  <circle cx="31" cy="17" r="2.3" fill="#B08A42"/>
  <text x="48" y="21" fill="#F8F9F6" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="16" font-weight="700">机场O</text>
  <text x="102" y="21" fill="#EDE6D5" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600">JichangO</text>
  <text x="48" y="36" fill="#CCD9D3" font-family="system-ui,-apple-system,sans-serif" font-size="10" letter-spacing="1.2">ORBIT OF CONNECTIVITY</text>
</svg>`;

const OG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#F8F9F6"/>
  <rect x="36" y="36" width="1128" height="558" rx="20" fill="#FFFFFF" stroke="#CCD9D3" stroke-width="2"/>
  <circle cx="910" cy="315" r="190" stroke="#E8EFEB" stroke-width="2"/>
  <circle cx="910" cy="315" r="140" stroke="#164C4A" stroke-width="3.5"/>
  <ellipse cx="910" cy="315" rx="235" ry="96" transform="rotate(-22 910 315)" stroke="#B08A42" stroke-width="3"/>
  <ellipse cx="910" cy="315" rx="235" ry="96" transform="rotate(26 910 315)" stroke="#CCD9D3" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="1115" cy="232" r="10" fill="#B08A42"/>
  <circle cx="718" cy="396" r="8" fill="#164C4A"/>
  <circle cx="910" cy="175" r="7" fill="#164C4A"/>
  <rect x="86" y="106" width="144" height="34" rx="17" fill="#E8EFEB"/>
  <text x="106" y="128" fill="#164C4A" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="600">jichango.homes</text>
  <text x="86" y="218" fill="#173A38" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="60" font-weight="800">机场O · JichangO</text>
  <text x="86" y="276" fill="#164C4A" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="30" font-weight="600">探索连接的每一种可能</text>
  <text x="86" y="346" fill="#647C75" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="22">全球节点图谱 (O-Atlas) · 网络线路研究 (O-Route)</text>
  <text x="86" y="384" fill="#647C75" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="22">34 家品牌档案 · 232 条套餐数据 · 24 张实测证据</text>
  <rect x="86" y="458" width="210" height="52" rx="10" fill="#164C4A"/>
  <text x="118" y="491" fill="#FFFFFF" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="20" font-weight="600">O-Orbit 编辑研究风</text>
  <rect x="316" y="458" width="220" height="52" rx="10" fill="#EDE6D5" stroke="#B08A42"/>
  <text x="342" y="491" fill="#173A38" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="20" font-weight="600">Orbit of Connectivity</text>
</svg>`;

function makeDiagram(title, subtitle, nodesHtml) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="400" viewBox="0 0 840 400" fill="none">
  <rect width="840" height="400" rx="16" fill="#FFFFFF" stroke="#CCD9D3" stroke-width="1.5"/>
  <rect x="0" y="0" width="840" height="62" rx="16" fill="#152E30"/>
  <rect x="0" y="44" width="840" height="18" fill="#152E30"/>
  <circle cx="32" cy="31" r="8" fill="#B08A42"/>
  <text x="52" y="37" fill="#F8F9F6" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="18" font-weight="700">${title}</text>
  <text x="810" y="36" text-anchor="end" fill="#CCD9D3" font-family="system-ui,-apple-system,sans-serif" font-size="12">${subtitle}</text>
  ${nodesHtml}
  <line x1="28" y1="354" x2="812" y2="354" stroke="#E8EFEB" stroke-width="1"/>
  <text x="28" y="378" fill="#647C75" font-family="system-ui,-apple-system,PingFang SC,sans-serif" font-size="12">注：本图为技术原理概念示意，不代表任何特定品牌真实网络拓扑或实时路径。</text>
  <text x="812" y="378" text-anchor="end" fill="#647C75" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="600">[jichango.homes]</text>
</svg>`;
}

const DIAGRAMS = {
  'direct-vs-relay.svg': makeDiagram(
    '直连与中转线路原理对照',
    'O-Route 概念示意',
    `
    <rect x="44" y="96" width="150" height="64" rx="10" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="119" y="124" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">用户本地终端</text>
    <text x="119" y="144" text-anchor="middle" fill="#647C75" font-size="12">电信 / 联通 / 移动</text>
    <line x1="194" y1="128" x2="580" y2="128" stroke="#647C75" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="387" y="116" text-anchor="middle" fill="#647C75" font-size="12">直连：公网国际出口（易受晚高峰拥塞影响）</text>
    <rect x="580" y="96" width="210" height="64" rx="10" fill="#F8F9F6" stroke="#CCD9D3"/>
    <text x="685" y="124" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">海外落地节点</text>
    <text x="685" y="144" text-anchor="middle" fill="#647C75" font-size="12">香港 / 日本 / 新加坡 / 美国</text>

    <rect x="44" y="220" width="150" height="64" rx="10" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="119" y="248" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">用户本地终端</text>
    <text x="119" y="268" text-anchor="middle" fill="#647C75" font-size="12">就近接入入口</text>
    <line x1="194" y1="252" x2="310" y2="252" stroke="#164C4A" stroke-width="2.5"/>
    <rect x="310" y="220" width="170" height="64" rx="10" fill="#EDE6D5" stroke="#B08A42" stroke-width="1.8"/>
    <text x="395" y="248" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">国内中转/专线入口</text>
    <text x="395" y="268" text-anchor="middle" fill="#647C75" font-size="12">BGP 接入 · 优化转发</text>
    <line x1="480" y1="252" x2="580" y2="252" stroke="#B08A42" stroke-width="4"/>
    <text x="530" y="240" text-anchor="middle" fill="#B08A42" font-size="11" font-weight="700">优化/专线</text>
    <rect x="580" y="220" width="210" height="64" rx="10" fill="#164C4A"/>
    <text x="685" y="248" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="700">海外落地出口</text>
    <text x="685" y="268" text-anchor="middle" fill="#E8EFEB" font-size="12">原生/商宽/住宅 IP</text>
    `
  ),
  'iepl-vs-iplc.svg': makeDiagram(
    'IEPL 与 IPLC 专线分层概念对照',
    'O-Route 概念示意',
    `
    <rect x="44" y="102" width="356" height="214" rx="12" fill="#F8F9F6" stroke="#164C4A" stroke-width="1.5"/>
    <text x="68" y="136" fill="#164C4A" font-size="17" font-weight="700">IPLC（国际私用出租线路）</text>
    <text x="68" y="168" fill="#173A38" font-size="13">• 偏重传统点对点二层物理/SDH专线</text>
    <text x="68" y="196" fill="#173A38" font-size="13">• 隔离公网拥塞，路径固定可控</text>
    <text x="68" y="224" fill="#173A38" font-size="13">• 常见于大带宽点对点跨境干线</text>
    <text x="68" y="256" fill="#647C75" font-size="12">边界：实际体验仍受入口与落地并发制约</text>

    <rect x="440" y="102" width="356" height="214" rx="12" fill="#EDE6D5" stroke="#B08A42" stroke-width="1.5"/>
    <text x="464" y="136" fill="#173A38" font-size="17" font-weight="700">IEPL（国际以太网专线）</text>
    <text x="464" y="168" fill="#173A38" font-size="13">• 基于以太网二层封装的跨境专线</text>
    <text x="464" y="196" fill="#173A38" font-size="13">• 带宽切分与多点扩容更加灵活</text>
    <text x="464" y="224" fill="#173A38" font-size="13">• 同样隔离公网国际出口拥塞与 QoS</text>
    <text x="464" y="256" fill="#647C75" font-size="12">边界：需结合客户端协议与落地 IP 综合评估</text>
    `
  ),
  'entry-vs-exit.svg': makeDiagram(
    '网络入口、跨境传输与海外落地出口关系',
    'O-Route 概念示意',
    `
    <rect x="40" y="140" width="160" height="90" rx="12" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="120" y="176" text-anchor="middle" fill="#173A38" font-size="15" font-weight="700">1. 国内入口</text>
    <text x="120" y="198" text-anchor="middle" fill="#647C75" font-size="12">决定本地运营商连接度</text>
    <line x1="200" y1="185" x2="310" y2="185" stroke="#164C4A" stroke-width="3"/>
    <rect x="310" y="140" width="210" height="90" rx="12" fill="#164C4A"/>
    <text x="415" y="176" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">2. 跨境传输通道</text>
    <text x="415" y="198" text-anchor="middle" fill="#E8EFEB" font-size="12">IEPL / IPLC / 公网优化</text>
    <line x1="520" y1="185" x2="630" y2="185" stroke="#B08A42" stroke-width="3"/>
    <rect x="630" y="140" width="170" height="90" rx="12" fill="#EDE6D5" stroke="#B08A42" stroke-width="1.8"/>
    <text x="715" y="176" text-anchor="middle" fill="#173A38" font-size="15" font-weight="700">3. 海外落地出口</text>
    <text x="715" y="198" text-anchor="middle" fill="#647C75" font-size="12">决定 IP 归属与风控分</text>
    `
  ),
  'bgp-routing.svg': makeDiagram(
    'BGP 多线动态路由入口原理',
    'O-Route 概念示意',
    `
    <rect x="48" y="96" width="150" height="48" rx="8" fill="#E8EFEB" stroke="#164C4A"/><text x="123" y="125" text-anchor="middle" fill="#173A38" font-size="13" font-weight="600">中国电信 ASN</text>
    <rect x="48" y="168" width="150" height="48" rx="8" fill="#E8EFEB" stroke="#164C4A"/><text x="123" y="197" text-anchor="middle" fill="#173A38" font-size="13" font-weight="600">中国联通 ASN</text>
    <rect x="48" y="240" width="150" height="48" rx="8" fill="#E8EFEB" stroke="#164C4A"/><text x="123" y="269" text-anchor="middle" fill="#173A38" font-size="13" font-weight="600">中国移动 ASN</text>
    <line x1="198" y1="120" x2="340" y2="192" stroke="#164C4A" stroke-width="2"/>
    <line x1="198" y1="192" x2="340" y2="192" stroke="#164C4A" stroke-width="2"/>
    <line x1="198" y1="264" x2="340" y2="192" stroke="#164C4A" stroke-width="2"/>
    <rect x="340" y="140" width="210" height="104" rx="12" fill="#164C4A"/>
    <text x="445" y="182" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">BGP 边缘路由器</text>
    <text x="445" y="206" text-anchor="middle" fill="#EDE6D5" font-size="12">动态广播与冗余选路</text>
    <line x1="550" y1="192" x2="630" y2="192" stroke="#B08A42" stroke-width="3"/>
    <rect x="630" y="148" width="165" height="88" rx="12" fill="#F8F9F6" stroke="#B08A42"/>
    <text x="712" y="186" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">跨境核心 / 落地</text>
    <text x="712" y="208" text-anchor="middle" fill="#647C75" font-size="12">可搭配专线或优化路由</text>
    `
  ),
  'client-protocol-route.svg': makeDiagram(
    '客户端、代理内核、协议与线路四层解耦模型',
    'O-Route 概念示意',
    `
    <rect x="36" y="130" width="166" height="110" rx="10" fill="#F8F9F6" stroke="#164C4A"/>
    <text x="119" y="164" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">应用客户端 UI</text>
    <text x="119" y="188" text-anchor="middle" fill="#647C75" font-size="12">Clash Verge Rev / v2rayN</text>
    <text x="119" y="208" text-anchor="middle" fill="#647C75" font-size="12">Shadowrocket / FlClash</text>
    <rect x="228" y="130" width="166" height="110" rx="10" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="311" y="164" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">网络内核层</text>
    <text x="311" y="188" text-anchor="middle" fill="#647C75" font-size="12">Mihomo / sing-box</text>
    <text x="311" y="208" text-anchor="middle" fill="#647C75" font-size="12">Xray-core</text>
    <rect x="420" y="130" width="166" height="110" rx="10" fill="#EDE6D5" stroke="#B08A42"/>
    <text x="503" y="164" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">加密传输协议</text>
    <text x="503" y="188" text-anchor="middle" fill="#647C75" font-size="12">VLESS / Trojan</text>
    <text x="503" y="208" text-anchor="middle" fill="#647C75" font-size="12">SS / Hysteria 2 / AnyTLS</text>
    <rect x="612" y="130" width="190" height="110" rx="10" fill="#164C4A"/>
    <text x="707" y="164" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="700">物理与传输线路</text>
    <text x="707" y="188" text-anchor="middle" fill="#E8EFEB" font-size="12">IEPL / IPLC / BGP中转</text>
    <text x="707" y="208" text-anchor="middle" fill="#E8EFEB" font-size="12">与海外落地出口 IP</text>
    `
  ),
  'latency-factors.svg': makeDiagram(
    '为什么物理距离近仍可能出现高延迟',
    'O-Route 概念示意',
    `
    <rect x="52" y="106" width="736" height="58" rx="10" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="76" y="139" fill="#173A38" font-size="14" font-weight="700">1. 光速传输下限（物理距离）</text>
    <text x="766" y="139" text-anchor="end" fill="#164C4A" font-size="13">光纤折射率决定每千公里往返约 ≥10ms</text>
    <rect x="52" y="180" width="736" height="58" rx="10" fill="#EDE6D5" stroke="#B08A42"/>
    <text x="76" y="213" fill="#173A38" font-size="14" font-weight="700">2. 路由绕行（AS 策略与回程）</text>
    <text x="766" y="213" text-anchor="end" fill="#173A38" font-size="13">近距离节点若经欧美绕转回程，延迟可骤增至 180ms+</text>
    <rect x="52" y="254" width="736" height="58" rx="10" fill="#F8F9F6" stroke="#CCD9D3"/>
    <text x="76" y="287" fill="#173A38" font-size="14" font-weight="700">3. 拥塞排队与 TLS 多次握手</text>
    <text x="766" y="287" text-anchor="end" fill="#647C75" font-size="13">HTTPS 体感延迟通常为单次 RTT 的 2–4 倍以上</text>
    `
  ),
  'bandwidth-vs-speed.svg': makeDiagram(
    '标称端口带宽 (Gbps) 与单用户下载速度 (MB/s) 差异',
    'O-Route 概念示意',
    `
    <rect x="52" y="110" width="220" height="190" rx="12" fill="#164C4A"/>
    <text x="162" y="150" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">节点标称端口 2.5Gbps</text>
    <text x="162" y="186" text-anchor="middle" fill="#EDE6D5" font-size="22" font-weight="800">= 312.5 MB/s</text>
    <text x="162" y="218" text-anchor="middle" fill="#E8EFEB" font-size="12">理论物理比特换算上限</text>
    <text x="162" y="242" text-anchor="middle" fill="#E8EFEB" font-size="12">多用户共享并发池</text>
    <line x1="272" y1="205" x2="340" y2="205" stroke="#B08A42" stroke-width="3"/>
    <rect x="340" y="110" width="448" height="190" rx="12" fill="#F8F9F6" stroke="#B08A42" stroke-width="1.5"/>
    <text x="368" y="148" fill="#173A38" font-size="15" font-weight="700">实际单用户吞吐衰减因素：</text>
    <text x="368" y="180" fill="#173A38" font-size="13">• 本地宽带签约上/下行峰值及路由器处理性能</text>
    <text x="368" y="208" fill="#173A38" font-size="13">• 单线程 vs 多线程并发连接（详见 2026-08-19 测试对比）</text>
    <text x="368" y="236" fill="#173A38" font-size="13">• 协议加解密开销（TLS / Reality / Shadowsocks）</text>
    <text x="368" y="264" fill="#647C75" font-size="12">结论：标称 2.5Gbps / 500M / 1000M 不等于实际测速均值</text>
    `
  ),
  'traffic-multiplier.svg': makeDiagram(
    '机场流量倍率计算模型示意',
    'O-Route 概念示意',
    `
    <rect x="44" y="128" width="210" height="130" rx="12" fill="#E8EFEB" stroke="#164C4A"/>
    <text x="149" y="170" text-anchor="middle" fill="#173A38" font-size="15" font-weight="700">实际下载 10 GB</text>
    <text x="149" y="198" text-anchor="middle" fill="#647C75" font-size="12">4K 视频 / 大模型文件传输</text>

    <rect x="294" y="114" width="240" height="72" rx="10" fill="#164C4A"/>
    <text x="414" y="146" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="700">1x 倍率节点（常规）</text>
    <text x="414" y="168" text-anchor="middle" fill="#EDE6D5" font-size="12">扣除账户额度 = 10 GB</text>

    <rect x="294" y="204" width="240" height="72" rx="10" fill="#EDE6D5" stroke="#B08A42"/>
    <text x="414" y="236" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">2x / 3x 高倍率节点</text>
    <text x="414" y="258" text-anchor="middle" fill="#9A3412" font-size="12">扣除账户额度 = 20 / 30 GB</text>

    <rect x="574" y="128" width="222" height="130" rx="12" fill="#F8F9F6" stroke="#CCD9D3"/>
    <text x="685" y="168" text-anchor="middle" fill="#173A38" font-size="14" font-weight="700">核算建议</text>
    <text x="685" y="196" text-anchor="middle" fill="#647C75" font-size="12">同一品牌不同地区倍率</text>
    <text x="685" y="216" text-anchor="middle" fill="#647C75" font-size="12">可能不同，不能混用统一值</text>
    `
  )
};

async function run() {
  await fs.mkdir(BRAND_DIR, { recursive: true });
  await fs.mkdir(OG_DIR, { recursive: true });
  await fs.mkdir(DIAG_DIR, { recursive: true });

  await fs.writeFile(path.join(BRAND_DIR, 'logo.svg'), MARK_SVG, 'utf-8');
  await fs.writeFile(path.join(BRAND_DIR, 'mark.svg'), MARK_SVG, 'utf-8');
  await fs.writeFile(path.join(BRAND_DIR, 'mobile-mark.svg'), MARK_SVG, 'utf-8');
  await fs.writeFile(path.join(BRAND_DIR, 'favicon.svg'), FAVICON_SVG, 'utf-8');
  await fs.writeFile(path.join(BRAND_DIR, 'horizontal-logo.svg'), HORIZONTAL_LOGO_SVG, 'utf-8');
  await fs.writeFile(path.join(BRAND_DIR, 'logo-dark.svg'), DARK_LOGO_SVG, 'utf-8');

  await fs.writeFile(path.join(OG_DIR, 'default-og.svg'), OG_SVG, 'utf-8');
  await sharp(Buffer.from(OG_SVG)).png().toFile(path.join(OG_DIR, 'default-og.png'));

  for (const [name, svg] of Object.entries(DIAGRAMS)) {
    await fs.writeFile(path.join(DIAG_DIR, name), svg, 'utf-8');
  }

  console.log('Generated O-Orbit SVG brand marks, OG PNG/SVG, and 8 technical principle SVG diagrams.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
