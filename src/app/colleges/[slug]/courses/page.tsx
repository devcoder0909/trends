import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  FLAGSHIP_SLUGS,
  getCollegeBySlug,
  getMasterCollegeBySlug,
  type MasterOfferedCourse,
} from '@/lib/data/colleges';
import type { CollegeCourseOffering } from '@/lib/data/types';
import { getCollegeSubPageMetadata } from '@/lib/seo/college-meta';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';

export const dynamicParams = false;

interface MatchedCourseRow {
  key: string;
  title: string;
  subtitle: string | null;
  stream: string;
  duration: string;
  intake: string;
  totalFee: string;
  exams: string;
  eligibility: string;
}

function normalizeCourseKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function buildMatchedCourseRows(
  collegeCourses: CollegeCourseOffering[],
  masterCourses: MasterOfferedCourse[],
  fallbackExams: string[],
  admissionChannel: string | null | undefined,
): MatchedCourseRow[] {
  const usedMaster = new Set<number>();
  const matchedIndices = new Array<number>(collegeCourses.length).fill(-1);

  collegeCourses.forEach((cr, ci) => {
    const crNameNorm = normalizeCourseKey(cr.courseName);
    const crDegNorm = normalizeCourseKey(cr.degree);
    const idx = masterCourses.findIndex(
      (mc, mi) =>
        !usedMaster.has(mi) &&
        (normalizeCourseKey(mc.course) === crNameNorm ||
          normalizeCourseKey(mc.course) === crDegNorm ||
          Boolean(mc.totalFeesInr && cr.totalFeeInr.notes?.includes(mc.totalFeesInr))),
    );
    if (idx !== -1) {
      usedMaster.add(idx);
      matchedIndices[ci] = idx;
    }
  });

  collegeCourses.forEach((cr, ci) => {
    if (matchedIndices[ci] !== -1) return;
    if (cr.courseSlug !== 'bsc') return;
    const idx = masterCourses.findIndex((mc, mi) => {
      if (usedMaster.has(mi)) return false;
      const mcNorm = normalizeCourseKey(mc.course);
      return mcNorm.startsWith('bsc') && !mcNorm.includes('nursing') && !mcNorm.includes('agri');
    });
    if (idx !== -1) {
      usedMaster.add(idx);
      matchedIndices[ci] = idx;
    }
  });

  const rows: MatchedCourseRow[] = collegeCourses.map((cr, ci) => {
    const mc = matchedIndices[ci] !== -1 ? masterCourses[matchedIndices[ci]] : null;
    const title = mc ? mc.course : cr.courseName;
    const subtitle =
      mc && normalizeCourseKey(mc.course) !== normalizeCourseKey(cr.courseName) ? cr.courseName : null;
    const duration =
      mc?.duration && mc.duration !== 'Verify on official portal'
        ? mc.duration
        : cr.durationYears
          ? `${cr.durationYears} yrs`
          : 'Verify on official portal';
    const totalFee = mc
      ? mc.totalFeesInr ?? 'Verify on official portal'
      : cr.totalFeeInr.value && cr.totalFeeInr.value > 0
        ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}`
        : cr.annualFeeInr.value && cr.annualFeeInr.value > 0
          ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}/yr`
          : 'Verify on official portal';

    return {
      key: `${cr.courseSlug}-${ci}`,
      title,
      subtitle,
      stream: cr.stream,
      duration,
      intake: cr.intake.value !== null ? `${cr.intake.value} seats` : 'Not yet verified',
      totalFee,
      exams: cr.admissionExams.join(', ') || fallbackExams.join(', ') || 'Merit',
      eligibility: cr.eligibility.value ?? 'Verify on official website',
    };
  });

  masterCourses.forEach((mc, mi) => {
    if (usedMaster.has(mi)) return;
    rows.push({
      key: `master-${mi}-${normalizeCourseKey(mc.course)}`,
      title: mc.course,
      subtitle: null,
      stream: 'Verified Offering',
      duration: mc.duration || 'Verify on official portal',
      intake: 'Verify on official portal',
      totalFee: mc.totalFeesInr ?? 'Verify on official portal',
      exams: fallbackExams.join(', ') || 'Official counseling',
      eligibility: admissionChannel
        ? `Admission via ${admissionChannel}; confirm qualifying criteria on official portal.`
        : 'Verify on official website',
    });
  });

  return rows;
}

export async function generateStaticParams() {
  return Array.from(FLAGSHIP_SLUGS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'courses');
}

export default async function CollegeCoursesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, master] = await Promise.all([getCollegeBySlug(slug), getMasterCollegeBySlug(slug)]);
  if (!college) notFound();

  const { academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const canonical = buildCanonical(`/colleges/${college.slug}/courses/`);
  const courseRows = buildMatchedCourseRows(
    college.courses,
    master?.offeredCourses ?? [],
    master?.entranceExams ?? college.admission.acceptedExams.value ?? [],
    master?.admissionChannel,
  );

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Courses', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="courses"
      h1={`${focusName} Courses ${academicSession} - Degrees, Eligibility & Intake`}
      subtitle={`Complete list of verified degree programs, duration, entrance exams, and eligibility at ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      {(master?.admissionChannel || master?.seatIntakeSnapshot) && (
        <section
          aria-label="Admission channel and seat intake summary"
          className="card-editorial grid grid-cols-1 gap-4 bg-[#f7f7f7] p-5 sm:grid-cols-2"
        >
          {master.admissionChannel && (
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#0052ff]">
                Admission Channel
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0a0b0d]">{master.admissionChannel}</div>
            </div>
          )}
          {master.seatIntakeSnapshot && (
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">
                Seat Intake Snapshot
              </div>
              <div className="num-mono mt-1 text-sm font-medium text-[#0a0b0d]">{master.seatIntakeSnapshot}</div>
            </div>
          )}
        </section>
      )}

      <section className="card-editorial overflow-x-auto overflow-hidden">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#f7f7f7] text-xs font-medium uppercase tracking-wide text-[#5b616e]">
            <tr className="border-b border-[#dee1e6]">
              <th className="p-3.5">Course Name</th>
              <th className="p-3.5">Stream</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Verified Intake</th>
              <th className="p-3.5">Verified Total Fees</th>
              <th className="p-3.5">Entrance Exams</th>
              <th className="p-3.5">Eligibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dee1e6]">
            {courseRows.map((row) => (
              <tr key={row.key} className="hover:bg-[#f7f7f7]">
                <td className="p-3.5 font-semibold text-[#0a0b0d]">
                  <div>{row.title}</div>
                  {row.subtitle && <div className="text-xs font-normal text-[#5b616e]">{row.subtitle}</div>}
                </td>
                <td className="p-3.5 text-[#5b616e]">{row.stream}</td>
                <td className="num-mono p-3.5 text-[#5b616e]">{row.duration}</td>
                <td className="num-mono p-3.5 text-[#5b616e]">{row.intake}</td>
                <td className="num-mono p-3.5 font-medium text-[#0a0b0d]">{row.totalFee}</td>
                <td className="p-3.5 text-[#5b616e]">{row.exams}</td>
                <td className="p-3.5 text-[#5b616e]">{row.eligibility}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-medium">
        <Link href={`/colleges/${college.slug}/fees/`} className="rounded-full bg-[#eef0f3] px-4 py-2 text-[#0052ff] hover:bg-[#dee1e6]">
          View {focusName} Fees &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/cutoff/`} className="rounded-full bg-[#eef0f3] px-4 py-2 text-[#0052ff] hover:bg-[#dee1e6]">
          View {focusName} Cutoffs &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
