import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const PUBLIC_DIR = path.join(DOCS_DIR, 'public');
const SITE_CONFIG = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'site-config.json'), 'utf-8'));

const DOMAIN = SITE_CONFIG.domain || 'https://jichango.homes';
const INDEXABLE = Boolean(SITE_CONFIG.indexable);

const CLOUDFLARE_HEADERS = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=300, must-revalidate

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate

/rss.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=2592000

/diagrams/*
  Cache-Control: public, max-age=2592000

/og/*
  Cache-Control: public, max-age=2592000

/evidence/*
  Cache-Control: public, max-age=2592000
`;

async function walkHtml(dir, base = '') {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  let results = [];
  for (const e of entries) {
    const rel = path.posix.join(base, e.name);
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue;
      results = results.concat(await walkHtml(full, rel));
    } else if (e.isFile() && e.name.endsWith('.html')) {
      results.push({ rel, full });
    }
  }
  return results;
}

function htmlToUrlPath(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function xmlEscape(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function extractMetaFromHtml(fullPath) {
  const html = await fs.readFile(fullPath, 'utf-8');
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const modMatch = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  return {
    title: titleMatch ? titleMatch[1] : '机场O',
    description: descMatch ? descMatch[1] : '',
    lastmod: modMatch ? modMatch[1] : SITE_CONFIG.lastUpdated || '2026-12-09',
    robots: robotsMatch ? robotsMatch[1] : 'index,follow'
  };
}

async function run() {
  // 1. Write Cloudflare Pages _headers to docs/public/_headers and dist/_headers
  await fs.writeFile(path.join(PUBLIC_DIR, '_headers'), CLOUDFLARE_HEADERS, 'utf-8');
  await fs.writeFile(path.join(DIST_DIR, '_headers'), CLOUDFLARE_HEADERS, 'utf-8');

  // 2. Write dynamic robots.txt based on site-config.json indexable
  const robotsTxt = INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  // 3. Build sitemap.xml & rss.xml from real built HTML files
  const htmlFiles = await walkHtml(DIST_DIR);
  const urlEntries = [];

  for (const f of htmlFiles) {
    if (f.rel === '404.html') continue;
    const meta = await extractMetaFromHtml(f.full);
    if (meta.robots.includes('noindex')) continue;
    const urlPath = htmlToUrlPath(f.rel);
    urlEntries.push({
      loc: `${DOMAIN}${urlPath}`,
      urlPath,
      lastmod: meta.lastmod,
      title: meta.title,
      description: meta.description
    });
  }

  urlEntries.sort((a, b) => a.urlPath.localeCompare(b.urlPath));

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // RSS Feed (top 40 core pillars, reviews, regions, routes)
  const rssItems = urlEntries
    .filter(
      (u) =>
        u.urlPath === '/' ||
        u.urlPath.startsWith('/reviews/') ||
        u.urlPath.startsWith('/regions/') ||
        u.urlPath.startsWith('/routes/') ||
        u.urlPath.startsWith('/recommend/')
    )
    .slice(0, 40);

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>机场O JichangO｜全球网络连接研究与深度评测</title>
    <link>${DOMAIN}/</link>
    <description>${xmlEscape(SITE_CONFIG.subtitle)}</description>
    <language>zh-CN</language>
    <atom:link href="${DOMAIN}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems
  .map(
    (item) => `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${xmlEscape(item.loc)}</link>
      <guid isPermaLink="true">${xmlEscape(item.loc)}</guid>
      <description>${xmlEscape(item.description)}</description>
      <pubDate>${new Date(`${item.lastmod}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;
  await fs.writeFile(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf-8');

  console.log(
    `Postbuild complete: indexable=${INDEXABLE}, sitemap URLs=${urlEntries.length}, RSS items=${rssItems.length}, _headers & robots.txt synced.`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
