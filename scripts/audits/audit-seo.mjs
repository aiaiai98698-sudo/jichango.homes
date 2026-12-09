import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist');
const PUBLIC_HEADERS = path.join(ROOT, 'docs', 'public', '_headers');
const SITE_CONFIG = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'site-config.json'), 'utf-8'));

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

function decodeHtmlEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function run() {
  const indexable = Boolean(SITE_CONFIG.indexable);
  const domain = SITE_CONFIG.domain;

  // 1. Check _headers and robots.txt
  const pubHeaders = await fs.readFile(PUBLIC_HEADERS, 'utf-8');
  const distHeaders = await fs.readFile(path.join(DIST_DIR, '_headers'), 'utf-8');
  assert.ok(!pubHeaders.includes('X-Robots-Tag: noindex'), 'docs/public/_headers must not emit X-Robots-Tag: noindex');
  assert.ok(!distHeaders.includes('X-Robots-Tag: noindex'), 'dist/_headers must not emit X-Robots-Tag: noindex');

  const robots = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf-8');
  if (indexable) {
    assert.ok(robots.includes('Allow: /'), 'robots.txt must contain Allow: / when indexable=true');
    assert.ok(robots.includes(`Sitemap: ${domain}/sitemap.xml`), 'robots.txt missing Sitemap directive');
  } else {
    assert.ok(robots.includes('Disallow: /'), 'robots.txt must Disallow: / when indexable=false');
  }

  // 2. Check no private files leaked to dist
  for (const forbidden of ['reference', 'research', 'scripts', 'DATA-AUDIT.md', 'SITE-DNA.md']) {
    const exists = await fs.stat(path.join(DIST_DIR, forbidden)).then(() => true).catch(() => false);
    assert.equal(exists, false, `Private file/dir leaked to dist: ${forbidden}`);
  }

  // 3. Check Sitemap & RSS validity & real file existence
  const sitemapXml = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8');
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)];
  assert.ok(locMatches.length >= 340, `Expected >= 340 URLs in sitemap.xml, got ${locMatches.length}`);

  for (const [, loc] of locMatches) {
    assert.ok(loc.startsWith(domain), `Sitemap URL outside canonical domain: ${loc}`);
    const uPath = loc.slice(domain.length);
    const fsCandidate = uPath === '/' ? 'index.html' : path.join(uPath.replace(/^\//, ''), 'index.html');
    const exists = await fs.stat(path.join(DIST_DIR, fsCandidate)).then(() => true).catch(() => false);
    assert.ok(exists, `Sitemap URL points to missing dist HTML: ${loc}`);
  }

  const rssXml = await fs.readFile(path.join(DIST_DIR, 'rss.xml'), 'utf-8');
  assert.ok(rssXml.includes('<rss version="2.0"') && rssXml.includes('<item>'), 'Invalid rss.xml');

  // 4. Per-page SEO, Schema, FAQ mismatch, and img/svg width+height checks
  const htmlFiles = await walkHtml(DIST_DIR);
  const titles = new Map();
  const descs = new Map();
  const faqMismatches = [];
  const missingSizeEls = [];
  const h1Errors = [];
  const ratingErrors = [];

  for (const hf of htmlFiles) {
    const rel = path.relative(DIST_DIR, hf);
    const html = await fs.readFile(hf, 'utf-8');

    const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    if (rel === '404.html') {
      assert.equal(robotsMeta, 'noindex,nofollow', '404.html must keep noindex,nofollow');
      continue;
    }

    const expectedRobots = indexable ? 'index,follow' : 'noindex,nofollow';
    assert.equal(robotsMeta, expectedRobots, `${rel} robots meta mismatch: got ${robotsMeta}`);

    const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() || '';
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || '';
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1]?.trim() || '';

    assert.ok(title.length > 5, `${rel} missing <title>`);
    assert.ok(!/[\u4e00-\u9fff][()]|[()][\u4e00-\u9fff]/.test(title), `${rel} <title> mixes CJK and half-width parens: "${title}"`);
    assert.ok(desc.length > 10, `${rel} missing meta description`);
    assert.ok(canonical.startsWith(domain), `${rel} missing/invalid canonical`);

    if (titles.has(title)) {
      throw new Error(`Duplicate <title> "${title}" in ${rel} and ${titles.get(title)}`);
    }
    titles.set(title, rel);

    if (descs.has(desc)) {
      // Allow same prefix? No, keep descriptions unique!
      throw new Error(`Duplicate meta description "${desc}" in ${rel} and ${descs.get(desc)}`);
    }
    descs.set(desc, rel);

    // Check single <h1>
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) h1Errors.push(`${rel} (h1=${h1Count})`);

    // Check JSON-LD validity, zero AggregateRating, and verbatim FAQPage match
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(ldMatches.length >= 1, `${rel} missing JSON-LD`);
    for (const m of ldMatches) {
      const json = JSON.parse(m[1]);
      const textDump = JSON.stringify(json);
      if (textDump.includes('AggregateRating')) {
        ratingErrors.push(rel);
      }
      const graph = json['@graph'] || [json];
      const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
      if (faqNode) {
        if (!/<details\b[^>]*class=["'][^"']*orbit-faq-item/i.test(html)) {
          faqMismatches.push(`${rel} FAQPage missing native <details class="orbit-faq-item">`);
        }
        const qMatches = [
          ...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi),
          ...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)
        ].map((h) =>
          decodeHtmlEntities(
            h[1]
              .replace(/<a class="header-anchor"[\s\S]*?<\/a>/gi, '')
              .replace(/<[^>]+>/g, '')
              .replace(/[\u200B-\u200D\uFEFF]/g, '')
              .replace(/#$/, '')
              .trim()
          )
        );
        for (const qObj of faqNode.mainEntity || []) {
          if (!qMatches.includes(qObj.name)) {
            faqMismatches.push(`${rel} missing visible <h3>/<summary> for "${qObj.name}"`);
          }
        }
      }
    }

    // Check explicit width and height on <img> and <svg> in main content
    const mainHtml = html.match(/<main[\s\S]*?<\/main>/i)?.[0] || '';
    for (const imgTag of mainHtml.match(/<img\b[^>]*>/gi) || []) {
      if (!/\bwidth=/.test(imgTag) || !/\bheight=/.test(imgTag)) {
        missingSizeEls.push(`${rel}: ${imgTag.slice(0, 80)}`);
      }
    }
    for (const svgTag of mainHtml.match(/<svg\b[^>]*>/gi) || []) {
      if (!/\bwidth=/.test(svgTag) || !/\bheight=/.test(svgTag)) {
        missingSizeEls.push(`${rel}: ${svgTag.slice(0, 80)}`);
      }
    }
  }

  assert.equal(h1Errors.length, 0, `Pages without exact 1 <h1>: ${h1Errors.join(', ')}`);
  assert.equal(ratingErrors.length, 0, `Fabricated AggregateRating found in: ${ratingErrors.join(', ')}`);
  assert.equal(faqMismatches.length, 0, `FAQPage verbatim mismatches: ${faqMismatches.join(' | ')}`);
  assert.equal(missingSizeEls.length, 0, `Images/SVGs missing explicit width/height: ${missingSizeEls.slice(0, 5).join(' | ')}`);

  console.log(
    `audit:seo PASSED (${htmlFiles.length} HTML pages, ${locMatches.length} sitemap URLs, indexable=${indexable}, 0 FAQ mismatches, 0 missing dimensions).`
  );
}

run().catch((err) => {
  console.error('audit:seo FAILED:', err);
  process.exit(1);
});
