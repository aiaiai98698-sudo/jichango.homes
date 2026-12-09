import { loadAllData, writeDoc } from './shared-helpers.mjs';
import { assertRouteMinZh } from './routes-data-helpers.mjs';
import { buildRoutesPart1 } from './routes-pillar-part1.mjs';
import { buildRoutesPart2 } from './routes-core-part2.mjs';
import { buildRoutesPart3 } from './routes-standard-part3.mjs';

async function run() {
  const data = await loadAllData();
  const allPages = [
    ...buildRoutesPart1(data),
    ...buildRoutesPart2(data),
    ...buildRoutesPart3(data)
  ];

  console.log(`Generating ${allPages.length} /routes/ cluster pages...`);
  for (const page of allPages) {
    await writeDoc(page.rel, page.content);
    const count = assertRouteMinZh(page.rel, page.content, page.minZh);
    console.log(`  ${page.rel.padEnd(36)}: ${count} zh chars (min ${page.minZh})`);
  }
  console.log(`gen-routes-deep PASSED (${allPages.length} pages).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
