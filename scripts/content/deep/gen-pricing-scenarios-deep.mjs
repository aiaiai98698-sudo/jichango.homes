import assert from 'node:assert/strict';
import { loadAllData, writeDoc, countZh } from './shared-helpers.mjs';
import { buildPricingPillarAndCore } from './pricing-pillar-core.mjs';
import { buildPricingStandard } from './pricing-standard.mjs';
import { buildScenariosPillarAndCore } from './scenarios-pillar-core.mjs';
import { buildScenariosStandard } from './scenarios-standard.mjs';

async function run() {
  const data = await loadAllData();
  const allPages = [
    ...buildPricingPillarAndCore(data),
    ...buildPricingStandard(data),
    ...buildScenariosPillarAndCore(data),
    ...buildScenariosStandard(data)
  ];

  console.log(`Checking & writing ${allPages.length} /pricing/ + /scenarios/ pages...`);
  const shorts = [];
  for (const p of allPages) {
    const c = countZh(p.content);
    if (c < p.minZh) {
      shorts.push({ rel: p.rel, got: c, need: p.minZh, diff: p.minZh - c });
    }
    await writeDoc(p.rel, p.content);
  }

  if (shorts.length > 0) {
    console.log('SHORT PAGES FOUND:');
    for (const s of shorts) {
      console.log(`  SHORT ${s.rel.padEnd(34)}: ${s.got} / ${s.need} (diff ${s.diff})`);
    }
    process.exit(1);
  }

  for (const p of allPages) {
    const c = countZh(p.content);
    console.log(`  ${p.rel.padEnd(36)}: ${c} zh chars (min ${p.minZh})`);
  }

  // Verify required Vue widgets remain present
  const pricingPillar = allPages.find((p) => p.rel === 'pricing/index.md');
  const scenarioPillar = allPages.find((p) => p.rel === 'scenarios/index.md');
  assert.ok(pricingPillar?.content.includes('<PricingTable />'), 'pricing/index.md missing <PricingTable />');
  assert.ok(scenarioPillar?.content.includes('<OMatrixExplorer />'), 'scenarios/index.md missing <OMatrixExplorer />');

  console.log(`gen-pricing-scenarios-deep PASSED (${allPages.length} pages).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
