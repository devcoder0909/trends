import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const MASTER_PATH = path.resolve('data/seo/master-colleges.json');
const COLLEGES_DIR = path.resolve('data/colleges');
const OUT_COLLEGES_DIR = path.resolve('out/colleges');

const TRACKED_CATEGORY_SLUGS = [
  'law',
  'pharmacy',
  'nursing',
  'medical',
  'btech',
  'engineering',
  'mba',
  'mca',
  'bca',
  'bsc',
  'bba',
  'agriculture',
  'paramedical',
  'general-degree',
];
const TRACKED_CATEGORY_SET = new Set(TRACKED_CATEGORY_SLUGS);

const KEY_VERIFIED_SLUGS = [
  'iit-bhubaneswar',
  'nit-rourkela',
  'aiims-bhubaneswar',
  'iim-sambalpur',
  'kiit-bhubaneswar',
  'soa-university-bhubaneswar',
  'ict-bhubaneswar',
  'driems-university-cuttack',
];

function decodeHtml(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html) {
  return decodeHtml(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeHost(urlOrDomain) {
  if (!urlOrDomain) return '';
  try {
    const host = urlOrDomain.includes('://')
      ? new URL(urlOrDomain).hostname
      : String(urlOrDomain).split('/')[0];
    return host.replace(/^www\./i, '').toLowerCase();
  } catch {
    return '';
  }
}

function hostsMatch(masterDomain, collegeWebsite) {
  const mHost = normalizeHost(masterDomain);
  const cHost = normalizeHost(collegeWebsite);
  if (!mHost || !cHost) return false;
  return mHost === cHost || cHost.endsWith(`.${mHost}`) || mHost.endsWith(`.${cHost}`);
}

function expectedOwnership(ownershipLabel) {
  if (ownershipLabel === 'Government') return 'Government';
  if (ownershipLabel === 'Private' || ownershipLabel === 'Deemed (Private)') return 'Private';
  return null;
}

function tokenizeCourseText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\b(b|m)\.(tech|sc|com|pharm|arch|a|ed|v\.sc)\b/gi, (_, p1, p2) => p1 + p2.replace(/\./g, ''))
    .replace(/\bb\.b\.a\b/gi, 'bba')
    .replace(/\bll\.b\b/gi, 'llb')
    .replace(/\bph\.d\b/gi, 'phd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function requiredTokensForMasterCourse(courseName) {
  const n = courseName.toLowerCase();
  if (n.includes('dual degree') && n.includes('b.tech')) return ['btech'];
  if (n.includes('bs-ms')) return ['bs', 'ms'];
  if (n.includes('integrated 5-year m.sc')) return ['msc'];
  if (n.includes('ll.b') || n.includes('llb') || /\blaw\b/.test(n)) return ['law', 'llb'];
  if (n.includes('nursing')) return ['nursing'];
  if (n.includes('b.tech') || n.includes('btech')) return ['btech'];
  if (n.includes('m.tech') || n.includes('mtech')) return ['mtech'];
  if (n.includes('b.arch')) return ['barch'];
  if (n.includes('b.pharm')) return ['bpharm'];
  if (n.includes('m.pharm')) return ['mpharm'];
  if (n.includes('mbbs')) return ['mbbs'];
  if (n.includes('md / ms')) return ['md', 'ms'];
  if (n.includes('md general medicine')) return ['md'];
  if (n.includes('mba')) return ['mba'];
  if (n.includes('pgdm')) return ['pgdm'];
  if (n.includes('mca')) return ['mca'];
  if (n.includes('bca')) return ['bca'];
  if (n.includes('bba')) return ['bba'];
  if (n.includes('b.sc agriculture')) return ['bsc', 'agriculture'];
  if (n.includes('b.sc forestry')) return ['bsc', 'forestry'];
  if (n.includes('b.sc allied')) return ['allied'];
  if (n.includes('b.sc') || n.includes('bsc')) return ['bsc'];
  if (n.includes('m.sc') || n.includes('msc')) return ['msc'];
  if (n.includes('b.com')) return ['bcom'];
  if (n.includes('m.com')) return ['mcom'];
  if (n.includes('b.v.sc')) return ['bvsc'];
  if (n.includes('bpt')) return ['bpt'];
  if (n.includes('ph.d')) return ['phd'];
  if (/^ba\b/.test(n)) return ['ba'];
  if (/^ma\b/.test(n)) return ['ma'];
  return tokenizeCourseText(courseName);
}

function masterCourseMatchesCollegeCourses(masterCourseName, collegeCourses) {
  const reqTokens = requiredTokensForMasterCourse(masterCourseName);
  const isLaw = /\b(ll\.b|llb|law)\b/i.test(masterCourseName);

  return (collegeCourses || []).some((co) => {
    const toks = new Set([...tokenizeCourseText(co.courseName), ...tokenizeCourseText(co.degree)]);
    if (isLaw) return toks.has('law') || toks.has('llb');
    return reqTokens.every((t) => toks.has(t));
  });
}

function expectedCategoriesForMasterCourse(courseName) {
  const n = courseName.toLowerCase();
  const cats = new Set();

  if (n.includes('ll.b') || n.includes('llb') || /\blaw\b/.test(n)) cats.add('law');
  if (n.includes('pharm')) cats.add('pharmacy');
  if (n.includes('nursing')) cats.add('nursing');
  if ((n.includes('mbbs') || /\bmd\b/.test(n) || /\bms\b/.test(n)) && !n.includes('bs-ms') && !n.includes('m.sc')) {
    cats.add('medical');
  }
  if (n.includes('b.tech') || n.includes('btech')) {
    cats.add('btech');
    cats.add('engineering');
  }
  if (n.includes('m.tech') || n.includes('mtech') || n.includes('b.arch')) {
    cats.add('engineering');
  }
  if (n.includes('mba') || n.includes('pgdm')) cats.add('mba');
  if (n.includes('mca')) cats.add('mca');
  if (n.includes('bca')) cats.add('bca');
  if (n.includes('bba') && !n.includes('ll.b') && !n.includes('llb')) cats.add('bba');
  if (n.includes('agriculture') || n.includes('forestry')) cats.add('agriculture');
  if (n.includes('bpt') || n.includes('allied') || n.includes('ot tech')) cats.add('paramedical');
  if (
    (n.includes('b.sc') || n.includes('bsc') || n.includes('bs-ms')) &&
    !n.includes('nursing') &&
    !n.includes('allied') &&
    !n.includes('ot tech') &&
    !n.includes('forestry')
  ) {
    cats.add('bsc');
  }
  if (
    n.includes('m.sc') ||
    n.includes('msc') ||
    n.includes('b.com') ||
    n.includes('m.com') ||
    /\bba\b/.test(n) ||
    /\bma\b/.test(n) ||
    n.includes('ph.d') ||
    n.includes('b.v.sc')
  ) {
    if (!n.includes('bba')) cats.add('general-degree');
  }

  return [...cats];
}

async function loadMasterColleges() {
  const raw = await fs.readFile(MASTER_PATH, 'utf8');
  return JSON.parse(raw);
}

test('master-colleges.json maps every institution to data/colleges/<slug>.json with matching domain, ownership, and city', async () => {
  const master = await loadMasterColleges();
  const entries = Object.entries(master.collegesBySlug || {});
  assert.ok(entries.length >= 55, `Expected at least 55 master college entries, got ${entries.length}`);

  const errors = [];

  for (const [slug, masterEntry] of entries) {
    const filePath = path.join(COLLEGES_DIR, `${slug}.json`);
    let college;
    try {
      college = JSON.parse(await fs.readFile(filePath, 'utf8'));
    } catch (err) {
      errors.push(`${slug}: missing or unreadable ${filePath} (${err.message})`);
      continue;
    }

    if (masterEntry.slug !== slug) {
      errors.push(`${slug}: masterEntry.slug "${masterEntry.slug}" does not match key "${slug}"`);
    }
    if (college.slug !== slug) {
      errors.push(`${slug}: college.slug "${college.slug}" does not match filename`);
    }
    if (!college.published || !college.indexable) {
      errors.push(`${slug}: corresponding college JSON must be published and indexable`);
    }

    if (!hostsMatch(masterEntry.officialDomain, college.officialWebsite)) {
      errors.push(
        `${slug}: domain host mismatch (master="${masterEntry.officialDomain}" vs college="${college.officialWebsite}")`,
      );
    }

    const expOwnership = expectedOwnership(masterEntry.ownershipLabel);
    if (!expOwnership) {
      errors.push(`${slug}: unexpected master ownershipLabel "${masterEntry.ownershipLabel}"`);
    } else if (college.ownership !== expOwnership) {
      errors.push(
        `${slug}: ownership mismatch (master="${masterEntry.ownershipLabel}" -> expected "${expOwnership}", got "${college.ownership}")`,
      );
    }

    const masterCity = String(masterEntry.city || '').toLowerCase();
    const collegeCity = String(college.cityName || '').toLowerCase();
    const cityMatches =
      Boolean(masterCity && collegeCity) &&
      (masterCity === collegeCity || masterCity.includes(collegeCity) || collegeCity.includes(masterCity));
    if (!cityMatches) {
      errors.push(`${slug}: city mismatch (master="${masterEntry.city}" vs college="${college.cityName}")`);
    }
  }

  assert.deepEqual(errors, [], `Master-to-college sync errors:\n${errors.join('\n')}`);
});

test('masterEntry.offeredCourses are reflected in courses[] and categorySlugs covers all course category slugs', async () => {
  const master = await loadMasterColleges();
  const entries = Object.entries(master.collegesBySlug || {});
  const errors = [];

  for (const [slug, masterEntry] of entries) {
    const filePath = path.join(COLLEGES_DIR, `${slug}.json`);
    let college;
    try {
      college = JSON.parse(await fs.readFile(filePath, 'utf8'));
    } catch {
      errors.push(`${slug}: missing data/colleges/${slug}.json`);
      continue;
    }

    const topCategories = new Set(college.categorySlugs || []);

    for (const cr of college.courses || []) {
      for (const cat of cr.categorySlugs || []) {
        if (TRACKED_CATEGORY_SET.has(cat) && !topCategories.has(cat)) {
          errors.push(`${slug}: course "${cr.courseName}" category "${cat}" missing from college.categorySlugs`);
        }
      }
    }

    for (const oc of masterEntry.offeredCourses || []) {
      if (!masterCourseMatchesCollegeCourses(oc.course, college.courses)) {
        errors.push(
          `${slug}: master offeredCourse "${oc.course}" is not reflected in data/colleges/${slug}.json courses[]`,
        );
      }

      for (const expectedCat of expectedCategoriesForMasterCourse(oc.course)) {
        if (!topCategories.has(expectedCat)) {
          errors.push(
            `${slug}: master offeredCourse "${oc.course}" requires categorySlug "${expectedCat}" in college.categorySlugs (has [${[...topCategories].join(', ')}])`,
          );
        }
      }
    }
  }

  assert.deepEqual(errors, [], `Course / categorySlugs sync errors:\n${errors.join('\n')}`);
});

test('post-build out/colleges/ pages for key verified institutions render verified courses, placements, fees, cutoffs, and never ₹0', async (t) => {
  try {
    const stat = await fs.stat(OUT_COLLEGES_DIR);
    if (!stat.isDirectory()) {
      t.skip('out/colleges/ directory not present');
      return;
    }
  } catch {
    t.skip('out/colleges/ not present (pre-build)');
    return;
  }

  const master = await loadMasterColleges();
  const errors = [];

  for (const slug of KEY_VERIFIED_SLUGS) {
    const masterEntry = master.collegesBySlug?.[slug];
    if (!masterEntry) {
      errors.push(`${slug}: missing from master-colleges.json`);
      continue;
    }

    const collegeOutDir = path.join(OUT_COLLEGES_DIR, slug);
    const mainHtmlPath = path.join(collegeOutDir, 'index.html');
    let mainRawHtml;
    try {
      mainRawHtml = await fs.readFile(mainHtmlPath, 'utf8');
    } catch {
      errors.push(`${slug}: missing built HTML at out/colleges/${slug}/index.html`);
      continue;
    }

    // Collect main page + any generated flagship subpages so we verify ₹0 across all of them
    const candidateFiles = [
      mainHtmlPath,
      path.join(collegeOutDir, 'courses', 'index.html'),
      path.join(collegeOutDir, 'fees', 'index.html'),
      path.join(collegeOutDir, 'cutoff', 'index.html'),
      path.join(collegeOutDir, 'placements', 'index.html'),
    ];

    const pageTexts = [];
    for (const file of candidateFiles) {
      try {
        const raw = await fs.readFile(file, 'utf8');
        const text = stripTags(raw);
        const rel = path.relative(OUT_COLLEGES_DIR, file).replace(/\\/g, '/');
        if (raw.includes('₹0') || /₹\s*0(?![0-9.])/.test(text)) {
          errors.push(`${rel}: rendered fabricated ₹0 fee`);
        }
        pageTexts.push(text);
      } catch {
        // Subpage only generated for FLAGSHIP_SLUGS
      }
    }

    const mainText = pageTexts[0];
    const combinedText = pageTexts.join('\n');

    // Verify all master offeredCourses and verified fee strings appear on the built college page
    for (const oc of masterEntry.offeredCourses || []) {
      const reqTokens = requiredTokensForMasterCourse(oc.course);
      const textTokens = new Set(tokenizeCourseText(mainText));
      const hasCourse =
        mainText.includes(oc.course) ||
        reqTokens.every((tok) => textTokens.has(tok) || mainText.toLowerCase().includes(tok));

      if (!hasCourse) {
        errors.push(`${slug}: built index.html missing verified offeredCourse "${oc.course}"`);
      }

      if (oc.totalFeesInr && /^INR\s/i.test(oc.totalFeesInr)) {
        if (!combinedText.includes(oc.totalFeesInr)) {
          errors.push(`${slug}: built HTML missing verified fee snippet "${oc.totalFeesInr}"`);
        }
      }
    }

    // Verify placement highlights when present in master
    const ps = masterEntry.placementsSummary;
    if (ps) {
      const placementSnippets = [
        ps.average_package_lpa,
        ps.median_package_lpa,
        ps.highest_package_lpa,
        ps.internship_stipend,
        ps.service_bond,
        ...(ps.top_recruiters || []),
      ].filter(Boolean);

      for (const snippet of placementSnippets) {
        if (!combinedText.includes(snippet)) {
          errors.push(`${slug}: built HTML missing verified placement snippet "${snippet}"`);
        }
      }
    }

    // Verify cutoff and seat intake snapshots when present in master
    if (masterEntry.cutoffSnapshot && !combinedText.includes(masterEntry.cutoffSnapshot)) {
      errors.push(`${slug}: built HTML missing verified cutoffSnapshot "${masterEntry.cutoffSnapshot}"`);
    }
    if (masterEntry.seatIntakeSnapshot && !combinedText.includes(masterEntry.seatIntakeSnapshot)) {
      errors.push(`${slug}: built HTML missing verified seatIntakeSnapshot "${masterEntry.seatIntakeSnapshot}"`);
    }
  }

  assert.deepEqual(errors, [], `Post-build HTML verification errors:\n${errors.join('\n')}`);
});
