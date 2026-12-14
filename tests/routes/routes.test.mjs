import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const REQUIRED_ROUTES = [
  '/',
  '/colleges-odisha/',
  '/private-colleges-odisha/',
  '/government-colleges-odisha/',
  '/engineering-colleges-odisha/',
  '/btech-colleges-odisha/',
  '/medical-colleges-odisha/',
  '/mba-colleges-odisha/',
  '/mca-colleges-odisha/',
  '/bca-colleges-odisha/',
  '/bsc-colleges-odisha/',
  '/autonomous-colleges-odisha/',
  '/universities-odisha/',
  '/colleges-bhubaneswar/',
  '/colleges-cuttack/',
  '/colleges-rourkela/',
  '/colleges-sambalpur/',
  '/colleges-berhampur/',
  '/colleges/nit-rourkela/',
  '/colleges/nit-rourkela/fees/',
  '/colleges/nit-rourkela/cutoff/',
  '/colleges/nit-rourkela/placements/',
  '/colleges/nit-rourkela/courses/',
  '/colleges/kiit-bhubaneswar/',
  '/colleges/kiit-bhubaneswar/fees/',
  '/colleges/aiims-bhubaneswar/',
  '/about/',
  '/contact/',
];

test('all required flat hubs, college profiles, and flagship sub-pages exist in out/', async () => {
  const outDir = path.resolve('out');

  for (const route of REQUIRED_ROUTES) {
    const filePath =
      route === '/'
        ? path.join(outDir, 'index.html')
        : path.join(outDir, route.replace(/^\//, ''), 'index.html');
    const stat = await fs.stat(filePath);
    assert.equal(stat.isFile(), true, `Missing route file for ${route}`);
  }

  assert.equal((await fs.stat(path.join(outDir, 'robots.txt'))).isFile(), true);
  assert.equal((await fs.stat(path.join(outDir, 'sitemap.xml'))).isFile(), true);
  assert.equal((await fs.stat(path.join(outDir, '_headers'))).isFile(), true);

  // Verify all 58 institutions from odisha_important_colleges.json exist under /colleges/[slug]/
  const listData = JSON.parse(await fs.readFile(path.resolve('data/odisha_important_colleges.json'), 'utf8'));
  const aliases = {
    'soa-university': 'soa-university-bhubaneswar',
    'xim-university': 'xim-university-bhubaneswar',
    'utkal-university': 'utkal-university-bhubaneswar',
    'vssut-burla': 'vssut-burla-sambalpur',
    'pmec-berhampur': 'parala-maharaja-engineering-college-berhampur',
    'silicon-university': 'silicon-university-bhubaneswar',
    'driems-university': 'driems-university-cuttack',
    'scb-medical-cuttack': 'scb-medical-college-cuttack',
    'mkcg-berhampur': 'mkcg-medical-college-berhampur',
    'vimsar-burla': 'vimsar-burla-sambalpur',
    'ravenshaw-university': 'ravenshaw-university-cuttack',
    'gangadhar-meher-university': 'gangadhar-meher-university-sambalpur',
    'bjb-autonomous': 'bjb-autonomous-college-bhubaneswar',
  };
  for (const item of listData.colleges) {
    const slug = aliases[item.id] || item.id;
    assert.equal(
      (await fs.stat(path.join(outDir, 'colleges', slug, 'index.html'))).isFile(),
      true,
      `Missing Next.js college page for ${slug}`,
    );
  }
});

test('unknown numeric values are not rendered as ₹0 on college pages', async () => {
  const html = await fs.readFile(path.resolve('out/colleges/nit-rourkela/index.html'), 'utf8');
  assert.equal(html.includes('₹0'), false);
  assert.equal(html.includes('Not yet verified'), true);
});
