import { loadAllData, writeDoc } from './shared-helpers.mjs';
import { assertRegionMinZh } from './regions-data-helpers.mjs';
import { buildRegionsPart1 } from './regions-pillar-part1.mjs';
import { buildRegionsPart2 } from './regions-core-part2.mjs';
import { buildRegionsPart3 } from './regions-standard-part3.mjs';

async function run() {
  const data = await loadAllData();
  const allPages = [
    ...buildRegionsPart1(data),
    ...buildRegionsPart2(data),
    ...buildRegionsPart3(data)
  ];

  console.log(`Generating ${allPages.length} /regions/ cluster pages...`);
  for (const page of allPages) {
    await writeDoc(page.rel, page.content);
    const count = assertRegionMinZh(page.rel, page.content, page.minZh);
    console.log(`  ${page.rel.padEnd(36)}: ${count} zh chars (min ${page.minZh})`);
  }
  console.log(`gen-regions-deep PASSED (${allPages.length} pages).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
