import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const DIST_DIR = path.join(process.cwd(), 'docs', '.vitepress', 'dist');

const REQUIRED_QUERIES = [
  '光速云', 'Roxi', '二猫云', '极连云',
  '香港节点', '日本节点', '新加坡节点', '马来西亚节点',
  'IEPL', 'IPLC', 'BGP', '住宅IP',
  'Clash Verge Rev', 'Shadowrocket', '年付机场', '节点超时'
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pagefind': 'application/octet-stream'
};

function startServer() {
  const server = http.createServer(async (req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    let target = path.join(DIST_DIR, reqPath);
    try {
      const st = await fs.stat(target);
      if (st.isDirectory()) target = path.join(target, 'index.html');
    } catch {
      target = path.join(DIST_DIR, `${reqPath}.html`);
    }
    try {
      const data = await fs.readFile(target);
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });

    const results = await page.evaluate(async (queries) => {
      const pf = await import('/pagefind/pagefind.js');
      await pf.init();
      const out = [];
      for (const q of queries) {
        const r = await pf.search(q);
        out.push({ query: q, count: r.results.length });
      }
      return out;
    }, REQUIRED_QUERIES);

    const zeroHits = results.filter((r) => r.count === 0);
    for (const r of results) {
      console.log(`  Pagefind query "${r.query}": ${r.count} hits`);
    }
    assert.equal(zeroHits.length, 0, `Queries with 0 hits: ${zeroHits.map((z) => z.query).join(', ')}`);
    console.log(`audit:search PASSED (all ${REQUIRED_QUERIES.length} required queries returned > 0 Pagefind hits).`);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('audit:search FAILED:', err);
  process.exit(1);
});
