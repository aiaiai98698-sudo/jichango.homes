import { loadAllData, writeDoc } from './shared-helpers.mjs';
import { assertMinZh } from './recommend-data-helpers.mjs';
import { buildRecommendPart1 } from './recommend-pillar-part1.mjs';
import { buildRecommendPart2 } from './recommend-core-part2.mjs';
import { buildRecommendPart3 } from './recommend-standard-part3.mjs';

async function run() {
  const data = await loadAllData();
  const allPages = [
    ...buildRecommendPart1(data),
    ...buildRecommendPart2(data),
    ...buildRecommendPart3(data)
  ];

  console.log(`Generating ${allPages.length} /recommend/ cluster pages...`);
  for (const page of allPages) {
    await writeDoc(page.rel, page.content);
    const count = assertMinZh(page.rel, page.content, page.minZh);
    console.log(`  ${page.rel.padEnd(36)}: ${count} zh chars (min ${page.minZh})`);
  }
  console.log(`gen-recommend-deep PASSED (${allPages.length} pages).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
