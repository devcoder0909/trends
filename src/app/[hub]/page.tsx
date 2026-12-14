import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompactColleges, getPublishedColleges } from '@/lib/data/colleges';
import { getHubBySlug, HUB_DEFINITIONS } from '@/lib/seo/hubs';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildDirectoryItemListSchema, buildFaqSchema, type FaqItem } from '@/lib/schema/jsonld';
import { SITE_URL } from '@/lib/seo/meta';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectoryClient } from '@/components/DirectoryClient';

export const dynamicParams = false;

export async function generateStaticParams() {
  return HUB_DEFINITIONS.map((hub) => ({ hub: hub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string }>;
}): Promise<Metadata> {
  const { hub: hubSlug } = await params;
  const hub = getHubBySlug(hubSlug);
  if (!hub) return {};

  const { currentYear, academicSession } = getSeoYear();

  const titleCandidates =
    hub.kind === 'city'
      ? [
          `${hub.h1Prefix} ${currentYear} - Govt & Private`,
          `Best ${hub.shortLabel} ${currentYear} - Fees & Cutoffs`,
        ]
      : [
          `${hub.h1Prefix} ${currentYear} - Govt & Private`,
          `Top ${hub.shortLabel} Odisha ${currentYear} - Govt & Private`,
          `Top ${hub.shortLabel} Odisha ${currentYear}`,
        ];

  return buildNextMetadata({
    titleCandidates,
    description: `Explore top government and private ${hub.descriptionTopic} for ${academicSession}. Compare NIRF rankings, total fees, placements, and entrance exams.`,
    pathname: `/${hub.slug}/`,
  });
}

export default async function HubDirectoryPage({
  params,
}: {
  params: Promise<{ hub: string }>;
}) {
  const { hub: hubSlug } = await params;
  const hub = getHubBySlug(hubSlug);
  if (!hub) notFound();

  const [allRecords, allCompact] = await Promise.all([getPublishedColleges(), getCompactColleges()]);
  const matchingRecords = allRecords.filter(hub.filterFn);
  const matchingSlugs = new Set(matchingRecords.map((r) => r.slug));
  const matchingCompact = allCompact.filter((c) => matchingSlugs.has(c.slug));

  const govtCount = matchingCompact.filter((c) => c.ownership === 'Government' || c.ownership === 'Government-Aided').length;
  const pvtCount = matchingCompact.filter((c) => c.ownership === 'Private').length;

  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical(`/${hub.slug}/`);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: hub.label, url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `How many verified ${hub.shortLabel.toLowerCase()} are listed for ${academicSession}?`,
      answer: `This directory covers ${matchingCompact.length} verified ${hub.descriptionTopic}, including ${govtCount} Government/Public institutions and ${pvtCount} Private or Deemed institutions.`,
    },
    {
      question: `Which entrance exams apply to ${hub.label.toLowerCase()} in ${currentYear}?`,
      answer: `Admissions typically consider ${hub.defaultExams.join(', ')} depending on institution ownership and degree program. Confirm official counseling schedules on JoSAA, OJEE, MCC, or SAMS Odisha.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildDirectoryItemListSchema(`${hub.h1Prefix} ${currentYear}`, canonical, matchingRecords, SITE_URL),
    buildFaqSchema(faqs),
  ];

  const relatedHubs = hub.relatedHubSlugs
    .map((slug) => getHubBySlug(slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const lockedCity =
    hub.kind === 'city'
      ? hub.slug.replace('colleges-', '').replace(/^[a-z]/, (c) => c.toUpperCase())
      : undefined;

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            {matchingCompact.length} Verified Colleges
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-slate-700">
            Govt: {govtCount} · Private/Deemed: {pvtCount}
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {hub.h1Prefix} {currentYear} - Govt &amp; Private
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
          Compare verified {hub.descriptionTopic} for {academicSession}. Review NIRF rankings, NAAC grades,
          accepted entrance exams ({hub.defaultExams.join(', ')}), and official institutional websites.
        </p>
      </section>

      <section aria-label="Structured comparison table" className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="p-3">College</th>
              <th className="p-3">City</th>
              <th className="p-3">Ownership</th>
              <th className="p-3">NIRF / NAAC</th>
              <th className="p-3">Entrance Exams</th>
              <th className="p-3">Official Domain</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {matchingCompact.map((c) => (
              <tr key={c.slug} className="hover:bg-slate-50">
                <td className="p-3 font-semibold text-slate-900">
                  <Link href={`/colleges/${c.slug}/`} className="text-blue-700 hover:underline">
                    {c.shortName}
                  </Link>
                </td>
                <td className="p-3 text-slate-700">{c.cityName}</td>
                <td className="p-3 text-slate-700">{c.ownership}</td>
                <td className="p-3 text-slate-700">
                  {[c.nirfSummary, c.naacGrade ? `NAAC ${c.naacGrade}` : null].filter(Boolean).join(' · ') || '—'}
                </td>
                <td className="p-3 text-slate-700">{c.exams.slice(0, 3).join(', ') || '—'}</td>
                <td className="p-3">
                  {c.officialWebsite ? (
                    <a
                      href={c.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      {new URL(c.officialWebsite).hostname}
                    </a>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <DirectoryClient
        colleges={matchingCompact}
        lockCity={lockedCity}
        heading={`Filter ${hub.label}`}
      />

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedHubs.length > 0 && (
        <section aria-label="Related Odisha directories">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Explore Related Odisha Directories</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {relatedHubs.map((rh) => (
              <Link
                key={rh.slug}
                href={`/${rh.slug}/`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:border-blue-400"
              >
                <span>{rh.label}</span>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
