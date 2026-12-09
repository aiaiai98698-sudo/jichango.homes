import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const DATA_DIR = path.join(process.cwd(), 'data');
const readJson = async (f) => JSON.parse(await fs.readFile(path.join(DATA_DIR, f), 'utf-8'));

const EXPECTED_COMMERCIAL = [
  '光速云', '暮光加速', '飞猫云', '微风网络', '大佬云',
  '星岛梦', '极连云', '速界', '隐形人', 'U1S1',
  '唯兔云', '光年梯', '快狸', '二猫云', 'Roxi'
];

async function run() {
  const siteConfig = await readJson('site-config.json');
  const brands = (await readJson('brands.json')).items;
  const plansData = await readJson('plans.json');
  const plans = plansData.items;

  assert.equal(siteConfig.brandZh, '机场O');
  assert.equal(siteConfig.domain, 'https://jichango.homes');
  assert.equal(brands.length, 34, 'Expected 34 brands');

  const ids = new Set(brands.map((b) => b.id));
  const slugs = new Set(brands.map((b) => b.slug));
  assert.equal(ids.size, 34, 'Brand IDs must be unique');
  assert.equal(slugs.size, 34, 'Brand slugs must be unique');

  const comm = brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => a.commercialRank - b.commercialRank)
    .map((b) => b.name);
  assert.deepEqual(comm, EXPECTED_COMMERCIAL, 'Commercial recommendation order mismatch');

  const gsy = brands.find((b) => b.id === 'guangsuyun');
  assert.ok(gsy, 'Guangsuyun missing');
  assert.equal(gsy.affiliateUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y');
  assert.equal(gsy.coupons[0]?.code, 'AMM');
  assert.equal(plans.filter((p) => p.brandId === 'guangsuyun').length, 7, 'Guangsuyun must have 7 plans');

  const roxi = brands.find((b) => b.id === 'roxi');
  assert.ok(roxi, 'Roxi missing');
  assert.equal(roxi.affiliateUrl, 'https://www.roxi123.us/leon');
  assert.equal(roxi.coupons[0]?.code, 'leon');
  assert.equal(plans.filter((p) => p.brandId === 'roxi').length, 7, 'Roxi must have 6 paid + 1 free = 7 plans');

  assert.equal(plansData.pricedTableCount, 231, 'Expected 231 priced table rows');
  assert.equal(plans.length, 232, 'Expected 232 total plans including Roxi free tier');

  for (const b of brands) {
    assert.ok(b.affiliateUrl.startsWith('https://'), `Missing https affiliateUrl for ${b.name}`);
    assert.ok(!b.affiliateUrl.startsWith('https://https://'), `Double https typo in ${b.name}`);
  }

  console.log('audit:data PASSED (34 brands, 15 commercial order, 232 plans, Guangsuyun 7 plans, Roxi new link & leon).');
}

run().catch((err) => {
  console.error('audit:data FAILED:', err);
  process.exit(1);
});
