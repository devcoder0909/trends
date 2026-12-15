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

test('all 58 college logo files in manifest.json exist under public/images/colleges and discontinued courses stay removed', async () => {
  const manifest = JSON.parse(await fs.readFile(path.resolve('data/odisha_college_logos/manifest.json'), 'utf8'));
  assert.equal(manifest.length, 58);

  for (const entry of manifest) {
    const stat = await fs.stat(path.resolve('public/images/colleges', entry.filename));
    assert.equal(stat.isFile() && stat.size > 0, true, `Missing or empty public logo ${entry.filename}`);
  }

  const nitr = JSON.parse(await fs.readFile(path.resolve('data/colleges/nit-rourkela.json'), 'utf8'));
  assert.equal(nitr.categorySlugs.includes('mca'), false, 'NIT Rourkela discontinued MCA and must not include mca');
  assert.equal(nitr.courses.some((c) => c.courseSlug === 'mca'), false);

  const xim = JSON.parse(await fs.readFile(path.resolve('data/colleges/xim-university-bhubaneswar.json'), 'utf8'));
  assert.equal(xim.categorySlugs.includes('mca'), false, 'XIM University does not offer MCA');
  assert.equal(xim.courses.some((c) => c.courseSlug === 'mca'), false);

  const rankings = JSON.parse(await fs.readFile(path.resolve('data/seo/course-rankings.json'), 'utf8'));
  assert.equal(Boolean(rankings.courses.mca?.entries?.['nit-rourkela']), false);
  assert.equal(Boolean(rankings.courses.bca?.entries?.['bjb-autonomous-college-bhubaneswar']), false);
});
