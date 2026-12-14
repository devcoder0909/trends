import type { APIRoute } from 'astro';
import { getDirectoryData, getLatestSubstantiveDate } from '../lib/data/repository';
import { buildCanonicalUrl } from '../lib/seo/metadata';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const { states, cities, categories, courses, publishedColleges } = await getDirectoryData();
  const siteBase = site?.toString() || 'https://odisha.collegesdirectory.in';

  const entries: SitemapEntry[] = [];
  const latestAll = getLatestSubstantiveDate(publishedColleges.map((c) => c.lastSubstantiveUpdate));

  entries.push({
    loc: buildCanonicalUrl('/', siteBase),
    lastmod: latestAll,
    changefreq: 'weekly',
    priority: '1.0',
  });

  entries.push({
    loc: buildCanonicalUrl('/colleges/', siteBase),
    lastmod: latestAll,
    changefreq: 'weekly',
    priority: '0.9',
  });

  entries.push({
    loc: buildCanonicalUrl('/courses/', siteBase),
    lastmod: getLatestSubstantiveDate(courses.map((c) => c.lastUpdated)),
    changefreq: 'monthly',
    priority: '0.8',
  });

  for (const state of states) {
    const stateColleges = publishedColleges.filter((c) => c.state === state.slug);
    if (stateColleges.length === 0) continue;

    entries.push({
      loc: buildCanonicalUrl(`/colleges/${state.slug}/`, siteBase),
      lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
      changefreq: 'weekly',
      priority: '0.9',
    });

    entries.push({
      loc: buildCanonicalUrl(`/universities/${state.slug}/`, siteBase),
      lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
      changefreq: 'weekly',
      priority: '0.8',
    });

    entries.push({
      loc: buildCanonicalUrl(`/government-colleges/${state.slug}/`, siteBase),
      lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
      changefreq: 'weekly',
      priority: '0.8',
    });

    if (stateColleges.some((c) => c.rankings.some((r) => r.framework === 'NIRF'))) {
      entries.push({
        loc: buildCanonicalUrl(`/colleges/${state.slug}/nirf-ranked/`, siteBase),
        lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    if (stateColleges.some((c) => c.institutionType === 'Autonomous Government College')) {
      entries.push({
        loc: buildCanonicalUrl(`/colleges/${state.slug}/autonomous/`, siteBase),
        lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    if (
      stateColleges.some(
        (c) =>
          c.categorySlugs.includes('engineering') &&
          c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')),
      )
    ) {
      entries.push({
        loc: buildCanonicalUrl(`/engineering-colleges/${state.slug}/ojee/`, siteBase),
        lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    if (
      stateColleges.some(
        (c) =>
          c.categorySlugs.includes('btech') &&
          c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')),
      )
    ) {
      entries.push({
        loc: buildCanonicalUrl(`/btech-colleges/${state.slug}/lateral-entry/`, siteBase),
        lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    if (
      stateColleges.some(
        (c) =>
          c.categorySlugs.includes('mba') &&
          c.admission.acceptedExams.value?.some((e) => e.toUpperCase().includes('OJEE')),
      )
    ) {
      entries.push({
        loc: buildCanonicalUrl(`/mba-colleges/${state.slug}/ojee/`, siteBase),
        lastmod: getLatestSubstantiveDate([state.lastUpdated, ...stateColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    for (const city of cities.filter((ct) => ct.stateSlug === state.slug)) {
      const cityColleges = stateColleges.filter((c) => c.city === city.slug);
      if (cityColleges.length === 0) continue;
      entries.push({
        loc: buildCanonicalUrl(`/colleges/${state.slug}/${city.slug}/`, siteBase),
        lastmod: getLatestSubstantiveDate([city.lastUpdated, ...cityColleges.map((c) => c.lastSubstantiveUpdate)]),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const cat of categories) {
    if (cat.routePattern === 'directory-filter') continue;
    for (const state of states) {
      const catColleges = publishedColleges.filter(
        (c) => c.state === state.slug && c.categorySlugs.includes(cat.slug),
      );
      if (catColleges.length > 0) {
        entries.push({
          loc: buildCanonicalUrl(`/${cat.slug}-colleges/${state.slug}/`, siteBase),
          lastmod: getLatestSubstantiveDate([cat.lastUpdated, ...catColleges.map((c) => c.lastSubstantiveUpdate)]),
          changefreq: 'weekly',
          priority: '0.8',
        });
      }

      if (cat.routePattern === 'state-and-city') {
        for (const citySlug of cat.enabledCitySlugs) {
          const cityCatColleges = catColleges.filter((c) => c.city === citySlug);
          if (cityCatColleges.length === 0) continue;
          entries.push({
            loc: buildCanonicalUrl(`/${cat.slug}-colleges/${citySlug}/`, siteBase),
            lastmod: getLatestSubstantiveDate([
              cat.lastUpdated,
              ...cityCatColleges.map((c) => c.lastSubstantiveUpdate),
            ]),
            changefreq: 'weekly',
            priority: '0.8',
          });
        }
      }
    }
  }

  for (const college of publishedColleges) {
    entries.push({
      loc: buildCanonicalUrl(`/college/${college.slug}/`, siteBase),
      lastmod: college.lastSubstantiveUpdate,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const course of courses) {
    entries.push({
      loc: buildCanonicalUrl(`/courses/${course.slug}/`, siteBase),
      lastmod: course.lastUpdated,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
