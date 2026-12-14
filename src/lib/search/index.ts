import type { CollegeRecord } from '../data/types';

export interface SearchIndexItem {
  slug: string;
  name: string;
  shortName: string | null;
  state: string;
  stateName: string;
  city: string;
  cityName: string;
  institutionType: string;
  ownership: string;
  categories: string[];
  courses: string[];
  courseNames: string[];
  accreditations: string[];
  nirfSummary: string | null;
  officialWebsite: string | null;
  lastVerified: string;
}

export function buildSearchIndex(colleges: CollegeRecord[]): SearchIndexItem[] {
  return colleges.map((c) => {
    const topNirf = c.rankings.find((r) => r.framework === 'NIRF');
    const nirfSummary = topNirf
      ? topNirf.rank
        ? `NIRF ${topNirf.year} ${topNirf.category} #${topNirf.rank}`
        : `NIRF ${topNirf.year} ${topNirf.category} (${topNirf.rankBand})`
      : null;

    return {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      state: c.state,
      stateName: c.stateName,
      city: c.city,
      cityName: c.cityName,
      institutionType: c.institutionType,
      ownership: c.ownership,
      categories: c.categorySlugs,
      courses: c.courses.map((cr) => cr.courseSlug),
      courseNames: c.courses.map((cr) => cr.degree),
      accreditations: c.accreditations.map((a) => `${a.body} ${a.gradeOrStatus}`),
      nirfSummary,
      officialWebsite: c.officialWebsite,
      lastVerified: c.lastVerified,
    };
  });
}
