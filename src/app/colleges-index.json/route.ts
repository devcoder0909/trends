import { NextResponse } from 'next/server';
import { getCompactColleges } from '@/lib/data/colleges';
import type { SearchCollegeEntry } from '@/components/DirectoryProvider';

export const dynamic = 'force-static';

export async function GET() {
  const colleges = await getCompactColleges();
  const payload: SearchCollegeEntry[] = colleges.map((c) => {
    const entry: SearchCollegeEntry = {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      cityName: c.cityName,
      ownership: c.ownership,
      institutionType: c.institutionType,
      exams: c.exams,
      courses: c.courses,
    };
    if (c.district && c.district.toLowerCase() !== c.cityName.toLowerCase()) {
      entry.district = c.district;
    }
    if (c.naacGrade) entry.naacGrade = c.naacGrade;
    if (c.nirfSummary) entry.nirfSummary = c.nirfSummary;
    if (c.feeSummary) entry.feeSummary = c.feeSummary;
    if (c.placementSummary) entry.placementSummary = c.placementSummary;
    if (c.officialWebsite) entry.officialWebsite = c.officialWebsite;
    if (c.logoUrl) entry.logoUrl = c.logoUrl;
    return entry;
  });

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
