import assert from 'node:assert/strict';
import { loadAllData, writeDoc, countZh } from './shared-helpers.mjs';
import { buildClientsPillarAndCore } from './clients-pillar-core.mjs';
import { buildClientsStandard } from './clients-standard.mjs';
import { buildObservatoryDeep } from './observatory-deep.mjs';

async function run() {
  const data = await loadAllData();
  const allPages = [
    ...buildClientsPillarAndCore(data),
    ...buildClientsStandard(data),
    ...buildObservatoryDeep(data)
  ];

  console.log(`Checking & writing ${allPages.length} /clients/ + /observatory/ pages...`);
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
      console.log(`  SHORT ${s.rel.padEnd(36)}: ${s.got} / ${s.need} (diff ${s.diff})`);
    }
    process.exit(1);
  }

  for (const p of allPages) {
    const c = countZh(p.content);
    console.log(`  ${p.rel.padEnd(38)}: ${c} zh chars (min ${p.minZh})`);
  }

  const obsPillar = allPages.find((p) => p.rel === 'observatory/index.md');
  assert.ok(obsPillar?.content.includes('<OScopeReport :limit="8" />'), 'observatory/index.md missing <OScopeReport :limit="8" />');

  console.log(`gen-clients-observatory-deep PASSED (${allPages.length} pages).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
