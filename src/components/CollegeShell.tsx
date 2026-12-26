import Link from 'next/link';
import type { CollegeRecord } from '@/lib/data/types';
import { getCollegeLogoUrl, isFlagshipCollege } from '@/lib/data/colleges';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { Breadcrumbs } from './Breadcrumbs';
import { CollegeActions } from './CollegeActions';
import { CollegeLogo } from './CollegeLogo';
import { AwardIcon, ExternalLinkIcon, MapPinIcon, ShieldCheckIcon } from './Icons';

interface Props {
  college: CollegeRecord;
  activeTab: 'overview' | 'fees' | 'cutoff' | 'placements' | 'courses';
  h1: string;
  subtitle: string;
  logoUrl?: string | null;
  children: React.ReactNode;
}

export async function CollegeShell({ college, activeTab, h1, subtitle, logoUrl, children }: Props) {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const focusName = college.shortName || college.name;
  const isFlagship = isFlagshipCollege(college.slug);
  const resolvedLogoUrl = logoUrl !== undefined ? logoUrl : await getCollegeLogoUrl(college.slug);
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

  return (
    <div className="space-y-4 sm:space-y-6">
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-4 sm:p-6 lg:p-8">
        <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span
            className={`rounded px-2.5 py-1 ${
              isGovt ? 'bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f1f5f9] text-[#1e293b]'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded bg-[#f1f5f9] px-2.5 py-1 text-[#475569]">
            {college.institutionType}
          </span>
          {naac && (
            <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
              <AwardIcon className="h-3.5 w-3.5" />
              <span>NAAC {naac.gradeOrStatus}</span>
            </span>
          )}
          {nirf && (
            <span className="num-mono rounded bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
              NIRF {nirf.year} {nirf.category} {nirf.rank ? `#${nirf.rank}` : `(${nirf.rankBand})`}
            </span>
          )}
          <span className="num-mono inline-flex items-center gap-1 rounded bg-[#f8fafc] px-2.5 py-1 text-[#475569]">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-[#15803d]" />
            <span>Session {academicSession} · Updated {lastUpdatedDisplay}</span>
          </span>
        </div>

        <div className="flex items-start gap-4">
          <CollegeLogo
            name={college.name}
            shortName={focusName}
            logoUrl={resolvedLogoUrl}
            ownership={college.ownership}
            size="lg"
            priority
          />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold tracking-[-0.5px] text-[#0f172a] sm:text-[30px] sm:leading-[1.2]">
              {h1}
            </h1>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
              <MapPinIcon className="h-3.5 w-3.5 text-[#94a3b8]" />
              <span>{college.cityName}, Odisha</span>
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-[15px]">{subtitle}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 sm:mt-6 sm:gap-3">
          <CollegeActions slug={college.slug} name={focusName} />

          {college.officialWebsite && (
            <a
              href={college.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit official website of ${focusName}`}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412] sm:min-h-0"
            >
              <span>Visit</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {tabs.length > 1 && (
          <nav aria-label="College sections" data-hscroll="true" className="chip-scroll mt-5 border-t border-[#f1f5f9] pt-3.5 sm:mt-6 sm:flex-wrap sm:pt-4">
            {tabs.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:py-1.5 ${
                  activeTab === t.key
                    ? 'bg-[#c2410c] text-white shadow-xs'
                    : 'border border-[#e2e8f0] bg-[#f8fafc] text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]'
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
