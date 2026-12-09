import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');

async function walk(dir, ext) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  let res = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.vitepress', 'public', 'assets', 'pagefind', 'reference'].includes(e.name)) {
        if (dir === DIST_DIR && ['assets', 'pagefind'].includes(e.name)) continue;
        if (dir !== ROOT || e.name !== 'docs') {
          if (e.name === 'node_modules' || e.name === 'reference' || e.name === 'assets' || e.name === 'pagefind') continue;
        }
      }
      res = res.concat(await walk(full, ext));
    } else if (!ext || e.name.endsWith(ext)) {
      res.push(full);
    }
  }
  return res;
}

async function run() {
  // 1. Check zero machine-local home paths across repo source & docs
  const checkDirs = ['data', 'deployment', 'research', 'scripts', 'tests', 'docs'];
  const textExts = ['.md', '.ts', '.vue', '.mjs', '.json', '.csv', '.conf', '.css', '.svg'];
  let localPathHits = [];

  for (const d of checkDirs) {
    const files = await walk(path.join(ROOT, d), null);
    for (const f of files) {
      if (f.includes(`${path.sep}dist${path.sep}`) || f.includes(`${path.sep}cache${path.sep}`)) continue;
      if (!textExts.some((x) => f.endsWith(x))) continue;
      const content = await fs.readFile(f, 'utf-8');
      const forbiddenPrefix = '/' + 'Users/';
      if (content.includes(forbiddenPrefix)) {
        localPathHits.push(path.relative(ROOT, f));
      }
    }
  }
  const forbiddenPrefix = '/' + 'Users/';
  for (const rootMd of (await fs.readdir(ROOT)).filter((n) => n.endsWith('.md'))) {
    const content = await fs.readFile(path.join(ROOT, rootMd), 'utf-8');
    if (content.includes(forbiddenPrefix)) localPathHits.push(rootMd);
  }
  assert.equal(localPathHits.length, 0, `Machine-local path found in: ${localPathHits.join(', ')}`);

  // 2. Check all Markdown files for bare URLs touching CJK punctuation
  const mdFiles = await walk(DOCS_DIR, '.md');
  const bareUrlCjkIssues = [];
  for (const mf of mdFiles) {
    const txt = await fs.readFile(mf, 'utf-8');
    // Match bare https://... followed directly by CJK punctuation (not inside () or ``)
    const lines = txt.split('\n');
    lines.forEach((line, idx) => {
      if (/https?:\/\/[^\s`)"'>]+[。，、；：！？）】》]/.test(line)) {
        bareUrlCjkIssues.push(`${path.relative(ROOT, mf)}:${idx + 1}`);
      }
    });
  }
  assert.equal(bareUrlCjkIssues.length, 0, `Bare URL adjacent to CJK punctuation: ${bareUrlCjkIssues.join(', ')}`);

  // 3. Check all built HTML files for unparsed **, duplicate <h2>, raw ISO dates, English enums, and empty stubs
  const htmlFiles = await walk(DIST_DIR, '.html');
  assert.ok(htmlFiles.length >= 340, `Expected >= 340 built HTML files, got ${htmlFiles.length}`);

  const unparsedBold = [];
  const dupH2 = [];
  const rawIsoDates = [];
  const leakedEnums = [];
  const emptyStubs = [];

  const PRIMARY_PILLARS = new Set([
    'recommend',
    'regions',
    'reviews',
    'routes',
    'pricing',
    'scenarios',
    'clients',
    'observatory'
  ]);
  const CORE_SECONDARIES = new Set([
    'recommend/ranking', 'recommend/stable', 'recommend/value', 'recommend/cheap', 'recommend/clash', 'recommend/iepl', 'recommend/yearly', 'recommend/one-time',
    'regions/hong-kong', 'regions/taiwan', 'regions/japan', 'regions/singapore', 'regions/united-states', 'regions/malaysia', 'regions/south-korea', 'regions/selection-guide',
    'routes/iepl', 'routes/iplc', 'routes/iepl-vs-iplc', 'routes/bgp', 'routes/residential-ip', 'routes/protocols', 'routes/vless', 'routes/three-network',
    'pricing/monthly', 'pricing/yearly', 'pricing/one-time', 'pricing/ranking', 'pricing/guangsuyun', 'pricing/roxi',
    'scenarios/ai-office', 'scenarios/chatgpt', 'scenarios/gemini', 'scenarios/video', 'scenarios/multi-device',
    'clients/windows', 'clients/macos', 'clients/android', 'clients/ios', 'clients/linux', 'clients/openwrt', 'clients/clash-verge-rev', 'clients/shadowrocket',
    'observatory/performance', 'observatory/peak-hours', 'observatory/guangsuyun'
  ]);
  const CLUSTER_SECONDARIES = new Set(['recommend', 'regions', 'routes', 'pricing', 'scenarios', 'clients', 'observatory']);
  const DEDUP_CLUSTERS = new Set(['recommend', 'regions', 'routes', 'pricing', 'scenarios', 'clients', 'observatory', 'reviews', 'knowledge', 'brands', 'offers', 'compare', 'help']);

  const mainZhBySlug = new Map();
  const clusterParagraphs = new Map();
  const h2Signatures = new Map();
  const punycodeHrefs = [];

  for (const hf of htmlFiles) {
    const rel = path.relative(DIST_DIR, hf).replace(/\\/g, '/');
    const slug = rel === 'index.html' ? '' : rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
    const html = await fs.readFile(hf, 'utf-8');
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const body = mainMatch ? mainMatch[0] : html;
    // Strip JSON/script/pre/style/svg blocks when checking visible text & pure Hanzi
    const visibleHtml = body
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, '');
    const textOnlyHtml = visibleHtml.replace(/<svg[\s\S]*?<\/svg>/gi, '');
    const visibleText = textOnlyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const zhCount = (visibleText.match(/[\u4e00-\u9fff]/g) || []).length;
    mainZhBySlug.set(slug, zhCount);

    const visibleNoSpaceLen = visibleText.replace(/\s+/g, '').length;
    if (rel !== '404.html' && visibleNoSpaceLen < 2000) {
      emptyStubs.push(`${rel} (${visibleNoSpaceLen} chars < 2000)`);
    }
    if (/href=["']https?:\/\/xn--/i.test(html)) {
      punycodeHrefs.push(rel);
    }
    if (visibleText.includes('**')) {
      unparsedBold.push(rel);
    }
    if (/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(visibleText)) {
      rawIsoDates.push(rel);
    }
    if (/\b(vendor_reported|user_supplied)\b/.test(visibleText)) {
      leakedEnums.push(rel);
    }

    const h2Matches = [...visibleHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, '').replace(/\u200B/g, '').replace(/#$/, '').trim()
    );
    if (rel !== '404.html' && h2Matches.length > 0) {
      const sig = h2Matches.join(' | ');
      if (!h2Signatures.has(sig)) h2Signatures.set(sig, []);
      h2Signatures.get(sig).push(rel);
    }
    const seen = new Set();
    for (const h2 of h2Matches) {
      if (seen.has(h2)) dupH2.push(`${rel}: ${h2}`);
      seen.add(h2);
    }

    // Collect long <p> blocks inside <main> for sibling deduplication across all clusters
    const parts = slug.split('/');
    if (parts.length === 2 && DEDUP_CLUSTERS.has(parts[0])) {
      const parentCluster = parts[0];
      const pSet = new Set();
      for (const pm of textOnlyHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
        const pNorm = pm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        const pZh = (pNorm.match(/[\u4e00-\u9fff]/g) || []).length;
        if (pZh >= 120) pSet.add(pNorm);
      }
      if (!clusterParagraphs.has(parentCluster)) clusterParagraphs.set(parentCluster, []);
      clusterParagraphs.get(parentCluster).push({ slug, pSet });
    }
  }

  assert.equal(emptyStubs.length, 0, `Thin HTML pages (<2000 chars): ${emptyStubs.join(', ')}`);
  assert.equal(punycodeHrefs.length, 0, `Accidental punycode external links in: ${punycodeHrefs.join(', ')}`);
  assert.equal(unparsedBold.length, 0, `Unparsed ** found in: ${unparsedBold.slice(0, 10).join(', ')}`);
  assert.equal(dupH2.length, 0, `Duplicate <h2> found in: ${dupH2.join(', ')}`);
  assert.equal(rawIsoDates.length, 0, `Raw ISO timestamp visible in: ${rawIsoDates.join(', ')}`);
  assert.equal(leakedEnums.length, 0, `Unlocalized enum visible in: ${leakedEnums.join(', ')}`);

  const templateH2Clusters = [...h2Signatures.entries()].filter(([, urls]) => urls.length >= 3);
  assert.equal(
    templateH2Clusters.length,
    0,
    `Identical H2 template fingerprint (>=3 pages) found: ${templateH2Clusters.map(([sig, urls]) => `${urls.length} pages (${urls[0]}..)`).join(' | ')}`
  );

  // 4. Verify HTML <main> pure Hanzi length tiers across pillars, core secondaries, remaining secondaries, and top reviews
  const lengthFailures = [];
  for (const p of PRIMARY_PILLARS) {
    const got = mainZhBySlug.get(p) ?? -1;
    if (got < 8000) lengthFailures.push(`PILLAR ${p}: ${got} < 8000`);
  }
  for (const c of CORE_SECONDARIES) {
    const got = mainZhBySlug.get(c) ?? -1;
    if (got < 8000) lengthFailures.push(`CORE ${c}: ${got} < 8000`);
  }
  let remainingCount = 0;
  for (const [slug, got] of mainZhBySlug.entries()) {
    const parts = slug.split('/');
    if (parts.length === 2 && CLUSTER_SECONDARIES.has(parts[0]) && !CORE_SECONDARIES.has(slug)) {
      remainingCount += 1;
      if (got < 3500) lengthFailures.push(`STD ${slug}: ${got} < 3500`);
    }
  }
  assert.equal(remainingCount, 104, `Expected 104 remaining secondary pages across 7 clusters, got ${remainingCount}`);

  const brandTargets = [
    ['reviews/guangsuyun', 12000],
    ['reviews/twilight', 8000],
    ['reviews/flycat', 8000],
    ['reviews/breezenet', 8000],
    ['reviews/dalaoyun', 8000],
    ['reviews/starland', 8000],
    ['reviews/roxi', 6000]
  ];
  for (const [slug, minZh] of brandTargets) {
    const got = mainZhBySlug.get(slug) ?? -1;
    if (got < minZh) lengthFailures.push(`BRAND ${slug}: ${got} < ${minZh}`);
  }
  assert.equal(lengthFailures.length, 0, `HTML <main> pure Hanzi length check failed: ${lengthFailures.join(' | ')}`);

  // 5. Verify zero sibling pairs share >2 identical long narrative <p> blocks (>= 120 pure Hanzi)
  const dupSiblingPairs = [];
  for (const [cluster, entries] of clusterParagraphs.entries()) {
    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const shared = [];
        for (const pText of entries[i].pSet) {
          if (entries[j].pSet.has(pText)) shared.push(pText.slice(0, 48));
        }
        if (shared.length > 2) {
          dupSiblingPairs.push(`[${cluster}] ${entries[i].slug} <-> ${entries[j].slug} (${shared.length} shared <p>: "${shared[0]}...")`);
        }
      }
    }
  }
  assert.equal(dupSiblingPairs.length, 0, `Sibling duplicate long <p> (>2) found: ${dupSiblingPairs.slice(0, 10).join(' | ')}`);

  console.log(
    `audit:content PASSED (${htmlFiles.length} HTML pages verified: 8 pillars >=8000zh, 46 core >=8000zh, ${remainingCount} std >=3500zh, top brands OK, 0 sibling dup >2, 0 path/enum/markdown leaks).`
  );
}

run().catch((err) => {
  console.error('audit:content FAILED:', err);
  process.exit(1);
});
