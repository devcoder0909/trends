import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const REQUIRED_ROUTES = [
  '/',
  '/colleges/',
  '/colleges/odisha/',
  '/colleges/odisha/bhubaneswar/',
  '/colleges/odisha/cuttack/',
  '/colleges/odisha/rourkela/',
  '/colleges/odisha/sambalpur/',
  '/colleges/odisha/berhampur/',
  '/colleges/odisha/nirf-ranked/',
  '/colleges/odisha/autonomous/',
  '/universities/odisha/',
  '/government-colleges/odisha/',
  '/medical-colleges/odisha/',
  '/engineering-colleges/odisha/',
  '/engineering-colleges/odisha/ojee/',
  '/engineering-colleges/bhubaneswar/',
  '/engineering-colleges/cuttack/',
  '/engineering-colleges/rourkela/',
  '/engineering-colleges/sambalpur/',
  '/engineering-colleges/berhampur/',
  '/btech-colleges/odisha/',
  '/btech-colleges/odisha/lateral-entry/',
  '/btech-colleges/bhubaneswar/',
  '/mba-colleges/odisha/',
  '/mba-colleges/odisha/ojee/',
  '/mba-colleges/bhubaneswar/',
  '/mca-colleges/odisha/',
  '/mca-colleges/bhubaneswar/',
  '/bca-colleges/odisha/',
  '/bca-colleges/bhubaneswar/',
  '/courses/',
  '/courses/btech/',
  '/courses/mba/',
  '/courses/mbbs/',
  '/college/nit-rourkela/',
  '/college/iit-bhubaneswar/',
  '/college/kiit-bhubaneswar/',
  '/college/soa-university-bhubaneswar/',
  '/college/aiims-bhubaneswar/',
  '/college/scb-medical-college-cuttack/',
];

test('all required initial routes exist in dist/ and internal links resolve', async () => {
  const distDir = path.resolve('dist');

  for (const route of REQUIRED_ROUTES) {
    const filePath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');
    const stat = await fs.stat(filePath);
    assert.equal(stat.isFile(), true, `Missing route file for ${route}`);
  }

  // Check 404, robots.txt, _headers, and search-index.json
  assert.equal((await fs.stat(path.join(distDir, '404.html'))).isFile(), true);
  assert.equal((await fs.stat(path.join(distDir, 'robots.txt'))).isFile(), true);
  assert.equal((await fs.stat(path.join(distDir, '_headers'))).isFile(), true);

  const searchIndex = JSON.parse(await fs.readFile(path.join(distDir, 'search-index.json'), 'utf8'));
  assert.equal(searchIndex.length, 62, 'Search index must contain all 62 published colleges');
  assert.equal(
    searchIndex.some((c) => c.slug === 'christ-college-cuttack'),
    false,
    'Unpublished college must not appear in search-index.json',
  );

  // Verify all 58 institutions from data/imports/odisha-college-list.json have built college pages + SVG summary cards
  const listData = JSON.parse(await fs.readFile(path.resolve('data/imports/odisha-college-list.json'), 'utf8'));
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
    assert.equal((await fs.stat(path.join(distDir, 'college', slug, 'index.html'))).isFile(), true, `Missing page for ${slug}`);
    assert.equal((await fs.stat(path.join(distDir, 'badges', `${slug}.svg`))).isFile(), true, `Missing SVG card for ${slug}`);
  }

  // Verify internal links on every generated HTML page resolve to a real file in dist/
  const walk = async (dir) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const out = [];
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) out.push(...(await walk(full)));
      else if (e.name.endsWith('.html')) out.push(full);
    }
    return out;
  };

  const htmlFiles = await walk(distDir);
  for (const file of htmlFiles) {
    const html = await fs.readFile(file, 'utf8');
    const htmlWithoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    const hrefs = Array.from(htmlWithoutScripts.matchAll(/<a[^>]+href="(\/[^"#]*)"/gi)).map((m) => m[1]);
    for (const href of hrefs) {
      const candidate =
        href === '/'
          ? path.join(distDir, 'index.html')
          : href.endsWith('/')
            ? path.join(distDir, href.slice(1), 'index.html')
            : path.join(distDir, href.slice(1));
      try {
        await fs.access(candidate);
      } catch {
        assert.fail(`Broken internal link "${href}" found in ${path.relative(distDir, file)}`);
      }
    }
  }
});

test('unknown numeric values are not rendered as ₹0 on college profile pages', async () => {
  const html = await fs.readFile(path.resolve('dist/college/nit-rourkela/index.html'), 'utf8');
  assert.equal(html.includes('₹0'), false, 'Unknown fee or salary must never be displayed as ₹0');
  assert.equal(html.includes('Not yet verified'), true, 'Unknown data must explicitly display verification state');
});
