import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const readJson = async (f) => JSON.parse(await fs.readFile(path.join(ROOT, 'data', f), 'utf-8'));

async function run() {
  const routes = (await readJson('routes.json')).items;
  const protocols = (await readJson('protocols.json')).items;
  const cores = (await readJson('cores.json')).items;
  const ipTypes = (await readJson('ip-types.json')).items;
  const clients = (await readJson('clients.json')).items;

  assert.ok(routes.length >= 7);
  assert.ok(protocols.length >= 5);
  assert.ok(cores.length >= 3);
  assert.ok(ipTypes.length >= 5);
  assert.equal(clients.length, 24, 'Expected 24 clients');

  const diagFiles = [
    'direct-vs-relay.svg',
    'iepl-vs-iplc.svg',
    'entry-vs-exit.svg',
    'bgp-routing.svg',
    'client-protocol-route.svg',
    'latency-factors.svg',
    'bandwidth-vs-speed.svg',
    'traffic-multiplier.svg'
  ];
  for (const df of diagFiles) {
    const svg = await fs.readFile(path.join(ROOT, 'docs', 'public', 'diagrams', df), 'utf-8');
    assert.ok(svg.includes('width="840"') && svg.includes('height="400"'), `Diagram ${df} missing explicit width/height`);
  }

  console.log('audit:routes PASSED (7 routes, 5 protocols, 3 cores, 5 IP types, 24 clients, 8 SVG diagrams).');
}

run().catch((err) => {
  console.error('audit:routes FAILED:', err);
  process.exit(1);
});
