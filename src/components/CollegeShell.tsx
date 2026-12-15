import Link from 'next/link';
import type { CollegeRecord } from '@/lib/data/types';
import { isFlagshipCollege } from '@/lib/data/colleges';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { Breadcrumbs } from './Breadcrumbs';
import { CollegeActions } from './CollegeActions';

interface Props {
  college: CollegeRecord;
  activeTab: 'overview' | 'fees' | 'cutoff' | 'placements' | 'courses';
  h1: string;
  subtitle: string;
  children: React.ReactNode;
}

export function CollegeShell({ college, activeTab, h1, subtitle, children }: Props) {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const focusName = college.shortName || college.name;
  const isFlagship = isFlagshipCollege(college.slug);
  const naac = college.accreditations.find((a) => a.body === 'NAAC');
  const nirf = college.rankings.find((r) => r.framework === 'NIRF');
  const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
    ...(activeTab !== 'overview'
      ? [
          {
            name: activeTab.charAt(0).toUpperCase() + activeTab.slice(1),
            url: buildCanonical(`/colleges/${college.slug}/${activeTab}/`),
          },
        ]
      : []),
  ];

  const tabs: Array<{ key: Props['activeTab']; label: string; href: string }> = [
    { key: 'overview', label: 'Overview', href: `/colleges/${college.slug}/` },
    ...(isFlagship
      ? [
          { key: 'courses' as const, label: 'Courses', href: `/colleges/${college.slug}/courses/` },
          { key: 'fees' as const, label: 'Fees', href: `/colleges/${college.slug}/fees/` },
          { key: 'cutoff' as const, label: 'Cutoff', href: `/colleges/${college.slug}/cutoff/` },
          { key: 'placements' as const, label: 'Placements', href: `/colleges/${college.slug}/placements/` },
        ]
      : []),
  ];

  const monogram = focusName
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'OC';

  return (
    <div className="space-y-6">
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span
            className={`rounded-full bg-[#eef0f3] px-3 py-1 ${
              isGovt ? 'text-[#05b169]' : 'text-[#0a0b0d]'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded-full bg-[#f7f7f7] px-3 py-1 text-[#5b616e]">
            {college.institutionType}
          </span>
          {naac && (
            <span className="rounded-full bg-[#f7f7f7] px-3 py-1 text-[#05b169]">
              NAAC {naac.gradeOrStatus}
            </span>
          )}
          {nirf && (
            <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-1 text-[#0052ff]">
              NIRF {nirf.year} {nirf.category} {nirf.rank ? `#${nirf.rank}` : `(${nirf.rankBand})`}
            </span>
          )}
          <span className="rounded-full bg-[#f7f7f7] px-3 py-1 text-[#7c828a]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="num-mono hidden h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0a0b0d] text-xs font-semibold text-white sm:inline-grid"
          >
            {monogram}
          </span>
          <div>
            <h1 className="text-2xl font-normal tracking-[-0.02em] text-[#0a0b0d] sm:text-4xl">
              {h1}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#5b616e] sm:text-base">{subtitle}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <CollegeActions slug={college.slug} name={focusName} />

          {college.officialWebsite && (
            <a
              href={college.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0052ff] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#003ecc]"
            >
              Visit Official Website ({new URL(college.officialWebsite).hostname}) &rarr;
            </a>
          )}
        </div>

        {tabs.length > 1 && (
          <nav aria-label="College sections" className="mt-6 flex flex-wrap gap-2 border-t border-[#eef0f3] pt-4">
            {tabs.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTab === t.key
                    ? 'bg-[#0a0b0d] text-white'
                    : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                }`}
              >
                {t.label}
              </Link>
            ))}
          </nav>
        )}
      </section>

      {children}
    </div>
  );
}
