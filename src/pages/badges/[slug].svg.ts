import type { APIRoute } from 'astro';
import { getDirectoryData } from '../../lib/data/repository';

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function getStaticPaths() {
  const { publishedColleges } = await getDirectoryData();
  return publishedColleges.map((college) => ({
    params: { slug: college.slug },
    props: { college },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { college } = props as { college: Awaited<ReturnType<typeof getDirectoryData>>['publishedColleges'][number] };
  const title = escapeXml(college.shortName || college.name);
  const subtitle = escapeXml(`${college.cityName}, ${college.stateName} · ${college.ownership} · ${college.institutionType}`);
  const courses = escapeXml(`Courses: ${college.courses.map((c) => c.degree).slice(0, 6).join(', ')}`);
  const naac = college.accreditations.find((a) => a.body === 'NAAC');
  const nirf = college.rankings.find((r) => r.framework === 'NIRF');
  const badgeText = escapeXml(
    [
      'Verified 2026',
      naac ? `NAAC ${naac.gradeOrStatus}` : null,
      nirf ? `NIRF ${nirf.year} ${nirf.category} ${nirf.rank ? `#${nirf.rank}` : nirf.rankBand}` : null,
    ]
      .filter(Boolean)
      .join('  |  '),
  );
  const domain = escapeXml(college.officialWebsite ? new URL(college.officialWebsite).hostname : 'Official Portal');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="200" viewBox="0 0 800 200" role="img" aria-label="${title} Summary Card">
  <rect width="800" height="200" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="0" y="0" width="800" height="8" rx="4" fill="#1d4ed8"/>
  <rect x="28" y="28" width="290" height="28" rx="14" fill="#dcfce7"/>
  <text x="42" y="47" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#15803d">${badgeText}</text>
  <text x="28" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="25" font-weight="800" fill="#0f172a">${title}</text>
  <text x="28" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="500" fill="#475569">${subtitle}</text>
  <text x="28" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${courses}</text>
  <text x="28" y="178" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#1d4ed8">Official Source: ${domain}</text>
</svg>`;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
};
