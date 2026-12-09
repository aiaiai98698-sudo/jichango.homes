import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist');
const AFFILIATES = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'affiliate-links.json'), 'utf-8')).items;

const affHosts = new Set();
for (const a of AFFILIATES) {
  for (const u of [a.url, ...(a.alternateUrls || [])]) {
    if (!u) continue;
    try {
      affHosts.add(new URL(u).hostname.toLowerCase());
    } catch {}
  }
}

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  let res = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue;
      res = res.concat(await walkHtml(full));
    } else if (e.name.endsWith('.html')) {
      res.push(full);
    }
  }
  return res;
}

async function resolveInternalTarget(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean.startsWith('mailto:') || clean.startsWith('tel:')) return true;
  const rel = clean.replace(/^\//, '');
  if (!rel) return true; // "/"
  const candidates = [
    path.join(DIST_DIR, rel),
    path.join(DIST_DIR, rel, 'index.html'),
    path.join(DIST_DIR, `${rel}.html`)
  ];
  for (const c of candidates) {
    try {
      const st = await fs.stat(c);
      if (st.isFile()) return true;
    } catch {}
  }
  return false;
}

async function run() {
  const htmlFiles = await walkHtml(DIST_DIR);
  const brokenLinks = [];
  const relViolations = [];
  let checkedCount = 0;

  for (const hf of htmlFiles) {
    const relFile = path.relative(DIST_DIR, hf);
    const html = await fs.readFile(hf, 'utf-8');
    // Match <a ... href="..." ...>
    for (const m of html.matchAll(/<a\b([^>]*?)href="([^"]+)"([^>]*)>/gi)) {
      const attrs = `${m[1]} ${m[3]}`;
      const href = m[2];
      checkedCount++;

      if (/^https?:\/\//i.test(href)) {
        let host = '';
        try {
          host = new URL(href).hostname.toLowerCase();
        } catch {
          brokenLinks.push(`${relFile} -> invalid URL ${href}`);
          continue;
        }
        if (host !== 'jichango.homes' && !host.endsWith('.jichango.homes')) {
          const relAttr = attrs.match(/rel="([^"]*)"/i)?.[1] || '';
          if (affHosts.has(host)) {
            if (!relAttr.includes('nofollow') || !relAttr.includes('sponsored') || !relAttr.includes('noopener')) {
              relViolations.push(`${relFile}: affiliate link ${href} missing nofollow sponsored noopener (got "${relAttr}")`);
            }
          } else if (!relAttr.includes('noopener')) {
            relViolations.push(`${relFile}: external link ${href} missing noopener (got "${relAttr}")`);
          }
        }
      } else if (href.startsWith('/')) {
        const ok = await resolveInternalTarget(href);
        if (!ok) {
          brokenLinks.push(`${relFile} -> ${href}`);
        }
      }
    }
  }

  assert.equal(brokenLinks.length, 0, `Broken internal links: ${brokenLinks.slice(0, 15).join(' | ')}`);
  assert.equal(relViolations.length, 0, `External rel violations: ${relViolations.slice(0, 15).join(' | ')}`);

  console.log(`audit:links PASSED (${checkedCount} anchor links verified across ${htmlFiles.length} HTML files, 0 broken links, 0 rel violations).`);
}

run().catch((err) => {
  console.error('audit:links FAILED:', err);
  process.exit(1);
});
