import type { CollegeRecord } from '../data/types';
import { getSeoYear } from './year';
import { buildNextMetadata } from './meta';

export function formatShortNameWithCity(college: CollegeRecord): string {
  const short = (college.shortName || college.name).trim();
  const city = college.cityName.trim();
  if (short.toLowerCase().includes(city.toLowerCase())) {
    return short;
  }
  return `${short} ${city}`;
}

export function getCollegeMainMetadata(college: CollegeRecord) {
  const { currentYear, academicSession } = getSeoYear();
  const nameWithCity = formatShortNameWithCity(college);
  const short = (college.shortName || college.name).trim();

  return buildNextMetadata({
    titleCandidates: [
      `${nameWithCity} ${currentYear}: Fees, Cutoff & Placements`,
      `${short} ${currentYear}: Fees, Cutoff & Placements`,
      `${short} ${currentYear}: Courses, Fees & Cutoffs`,
      `${short} ${currentYear} - Fees & Admission`,
      `${short} Odisha ${currentYear} Details`,
    ],
    description: `Check ${college.name} (${currentYear}) courses, fee structure, ${academicSession} admission process, cutoff ranks, and placement packages.`,
    pathname: `/colleges/${college.slug}/`,
    type: 'article',
  });
}

export function getCollegeSubPageMetadata(
  college: CollegeRecord,
  tab: 'fees' | 'cutoff' | 'placements' | 'courses',
) {
  const { currentYear, academicSession, admissionYear } = getSeoYear();
  const short = (college.shortName || college.name).trim();
  const degrees = college.courses.map((c) => c.degree).slice(0, 2).join(', ') || 'Courses';
  const exams = college.admission.acceptedExams.value?.slice(0, 2).join(' & ') || 'Entrance';

  if (tab === 'fees') {
    return buildNextMetadata({
      titleCandidates: [
        `${short} Fees ${academicSession} - ${degrees} & Hostel`,
        `${short} Fees ${academicSession} - Tuition & Hostel`,
        `${short} Fee Structure ${academicSession}`,
      ],
      description: `Review ${college.name} fee structure for ${academicSession} across ${degrees}, hostel charges, scholarships, and official fee links.`,
      pathname: `/colleges/${college.slug}/fees/`,
      type: 'article',
    });
  }

  if (tab === 'cutoff') {
    return buildNextMetadata({
      titleCandidates: [
        `${short} Cutoff ${admissionYear} - ${exams} Ranks`,
        `${short} Cutoff ${admissionYear} - Counseling Ranks`,
        `${short} Cutoff & Admission ${admissionYear}`,
      ],
      description: `Check ${college.name} cutoff ${admissionYear} trends, ${exams} counseling process, category rank rules, and official admission links.`,
      pathname: `/colleges/${college.slug}/cutoff/`,
      type: 'article',
    });
  }

  if (tab === 'placements') {
    return buildNextMetadata({
      titleCandidates: [
        `${short} Placements ${currentYear} - Avg & Highest CTC`,
        `${short} Placements ${currentYear} - Packages & ROI`,
        `${short} Placements Report ${currentYear}`,
      ],
      description: `Explore ${college.name} placements ${currentYear}, verified median and highest salary disclosures, NIRF outcome status, and career pathways.`,
      pathname: `/colleges/${college.slug}/placements/`,
      type: 'article',
    });
  }

  return buildNextMetadata({
    titleCandidates: [
      `${short} Courses ${academicSession} - Eligibility & Seats`,
      `${short} Courses & Intake ${academicSession}`,
      `${short} Courses & Eligibility ${currentYear}`,
    ],
    description: `Browse ${college.name} courses for ${academicSession} including ${degrees}, duration, entrance exams, verified seat intake, and eligibility.`,
    pathname: `/colleges/${college.slug}/courses/`,
    type: 'article',
  });
}
