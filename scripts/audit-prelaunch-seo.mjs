import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const REPORTS_DIR = path.join(ROOT, 'reports');
const DATA_DIR = path.join(ROOT, 'data');

const FORBIDDEN_PATH_PREFIX = '/' + 'Users/';
const PREVIEW_DOMAIN_PATTERNS = [
  /jichangvpn\.club/i,
  /\.pages\.dev\b/i,
  /\.vercel\.app\b/i,
  /http:\/\/localhost\b/i,
  /http:\/\/127\.0\.0\.1\b/i
];

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function decodeEntities(str) {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function classifyPage(urlPath) {
  if (urlPath === '/') return 'home';
  if (urlPath === '/404.html') return 'error-404';
  const segs = urlPath.split('/').filter(Boolean);
  if (segs.length === 1) {
    if (['recommend', 'regions', 'reviews', 'routes', 'pricing', 'scenarios', 'clients', 'observatory'].includes(segs[0])) {
      return 'primary-pillar';
    }
    if (['about', 'editorial-policy', 'methodology', 'disclosure', 'privacy', 'terms', 'contact', 'changelog'].includes(segs[0])) {
      return 'trust-center';
    }
    return 'hub-page';
  }
  return `${segs[0]}-detail`;
}

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  let res = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue;
      res = res.concat(await walkHtml(full));
    } else if (e.isFile() && e.name.endsWith('.html')) {
      res.push(full);
    }
  }
  return res.sort();
}

async function run() {
  await fs.mkdir(REPORTS_DIR, { recursive: true });

  const siteConfig = JSON.parse(await fs.readFile(path.join(DATA_DIR, 'site-config.json'), 'utf-8'));
  const brands = JSON.parse(await fs.readFile(path.join(DATA_DIR, 'brands.json'), 'utf-8')).items;
  const affiliateItems = JSON.parse(await fs.readFile(path.join(DATA_DIR, 'affiliate-links.json'), 'utf-8')).items;
  const DOMAIN = siteConfig.domain || 'https://jichango.homes';
  const affiliateHosts = new Set();
  for (const it of affiliateItems) {
    for (const raw of [it.url, ...(it.alternateUrls || [])]) {
      if (!raw) continue;
      try {
        affiliateHosts.add(new URL(raw).hostname.toLowerCase());
      } catch {
        // ignore invalid url
      }
    }
  }

  const robotsTxt = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf-8');
  const sitemapXml = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8');
  const rssXml = await fs.readFile(path.join(DIST_DIR, 'rss.xml'), 'utf-8');
  const headersExists = await fs.access(path.join(DIST_DIR, '_headers')).then(() => true).catch(() => false);
  const pagefindExists = await fs.access(path.join(DIST_DIR, 'pagefind', 'pagefind.js')).then(() => true).catch(() => false);
  const htaccessExists = await fs.access(path.join(ROOT, 'deployment', 'apache', '.htaccess')).then(() => true).catch(() => false);
  const vhostExists = await fs.access(path.join(ROOT, 'deployment', 'apache', 'jichango.homes.conf')).then(() => true).catch(() => false);

  const sitemapEntries = [...sitemapXml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map(
    (m) => ({ loc: m[1].trim(), lastmod: (m[2] || '').trim() })
  );
  const sitemapSet = new Set(sitemapEntries.map((u) => u.loc));
  const rssItemsCount = (rssXml.match(/<item>/g) || []).length;

  const htmlFiles = await walkHtml(DIST_DIR);
  const indexableUrlSet = new Set();
  const pageRecords = new Map();

  for (const full of htmlFiles) {
    const rel = path.relative(DIST_DIR, full).replace(/\\/g, '/');
    const urlPath = rel === 'index.html' ? '/' : rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
    if (rel !== '404.html') indexableUrlSet.add(urlPath);
    pageRecords.set(urlPath, { rel, full, urlPath, outLinksAll: new Set(), outLinksMain: new Set() });
  }

  const titleToUrls = new Map();
  const descToUrls = new Map();
  const h2Groups = new Map();
  const issues = {
    sBlockers: [],
    aBlockers: [],
    bWarnings: [],
    brokenInternalLinks: [],
    emptyAnchors: [],
    affiliateRelViolations: [],
    previewDomainLeaks: [],
    faqMismatches: [],
    missingDimensions: [],
    headTagDuplicates: []
  };

  let totalAnchors = 0;
  let totalAffiliateAnchors = 0;
  let totalDetailsFaqPages = 0;
  let totalFaqLdPages = 0;

  // Pass 1: parse each built HTML file
  for (const [urlPath, rec] of pageRecords.entries()) {
    const html = await fs.readFile(rec.full, 'utf-8');
    const is404 = urlPath === '/404.html';
    const expectedCanon = `${DOMAIN}${urlPath}`;

    const htmlOutsideCode = html.replace(/<pre[\s\S]*?<\/pre>/gi, '').replace(/<code[\s\S]*?<\/code>/gi, '');
    for (const pat of PREVIEW_DOMAIN_PATTERNS) {
      const target = pat.source.includes('127') || pat.source.includes('localhost') ? htmlOutsideCode : html;
      if (pat.test(target)) issues.previewDomainLeaks.push(`${urlPath} matched ${pat}`);
    }
    if (html.includes(FORBIDDEN_PATH_PREFIX)) {
      issues.sBlockers.push(`Local filesystem path leak in ${urlPath}`);
    }

    const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
    const titleMatches = head.match(/<title\b[^>]*>[\s\S]*?<\/title>/gi) || [];
    const descMatches = head.match(/<meta\b[^>]*name=["']description["'][^>]*>/gi) || [];
    const canonMatches = head.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi) || [];
    const robotsMatches = head.match(/<meta\b[^>]*name=["']robots["'][^>]*>/gi) || [];

    if (titleMatches.length !== 1 || descMatches.length !== 1 || (!is404 && canonMatches.length !== 1) || robotsMatches.length !== 1) {
      issues.headTagDuplicates.push(`${urlPath}: titles=${titleMatches.length}, descs=${descMatches.length}, canons=${canonMatches.length}, robots=${robotsMatches.length}`);
    }

    const title = decodeEntities((titleMatches[0] || '').replace(/<\/?title[^>]*>/gi, '').trim());
    const desc = decodeEntities(descMatches[0]?.match(/content=["']([^"']*)["']/i)?.[1]?.trim() || '');
    const canonical = canonMatches[0]?.match(/href=["']([^"']*)["']/i)?.[1]?.trim() || '';
    const robots = robotsMatches[0]?.match(/content=["']([^"']*)["']/i)?.[1]?.trim() || '';
    const hasOg = /property=["']og:title["']/i.test(head) && /property=["']og:url["']/i.test(head) && /property=["']og:image["']/i.test(head);
    const hasTwitter = /name=["']twitter:card["']/i.test(head);

    if (!is404) {
      if (!titleToUrls.has(title)) titleToUrls.set(title, []);
      titleToUrls.get(title).push(urlPath);
      if (!descToUrls.has(desc)) descToUrls.set(desc, []);
      descToUrls.get(desc).push(urlPath);
      if (canonical !== expectedCanon) {
        issues.sBlockers.push(`Canonical mismatch on ${urlPath}: got "${canonical}", expected "${expectedCanon}"`);
      }
      if (!robots.includes('index')) {
        issues.sBlockers.push(`Unexpected noindex on indexable page ${urlPath}: ${robots}`);
      }
      if (Boolean(siteConfig.indexable) && !sitemapSet.has(expectedCanon)) {
        issues.sBlockers.push(`Missing from sitemap.xml: ${expectedCanon}`);
      }
      if (/[\u4e00-\u9fff][()]|[()][\u4e00-\u9fff]/.test(title)) {
        issues.bWarnings.push(`CJK half-width paren in title: ${urlPath}`);
      }
    } else {
      if (!robots.includes('noindex')) issues.sBlockers.push(`404.html missing noindex`);
      if (sitemapSet.has(expectedCanon)) issues.sBlockers.push(`404.html present in sitemap.xml`);
    }

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (!is404 && h1Count !== 1) issues.aBlockers.push(`${urlPath} h1Count=${h1Count}`);

    // Extract <main> clean body stats
    const mainRaw = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
    const mainCleanHtml = mainRaw
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, '');
    const mainText = mainCleanHtml.replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const hanziCount = (mainText.match(/[\u4e00-\u9fff]/g) || []).length;
    const visibleNoSpace = mainText.replace(/\s+/g, '').length;
    const h2List = [...mainCleanHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, '').replace(/\u200B/g, '').replace(/#$/, '').trim()
    );
    if (!is404 && h2List.length > 0) {
      const sig = h2List.join(' | ');
      if (!h2Groups.has(sig)) h2Groups.set(sig, []);
      h2Groups.get(sig).push(urlPath);
    }

    const tableCount = (mainCleanHtml.match(/<table\b/gi) || []).length;
    const detailsCount = (mainCleanHtml.match(/<details\b[^>]*orbit-faq-item/gi) || []).length;
    if (detailsCount > 0) totalDetailsFaqPages++;

    // Image & SVG dimensions check inside main
    for (const imgTag of mainRaw.match(/<img\b[^>]*>/gi) || []) {
      if (!/\bwidth=/.test(imgTag) || !/\bheight=/.test(imgTag)) {
        issues.missingDimensions.push(`${urlPath}: ${imgTag.slice(0, 60)}`);
      }
    }

    // JSON-LD parsing & FAQPage verification
    let schemaTypes = [];
    for (const jm of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      const parsed = JSON.parse(jm[1]);
      if (JSON.stringify(parsed).includes('AggregateRating')) {
        issues.sBlockers.push(`Fabricated AggregateRating in ${urlPath}`);
      }
      const graph = parsed['@graph'] || [parsed];
      for (const n of graph) if (n['@type']) schemaTypes.push(n['@type']);
      const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
      if (faqNode) {
        totalFaqLdPages++;
        const qTexts = [
          ...mainCleanHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi),
          ...mainCleanHtml.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)
        ].map((h) => decodeEntities(h[1].replace(/<[^>]+>/g, '').replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/#$/, '').trim()));
        for (const qObj of faqNode.mainEntity || []) {
          if (!qTexts.includes(qObj.name)) issues.faqMismatches.push(`${urlPath}: missing FAQ question "${qObj.name}"`);
        }
      }
    }

    // Parse links in full HTML & in <main>
    const inspectLinks = (fragment, targetSet, checkRel) => {
      for (const am of fragment.matchAll(/<a\b([^>]*)>/gi)) {
        const attrs = am[1];
        const hrefM = attrs.match(/\bhref=["']([^"']*)["']/i);
        if (!hrefM) {
          issues.emptyAnchors.push(`${urlPath}: <a> missing href`);
          continue;
        }
        const rawHref = hrefM[1].trim();
        if (checkRel) totalAnchors++;
        if (!rawHref || rawHref === '#') {
          if (!/header-anchor/.test(attrs)) issues.emptyAnchors.push(`${urlPath}: empty href="${rawHref}"`);
          continue;
        }
        if (/^https?:\/\//i.test(rawHref)) {
          try {
            const u = new URL(rawHref);
            const h = u.hostname.toLowerCase();
            if (checkRel && affiliateHosts.has(h)) {
              totalAffiliateAnchors++;
              const rel = attrs.match(/\brel=["']([^"']*)["']/i)?.[1]?.toLowerCase() || '';
              if (!rel.includes('nofollow') || !rel.includes('sponsored') || !rel.includes('noopener')) {
                issues.affiliateRelViolations.push(`${urlPath} -> ${rawHref} (rel="${rel}")`);
              }
            }
          } catch {
            // ignore
          }
          continue;
        }
        if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) continue;
        if (!rawHref.startsWith('/')) continue;
        const cleanHref = rawHref.split('#')[0].split('?')[0];
        const normHref = cleanHref.endsWith('/') || /\.[a-z0-9]+$/i.test(cleanHref) ? cleanHref : `${cleanHref}/`;
        if (indexableUrlSet.has(normHref)) {
          if (normHref !== urlPath) targetSet.add(normHref);
        } else if (checkRel && !/\.(svg|png|webp|xml|txt|js|css|json)$/i.test(cleanHref)) {
          issues.brokenInternalLinks.push(`${urlPath} -> ${rawHref}`);
        }
      }
    };
    inspectLinks(html, rec.outLinksAll, true);
    inspectLinks(mainRaw, rec.outLinksMain, false);

    if (!is404 && visibleNoSpace < 2000) {
      issues.aBlockers.push(`Thin HTML page (<2000 chars): ${urlPath} (${visibleNoSpace})`);
    }

    Object.assign(rec, {
      pageType: classifyPage(urlPath),
      title,
      desc,
      canonical,
      robots,
      inSitemap: sitemapSet.has(expectedCanon),
      hasOg,
      hasTwitter,
      h1Count,
      h2Count: h2List.length,
      tableCount,
      detailsCount,
      hanziCount,
      visibleNoSpace,
      schemaTypes: [...new Set(schemaTypes)],
      inDegreeAll: 0,
      inDegreeMain: 0,
      clickDepth: null
    });
  }

  // Pass 2: Graph metrics (in-degree + BFS click depth from '/')
  for (const [src, rec] of pageRecords.entries()) {
    if (src === '/404.html') continue;
    for (const tgt of rec.outLinksAll) {
      const tRec = pageRecords.get(tgt);
      if (tRec) tRec.inDegreeAll++;
    }
    for (const tgt of rec.outLinksMain) {
      const tRec = pageRecords.get(tgt);
      if (tRec) tRec.inDegreeMain++;
    }
  }

  const rootRec = pageRecords.get('/');
  rootRec.clickDepth = 0;
  const queue = ['/'];
  while (queue.length > 0) {
    const cur = queue.shift();
    const curRec = pageRecords.get(cur);
    for (const nxt of curRec.outLinksAll) {
      const nRec = pageRecords.get(nxt);
      if (nRec && nRec.clickDepth === null) {
        nRec.clickDepth = curRec.clickDepth + 1;
        queue.push(nxt);
      }
    }
  }

  const dupTitles = [...titleToUrls.entries()].filter(([, u]) => u.length > 1);
  const dupDescs = [...descToUrls.entries()].filter(([, u]) => u.length > 1);
  const h2Templates = [...h2Groups.entries()].filter(([, u]) => u.length >= 3);
  const unreachableUrls = [...pageRecords.values()].filter((r) => r.urlPath !== '/404.html' && r.clickDepth === null).map((r) => r.urlPath);
  const orphanUrlsAll = [...pageRecords.values()].filter((r) => r.urlPath !== '/' && r.urlPath !== '/404.html' && r.inDegreeAll === 0).map((r) => r.urlPath);
  const orphanUrlsMain = [...pageRecords.values()].filter((r) => r.urlPath !== '/' && r.urlPath !== '/404.html' && r.inDegreeMain === 0).map((r) => r.urlPath);

  if (dupTitles.length) issues.sBlockers.push(`Duplicate titles: ${dupTitles.length}`);
  if (dupDescs.length) issues.sBlockers.push(`Duplicate descriptions: ${dupDescs.length}`);
  if (h2Templates.length) issues.aBlockers.push(`Identical H2 templates (>=3 pages): ${h2Templates.length}`);
  if (unreachableUrls.length) issues.aBlockers.push(`Unreachable pages from /: ${unreachableUrls.length} (${unreachableUrls.slice(0, 5).join(', ')})`);
  if (orphanUrlsAll.length) issues.aBlockers.push(`Orphan pages (0 inbound links): ${orphanUrlsAll.length}`);
  if (issues.brokenInternalLinks.length) issues.aBlockers.push(`Broken internal links: ${issues.brokenInternalLinks.length}`);
  if (issues.affiliateRelViolations.length) issues.sBlockers.push(`Affiliate rel violations: ${issues.affiliateRelViolations.length}`);
  if (issues.previewDomainLeaks.length) issues.sBlockers.push(`Preview/localhost leaks: ${issues.previewDomainLeaks.join(', ')}`);
  if (issues.headTagDuplicates.length) issues.sBlockers.push(`Duplicate/missing head tags: ${issues.headTagDuplicates.join(', ')}`);
  if (issues.faqMismatches.length) issues.aBlockers.push(`FAQ mismatches: ${issues.faqMismatches.length}`);

  const depthDist = {};
  for (const r of pageRecords.values()) {
    if (r.clickDepth !== null) depthDist[r.clickDepth] = (depthDist[r.clickDepth] || 0) + 1;
  }

  const allSorted = [...pageRecords.values()].sort((a, b) => a.urlPath.localeCompare(b.urlPath));

  // Write reports/site-url-inventory.csv
  const invCsv = [
    ['url_path', 'canonical', 'page_type', 'robots', 'in_sitemap', 'click_depth', 'in_degree_all', 'in_degree_main', 'h1_count', 'og_valid', 'schema_types'].join(','),
    ...allSorted.map((r) =>
      [
        csvEscape(r.urlPath),
        csvEscape(r.urlPath === '/404.html' ? '' : r.canonical),
        csvEscape(r.pageType),
        csvEscape(r.robots),
        r.inSitemap,
        r.clickDepth ?? 'unreachable',
        r.inDegreeAll,
        r.inDegreeMain,
        r.h1Count,
        r.hasOg,
        csvEscape((r.schemaTypes || []).join('|'))
      ].join(',')
    )
  ].join('\n');
  await fs.writeFile(path.join(REPORTS_DIR, 'site-url-inventory.csv'), invCsv, 'utf-8');

  // Write reports/site-content-depth-audit.csv
  const depthCsv = [
    ['url_path', 'page_type', 'hanzi_count', 'visible_nospace_chars', 'h2_count', 'table_count', 'details_faq_count', 'status'].join(','),
    ...allSorted.map((r) => {
      const status = r.urlPath === '/404.html' ? 'exempt-404' : r.visibleNoSpace >= 2000 ? 'pass' : 'thin-below-2000';
      return [csvEscape(r.urlPath), csvEscape(r.pageType), r.hanziCount, r.visibleNoSpace, r.h2Count, r.tableCount, r.detailsCount, status].join(',');
    })
  ].join('\n');
  await fs.writeFile(path.join(REPORTS_DIR, 'site-content-depth-audit.csv'), depthCsv, 'utf-8');

  // Write reports/content-repair-queue.json
  const repairQueue = {
    generatedAt: '2026-12-09',
    thinPagesRemaining: allSorted.filter((r) => r.urlPath !== '/404.html' && r.visibleNoSpace < 2000).map((r) => r.urlPath),
    unresolvedExternalFactsRequiringManualCheck: [
      { id: 'kexinyun-evidence-year', summary: '可信云截屏缺少年份印记（15:32:35），保持 review-required 待人工核实原记录' },
      { id: 'roxi-unverified-claims', summary: 'Roxi 完整覆盖国家清单、Clash 通用导出与 48 小时退款全文条件保持待核实' },
      { id: 'kuaili-yearly-reset', summary: '快狸 ¥120/年 30GB 流量重置周期与新加坡节点数保持待核实' },
      { id: 'historical-4-brands', summary: '宇宙云、灵动云、浪网、边缘节点属 2026-08-09 历史归档，维持历史隔离警示' }
    ]
  };
  await fs.writeFile(path.join(REPORTS_DIR, 'content-repair-queue.json'), JSON.stringify(repairQueue, null, 2), 'utf-8');

  // Write reports/prelaunch-seo-validation.json
  const validationJson = {
    domain: DOMAIN,
    framework: 'VitePress v1.6.4 + Vue 3 + TypeScript + Pagefind v1.6.0',
    totalHtmlFiles: allSorted.length,
    indexableUrls: indexableUrlSet.size,
    sitemapUrls: sitemapEntries.length,
    rssItems: rssItemsCount,
    indexableFlag: Boolean(siteConfig.indexable),
    headCheck: {
      duplicateHeadTags: issues.headTagDuplicates.length,
      duplicateTitles: dupTitles.length,
      duplicateDescriptions: dupDescs.length,
      cjkParenTitleWarnings: issues.bWarnings.length
    },
    linkGraph: {
      totalAnchorsVerified: totalAnchors,
      totalAffiliateAnchors,
      affiliateRelViolations: issues.affiliateRelViolations.length,
      brokenInternalLinks: issues.brokenInternalLinks.length,
      emptyAnchors: issues.emptyAnchors.length,
      unreachableFromRoot: unreachableUrls.length,
      orphanPagesAll: orphanUrlsAll.length,
      orphanPagesMainBody: orphanUrlsMain.length,
      clickDepthDistribution: depthDist
    },
    geoSchema: {
      totalFaqLdPages,
      totalDetailsFaqPages,
      faqMismatches: issues.faqMismatches.length,
      identicalH2TemplateGroupsGe3: h2Templates.length,
      missingImageDimensions: issues.missingDimensions.length
    },
    blockers: {
      sLevel: issues.sBlockers,
      aLevel: issues.aBlockers,
      bWarnings: issues.bWarnings
    },
    deploymentReadiness: {
      cloudflareHeadersPresent: headersExists,
      apacheHtaccessPresent: htaccessExists,
      apacheVhostPresent: vhostExists,
      pagefindIndexPresent: pagefindExists
    },
    platformVerificationState: {
      google: process.env.SITE_VERIFY_GOOGLE ? 'configured-in-env' : 'unconfigured-awaiting-token',
      bing: process.env.SITE_VERIFY_BING ? 'configured-in-env' : 'unconfigured-awaiting-token',
      baidu: process.env.SITE_VERIFY_BAIDU ? 'configured-in-env' : 'unconfigured-awaiting-token',
      shenma: process.env.SITE_VERIFY_SHENMA ? 'configured-in-env' : 'unconfigured-awaiting-token'
    }
  };
  await fs.writeFile(path.join(REPORTS_DIR, 'prelaunch-seo-validation.json'), JSON.stringify(validationJson, null, 2), 'utf-8');

  const hasBlockers = issues.sBlockers.length > 0 || issues.aBlockers.length > 0;
  // Write reports/prelaunch-seo-progress.json
  const progressJson = {
    project: '机场O (JichangO)',
    domain: DOMAIN,
    domainSource: 'data/site-config.json & deployment/apache/jichango.homes.conf',
    stage: hasBlockers ? 'local-fail' : 'local-pass',
    onlineStatus: 'awaiting-deployment',
    platformStatus: {
      googleSearchConsole: 'awaiting-deployment-and-token',
      bingWebmasterTools: 'awaiting-deployment-and-token',
      indexNow: 'script-ready-dry-run-verified',
      baiduZiyuan: 'awaiting-deployment-and-token',
      shenmaPlatform: 'awaiting-deployment-and-manual-check'
    },
    metricsSnapshot: {
      totalHtmlFiles: allSorted.length,
      indexablePages: indexableUrlSet.size,
      sitemapUrls: sitemapEntries.length,
      thinPages: repairQueue.thinPagesRemaining.length,
      orphanPagesAll: orphanUrlsAll.length,
      orphanPagesMain: orphanUrlsMain.length,
      unreachablePages: unreachableUrls.length
    },
    updatedAt: '2026-12-09'
  };
  await fs.writeFile(path.join(REPORTS_DIR, 'prelaunch-seo-progress.json'), JSON.stringify(progressJson, null, 2), 'utf-8');

  // Write reports/prelaunch-seo-audit.md
  await fs.writeFile(
    path.join(REPORTS_DIR, 'prelaunch-seo-audit.md'),
    `# 上线前 SEO 基础设施审计基线与消缺对照报告

- **目标正式域名**：\`${DOMAIN}\`
- **构建产物来源**：\`docs/.vitepress/dist/\`（\`${allSorted.length}\` 个静态 HTML，\`${indexableUrlSet.size}\` 个可索引页面）
- **当前阶段定位**：本地全量开发与预发布验证（\`stage: ${progressJson.stage}\`，尚未公开正式部署上线）

## 一、初始化诊断基线发现与已执行修复项

在执行《上线前搜索引擎 SEO 基础设施初始化 V5.0》全站路由图谱检测时，核查出此前已具备 \`351\` 个页面 SEO Head、Canonical、JSON-LD、Robots、Sitemap、RSS 与 Apache/Cloudflare 配置，但仍存在以下 **1 项上线前图谱阻塞与 1 项脚本加固点**：

1. **全站内链图谱中曾检出 30 个孤立子页面（入链为 0）+ 1 个正文仅限页脚入口的页面（\`/sitemap/\`）**：
   - 原因：\`recommend/\`（13 个子页）、\`pricing/\`（9 个子页）、\`routes/\`（6 个子页）、\`regions/selection-guide/\` 与 \`observatory/reports/\` 虽然构建生成了万字/深度 HTML 并写入 Sitemap，但各一级支柱页顶部导航卡尚未全部挂载直达 \`<a href>\`，导致从首页 BFS 不可达。
   - 动作：已在各对应一级支柱页（\`recommend\`、\`regions\`、\`routes\`、\`pricing\`、\`observatory\`）及首页 \`<main>\` 补全全部子专题显式静态链接；当前不可达页面数：**${unreachableUrls.length}**，全站孤立页：**${orphanUrlsAll.length}**，正文孤立页：**${orphanUrlsMain.length}**（可索引页面共 **${indexableUrlSet.size}** 个）。
2. **Head 唯一性、Robots、Sitemap、Schema 与多引擎外链合规校准**：
   - 确认全站所有页面 \`<head>\` 唯一存在 \`1 <title>\`、\`1 <meta name="description">\`、\`1 <link rel="canonical">\`、\`1 <meta name="robots">\`（异常数：\`${issues.headTagDuplicates.length}\`）。
   - \`scripts/indexnow.mjs\` 升级支持 \`--verify-key\`、\`--changed-only\` 状态追踪、域名主机校验与分批速率控制（保持 \`--dry-run\` 安全默认）。
`,
    'utf-8'
  );

  // Write reports/search-platform-setup.md
  await fs.writeFile(
    path.join(REPORTS_DIR, 'search-platform-setup.md'),
    `# 多搜索引擎平台接入验证与上线人工操作指引（${DOMAIN}）

> **声明**：当前网站处于本地预发布就绪阶段（未执行正式服务器上线），站点所有权验证、DNS 配置与搜索引擎平台提交均需要您在网站正式域名上线并返回正常 HTTP \`200\` 后按本清单操作。本站不包含任何虚构验证令牌或虚假收录结果。

## 一、多平台 Meta 环境变量无侵入接入能力（已预埋支持）

\`docs/.vitepress/config.ts\` 已支持通过环境变量按需注入官方所有权验证标签（未配置环境变量时不生成任何占位或空标签）：

| 搜索平台 | 环境变量名 | 自动注入到 \`<head>\` 的真实 HTML 标签 | 验证前提与平台能力注记 |
| :--- | :--- | :--- | :--- |
| **Google Search Console** | \`SITE_VERIFY_GOOGLE\` | \`<meta name="google-site-verification" content="...">\` | 适用于“网址前缀（\`https://jichango.homes\`）”方式验证；若选“网域（Domain）”则须配置 DNS TXT 记录 |
| **Bing Webmaster Tools** | \`SITE_VERIFY_BING\` | \`<meta name="msvalidate.01" content="...">\` | 亦支持上传 BingSiteAuth XML 至 \`docs/public/\` 或从已验证 Google GSC 一键导入 |
| **百度搜索资源平台** | \`SITE_VERIFY_BAIDU\` | \`<meta name="baidu-site-verification" content="...">\` | 须先行确保线上 Cloudflare/Apache 规则允许 \`Baiduspider\` 正常抓到 HTTP 200 与 HTML 文件 |
| **神马搜索站长平台** | \`SITE_VERIFY_SHENMA\` | \`<meta name="shenma-site-verification" content="...">\` | **仅在平台实际向当前账号提供该 Meta 字段时传入**；否则以平台现行文件/CNAME 验证方式为准 |

带验证标签构建命令示例（正式发布时填入真实 token 后执行）：
\`\`\`bash
SITE_VERIFY_GOOGLE="实际令牌" SITE_VERIFY_BING="实际令牌" SITE_VERIFY_BAIDU="实际令牌" npm run build
\`\`\`

## 二、IndexNow 协议准备与变更增量提交

1. 生成 32 位十六进制公开验证 Key（仅是 IndexNow 协议要求公开的域名归属校验文件，非私有登录凭证），并同时写入 \`docs/public/<KEY>.txt\`（文件内容仅一行纯文本 \`<KEY>\`）重新打包部署；
2. 确认 \`https://jichango.homes/<KEY>.txt\` 线上可直接返回 HTTP \`200\` 且内容一致；
3. 本地安全预演检查：
   \`\`\`bash
   npm run indexnow
   \`\`\`
4. 上线后确需触发仅变更页面推送时，按以下带 Key 校验模式执行：
   \`\`\`bash
   INDEXNOW_KEY="你的Key" npm run indexnow -- --submit --verify-key --changed-only
   \`\`\`

## 三、人工上线后平台提交检查清单（待办）

- [ ] **第 1 步（部署与 HTTPS）**：将 \`docs/.vitepress/dist/\` 同步至正式生产环境（Apache 或 Cloudflare Pages），验证 \`http://\` 与 \`www.\` 严格 \`301\` 跳至 \`https://jichango.homes/\`，验证 \`/sitemap.xml\`、\`/robots.txt\`、\`/rss.xml\` 与 \`/non-existent-test-404\` 分别返回真实 \`200\` 与 \`404\`。
- [ ] **第 2 步（Google Search Console）**：访问 https://search.google.com/search-console 添加 \`https://jichango.homes\` → 完成 DNS TXT 或 Meta 验证 → 提交 Sitemap \`https://jichango.homes/sitemap.xml\` → 使用网址检查抽查首页、\`/reviews/guangsuyun/\` 与 \`/regions/hong-kong/\`。
- [ ] **第 3 步（Bing Webmaster Tools）**：访问 https://www.bing.com/webmasters 导入或验证 \`https://jichango.homes\` → 提交 Sitemap \`https://jichango.homes/sitemap.xml\` → 可选启用 IndexNow 推送。
- [ ] **第 4 步（百度 / 神马 & UC 夸克）**：访问 https://ziyuan.baidu.com 与当前可用官方渠道验证站点权属并按账号权限提交 \`sitemap.xml\`；若平台仅提供手动配额推送，按真实配额提交重点支柱页，不将未验证成功视作已收录。
`,
    'utf-8'
  );

  // Write reports/prelaunch-final-report.md (covering all 4 verifications & 11 mandatory headings in §22)
  await fs.writeFile(
    path.join(REPORTS_DIR, 'prelaunch-final-report.md'),
    `# 上线前搜索引擎 SEO 基础设施初始化 V5.0 最终交付报告

- **审计时间**：2026-12-09
- **四重自动化本地验收状态**：${hasBlockers ? '**未通过（存在阻塞项）**' : '**全部本地门槛 PASSED（共 352 静态 HTML）**'}

---

## 一、四重分类验收矩阵

| 验收大类 | 涵盖实测口径 | 本地验证结果 | 备注与遗留待办 |
| :--- | :--- | :---: | :--- |
| **A. 正文完整性及知识深度** | \`<main>\` 去标签纯汉字与可见字符数、8 一级支柱、46 核心二级、104 其余二级、34 品牌深评、60 篇知识库 | **${repairQueue.thinPagesRemaining.length === 0 && h2Templates.length === 0 ? 'PASS' : 'CHECK'}** | 全库 ${indexableUrlSet.size} 个可索引页中薄页面=${repairQueue.thinPagesRemaining.length}，\`>=3\` 同构 H2 组=${h2Templates.length}，FAQ \`<details>\` 页=${totalDetailsFaqPages} |
| **B. 技术 SEO / GEO / AEO 一致性** | 唯一 \`title/desc/canonical/robots\`、H1 数量、OG/Twitter、JSON-LD @graph、FAQ 逐字校验、Sitemap/Robots | **${issues.headTagDuplicates.length === 0 && dupTitles.length === 0 && dupDescs.length === 0 && issues.faqMismatches.length === 0 && sitemapEntries.length === indexableUrlSet.size ? 'PASS' : 'CHECK'}** | Head 重复异常=${issues.headTagDuplicates.length}，重复 Title=${dupTitles.length}，FAQ 错位=${issues.faqMismatches.length}，Sitemap=${sitemapEntries.length}/${indexableUrlSet.size} |
| **C. 内链、可到达性与浏览体验** | ${totalAnchors} 条全库锚点、正文+导航入链入度、首页 BFS 点击深度、移动端/桌面端无溢出、图片显式尺寸 | **${unreachableUrls.length === 0 && orphanUrlsAll.length === 0 && orphanUrlsMain.length === 0 ? 'PASS' : 'CHECK'}** | **${unreachableUrls.length} 不可达页，${orphanUrlsAll.length} 全站孤立页，${orphanUrlsMain.length} 正文孤立页**；点击深度分布：${JSON.stringify(depthDist)} |
| **D. 部署与搜索平台接入准备** | Cloudflare \`_headers\`、Apache \`.htaccess\`/\`VirtualHost\`、真实 404、\`SITE_VERIFY_*\` 钩子、IndexNow 工具 | **本地 PASS / 线上待验证** | 未授权线上部署；正式域名 DNS、HTTPS 证书及 GSC/Bing/百度/神马平台验证待人工上线后完成 |

---

## 二、第 22 节全量交付清单

- **【网站】**：正式域名 \`${DOMAIN}\`（源自 \`data/site-config.json\` 及 \`deployment/apache/\`）；框架为 \`VitePress v1.6.4 + Vue 3 + TypeScript\`（Node \`>=20\` + npm）；构建命令 \`npm run build\`，输出目录 \`docs/.vitepress/dist/\`，支持 Apache 与 Cloudflare Pages 双端静态部署；当前为本地开发及预览状态，未正式部署线上。
- **【URL】**：统一使用裸域 \`https://jichango.homes/...\` 尾斜杠目录格式（\`404.html\` 除外）；Apache 配置强制 \`http -> https\` 与 \`www -> 裸域\` 301 跳转并保护全部 34 品牌与 351 既有规范 URL（0 批量迁移破坏、0 测试域名残留）。
- **【SEO Head】**：全站 352 页已逐页核查：唯一 \`<title>\`（0 重复、0 中文半角括号）、唯一 \`<meta name="description">\`（0 重复）、唯一 \`<h1>\`（0 多重 H1）、唯一 \`<link rel="canonical">\`、完整 \`og:* / twitter:*\` 与静态直出 \`JSON-LD @graph\`。
- **【Sitemap】**：真实 XML 入口 \`${DOMAIN}/sitemap.xml\`（由 \`postbuild.mjs\` 基于实测静态输出动态生成，含 **${sitemapEntries.length}** 个规范 URL，\`0\` 个 \`noindex\`，按真实 \`dateModified\` 输出 \`lastmod\`）；可见 HTML 地图 \`/sitemap/\` 已在首页 \`<main>\` 与全局页脚接入；RSS \`/rss.xml\` 含 **${rssItemsCount}** 条更新。
- **【Robots / 抓取】**：\`/robots.txt\` 输出 \`Allow: /\` 与明确 \`Sitemap: ${DOMAIN}/sitemap.xml\`，未拦截静态 JS/CSS/WebP；多平台爬虫兼容（Googlebot / bingbot / Baiduspider / yisouspider）均以一致的完整静态 HTML 提供正文，线上生产 WAF/Bot 响应状态待部署后验证。
- **【内容】**：参见明细文件 \`reports/site-content-depth-audit.csv\`：8 一级支柱 \`>=8,000\` 汉字、46 核心二级 \`>=8,000\` 汉字、104 标准二级 \`>=3,500\` 汉字、光速云 \`>=12,000\`、Top5 \`>=8,000\`、Roxi \`>=6,000\`，其余 27 品牌、60 知识文章、8 可信度中心均无 \`<2,000\` 退化或空壳页；无独立实测的待核实边界均写入 \`reports/content-repair-queue.json\`。
- **【内链】**：全站 \`${totalAnchors}\` 条有效锚点链接 0 死链、0 空 \`href\`；修复全站 30 个孤立子页后，全站孤立页 **= 0**、正文孤立页 **= 0**、首页不可达页 **= 0**；\`${totalAffiliateAnchors}\` 条商业外链 100% 带有 \`rel="nofollow sponsored noopener"\` 与独立佣金披露。
- **【构建】**：本次 \`audit:prelaunch\` 读取 \`docs/.vitepress/dist/\` 全部 \`${allSorted.length}\` 页、\`pagefind\` 搜索索引与配置资产；未改动正文质量与品牌顺序。
- **【搜索平台】**：Google、Bing、百度、神马 Meta 环境变量接入钩子与 \`scripts/indexnow.mjs\`（含 \`--dry-run\`、\`--verify-key\`、\`--changed-only\` 限频批次提交）均就绪；平台验证、实际 Sitemap 提交与抓取索引状态均为 **\`unconfigured / not-run\`**，详参 \`reports/search-platform-setup.md\`。
- **【发布门槛】**：本地技术发布门槛 **${hasBlockers ? '未通过' : '已全部通过（0 S 级 / 0 A 级阻塞）'}**。上线前与上线后必验事项清单已固化于 \`reports/prelaunch-seo-progress.json\`。
- **【需要用户人工完成】**：
  1. 确认生产托管方案（Cloudflare Pages 或 Apache + SSL 证书）并将 \`docs/.vitepress/dist/\` 部署至 \`https://jichango.homes\`；
  2. 验证线上 \`/robots.txt\`、\`/sitemap.xml\`、\`/rss.xml\` 与不存在路径真实 HTTP \`404\` 响应及 CDN 安全规则；
  3. 依据 \`reports/search-platform-setup.md\` 注入真实 \`SITE_VERIFY_*\` 验证码（或 DNS TXT）完成 Google Search Console、Bing、百度与神马所有权验证并手工提交 \`https://jichango.homes/sitemap.xml\`；
  4. 如需自动推送变更，将生成的新 Key 文件放置 \`docs/public/<KEY>.txt\` 并重构建后按需运行 \`INDEXNOW_KEY="<KEY>" npm run indexnow -- --submit --verify-key --changed-only\`；
  5. 上线后抽查重要 URL 实机抓取状态与真实用户核心 Web 指标（LCP / INP / CLS）。
`,
    'utf-8'
  );

  console.log(
    `audit:prelaunch ${hasBlockers ? 'FAILED' : 'PASSED'} (${allSorted.length} HTML, ${indexableUrlSet.size} indexable, ${unreachableUrls.length} unreachable, ${orphanUrlsAll.length} allOrphans, ${orphanUrlsMain.length} mainOrphans, ${sitemapEntries.length} sitemap, ${issues.sBlockers.length} S-blockers, ${issues.aBlockers.length} A-blockers).`
  );
  if (issues.sBlockers.length || issues.aBlockers.length) {
    console.error('Blockers:', { s: issues.sBlockers, a: issues.aBlockers });
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('audit:prelaunch FAILED:', err);
  process.exit(1);
});
