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

  const conciseNirf = nirf
    ? `NIRF ${nirf.year} ${nirf.rank ? `#${nirf.rank}` : `(${nirf.rankBand})`}`
    : null;

  return (
    <div className="space-y-3 sm:space-y-4">
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-3.5 sm:p-5">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
            <CollegeLogo
              name={college.name}
              shortName={focusName}
              logoUrl={resolvedLogoUrl}
              ownership={college.ownership}
              size="lg"
              priority
              className="mt-0.5"
            />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span
                  className={`rounded-full px-2.5 py-0.5 ${
                    isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f8f4f0] text-[#2f2a26]'
                  }`}
                >
                  {college.ownership}
                </span>
                {naac && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                    <AwardIcon className="h-3 w-3" />
                    <span>NAAC {naac.gradeOrStatus}</span>
                  </span>
                )}
                {conciseNirf && (
                  <span className="num-mono rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
                    {conciseNirf}
                  </span>
                )}
                <span className="num-mono inline-flex items-center gap-1 rounded-full border border-[#efeae3] bg-[#fffefb] px-2.5 py-0.5 text-[#605d52]">
                  <ShieldCheckIcon className="h-3 w-3 text-[#15803d]" />
                  <span>{academicSession} · Updated {lastUpdatedDisplay}</span>
                </span>
              </div>

              <h1 className="text-lg font-semibold leading-snug tracking-[-0.35px] text-[#201515] sm:text-[26px] sm:leading-[1.2]">
                {h1}
              </h1>

              <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#605d52]">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#939084]" />
                <span>{college.cityName}, Odisha</span>
                <span className="text-[#c5c0b1]">·</span>
                <span>{college.institutionType}</span>
              </p>

              <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#605d52] sm:text-sm">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-row lg:pt-0.5">
            <CollegeActions slug={college.slug} name={focusName} />

            {college.officialWebsite && (
              <a
                href={college.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit official website of ${focusName}`}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ff4f00] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#d94300] sm:min-h-9 sm:flex-initial"
              >
                <span>Visit</span>
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {tabs.length > 1 && (
          <nav
            aria-label="College sections"
            data-hscroll="true"
            className="chip-scroll mt-3.5 border-t border-[#efeae3] pt-3 sm:flex-wrap"
          >
            {tabs.map((t) => (
              <Link
                prefetch={false}
                key={t.key}
                href={t.href}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full px-3.5 text-xs font-semibold transition sm:min-h-[34px] ${
                  activeTab === t.key
                    ? 'bg-[#201515] text-white'
                    : 'border border-[#e5dfd5] bg-[#f8f4f0] text-[#201515] hover:border-[#ff4f00] hover:bg-[#fff3ee] hover:text-[#c2410c]'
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
