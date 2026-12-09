import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const DIST_DIR = path.join(process.cwd(), 'docs', '.vitepress', 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm'
};

function startServer() {
  const server = http.createServer(async (req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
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
      const notFoundHtml = await fs.readFile(path.join(DIST_DIR, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(notFoundHtml);
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const ROUTES_TO_CHECK = [
  '/',
  '/recommend/',
  '/regions/',
  '/regions/hong-kong/',
  '/regions/japan/',
  '/regions/singapore/',
  '/reviews/guangsuyun/',
  '/reviews/roxi/',
  '/routes/',
  '/brands/',
  '/pricing/',
  '/scenarios/',
  '/clients/',
  '/observatory/',
  '/tools/',
  '/offers/guangsuyun/'
];

const VIEWPORTS = [
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1440x900', width: 1440, height: 900 }
];

async function run() {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  try {
    const consoleErrors = [];
    const pageErrors = [];
    const overflowErrors = [];
    const brokenImages = [];

    // 1. Check all core routes on desktop 1440x900
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => pageErrors.push(`${page.url()}: ${err.message}`));

    for (const r of ROUTES_TO_CHECK) {
      const resp = await page.goto(`${url}${r}`, { waitUntil: 'networkidle' });
      assert.equal(resp?.status(), 200, `Expected HTTP 200 on ${r}, got ${resp?.status()}`);

      const metrics = await page.evaluate(async () => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
        const imgs = [...document.querySelectorAll('img')];
        for (const img of imgs) {
          if (!img.complete) {
            img.scrollIntoView();
            await new Promise((resolve) => {
              if (img.complete) return resolve(null);
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 2500);
            });
          }
        }
        const broken = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
        return { overflow, broken };
      });
      if (metrics.overflow) overflowErrors.push(`1440x900 ${r}`);
      if (metrics.broken.length > 0) brokenImages.push(`${r}: ${metrics.broken.join(', ')}`);
    }

    // 2. Test interactive O-Atlas click, O-Compare tool, Search Modal, and Dropdown hover on Desktop
    await page.goto(`${url}/regions/`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: '日本' }).click();
    const regionText = await page.locator('.orbit-atlas-detail-card').textContent();
    assert.ok(regionText?.includes('日本代理节点'), 'O-Atlas click failed to switch to Japan');

    await page.goto(`${url}/tools/`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: '5. 带宽单位换算' }).click();
    const bwText = await page.locator('.orbit-tools-hub').textContent();
    assert.ok(bwText?.includes('312.5 MB/s'), 'Bandwidth converter failed to compute 2.5Gbps -> 312.5 MB/s');

    // Search Modal test
    await page.getByRole('button', { name: '打开全站搜索' }).click();
    await page.getByPlaceholder('搜索机场品牌').fill('光速云');
    await page.waitForTimeout(350);
    const modalText = await page.locator('.orbit-search-modal').textContent();
    assert.ok(modalText?.includes('光速云'), 'Search modal failed to return Guangsuyun hit');
    await page.keyboard.press('Escape');

    // Dropdown Mega-Menu hover test across all 8 primary nav items at 1440px
    const navItems = page.locator('.orbit-nav-item');
    const navCount = await navItems.count();
    assert.equal(navCount, 8, `Expected 8 desktop nav items, got ${navCount}`);
    for (let i = 0; i < navCount; i += 1) {
      await navItems.nth(i).hover();
      await page.waitForTimeout(80);
      const box = await page.locator('.orbit-dropdown-panel').first().boundingBox();
      assert.ok(box && box.width >= 400, `1440px Mega-Menu #${i} did not open as >=400px 2-column panel`);
      assert.ok(box.x >= 0 && box.x + box.width <= 1441, `1440px Mega-Menu #${i} clipped viewport: x=${box.x}, w=${box.width}`);
    }

    // 3. Test real HTTP 404 response on a dedicated page so Chromium's intentional 404 network log doesn't pollute page consoleErrors
    const page404 = await context.newPage();
    const resp404 = await page404.goto(`${url}/this-route-does-not-exist-check`, { waitUntil: 'networkidle' });
    assert.equal(resp404?.status(), 404, 'Unknown path must return HTTP 404');
    await page404.close();

    await context.close();

    // 4. Test all 5 viewports for responsive layout & mobile drawer
    for (const vp of VIEWPORTS) {
      const vpCtx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const vpPage = await vpCtx.newPage();
      vpPage.on('pageerror', (err) => pageErrors.push(`${vp.name} ${vpPage.url()}: ${err.message}`));

      for (const r of ['/', '/regions/', '/reviews/guangsuyun/', '/brands/', '/tools/']) {
        await vpPage.goto(`${url}${r}`, { waitUntil: 'networkidle' });
        const hasOverflow = await vpPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        if (hasOverflow) overflowErrors.push(`${vp.name} ${r}`);
      }

      if (vp.width <= 768) {
        await vpPage.goto(`${url}/`, { waitUntil: 'networkidle' });
        await vpPage.getByRole('button', { name: '展开移动端菜单' }).click();
        const drawerVisible = await vpPage.locator('.orbit-mobile-drawer').isVisible();
        assert.ok(drawerVisible, `Mobile menu drawer failed to open at ${vp.name}`);
      } else {
        await vpPage.goto(`${url}/`, { waitUntil: 'networkidle' });
        const navItems = vpPage.locator('.orbit-nav-item');
        const navCount = await navItems.count();
        assert.equal(navCount, 8, `${vp.name}: Expected 8 desktop nav items, got ${navCount}`);
        for (let i = 0; i < navCount; i += 1) {
          await navItems.nth(i).hover();
          await vpPage.waitForTimeout(80);
          const box = await vpPage.locator('.orbit-dropdown-panel').first().boundingBox();
          assert.ok(box && box.width >= 400, `${vp.name} Mega-Menu #${i} width < 400`);
          assert.ok(
            box.x >= 0 && box.x + box.width <= vp.width + 1,
            `${vp.name} Mega-Menu #${i} overflows viewport: left=${box.x}, right=${box.x + box.width}, vp=${vp.width}`
          );
        }
      }

      await vpCtx.close();
    }

    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join(' | ')}`);
    assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join(' | ')}`);
    assert.equal(overflowErrors.length, 0, `Horizontal overflow at: ${overflowErrors.join(', ')}`);
    assert.equal(brokenImages.length, 0, `Broken images: ${brokenImages.join(' | ')}`);

    console.log(
      `audit:browser PASSED (${ROUTES_TO_CHECK.length} routes + 5 viewports verified, 0 console/page errors, 0 overflow, 0 broken images, interactions & 404 verified).`
    );
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('audit:browser FAILED:', err);
  process.exit(1);
});
