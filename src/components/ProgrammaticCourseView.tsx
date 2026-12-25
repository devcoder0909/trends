import React from 'react';
import Link from 'next/link';
import type { ComputedCourseNavItem } from '@/lib/data/course-nav';
import type { CourseTabDefinition, EnrichedRankingCollege } from '@/lib/data/course-rankings';
import type { ProgrammaticCourseRouteData } from '@/lib/seo/programmatic-taxonomy';
import { getPresetForSlug } from '@/lib/data/stream-taxonomy';
import { slimRankingPayloadForPage } from '@/lib/data/course-rankings';
import { buildCanonical, SITE_NAME } from '@/lib/seo/meta';
import { resolveCategorySeoArticle } from '@/lib/seo/category-articles';
import { buildCategoryQuickFactsRows } from '@/lib/data/quick-facts';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { CategorySeoArticle } from './CategorySeoArticle';
import { CollegeDirectory } from './CollegeDirectory';
import { QuickFactsTable } from './QuickFactsTable';
import { JsonLd } from './JsonLd';
import { ArrowRightIcon, BookOpenIcon, GraduationCapIcon, MapPinIcon } from './Icons';

interface ProgrammaticCourseViewProps {
  data: ProgrammaticCourseRouteData;
  navItems: ComputedCourseNavItem[];
  allColleges: EnrichedRankingCollege[];
  courseRankings: Record<string, CourseTabDefinition>;
}

export function ProgrammaticCourseView({
  data,
  navItems,
  allColleges,
  courseRankings,
}: ProgrammaticCourseViewProps) {
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical(data.pathname);
  const govtCount = data.matchingColleges.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = data.matchingColleges.length - govtCount;

  const scopeLabel = data.cityName ? `${data.cityName}, Odisha` : 'Odisha';
  const cleanCourse = data.def.titleLabel;

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: buildCanonical('/colleges/') },
    ...(data.cityName
      ? [
          { name: `${cleanCourse} in Odisha`, url: buildCanonical(`/${data.def.key}/`) },
          { name: data.cityName, url: canonical },
        ]
      : [{ name: `${cleanCourse} in Odisha`, url: canonical }]),
  ];

  const observedExams = Array.from(new Set(data.matchingColleges.flatMap((c) => c.exams))).slice(0, 5);
  const faqs: FaqItem[] = [
    {
      question: `How many verified ${cleanCourse} colleges are in ${scopeLabel}?`,
      answer: `This directory lists ${data.matchingColleges.length} verified ${cleanCourse} institutions in ${scopeLabel} (${govtCount} Government/Government-Aided and ${pvtCount} Private/Deemed).`,
    },
    ...(data.courseMeta?.typicalEligibility
      ? [
          {
            question: `What is the typical eligibility for ${cleanCourse} admissions (${academicSession})?`,
            answer: data.courseMeta.typicalEligibility,
          },
        ]
      : [
          {
            question: `What is the admission process for ${cleanCourse} in ${scopeLabel} (${academicSession})?`,
            answer: `Admissions across ${scopeLabel} ${cleanCourse} colleges follow statutory entrance exams and centralized state/institutional merit counselling (${observedExams.join(', ') || 'OJEE / SAMS Odisha'}).`,
          },
        ]),
    {
      question: `Which entrance exams are accepted for ${cleanCourse} in ${scopeLabel}?`,
      answer: `Accepted pathways include ${(data.courseMeta?.commonEntranceExams?.length ? data.courseMeta.commonEntranceExams : observedExams).join(', ') || 'institutional and state counselling'} depending on institutional category.`,
    },
  ];

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      data.h1,
      canonical,
      data.matchingColleges.slice(0, 30).map((c) => ({
        name: c.name,
        url: buildCanonical(`/colleges/${c.slug}/`),
      })),
    ),
    ...(data.courseMeta
      ? [
          buildCourseSchema(
            {
              slug: data.def.key,
              name: data.courseMeta.name,
              shortName: data.courseMeta.shortName,
              level: data.courseMeta.level === 'Postgraduate' ? 'Postgraduate' : 'Undergraduate',
              stream: data.courseMeta.stream,
              categorySlug: data.def.key,
              typicalDurationYears: data.courseMeta.typicalDurationYears ?? 3,
              overview: data.courseMeta.overview,
              typicalEligibility: data.courseMeta.typicalEligibility,
              commonEntranceExams: data.courseMeta.commonEntranceExams,
              careerPathways: data.courseMeta.careerPathways,
              published: true,
              lastUpdated: lastUpdatedDisplay,
            },
            canonical,
          ),
        ]
      : []),
    ...(faqs.length >= 2 ? [buildFaqSchema(faqs)] : []),
  ];

  const preset = getPresetForSlug(data.def.key, data.cityName ?? undefined);
  const scopedPayload = slimRankingPayloadForPage(allColleges, courseRankings, preset);
  const quickFactRows = buildCategoryQuickFactsRows(data.matchingColleges, courseRankings, {
    slugOrKey: data.def.key,
    defaultExams: data.courseMeta?.commonEntranceExams ?? observedExams,
  });

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />

      <CollegeDirectory
        colleges={scopedPayload.colleges}
        courseRankings={scopedPayload.courseRankings}
        totalDirectoryCount={scopedPayload.totalDirectoryCount}
        initialFilters={preset}
        initialH1={data.h1}
        initialSubtitle={data.introParagraph}
        initialExtendedSeoText={data.courseMeta?.overview}
        articleSlot={
          <CategorySeoArticle
            article={resolveCategorySeoArticle(data.def.key, data.cityName)}
          />
        }
        quickFactsSlot={<QuickFactsTable sessionLabel={academicSession} rows={quickFactRows} />}
        breadcrumbs={breadcrumbs.map((b) => ({ name: b.name, href: new URL(b.url).pathname }))}
        lockCity={data.cityName ?? undefined}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      {data.courseMeta && (
        <section aria-label={`${cleanCourse} program overview`} className="card-editorial p-5">
          <h2 className="mb-3 text-base font-semibold text-[#0f172a]">
            {cleanCourse} Eligibility, Exams &amp; Career Pathways ({academicSession})
          </h2>
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#64748b]">
                <GraduationCapIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                <span>Degree Level &amp; Duration</span>
              </div>
              <div className="num-mono mt-1 font-semibold text-[#0f172a]">
                {data.courseMeta.level}
                {data.courseMeta.typicalDurationYears ? ` · ${data.courseMeta.typicalDurationYears} Years` : ''}
              </div>
            </div>
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#64748b]">
                <BookOpenIcon className="h-3.5 w-3.5 text-[#ff5522]" />
                <span>Accepted Entrance Exams</span>
              </div>
              <div className="mt-1 font-semibold text-[#0f172a]">
                {data.courseMeta.commonEntranceExams.join(', ')}
              </div>
            </div>
            <div className="rounded-lg bg-[#f8fafc] p-3.5">
              <div className="font-semibold text-[#64748b]">Career Pathways</div>
              <div className="mt-1 font-medium text-[#0f172a]">
                {data.courseMeta.careerPathways.slice(0, 3).join(', ')}
              </div>
            </div>
          </div>
        </section>
      )}

      {data.availableCities.length > 0 && (
        <section aria-label={`Browse ${cleanCourse} colleges by city`} className="card-editorial p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#0f172a]">
              <MapPinIcon className="h-4 w-4 text-[#ff5522]" />
              <span>Browse {cleanCourse} Colleges by Odisha City</span>
            </h2>
            {data.cityName && (
              <Link
                href={`/${data.def.key}/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff5522] hover:underline"
              >
                <span>All Odisha {cleanCourse}</span>
                <ArrowRightIcon className="h-3 w-3" />
              </Link>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {data.availableCities.map((c) => {
              const isCurrent = data.citySlug === c.citySlug;
              return (
                <Link
                  key={c.citySlug}
                  href={c.href}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                    isCurrent
                      ? 'bg-[#0f172a] text-white'
                      : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:text-[#ff5522]'
                  }`}
                >
                  <span>{c.cityName}</span>
                  <span className={`num-mono text-[10px] ${isCurrent ? 'text-white/80' : 'text-[#64748b]'}`}>
                    {c.count}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {navItems.length > 0 && (
        <nav aria-label="Related course and stream directories" className="card-editorial p-4">
          <div className="mb-2 text-xs font-semibold text-[#64748b]">Related Stream &amp; Course Directories</div>
          <ul className="flex flex-wrap gap-2 text-xs">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-3 font-semibold transition ${
                    item.isActive
                      ? 'bg-[#ff5522] text-white'
                      : 'border border-[#e2e8f0] bg-[#f8fafc] text-[#1e293b] hover:border-[#ffcab8] hover:text-[#ff5522]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {faqs.length > 0 && (
        <section aria-label="Course Frequently Asked Questions" className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0f172a] sm:text-xl">
            {cleanCourse} Admissions FAQs ({currentYear})
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="card-editorial p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="text-xs text-[#64748b]">
        Updated {lastUpdatedDisplay} · Verified by <strong className="text-[#0f172a]">{SITE_NAME} Editorial Desk</strong> ·{' '}
        <Link href="/colleges/odisha/" className="font-semibold text-[#ff5522] hover:underline">
          All Odisha Colleges Directory
        </Link>
      </div>
    </div>
  );
}
