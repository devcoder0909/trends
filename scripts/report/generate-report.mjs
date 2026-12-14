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

  // Compute expected indexable URLs matching Astro route rules
  const indexableUrls = new Set(['/', '/colleges/', '/courses/']);

  for (const st of states) {
    const stateColleges = publishedColleges.filter((c) => c.state === st.slug);
    if (stateColleges.length > 0) {
      indexableUrls.add(`/colleges/${st.slug}/`);
      indexableUrls.add(`/universities/${st.slug}/`);
      indexableUrls.add(`/government-colleges/${st.slug}/`);
      if (stateColleges.some((c) => c.rankings.some((r) => r.framework === 'NIRF'))) {
        indexableUrls.add(`/colleges/${st.slug}/nirf-ranked/`);
      }
      if (stateColleges.some((c) => c.institutionType === 'Autonomous Government College')) {
        indexableUrls.add(`/colleges/${st.slug}/autonomous/`);
      }
      if (stateColleges.some((c) => c.categorySlugs.includes('engineering') && c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')))) {
        indexableUrls.add(`/engineering-colleges/${st.slug}/ojee/`);
      }
      if (stateColleges.some((c) => c.categorySlugs.includes('btech') && c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')))) {
        indexableUrls.add(`/btech-colleges/${st.slug}/lateral-entry/`);
      }
      if (stateColleges.some((c) => c.categorySlugs.includes('mba') && c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')))) {
        indexableUrls.add(`/mba-colleges/${st.slug}/ojee/`);
      }
    }
    for (const ct of cities.filter((c) => c.stateSlug === st.slug)) {
      if (stateColleges.some((c) => c.city === ct.slug)) {
        indexableUrls.add(`/colleges/${st.slug}/${ct.slug}/`);
      }
    }
  }

  for (const cat of categories) {
    if (cat.routePattern === 'directory-filter') continue;
    for (const st of states) {
      const catColleges = publishedColleges.filter(
        (c) => c.state === st.slug && c.categorySlugs.includes(cat.slug),
      );
      if (catColleges.length > 0) {
        indexableUrls.add(`/${cat.slug}-colleges/${st.slug}/`);
      }
      if (cat.routePattern === 'state-and-city') {
        for (const citySlug of cat.enabledCitySlugs || []) {
          if (catColleges.some((c) => c.city === citySlug)) {
            indexableUrls.add(`/${cat.slug}-colleges/${citySlug}/`);
          }
        }
      }
    }
  }

  for (const col of publishedColleges) {
    indexableUrls.add(`/college/${col.slug}/`);
  }

  for (const course of courses) {
    indexableUrls.add(`/courses/${course.slug}/`);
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
