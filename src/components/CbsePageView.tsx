import Link from 'next/link';
import type { UnifiedCbsePage } from '@/lib/seo/cbse';
import type { UnifiedFlatPage } from '@/lib/seo/pillars';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
} from '@/lib/schema/jsonld';
import { getBoardPillarRichContent } from '@/lib/seo/board-content';
import { JsonLd } from './JsonLd';
import { Breadcrumbs } from './Breadcrumbs';
import { BoardSeoSections } from './BoardSeoSections';
import { CbsePercentageCalculator } from './CbsePercentageCalculator';

interface CbsePageViewProps {
  page: UnifiedCbsePage;
  allCbsePages: UnifiedCbsePage[];
  unifiedDirectoryPages: UnifiedFlatPage[];
}

export function CbsePageView({ page, allCbsePages, unifiedDirectoryPages }: CbsePageViewProps) {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);
  const rich = getBoardPillarRichContent(page.slug, { currentYear, academicSession });

  const cbseByPath = new Map(allCbsePages.map((p) => [`/${p.slug}/`, p]));
  const dirByPath = new Map(unifiedDirectoryPages.map((p) => [`/${p.slug}/`, p]));

  const parentCrumb =
    page.slug === 'cbse-class-10' || page.slug === 'cbse-class-12'
      ? null
      : page.classLevel === 'Class 10' || page.slug === 'courses-after-10th'
        ? { name: 'CBSE Class 10', url: buildCanonical('/cbse-class-10/') }
        : { name: 'CBSE Class 12', url: buildCanonical('/cbse-class-12/') };

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CBSE Board (10th & 12th)', url: buildCanonical('/cbse-board/') },
    ...(parentCrumb ? [parentCrumb] : []),
    { name: page.label, url: canonical },
  ];

  const faqs = rich.faqs;

  const cbseByPathList = page.spokeLinks
    .map((p) => cbseByPath.get(p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.slug !== page.slug);

  const funnelCards = page.internalCollegeFunnels.map((urlPath) => {
    const cbseTarget = cbseByPath.get(urlPath);
    if (cbseTarget) {
      return { href: urlPath, title: cbseTarget.label, meta: cbseTarget.badgeLabel };
    }
    const dirTarget = dirByPath.get(urlPath);
    if (dirTarget) {
      return { href: urlPath, title: dirTarget.label, meta: dirTarget.badgeLabel };
    }
    return {
      href: urlPath,
      title: urlPath.replace(/^\/|\/$/g, '').replace(/-/g, ' '),
      meta: 'Odisha Admission Hub',
    };
  });

  const listItems = [
    ...cbseByPathList.map((sp) => ({ name: sp.label, url: buildCanonical(`/${sp.slug}/`) })),
    ...funnelCards.map((fc) => ({ name: fc.title, url: buildCanonical(fc.href) })),
  ];

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [page.primaryKeyword, ...page.secondaryKeywords],
      aboutName: page.label,
    }),
  ];

  if (listItems.length > 0) {
    schemas.push(buildSimpleItemListSchema(`${page.label} Guides & Admission Pathways`, canonical, listItems));
  }

  const class10Subjects = allCbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const class12Subjects = allCbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');
  const spokeCards = cbseByPathList;

  const isSciencePractical =
    page.slug.includes('physics') ||
    page.slug.includes('chemistry') ||
    page.slug.includes('biology') ||
    page.slug.includes('computer-science');

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            {page.badgeLabel}
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            {page.classLevel}
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {page.h1}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{page.description}</p>

        {page.subjectCodes.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-700">Official CBSE Subject Codes:</span>
            {page.subjectCodes.map((code) => (
              <span
                key={code}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-semibold text-slate-800"
              >
                Code {code}
              </span>
            ))}
          </div>
        )}
      </section>

      <BoardSeoSections
        rich={rich}
        topicKeywords={[page.primaryKeyword, ...page.secondaryKeywords]}
        childrenAfterOverview={
          <>
            {page.isCalculator && <CbsePercentageCalculator />}

            {(page.keySubjects.length > 0 || page.keyStreams.length > 0) && (
              <section aria-label="Core CBSE subjects and streams" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <h2 className="mb-3 text-lg font-bold text-slate-900">
                  {page.keySubjects.length > 0 ? 'Core CBSE Class 10 Subjects Covered' : 'CBSE Class 12 Academic Streams'}
                </h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {[...page.keySubjects, ...page.keyStreams].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        }
      />

      <section aria-label="Official CBSE framework and sources" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Official CBSE Academic &amp; Exam Portals</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {page.officialSources.map((src) => (
              <li key={src} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-0">
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-blue-700 underline hover:text-blue-900"
                >
                  {src}
                </a>
                <span className="shrink-0 text-xs text-slate-500">Official</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Assessment Pattern &amp; Passing Norms</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {page.kind === 'cbse-subject' ? (
              <>
                <li>
                  Standard Evaluation Split:{' '}
                  <strong>{isSciencePractical ? '70 Marks Theory + 30 Marks Practical' : '80 Marks Theory + 20 Marks Internal Assessment'}</strong>.
                </li>
                <li>Passing Criteria: 33% aggregate/subject minimum as per CBSE Board norms (Class 12 requires separate pass in Theory &amp; Practical).</li>
                <li>Core Textbooks: Follow official NCERT textbooks alongside cbseacademic.nic.in Sample Question Papers (SQP).</li>
              </>
            ) : (
              <>
                <li>Board Exam Timings: Typically 10:30 AM – 1:30 PM IST (refer to final cbse.gov.in date sheet PDF).</li>
                <li>Passing Standard: Minimum 33% marks required across subjects under CBSE examination bye-laws.</li>
                <li>Digilocker / Results Portal: Digital marksheets and migration certificates are issued via CBSE Results &amp; DigiLocker.</li>
              </>
            )}
          </ul>
        </div>
      </section>

      {funnelCards.length > 0 && (
        <section
          id="admission-pathways"
          aria-label="College admission and career pathways in Odisha"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-xs scroll-mt-20"
        >
          <h2 className="mb-1 text-lg font-bold text-slate-900">
            Next Step: Admissions &amp; Top Colleges in Odisha ({currentYear})
          </h2>
          <p className="mb-4 text-sm text-slate-600">
            Explore verified degree directories, SAMS +3 cutoffs, and entrance exam hubs matched to {page.label}.
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {funnelCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs hover:border-emerald-400 hover:text-blue-700"
              >
                <div>
                  <div>{card.title}</div>
                  <div className="text-xs font-normal text-slate-500">{card.meta}</div>
                </div>
                <span className="text-blue-700">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {spokeCards.length > 0 && (
        <section aria-label="Related CBSE subject and preparation resources">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Related CBSE Guides &amp; Subject Pages</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {spokeCards.map((sp) => (
              <Link
                key={sp.slug}
                href={`/${sp.slug}/`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-2xs hover:border-blue-400"
              >
                <span>{sp.label}</span>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(page.slug === 'cbse-class-10' || page.slug === 'cbse-class-10-syllabus') && (
        <section aria-label="Class 10 Subject Directories">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Class 10 Subject-Wise Syllabus &amp; SQP Pages</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4">
            {class10Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 hover:border-blue-400 hover:text-blue-700"
              >
                <div>{sub.label}</div>
                <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(page.slug === 'cbse-class-12' || page.slug === 'cbse-class-12-syllabus') && (
        <section aria-label="Class 12 Subject Directories">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Class 12 Subject-Wise Syllabus &amp; SQP Pages</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {class12Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 hover:border-blue-400 hover:text-blue-700"
              >
                <div>{sub.label}</div>
                <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-20">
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
    </div>
  );
}
