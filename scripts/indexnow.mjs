import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_CONFIG = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'site-config.json'), 'utf-8'));
const SITEMAP_PATH = path.join(ROOT, 'docs', '.vitepress', 'dist', 'sitemap.xml');
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist');
const PUBLIC_DIR = path.join(ROOT, 'docs', 'public');
const STATE_PATH = path.join(ROOT, 'reports', '.indexnow-state.json');

const isSubmit = process.argv.includes('--submit');
const isDryRun = !isSubmit;
const changedOnly = process.argv.includes('--changed-only');
const verifyKeyFlag = process.argv.includes('--verify-key');
const key = (process.env.INDEXNOW_KEY || '').trim();

async function loadState() {
  try {
    return JSON.parse(await fs.readFile(STATE_PATH, 'utf-8'));
  } catch {
    return { submitted: {} };
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  let xml = '';
  try {
    xml = await fs.readFile(SITEMAP_PATH, 'utf-8');
  } catch {
    console.error('Sitemap not found. Run npm run build first.');
    process.exit(1);
  }

  const host = new URL(SITE_CONFIG.domain).hostname;
  const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map(
    (m) => ({ loc: m[1].trim(), lastmod: (m[2] || '').trim() })
  );

  // Deduplicate & verify domain ownership of every URL
  const dedupMap = new Map();
  for (const e of entries) {
    try {
      const u = new URL(e.loc);
      if (u.hostname !== host || u.protocol !== 'https:') continue;
      dedupMap.set(e.loc, e.lastmod);
    } catch {
      // skip invalid URLs
    }
  }

  let candidateUrls = [...dedupMap.keys()];
  const state = await loadState();
  if (changedOnly) {
    candidateUrls = candidateUrls.filter((u) => state.submitted[u] !== dedupMap.get(u));
  }

  console.log(`IndexNow Tool (${isDryRun ? 'DRY-RUN' : 'LIVE'})`);
  console.log(
    `Host: ${SITE_CONFIG.domain} | Sitemap unique canonicals: ${dedupMap.size} | Queue size (${changedOnly ? 'changed-only' : 'full'}): ${candidateUrls.length}`
  );

  if (verifyKeyFlag || isSubmit) {
    if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
      console.error('Valid INDEXNOW_KEY (8-128 alnum/hyphen chars) env variable is required for --submit / --verify-key.');
      process.exit(1);
    }
    const keyDistFile = path.join(DIST_DIR, `${key}.txt`);
    const keyPublicFile = path.join(PUBLIC_DIR, `${key}.txt`);
    let foundContent = '';
    for (const f of [keyDistFile, keyPublicFile]) {
      try {
        foundContent = (await fs.readFile(f, 'utf-8')).trim();
        if (foundContent === key) break;
      } catch {
        // try next
      }
    }
    if (foundContent !== key) {
      console.error(`Key verification file mismatch or missing: expected docs/public/${key}.txt containing "${key}".`);
      process.exit(1);
    }
    console.log(`Verified key file presence for /${key}.txt`);
  }

  if (isDryRun) {
    console.log('Dry-run active: no external HTTP submission executed. Sample URLs:', candidateUrls.slice(0, 5));
    return;
  }

  if (candidateUrls.length === 0) {
    console.log('No new or modified URLs to submit.');
    return;
  }

  // Batch up to 10,000 URLs per IndexNow spec with rate-limiting & retry
  const BATCH_SIZE = 10000;
  for (let i = 0; i < candidateUrls.length; i += BATCH_SIZE) {
    const chunk = candidateUrls.slice(i, i + BATCH_SIZE);
    let ok = false;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host,
          key,
          keyLocation: `${SITE_CONFIG.domain}/${key}.txt`,
          urlList: chunk
        })
      });
      console.log(`Batch ${i / BATCH_SIZE + 1} attempt ${attempt} HTTP status:`, res.status);
      if (res.status >= 200 && res.status < 300) {
        for (const u of chunk) state.submitted[u] = dedupMap.get(u);
        ok = true;
        break;
      }
      if (res.status === 429) await sleep(2000);
    }
    if (!ok) {
      console.error(`Batch ${i / BATCH_SIZE + 1} failed after retries.`);
      process.exit(1);
    }
    if (i + BATCH_SIZE < candidateUrls.length) await sleep(500);
  }

  await fs.mkdir(path.dirname(STATE_PATH), { recursive: true });
  await fs.writeFile(STATE_PATH, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }, null, 2), 'utf-8');
  console.log(`Submitted ${candidateUrls.length} URLs and saved state to reports/.indexnow-state.json`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
