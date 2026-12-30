export interface EditorialReviewDesk {
  id: string;
  roleTitle: string;
  focusArea: string;
  primarySources: string[];
  reviewCadence: string;
}

export const EDITORIAL_REVIEW_DESKS: EditorialReviewDesk[] = [
  {
    id: 'engineering-counselling-desk',
    roleTitle: 'Higher Education & Counselling Verification Desk',
    focusArea:
      'NIRF rankings, JoSAA & OJEE engineering/MBA/medical cutoffs, sanctioned seat intake, tuition fees & placement disclosures',
    primarySources: ['nirfindia.org', 'josaa.admissions.nic.in', 'ojee.nic.in', 'mcc.nic.in', 'aicte-india.org'],
    reviewCadence: 'Reviewed weekly during admission & counselling cycles',
  },
  {
    id: 'boards-academic-desk',
    roleTitle: 'CBSE, CISCE & State School Boards Verification Desk',
    focusArea:
      'Class 10 & Class 12 date sheets, sample question papers (SQP), CHSE Odisha +2 schedules, BSE Odisha HSC & national/state board circulars',
    primarySources: ['cbse.gov.in', 'cbseacademic.nic.in', 'chseodisha.nic.in', 'bseodisha.ac.in', 'cisce.org'],
    reviewCadence: 'Updated within 24 hours of official board PDF releases',
  },
  {
    id: 'scholarships-tools-desk',
    roleTitle: 'Scholarships & Student Aid Review Desk',
    focusArea:
      'National Scholarship Portal (NSP) 14-digit OTR, OSSP e-Medhabruti, Post-Matric grants, OJEE TFW fee-waiver norms & ROI calculators',
    primarySources: ['scholarships.gov.in', 'scholarship.odisha.gov.in', 'ugc.gov.in'],
    reviewCadence: 'Verified ahead of every fresh/renewal portal window',
  },
];

export function buildEditorialDeskSchemas(siteUrl: string, siteName: string): Array<Record<string, unknown>> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${cleanUrl}/about/#editorial-board`,
      name: siteName,
      url: `${cleanUrl}/`,
      publishingPrinciples: `${cleanUrl}/editorial-policy-and-data-sources/`,
      department: EDITORIAL_REVIEW_DESKS.map((desk) => ({
        '@type': 'Organization',
        '@id': `${cleanUrl}/about/#${desk.id}`,
        name: `${siteName} — ${desk.roleTitle}`,
        description: `${desk.focusArea}. Primary verification portals: ${desk.primarySources.join(', ')}.`,
        url: `${cleanUrl}/about/#editorial-board`,
        knowsAbout: desk.primarySources,
      })),
    },
  ];
}
