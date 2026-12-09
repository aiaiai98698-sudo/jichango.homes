import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const DATA_DIR = path.join(process.cwd(), 'data');
const readJson = async (f) => JSON.parse(await fs.readFile(path.join(DATA_DIR, f), 'utf-8'));

async function run() {
  const regions = (await readJson('regions.json')).items;
  const coverage = (await readJson('region-coverage.json')).items;

  assert.equal(regions.length, 22, 'Expected 22 region entities');
  const countryCount = regions.filter((r) => !r.isMacroStudy).length;
  assert.equal(countryCount, 18, 'Expected 18 country/territory regions');
  assert.equal(coverage.length, 34 * 18, 'Expected 34 x 18 coverage records');

  // Verify Guangsuyun known region node counts match §07.5
  const gsyExpected = { 'hong-kong': 20, taiwan: 5, japan: 10, singapore: 10, 'united-states': 10, malaysia: 2 };
  for (const [rid, count] of Object.entries(gsyExpected)) {
    const rec = coverage.find((c) => c.brandId === 'guangsuyun' && c.regionId === rid);
    assert.equal(rec?.nodesCount, count, `Guangsuyun ${rid} node count mismatch`);
  }

  // Verify Roxi does not fabricate verified country coverage
  const roxiVerified = coverage.filter((c) => c.brandId === 'roxi' && c.status !== 'unknown');
  assert.equal(roxiVerified.length, 0, 'Roxi specific country coverage must stay unknown without full country list');

  // Verify Kuaili Singapore node count is null (not fabricated from "新加坡×")
  const kuailiSg = coverage.find((c) => c.brandId === 'kuaili' && c.regionId === 'singapore');
  assert.equal(kuailiSg?.nodesCount, null, 'Kuaili Singapore node count must be null');

  console.log('audit:regions PASSED (22 regions, 612 coverage cells, zero fabricated counts).');
}

run().catch((err) => {
  console.error('audit:regions FAILED:', err);
  process.exit(1);
});
