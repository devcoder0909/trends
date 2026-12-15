import fs from 'node:fs/promises';
import path from 'node:path';
import { validateAll } from '../validate/validate-all.mjs';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function daysOld(isoDate, now = new Date()) {
  if (!isoDate) return null;
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return null;
  return Math.floor((now.getTime() - parsed) / MS_PER_DAY);
}

async function readJsonDir(dirPath) {
  const abs = path.resolve(dirPath);
  const files = (await fs.readdir(abs)).filter((f) => f.endsWith('.json'));
  return Promise.all(
    files.map(async (f) => JSON.parse(await fs.readFile(path.join(abs, f), 'utf8'))),
  );
}

export async function generateMonitoringReport() {
  const validation = await validateAll();
  const states = (await readJsonDir('data/states')).filter((s) => s.published);
  const cities = (await readJsonDir('data/cities')).filter((c) => c.published);
  const categories = (await readJsonDir('data/categories')).filter((c) => c.published);
  const courses = (await readJsonDir('data/courses')).filter((c) => c.published);
  const allColleges = await readJsonDir('data/colleges');

  const publishedColleges = allColleges.filter((c) => c.published && c.indexable && c.dataStatus === 'published');
  const unverifiedRecords = allColleges.filter((c) => !c.published || c.dataStatus !== 'published');

  const approachingExpiry = [];
  const expiredFacts = [];
  const missingOfficialLinks = [];

  for (const col of allColleges) {
    if (!col.officialWebsite && !col.officialWebsiteUnavailableReason) {
      missingOfficialLinks.push(col.slug);
    }

    const identityAge = daysOld(col.lastVerified);
    if (identityAge !== null) {
      if (identityAge > 365) {
        expiredFacts.push({ slug: col.slug, field: 'lastVerified', ageDays: identityAge });
      } else if (365 - identityAge <= 45) {
        approachingExpiry.push({ slug: col.slug, field: 'lastVerified', daysRemaining: 365 - identityAge });
      }
    }

    const feeAge = daysOld(col.fees?.tuitionRangeAnnual?.verifiedAt);
    if (feeAge !== null) {
      if (feeAge > 180) {
        expiredFacts.push({ slug: col.slug, field: 'fees.tuitionRangeAnnual', ageDays: feeAge });
      } else if (180 - feeAge <= 30) {
        approachingExpiry.push({ slug: col.slug, field: 'fees.tuitionRangeAnnual', daysRemaining: 180 - feeAge });
      }
    }

    const admAge = daysOld(col.admission?.acceptedExams?.verifiedAt);
    if (admAge !== null) {
      if (admAge > 180) {
        expiredFacts.push({ slug: col.slug, field: 'admission.acceptedExams', ageDays: admAge });
      } else if (180 - admAge <= 30) {
        approachingExpiry.push({ slug: col.slug, field: 'admission.acceptedExams', daysRemaining: 180 - admAge });
      }
    }
  }

  // Compute expected indexable URLs matching Next.js App Router sitemap rules
  const indexableUrls = new Set([
    '/',
    '/about/',
    '/contact/',
    '/boards/',
    '/cbse-board/',
    '/chse-board/',
    '/national-scholarship-portal/',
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
  ]);

  try {
    const pillarsRaw = await fs.readFile(path.resolve('data/seo/pillars.json'), 'utf8');
    const pillars = JSON.parse(pillarsRaw);
    for (const p of [
      ...(pillars.keywordPages || []),
      ...(pillars.longtailDirectoryPages || []),
      ...(pillars.pillarPages || []),
      ...(pillars.cityMultiStreamHubs || []),
      ...(pillars.topCollegePillarLists || []),
      ...(pillars.courseWisePages || []),
    ]) {
      indexableUrls.add(`/${p.slug}/`);
    }
    for (const cmp of pillars.comparisonPages || []) {
      indexableUrls.add(cmp.fullSlug);
    }
  } catch {
    // optional if pillars.json absent
  }

  try {
    const cbseRaw = await fs.readFile(path.resolve('data/seo/cbse.json'), 'utf8');
    const cbse = JSON.parse(cbseRaw);
    for (const c of [
      ...(cbse.mainPillars || []),
      ...(cbse.subjectCoursePages || []),
      ...(cbse.funnelPages || []),
    ]) {
      indexableUrls.add(`/${c.slug}/`);
    }
  } catch {
    // optional if cbse.json absent
  }

  try {
    const expRaw = await fs.readFile(path.resolve('data/seo/expansion.json'), 'utf8');
    const exp = JSON.parse(expRaw);
    for (const b of exp.chseBseBoardPillars || []) indexableUrls.add(`/${b.slug}/`);
    for (const e of exp.entranceExamHubs || []) indexableUrls.add(e.fullSlug);
    for (const t of exp.interactiveTools || []) indexableUrls.add(t.fullSlug);
    for (const tr of exp.trustPages || []) indexableUrls.add(tr.fullSlug);
  } catch {
    // optional if expansion.json absent
  }

  const flagshipSlugs = new Set([
    'iit-bhubaneswar',
    'nit-rourkela',
    'aiims-bhubaneswar',
    'iim-sambalpur',
    'kiit-bhubaneswar',
    'soa-university-bhubaneswar',
    'xim-university-bhubaneswar',
    'utkal-university-bhubaneswar',
    'outr-bhubaneswar',
    'vssut-burla-sambalpur',
    'iiit-bhubaneswar',
    'cv-raman-global',
    'silicon-university-bhubaneswar',
    'scb-medical-college-cuttack',
    'ravenshaw-university-cuttack',
    'igit-sarang',
    'parala-maharaja-engineering-college-berhampur',
    'imi-bhubaneswar',
    'niser-bhubaneswar',
    'iiser-berhampur',
  ]);

  for (const col of publishedColleges) {
    indexableUrls.add(`/colleges/${col.slug}/`);
    if (flagshipSlugs.has(col.slug)) {
      indexableUrls.add(`/colleges/${col.slug}/fees/`);
      indexableUrls.add(`/colleges/${col.slug}/cutoff/`);
      indexableUrls.add(`/colleges/${col.slug}/placements/`);
      indexableUrls.add(`/colleges/${col.slug}/courses/`);
    }
  }

  // Load diff report or post-build metrics if present
  let diffSummary = null;
  try {
    diffSummary = JSON.parse(await fs.readFile(path.resolve('reports/data-diff.json'), 'utf8'));
  } catch {
    // optional
  }

  let buildCheck = null;
  try {
    buildCheck = JSON.parse(await fs.readFile(path.resolve('reports/build-verification.json'), 'utf8'));
  } catch {
    // optional
  }

  const report = {
    generatedAt: new Date().toISOString(),
    metrics: {
      totalCollegeRecords: allColleges.length,
      totalPublishedCollegePages: publishedColleges.length,
      totalUnverifiedOrDraftRecords: unverifiedRecords.length,
      totalIndexableUrls: indexableUrls.size,
      sitemapUrlCount: buildCheck?.sitemapUrlCount ?? indexableUrls.size,
      approachingExpiryCount: approachingExpiry.length,
      expiredFactsCount: expiredFacts.length,
      missingOfficialLinksCount: missingOfficialLinks.length,
      validationErrorsCount: validation.errors.length,
      validationWarningsCount: validation.warnings.length,
      brokenOfficialLinksCount: diffSummary?.summary?.brokenLinksCount ?? 0,
    },
    unverifiedRecords: unverifiedRecords.map((c) => ({ slug: c.slug, name: c.name, dataStatus: c.dataStatus })),
    approachingExpiry,
    expiredFacts,
    missingOfficialLinks,
    validationErrors: validation.errors,
    validationWarnings: validation.warnings,
    diffSummary: diffSummary?.summary ?? null,
    indexableUrls: Array.from(indexableUrls).sort(),
  };

  const mdLines = [
    '# Data Quality & SEO Monitoring Report',
    '',
    `Generated: ${report.generatedAt}`,
    '',
    '## Summary Metrics',
    '',
    '| Metric | Value |',
    '| :--- | :--- |',
    `| Total College Records | ${report.metrics.totalCollegeRecords} |`,
    `| Published College Pages | ${report.metrics.totalPublishedCollegePages} |`,
    `| Unverified / Draft Records | ${report.metrics.totalUnverifiedOrDraftRecords} |`,
    `| Expected Indexable URLs | ${report.metrics.totalIndexableUrls} |`,
    `| Sitemap URL Count | ${report.metrics.sitemapUrlCount} |`,
    `| Facts Approaching Expiry | ${report.metrics.approachingExpiryCount} |`,
    `| Expired Facts | ${report.metrics.expiredFactsCount} |`,
    `| Missing Official Links | ${report.metrics.missingOfficialLinksCount} |`,
    `| Broken Official Links (Last Crawl) | ${report.metrics.brokenOfficialLinksCount} |`,
    `| Validation Errors | ${report.metrics.validationErrorsCount} |`,
    '',
    '## Unverified / Review-Pending Records',
    '',
    ...(unverifiedRecords.length > 0
      ? unverifiedRecords.map((r) => `- \`${r.slug}\` (${r.name}) — status: \`${r.dataStatus}\``)
      : ['- None']),
    '',
    '## Indexable URL Inventory',
    '',
    ...report.indexableUrls.map((u) => `- \`${u}\``),
    '',
  ];

  const outDir = path.resolve('reports');
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, 'data-monitoring-report.json'), JSON.stringify(report, null, 2), 'utf8');
  await fs.writeFile(path.join(outDir, 'data-monitoring-report.md'), mdLines.join('\n'), 'utf8');

  console.log(`Monitoring report generated in reports/data-monitoring-report.{json,md}`);
  return report;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('generate-report.mjs')) {
  await generateMonitoringReport();
}
