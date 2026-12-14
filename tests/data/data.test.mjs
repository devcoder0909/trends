import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { validateAll } from '../../scripts/validate/validate-all.mjs';

test('data validation passes with zero errors and no duplicate slugs/institutions', async () => {
  const result = await validateAll();
  assert.equal(result.ok, true, `Validation errors: ${result.errors.join('; ')}`);
  assert.equal(result.counts.states >= 1, true);
  assert.equal(result.counts.cities >= 16, true);
  assert.equal(result.counts.categories >= 10, true);
  assert.equal(result.counts.courses >= 13, true);
  assert.equal(result.counts.publishedColleges >= 62, true);
});

test('unpublished needs_review records exist and are gated out of published counts', async () => {
  const dir = path.resolve('data/colleges');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json'));
  const records = await Promise.all(
    files.map(async (f) => JSON.parse(await fs.readFile(path.join(dir, f), 'utf8'))),
  );

  const nonPublished = records.filter((r) => !r.published || !r.indexable || r.dataStatus !== 'published');
  assert.equal(nonPublished.length >= 1, true, 'Expected at least one non-published gating test record');

  for (const col of records.filter((r) => r.published)) {
    assert.ok(col.sourceRecords.length > 0, `${col.slug} must have sourceRecords`);
    assert.ok(col.lastVerified, `${col.slug} must have lastVerified`);
    assert.notEqual(col.placements?.medianSalaryInr?.value, 0, `${col.slug} must not store unknown salary as 0`);
  }
});
