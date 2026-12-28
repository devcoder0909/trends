import type { CollegeRecord } from '../data/types';
import type { MasterCollegeRecord } from '../data/colleges';
import { getSeoYear } from './year';
import { buildNextMetadata } from './meta';
import { shouldNoindexForRecovery } from './recovery-pruning';
import { collegeSubPageHasData } from './seo-core';

export function formatShortNameWithCity(college: CollegeRecord): string {
  const short = (college.shortName || college.name).trim();
  const city = college.cityName.trim();
  if (short.toLowerCase().includes(city.toLowerCase())) {
    return short;
  }
  return `${short} ${city}`;
}

export function getCollegeMainMetadata(college: CollegeRecord, master?: MasterCollegeRecord) {
  const { currentYear, academicSession } = getSeoYear();
  const nameWithCity = formatShortNameWithCity(college);
  const short = (college.shortName || college.name).trim();
  const hasPlacement = collegeSubPageHasData(college, master, 'placements');
  const hasFees = collegeSubPageHasData(college, master, 'fees');

  const titleCandidates = hasPlacement
    ? [
        `${nameWithCity} ${academicSession}: Courses, Fees & Placements`,
        `${short} ${academicSession}: Courses, Fees & Placements`,
        `${short} ${currentYear}: Fees & Placements`,
        `${short} ${currentYear} Details & Fees`,
      ]
    : hasFees
      ? [
          `${nameWithCity} ${academicSession}: Courses, Fees & Admission`,
          `${short} ${academicSession}: Courses & Fees`,
          `${short} ${currentYear} - Fees & Courses`,
          `${short} Odisha ${currentYear} Details`,
        ]
      : [
          `${nameWithCity} ${academicSession}: Courses & Admissions`,
          `${short} ${academicSession}: Courses & Exams`,
          `${short} ${currentYear} - Admission Guide`,
          `${short} Odisha ${currentYear} Details`,
        ];

  const fullDisplay = college.name.toLowerCase().includes(college.cityName.toLowerCase())
    ? college.name
    : `${college.name} (${college.cityName})`;

  const pathname = `/colleges/${college.slug}/`;
  return buildNextMetadata({
    titleCandidates,
    description: `Explore ${fullDisplay} courses, accepted exams, and ${academicSession} admission details. Verified NIRF and NAAC status linked to official portals.`,
    pathname,
    noindex: shouldNoindexForRecovery(pathname),
    type: 'website',
  });
}

export function getCollegeSubPageMetadata(
  college: CollegeRecord,
  tab: 'fees' | 'cutoff' | 'placements' | 'courses',
  master?: MasterCollegeRecord,
) {
  const { currentYear, academicSession, admissionYear } = getSeoYear();
  const short = (college.shortName || college.name).trim();
  const degrees = college.courses.map((c) => c.degree).slice(0, 2).join(', ') || 'Courses';
  const exams = college.admission.acceptedExams.value?.slice(0, 2).join(' & ') || 'Entrance';

  if (tab === 'fees') {
    return buildNextMetadata({
      titleCandidates: [
        `${short} Fees ${academicSession} - ${degrees} Tuition`,
        `${short} Fee Structure ${academicSession}`,
        `${short} Odisha Fees ${currentYear}`,
      ],
      description: `Review ${college.name} total course fees for ${academicSession} across ${degrees}. Official scholarship and fee circular references are linked on this page.`,
      pathname: `/colleges/${college.slug}/fees/`,
      noindex: true,
      type: 'website',
    });
  }

  if (tab === 'cutoff') {
    const hasCutoffData = collegeSubPageHasData(college, master, 'cutoff');
    const pathname = `/colleges/${college.slug}/cutoff/`;
    return buildNextMetadata({
      titleCandidates: [
        `${short} Counseling & Cutoff Guide ${admissionYear}`,
        `${short} ${exams} Admission Guide ${admissionYear}`,
        `${short} Counseling Ranks ${admissionYear}`,
      ],
      description: `View ${college.name} admission routes via ${exams} for ${admissionYear}. Official state and central counseling authorities publish final closing ranks.`,
      pathname,
      noindex: !hasCutoffData || shouldNoindexForRecovery(pathname),
      type: 'website',
    });
  }

  if (tab === 'placements') {
    return buildNextMetadata({
      titleCandidates: [
        `${short} Placements ${currentYear} - Avg & Highest CTC`,
        `${short} Placements ${currentYear} - Packages & ROI`,
        `${short} Placement Report ${currentYear}`,
      ],
      description: `${short} ${currentYear} placement report: verified salary packages, top recruiters, NIRF career outcomes, and official campus disclosure links.`,
      pathname: `/colleges/${college.slug}/placements/`,
      noindex: true,
      type: 'website',
    });
  }

  return buildNextMetadata({
    titleCandidates: [
      `${short} Courses ${academicSession} - Degrees & Eligibility`,
      `${short} Courses & Eligibility ${academicSession}`,
      `${short} Offered Courses ${currentYear}`,
    ],
    description: `Browse verified programs offered at ${college.name} for ${academicSession} across ${degrees}. Includes duration, entrance exams, and eligibility norms.`,
    pathname: `/colleges/${college.slug}/courses/`,
    noindex: true,
    type: 'website',
  });
}
