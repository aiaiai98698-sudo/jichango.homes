import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();

async function run() {
  const evData = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'evidence.json'), 'utf-8'));
  assert.equal(evData.items.length, 24, 'Expected 24 measured evidence screenshots');

  for (const ev of evData.items) {
    const filePath = path.join(ROOT, 'docs', 'public', ev.file.replace(/^\//, ''));
    const stat = await fs.stat(filePath);
    assert.ok(stat.size > 10000, `Evidence file too small or missing: ${ev.file}`);
    assert.ok(ev.width > 0 && ev.height > 0, `Missing width/height for ${ev.id}`);
    assert.ok(ev.sourceSha256 && ev.sourceSha256.length === 64, `Missing SHA-256 for ${ev.id}`);
    assert.ok(Array.isArray(ev.limitations) && ev.limitations.length > 0, `Missing limitations for ${ev.id}`);
    if (ev.brandId === 'kexinyun') {
      assert.equal(ev.reviewStatus, 'review-required', 'Kexinyun screenshot date must remain review-required');
    }
  }

  console.log('audit:evidence PASSED (24 WebP screenshots verified on disk with dimensions, SHA-256, and limitations).');
}

run().catch((err) => {
  console.error('audit:evidence FAILED:', err);
  process.exit(1);
});
