'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import {
  ArrowRightIcon,
  BookmarkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  MenuIcon,
  SearchIcon,
  XIcon,
} from './Icons';

interface SiteHeaderProps {
  colleges: CompactCollegeInfo[];
  siteName: string;
}

interface NavLinkItem {
  label: string;
  href: string;
}

interface MegaMenuSection {
  id: string;
  label: string;
  links: NavLinkItem[];
  featuredTitle: string;
  featuredLinks: NavLinkItem[];
}

interface MegaMenuCategory {
  id: string;
  label: string;
  href: string;
  hideOnTablet?: boolean;
  sections: MegaMenuSection[];
}

const MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'mba',
    label: 'MBA',
    href: '/mba-colleges-odisha/',
    sections: [
      {
        id: 'mba-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top MBA Colleges in Odisha', href: '/mba-colleges-odisha/' },
          { label: 'Top MBA Colleges in Bhubaneswar', href: '/mba-colleges-bhubaneswar/' },
          { label: 'Low-Fee MBA Colleges in Odisha', href: '/mba-colleges-odisha-low-fees/' },
          { label: 'Top BBA Colleges in Odisha', href: '/top-bba-colleges-in-odisha/' },
        ],
        featuredTitle: 'Featured MBA Institutes',
        featuredLinks: [
          { label: 'IIM Sambalpur', href: '/colleges/iim-sambalpur/' },
          { label: 'XIM University (XIMB)', href: '/colleges/xim-university-bhubaneswar/' },
          { label: 'IMI Bhubaneswar', href: '/colleges/imi-bhubaneswar/' },
          { label: 'KIIT School of Management', href: '/colleges/kiit-bhubaneswar/' },
        ],
      },
      {
        id: 'mba-exams',
        label: 'Exams & Predictors',
        links: [
          { label: 'XGMT, CAT & XAT Odisha Hub', href: '/exams/xgmt-cat-xat-odisha/' },
          { label: 'OJEE MBA Counselling', href: '/ojee-counselling-odisha/' },
          { label: 'OJEE Rank & College Predictor', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'Fee & Scholarship ROI Calculator', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
        featuredTitle: 'Quick Comparisons',
        featuredLinks: [
          { label: 'KIIT vs SOA University', href: '/compare/kiit-vs-soa-university/' },
          { label: 'Bhubaneswar Management Feed', href: '/mba-colleges-bhubaneswar/' },
        ],
      },
      {
        id: 'mba-cities',
        label: 'Colleges By City',
        links: [
          { label: 'Colleges in Bhubaneswar', href: '/colleges-bhubaneswar/' },
          { label: 'Colleges in Cuttack', href: '/colleges-cuttack/' },
          { label: 'Colleges in Sambalpur', href: '/colleges-sambalpur/' },
          { label: 'Colleges in Berhampur', href: '/colleges-berhampur/' },
        ],
        featuredTitle: 'Scholarships',
        featuredLinks: [
          { label: 'OSSP Odisha Scholarship Portal', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
        ],
      },
    ],
  },
  {
    id: 'engineering',
    label: 'ENGINEERING',
    href: '/engineering-colleges-odisha/',
    sections: [
      {
        id: 'eng-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top Engineering Colleges in Odisha', href: '/engineering-colleges-odisha/' },
          { label: 'Top B.Tech Colleges in Odisha', href: '/btech-colleges-odisha/' },
          { label: 'Top B.Tech Colleges in Bhubaneswar', href: '/btech-colleges-bhubaneswar/' },
          { label: 'Top M.Tech Colleges in Odisha', href: '/top-mtech-colleges-in-odisha/' },
          { label: 'Top Diploma Colleges in Odisha', href: '/top-diploma-colleges-in-odisha/' },
          { label: 'Best Diploma Colleges in Bhubaneswar', href: '/top-diploma-colleges-in-bhubaneswar/' },
          { label: 'Polytechnic Colleges in Odisha', href: '/polytechnic-colleges-in-odisha/' },
          { label: 'Low-Fee B.Tech Colleges in Odisha', href: '/btech-colleges-odisha-low-fees/' },
        ],
        featuredTitle: 'Featured Engineering Institutes',
        featuredLinks: [
          { label: 'IIT Bhubaneswar', href: '/colleges/iit-bhubaneswar/' },
          { label: 'NIT Rourkela', href: '/colleges/nit-rourkela/' },
          { label: 'IIIT Bhubaneswar', href: '/colleges/iiit-bhubaneswar/' },
          { label: 'OUTR Bhubaneswar (CET)', href: '/colleges/outr-bhubaneswar/' },
          { label: 'VSSUT Burla', href: '/colleges/vssut-burla-sambalpur/' },
        ],
      },
      {
        id: 'eng-exams',
        label: 'Exams & Cutoffs',
        links: [
          { label: 'JEE Main Odisha Colleges', href: '/exams/jee-main-odisha/' },
          { label: 'OJEE Exam & Participating Colleges', href: '/exams/ojee/' },
          { label: 'KIITEE Exam Hub', href: '/exams/kiitee/' },
          { label: 'SAAT (SOA University) Hub', href: '/exams/saat/' },
          { label: 'Odisha B.Tech Cutoff Guide', href: '/odisha-btech-cutoff-jee-main/' },
        ],
        featuredTitle: 'Rank & ROI Tools',
        featuredLinks: [
          { label: 'OJEE Rank Predictor', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'OJEE TFW & e-Medhabruti ROI', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
      },
      {
        id: 'eng-compare',
        label: 'Compare Colleges',
        links: [
          { label: 'NIT Rourkela vs IIT Bhubaneswar', href: '/compare/nit-rourkela-vs-iit-bhubaneswar/' },
          { label: 'OUTR Bhubaneswar vs VSSUT Burla', href: '/compare/outr-vs-vssut/' },
          { label: 'KIIT vs SOA University', href: '/compare/kiit-vs-soa-university/' },
        ],
        featuredTitle: 'Private & Public Hubs',
        featuredLinks: [
          { label: 'Private Engineering in Odisha', href: '/private-engineering-colleges-odisha/' },
          { label: 'Public Engineering in Odisha', href: '/government-engineering-colleges-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'medical',
    label: 'MEDICAL',
    href: '/medical-colleges-odisha/',
    sections: [
      {
        id: 'med-ranked',
        label: 'Top Ranked Colleges',
        links: [
          { label: 'Top Medical Colleges in Odisha', href: '/medical-colleges-odisha/' },
          { label: 'Top B.Pharm Colleges in Odisha', href: '/bpharm-colleges-in-odisha/' },
          { label: 'B.Sc Nursing Colleges in Odisha', href: '/bsc-nursing-colleges-in-odisha/' },
          { label: 'Odisha NEET-UG Counselling Guide', href: '/odisha-neet-ug-counselling/' },
        ],
        featuredTitle: 'Featured Medical Institutes',
        featuredLinks: [
          { label: 'AIIMS Bhubaneswar', href: '/colleges/aiims-bhubaneswar/' },
          { label: 'SCB Medical College, Cuttack', href: '/colleges/scb-medical-college-cuttack/' },
          { label: 'MKCG Medical College, Berhampur', href: '/colleges/mkcg-medical-college-berhampur/' },
          { label: 'KIMS Bhubaneswar', href: '/colleges/kims-bhubaneswar/' },
        ],
      },
      {
        id: 'med-exams',
        label: 'Exams & Cutoff Checker',
        links: [
          { label: 'NEET UG Odisha Seat Matrix', href: '/exams/neet-ug-odisha/' },
          { label: 'Odisha NEET 85% Quota Checker', href: '/tools/odisha-neet-85-quota-cutoff-checker/' },
          { label: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
        ],
        featuredTitle: 'Allied Sciences',
        featuredLinks: [
          { label: 'OUAT Bhubaneswar', href: '/colleges/ouat-bhubaneswar/' },
          { label: 'Agriculture Colleges in Odisha', href: '/agriculture-colleges-in-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'tech',
    label: 'MCA & BCA',
    href: '/mca-colleges-odisha/',
    sections: [
      {
        id: 'tech-courses',
        label: 'Computer & IT Directories',
        links: [
          { label: 'Top MCA Colleges in Odisha', href: '/mca-colleges-odisha/' },
          { label: 'Top MCA Colleges in Bhubaneswar', href: '/mca-colleges-bhubaneswar/' },
          { label: 'Top BCA Colleges in Odisha', href: '/bca-colleges-odisha/' },
          { label: 'Top BCA Colleges in Bhubaneswar', href: '/bca-colleges-bhubaneswar/' },
        ],
        featuredTitle: 'Featured IT Campuses',
        featuredLinks: [
          { label: 'OUTR Bhubaneswar (MCA Cutoff #1)', href: '/colleges/outr-bhubaneswar/' },
          { label: 'Utkal University, Bhubaneswar', href: '/colleges/utkal-university-bhubaneswar/' },
          { label: 'KIIT Bhubaneswar', href: '/colleges/kiit-bhubaneswar/' },
          { label: 'Silicon University', href: '/colleges/silicon-university-bhubaneswar/' },
        ],
      },
      {
        id: 'tech-tools',
        label: 'OJEE MCA Exams & Tools',
        links: [
          { label: 'OJEE Exam & Participating Colleges', href: '/exams/ojee/' },
          { label: 'OJEE Rank Predictor Tool', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'Odisha MCA Colleges (Programmatic)', href: '/mca/' },
          { label: 'Odisha BCA Colleges (Programmatic)', href: '/bca/' },
        ],
        featuredTitle: 'Quick Comparisons',
        featuredLinks: [
          { label: 'OUTR vs VSSUT', href: '/compare/outr-vs-vssut/' },
          { label: 'Compare Hub', href: '/compare/' },
        ],
      },
    ],
  },
  {
    id: 'exams',
    label: 'EXAMS',
    href: '/exams/',
    hideOnTablet: true,
    sections: [
      {
        id: 'exams-india',
        label: 'All-India Exam Hubs (2027)',
        links: [
          { label: 'All-India Exams Directory', href: '/exams/' },
          { label: 'JEE Main 2027 Hub', href: '/exams/jee-main-2027/' },
          { label: 'NEET UG 2027 Hub', href: '/exams/neet-ug-2027/' },
          { label: 'CUET UG 2027 Hub', href: '/exams/cuet-ug-2027/' },
          { label: 'GATE 2027 Hub (IIT Madras)', href: '/exams/gate-2027/' },
          { label: 'CLAT 2027 Hub', href: '/exams/clat-2027/' },
          { label: 'CBSE Board 2027 Hub', href: '/exams/cbse-board-2027/' },
        ],
        featuredTitle: 'Interactive Estimator Tool',
        featuredLinks: [
          { label: 'JEE & NEET Marks-to-Percentile', href: '/tools/marks-percentile-estimator/' },
          { label: 'Education News & Exam Alerts', href: '/news/' },
        ],
      },
      {
        id: 'exams-state',
        label: 'State & Engineering Exams',
        links: [
          { label: 'OJEE (B.Tech LE, MBA, MCA, Pharm)', href: '/exams/ojee/' },
          { label: 'JEE Main Odisha Colleges', href: '/exams/jee-main-odisha/' },
          { label: 'KIITEE (KIIT University)', href: '/exams/kiitee/' },
          { label: 'SAAT (SOA University)', href: '/exams/saat/' },
        ],
        featuredTitle: 'Counselling Authorities',
        featuredLinks: [
          { label: 'OJEE Counselling Odisha', href: '/ojee-counselling-odisha/' },
          { label: 'Odisha B.Tech Cutoff Guide', href: '/odisha-btech-cutoff-jee-main/' },
          { label: 'SAMS Odisha +3 Admission', href: '/sams-odisha-plus-3-admission/' },
        ],
      },
      {
        id: 'exams-prof',
        label: 'Medical, Management & Law',
        links: [
          { label: 'NEET UG Odisha Seat Matrix', href: '/exams/neet-ug-odisha/' },
          { label: 'XGMT, CAT & XAT Odisha MBA', href: '/exams/xgmt-cat-xat-odisha/' },
          { label: 'CLAT Odisha Law Colleges', href: '/exams/clat-odisha/' },
          { label: 'OUAT Agriculture Entrance', href: '/exams/ouat-entrance/' },
        ],
        featuredTitle: 'Interactive Rank & Cutoff Tools',
        featuredLinks: [
          { label: 'OJEE Rank Predictor Tool', href: '/tools/ojee-rank-college-predictor/' },
          { label: 'Odisha NEET 85% Quota Checker', href: '/tools/odisha-neet-85-quota-cutoff-checker/' },
          { label: 'SAMS +3 Cutoff Checker', href: '/tools/sams-odisha-plus-3-cutoff-checker/' },
        ],
      },
    ],
  },
  {
    id: 'cbse',
    label: 'CBSE',
    href: '/cbse-board/',
    sections: [
      {
        id: 'cbse-hubs',
        label: 'Board Guides & Pillars',
        links: [
          { label: 'CBSE Board Main Hub', href: '/cbse-board/' },
          { label: 'CBSE Secondary Pillar & Rules', href: '/cbse-class-10/' },
          { label: 'CBSE Senior Secondary Pillar', href: '/cbse-class-12/' },
          { label: 'CBSE Bhubaneswar Region Guide', href: '/cbse-bhubaneswar-region-odisha/' },
        ],
        featuredTitle: 'Featured CBSE Resources',
        featuredLinks: [
          { label: 'All Boards Hub', href: '/boards/' },
          { label: 'Courses After Senior Secondary', href: '/courses-after-12th-science/' },
          { label: 'Top Colleges After CBSE', href: '/colleges-odisha/' },
        ],
      },
      {
        id: 'cbse-syllabi',
        label: 'Syllabi & Career Paths',
        links: [
          { label: 'CBSE Secondary Syllabus & Weights', href: '/cbse-class-10-syllabus/' },
          { label: 'CBSE Senior Sec. Syllabus', href: '/cbse-class-12-syllabus/' },
          { label: 'Courses After Science Stream', href: '/courses-after-12th-science/' },
          { label: 'Odisha B.Tech Colleges', href: '/btech/' },
        ],
        featuredTitle: 'Subject Focus',
        featuredLinks: [
          { label: 'CBSE Class 12 Physics', href: '/cbse-class-12-physics-syllabus-sample-paper/' },
          { label: 'CBSE Class 12 Mathematics', href: '/cbse-class-12-maths-syllabus-sample-paper/' },
          { label: 'CBSE Class 12 Chemistry', href: '/cbse-class-12-chemistry-syllabus-sample-paper/' },
        ],
      },
      {
        id: 'cbse-tools',
        label: 'Tools & Date Sheets',
        links: [
          { label: 'CBSE Date Sheet & Timings 2027', href: '/cbse-board-date-sheet-class-10-12/' },
          { label: 'Class 10 Two-Phase Exam Guide', href: '/cbse-class-10-two-phase-exam/' },
          { label: 'Practical Exam & Admit Card Guide', href: '/cbse-practical-exam-admit-card/' },
          { label: 'CBSE Sample Question Papers (SQP)', href: '/cbse-sample-papers-class-10-12/' },
          { label: 'CBSE Best-of-5 Percentage Tool', href: '/cbse-10th-12th-percentage-calculator/' },
        ],
        featuredTitle: 'Next Steps',
        featuredLinks: [
          { label: 'JEE Main Odisha Hub', href: '/exams/jee-main-odisha/' },
          { label: 'NEET UG Odisha Hub', href: '/exams/neet-ug-odisha/' },
        ],
      },
    ],
  },
  {
    id: 'chse',
    label: 'CHSE',
    href: '/chse-board/',
    sections: [
      {
        id: 'chse-hubs',
        label: 'Board Guides & SAMS',
        links: [
          { label: 'CHSE Odisha Board Hub', href: '/chse-board/' },
          { label: 'CHSE +2 Passing Marks & Result', href: '/chse-odisha-plus-2/' },
          { label: 'BSE Odisha HSC Board Hub', href: '/bse-odisha-10th/' },
          { label: 'SAMS Odisha +2 Admission', href: '/sams-odisha-plus-2-admission/' },
          { label: 'SAMS Odisha +3 Degree Merit', href: '/sams-odisha-plus-3-admission/' },
        ],
        featuredTitle: 'Quick Links',
        featuredLinks: [
          { label: 'All Boards Hub', href: '/boards/' },
          { label: 'Top Autonomous Colleges', href: '/autonomous-colleges-odisha/' },
          { label: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
        ],
      },
      {
        id: 'chse-syllabi',
        label: 'Syllabi & Career Paths',
        links: [
          { label: 'CHSE +2 Syllabus & PYQs', href: '/chse-odisha-plus-2-syllabus-question-papers/' },
          { label: 'BSE HSC Syllabus & Model Papers', href: '/bse-odisha-10th-syllabus-question-papers/' },
          { label: 'Courses After +2 Science', href: '/chse-odisha-plus-2-science-courses/' },
          { label: 'Courses After +2 Commerce & Arts', href: '/chse-odisha-plus-2-commerce-arts-courses/' },
        ],
        featuredTitle: 'Popular Degree Streams',
        featuredLinks: [
          { label: 'Top B.Sc Colleges in Odisha', href: '/bsc-colleges-odisha/' },
          { label: 'Top B.Com Colleges in Odisha', href: '/top-bcom-colleges-in-odisha/' },
          { label: 'Top BA Colleges in Odisha', href: '/top-ba-colleges-in-odisha/' },
        ],
      },
      {
        id: 'chse-tools',
        label: 'Tools & Cutoff Checkers',
        links: [
          { label: 'Odisha 600-Mark % Calculator', href: '/bse-chse-odisha-percentage-calculator/' },
          { label: 'SAMS +3 Cutoff Checker', href: '/tools/sams-odisha-plus-3-cutoff-checker/' },
          { label: 'OJEE Rank Predictor Tool', href: '/tools/ojee-rank-college-predictor/' },
        ],
        featuredTitle: 'State Scholarship Tie-Ins',
        featuredLinks: [
          { label: 'e-Medhabruti Eligibility Finder', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'NSP Central Scholarships', href: '/national-scholarship-portal/' },
        ],
      },
    ],
  },
  {
    id: 'scholarships',
    label: 'SCHOLARSHIPS',
    href: '/ossp-odisha-scholarship-portal/',
    hideOnTablet: true,
    sections: [
      {
        id: 'sch-ossp',
        label: 'Odisha State Portal (OSSP)',
        links: [
          { label: 'OSSP Odisha Scholarship Portal', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'e-Medhabruti & Nirman Shramik', href: '/ossp-odisha-scholarship-portal/#all-schemes' },
          { label: 'Fee & e-Medhabruti ROI Calculator', href: '/tools/odisha-college-fee-scholarship-roi-calculator/' },
        ],
        featuredTitle: 'Key State Schemes',
        featuredLinks: [
          { label: 'Post-Matric & Krishi Vidya Nidhi', href: '/ossp-odisha-scholarship-portal/#all-schemes' },
          { label: 'NPCI & Aadhaar Seed Check', href: '/ossp-odisha-scholarship-portal/' },
        ],
      },
      {
        id: 'sch-nsp',
        label: 'National Portal (NSP)',
        links: [
          { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
          { label: '14-Digit OTR & FaceAuth Guide', href: '/national-scholarship-portal/#otr-faceauth' },
          { label: 'PM-USP CSSS & AICTE Pragati', href: '/national-scholarship-portal/#nsp-schemes' },
        ],
        featuredTitle: 'Low-Fee & High ROI Colleges',
        featuredLinks: [
          { label: 'Low-Fee B.Tech Colleges in Odisha', href: '/btech-colleges-odisha-low-fees/' },
          { label: 'Low-Fee MBA Colleges in Odisha', href: '/mba-colleges-odisha-low-fees/' },
        ],
      },
    ],
  },
  {
    id: 'news',
    label: 'NEWS',
    href: '/news/',
    hideOnTablet: true,
    sections: [
      {
        id: 'news-boards',
        label: 'Board Updates & Admit Cards',
        links: [
          { label: 'All Education News & Alerts', href: '/news/' },
          { label: 'CHSE Admit Card 2027 Released', href: '/news/chse-odisha-admit-card-2027-released/' },
          { label: 'CBSE 2027 Date Sheet & Practicals', href: '/news/cbse-board-exam-2027-date-sheet-practicals/' },
        ],
        featuredTitle: 'Official Board Hubs',
        featuredLinks: [
          { label: 'CBSE Board Exams 2027 Hub', href: '/cbse-board/' },
          { label: 'CHSE Odisha Board Hub', href: '/chse-board/' },
        ],
      },
      {
        id: 'news-exams',
        label: 'Exam & Scholarship Feeds',
        links: [
          { label: 'OJEE 2027 Exam Hub', href: '/exams/ojee/' },
          { label: 'JEE Main Odisha Hub', href: '/exams/jee-main-odisha/' },
          { label: 'NEET UG Odisha Hub', href: '/exams/neet-ug-odisha/' },
          { label: 'RSS XML Feed', href: '/rss.xml' },
        ],
        featuredTitle: 'Scholarships',
        featuredLinks: [
          { label: 'OSSP Odisha Scholarships', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'National Scholarship Portal', href: '/national-scholarship-portal/' },
        ],
      },
    ],
  },
  {
    id: 'more',
    label: 'MORE STREAMS',
    href: '/colleges-bhubaneswar/',
    sections: [
      {
        id: 'more-streams',
        label: 'Science, Arts, Law & Design',
        links: [
          { label: 'Top B.Sc Colleges in Odisha', href: '/bsc-colleges-odisha/' },
          { label: 'Top B.Com Colleges in Odisha', href: '/top-bcom-colleges-in-odisha/' },
          { label: 'Top BA Colleges in Odisha', href: '/top-ba-colleges-in-odisha/' },
          { label: 'Law Colleges in Odisha', href: '/law-colleges-in-odisha/' },
          { label: 'Hotel Management Colleges', href: '/hotel-management-colleges-in-odisha/' },
          { label: 'B.Ed Colleges in Odisha', href: '/bed-colleges-in-odisha/' },
        ],
        featuredTitle: 'Top Institutions',
        featuredLinks: [
          { label: 'NISER Bhubaneswar', href: '/colleges/niser-bhubaneswar/' },
          { label: 'NLUO Cuttack', href: '/colleges/nluo-cuttack/' },
          { label: 'Ravenshaw University', href: '/colleges/ravenshaw-university-cuttack/' },
        ],
      },
      {
        id: 'more-cities',
        label: 'Colleges By City',
        links: [
          { label: 'Bhubaneswar Colleges', href: '/colleges-bhubaneswar/' },
          { label: 'Cuttack Colleges', href: '/colleges-cuttack/' },
          { label: 'Rourkela Colleges', href: '/colleges-rourkela/' },
          { label: 'Sambalpur Colleges', href: '/colleges-sambalpur/' },
          { label: 'Berhampur Colleges', href: '/colleges-berhampur/' },
          { label: 'Balasore & Puri Colleges', href: '/colleges-balasore/' },
        ],
        featuredTitle: 'Top Rankings & India Hub',
        featuredLinks: [
          { label: 'Top 10 Colleges in Odisha', href: '/top-10-colleges-in-odisha/' },
          { label: 'Autonomous Colleges Odisha', href: '/autonomous-colleges-odisha/' },
          { label: 'All India Colleges Directory', href: '/colleges/' },
        ],
      },
      {
        id: 'more-exams-sch',
        label: 'Exams & Scholarships',
        links: [
          { label: 'OJEE Counselling Odisha', href: '/ojee-counselling-odisha/' },
          { label: 'OSSP Odisha Scholarship Portal', href: '/ossp-odisha-scholarship-portal/' },
          { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
          { label: 'OJEE Rank & College Predictor', href: '/tools/ojee-rank-college-predictor/' },
        ],
        featuredTitle: 'Compare & Methodology',
        featuredLinks: [
          { label: 'Compare Colleges Side-by-Side', href: '/compare/' },
          { label: 'Editorial Policy & Sources', href: '/editorial-policy-and-data-sources/' },
        ],
      },
    ],
  },
];

const TRENDING_SEARCH_PILLS: Array<{ label: string; query?: string; href?: string }> = [
  { label: 'IIT Bhubaneswar', href: '/colleges/iit-bhubaneswar/' },
  { label: 'B.Tech Odisha', href: '/btech/' },
  { label: 'OJEE Exam', href: '/exams/ojee/' },
  { label: 'MBA / XIMB', query: 'MBA' },
  { label: 'MBBS Odisha', href: '/medical-colleges-odisha/' },
  { label: 'OSSP Portal', href: '/ossp-odisha-scholarship-portal/' },
  { label: 'CBSE SQP', href: '/cbse-sample-papers-class-10-12/' },
  { label: 'CHSE +2', href: '/chse-board/' },
];

const QUICK_SEARCH_ROUTES: Array<{ title: string; subtitle: string; href: string; keywords: string }> = [
  {
    title: 'OSSP Odisha Scholarship Portal',
    subtitle: 'e-Medhabruti, Post-Matric, Nirman Shramik, Krishi Vidya Nidhi',
    href: '/ossp-odisha-scholarship-portal/',
    keywords: 'ossp scholarship portal odisha e-medhabruti post matric nirman shramik',
  },
  {
    title: 'National Scholarship Portal (NSP)',
    subtitle: '14-Digit OTR, FaceAuth, PFMS Payment Status, CSSS, AICTE Pragati',
    href: '/national-scholarship-portal/',
    keywords: 'nsp national scholarship portal otr faceauth pfms csss pragati nmms',
  },
  {
    title: 'CBSE Board Hub',
    subtitle: 'Syllabus, Sample Question Papers (SQP), Date Sheet & Calculators',
    href: '/cbse-board/',
    keywords: 'cbse board syllabus sqp sample paper result best of 5',
  },
  {
    title: 'CHSE Odisha Board Hub',
    subtitle: 'CHSE +2, BSE HSC, SAMS +2/+3 & 600-Mark Percentage Calculator',
    href: '/chse-board/',
    keywords: 'chse board odisha bse hsc matric sams plus 2 3 instant exam',
  },
  {
    title: 'OJEE Exam & Counselling Hub',
    subtitle: 'B.Tech LE, MBA, MCA, B.Pharm Participating Colleges & Predictor',
    href: '/exams/ojee/',
    keywords: 'ojee exam counselling mca mba btech le',
  },
  {
    title: 'B.Tech Colleges in Odisha',
    subtitle: 'IIT, NIT, OUTR, VSSUT, IIIT, KIIT, SOA Cutoffs & ROI',
    href: '/btech-colleges-odisha/',
    keywords: 'btech engineering colleges odisha bhubaneswar',
  },
  {
    title: 'MBA Colleges in Odisha',
    subtitle: 'IIM Sambalpur, XIMB, IMI, KIIT, SOA Placements & Cutoffs',
    href: '/mba-colleges-odisha/',
    keywords: 'mba pgdm management ximb xgmt cat',
  },
  {
    title: 'Medical Colleges in Odisha',
    subtitle: 'AIIMS, SCB, MKCG, VIMSAR, KIMS, SUM NEET Seat Matrix',
    href: '/medical-colleges-odisha/',
    keywords: 'medical mbbs neet bams nursing pharmacy',
  },
];

export function SiteHeader({ colleges, siteName }: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { shortlistedSlugs } = useDirectory();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCats, setExpandedMobileCats] = useState<Record<string, boolean>>({
    engineering: true,
  });

  const headerRef = useRef<HTMLElement>(null);
  const navMegaRef = useRef<HTMLDivElement>(null);
  const desktopSearchWrapperRef = useRef<HTMLDivElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchBlurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchOpenRef = useRef(false);

  useEffect(() => {
    searchOpenRef.current = searchOpen;
  }, [searchOpen]);

  const activeCategory = useMemo(
    () => MEGA_MENU.find((m) => m.id === activeMenuId) || null,
    [activeMenuId],
  );

  const activeSection = activeCategory?.sections[activeSectionIdx] || activeCategory?.sections[0] || null;
  const showLeftRail = Boolean(activeCategory && activeCategory.sections.length > 1);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        hubs: QUICK_SEARCH_ROUTES.slice(0, 5),
        colleges: colleges.slice(0, 5),
      };
    }

    const matchingHubs = QUICK_SEARCH_ROUTES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.keywords.toLowerCase().includes(q),
    ).slice(0, 4);

    const matchingColleges = colleges
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.cityName.toLowerCase().includes(q) ||
          c.courses.some((course) => course.toLowerCase().includes(q)) ||
          c.exams.some((ex) => ex.toLowerCase().includes(q)),
      )
      .slice(0, 6);

    return { hubs: matchingHubs, colleges: matchingColleges };
  }, [searchQuery, colleges]);

  const clearHoverTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const clearSearchBlurTimer = () => {
    if (searchBlurTimerRef.current) {
      clearTimeout(searchBlurTimerRef.current);
      searchBlurTimerRef.current = null;
    }
  };

  const isSearchFocused = () =>
    typeof document !== 'undefined' &&
    Boolean(desktopSearchInputRef.current) &&
    document.activeElement === desktopSearchInputRef.current;

  const isSearchPriorityActive = () => searchOpenRef.current || isSearchFocused();

  const openDesktopSearch = () => {
    clearHoverTimers();
    clearSearchBlurTimer();
    searchOpenRef.current = true;
    setActiveMenuId(null);
    setSearchOpen(true);
  };

  const closeDesktopSearch = (shouldBlur = false) => {
    clearSearchBlurTimer();
    searchOpenRef.current = false;
    setSearchOpen(false);
    if (shouldBlur) {
      desktopSearchInputRef.current?.blur();
    }
  };

  // Auto-close open menus and search overlays on route navigation
  useEffect(() => {
    clearHoverTimers();
    closeDesktopSearch(true);
    setActiveMenuId(null);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Escape, outside-click, viewport/document mouseleave, and window blur dismissal
  useEffect(() => {
    const closeAllMenus = () => {
      clearHoverTimers();
      closeDesktopSearch(true);
      setActiveMenuId(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
        setMobileSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (desktopSearchWrapperRef.current && !desktopSearchWrapperRef.current.contains(target)) {
        closeDesktopSearch(true);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        clearHoverTimers();
        setActiveMenuId(null);
      }
    };
    const onDocumentMouseLeave = () => {
      clearHoverTimers();
      setActiveMenuId(null);
    };
    const onWindowBlur = () => {
      closeAllMenus();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('mouseleave', onDocumentMouseLeave);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('mouseleave', onDocumentMouseLeave);
      clearHoverTimers();
      clearSearchBlurTimer();
    };
  }, []);

  // Auto-focus full-screen mobile search input when opened
  useEffect(() => {
    if (mobileSearchOpen) {
      const id = setTimeout(() => mobileSearchInputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [mobileSearchOpen]);

  // Prevent background page scroll when mobile drawer or mobile search overlay is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileMenuOpen || mobileSearchOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [mobileMenuOpen, mobileSearchOpen]);

  // 100ms hover-intent delay prevents diagonal cursor path from prematurely switching tabs.
  // Ignored completely while search input is focused or search dropdown is open.
  const handleHoverOpenCategory = (catId: string) => {
    if (isSearchPriorityActive()) {
      return;
    }
    closeDesktopSearch(true);
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (activeMenuId === catId) return;
    openTimerRef.current = setTimeout(() => {
      if (isSearchPriorityActive()) return;
      closeDesktopSearch(true);
      setActiveMenuId(catId);
      setActiveSectionIdx(0);
    }, 100);
  };

  // 150ms close debounce cleared cleanly on re-enter
  const handleScheduleClose = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 150);
  };

  const handleCancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const firstHref =
      searchResults.hubs[0]?.href ||
      (searchResults.colleges[0] ? `/colleges/${searchResults.colleges[0].slug}/` : '/colleges-odisha/');
    closeDesktopSearch(true);
    setMobileSearchOpen(false);
    router.push(firstHref);
  };

  const toggleMobileCategory = (catId: string) => {
    setExpandedMobileCats((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  return (
    <>
      {/* Subtle Page Backdrop Scrim when Desktop Mega-Menu is Open */}
      {activeCategory && !searchOpen && (
        <div
          aria-hidden="true"
          onClick={() => {
            clearHoverTimers();
            setActiveMenuId(null);
          }}
          className="fixed inset-0 z-30 hidden bg-slate-900/25 backdrop-blur-[1px] md:block"
        />
      )}

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white text-[#0f172a]"
      >
        {/* Mobile Sticky 56px Bar (< 768px) */}
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-2.5 md:hidden">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen(false);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#0f172a] transition hover:bg-[#f1f5f9]"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <Link href="/" className="inline-flex min-w-0 items-center gap-2 font-semibold text-[#0f172a]">
              <span className="inline-grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#c2410c] text-xs font-semibold text-white">
                OC
              </span>
              <span className="truncate text-sm tracking-tight">{siteName}</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileSearchOpen(true);
              }}
              aria-label="Search colleges, courses and exams"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#c2410c]"
            >
              <SearchIcon className="h-5 w-5" />
            </button>

            <Link
              href="/colleges/odisha/"
              aria-label={`Saved shortlist (${shortlistedSlugs.length})`}
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#fff3ee] hover:text-[#c2410c]"
            >
              <BookmarkIcon className="h-4 w-4 text-[#c2410c]" filled={shortlistedSlugs.length > 0} />
              <span className="num-mono rounded-full bg-[#fff3ee] px-1.5 py-0.5 text-[11px] leading-none text-[#c2410c]">
                {shortlistedSlugs.length}
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop & Tablet Top Bar (>= 768px) */}
        <div className="relative z-50 mx-auto hidden max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 md:flex lg:px-8">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2.5 font-semibold text-[#0f172a]">
            <span className="inline-grid h-9 w-9 place-items-center rounded-lg bg-[#c2410c] text-xs font-semibold text-white">
              OC
            </span>
            <span className="text-sm tracking-tight lg:text-base">{siteName}</span>
          </Link>

          {/* Desktop Global Search Bar */}
          <div ref={desktopSearchWrapperRef} className="relative z-50 max-w-xl flex-1">
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-10 items-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-1 focus-within:border-[#ff5522]"
            >
              <SearchIcon className="ml-2 h-4 w-4 shrink-0 text-[#94a3b8]" />
              <input
                ref={desktopSearchInputRef}
                type="search"
                value={searchQuery}
                onFocus={openDesktopSearch}
                onBlur={(e) => {
                  const nextTarget = e.relatedTarget as Node | null;
                  if (nextTarget && desktopSearchWrapperRef.current?.contains(nextTarget)) {
                    return;
                  }
                  clearSearchBlurTimer();
                  searchBlurTimerRef.current = setTimeout(() => {
                    if (!isSearchFocused()) {
                      closeDesktopSearch(false);
                    }
                  }, 150);
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  openDesktopSearch();
                }}
                aria-label="Search Colleges, Courses, Exams, CBSE, CHSE and Scholarships"
                placeholder="Search Colleges, Courses, Exams, CBSE, CHSE & Scholarships"
                className="w-full bg-transparent px-2.5 py-1 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#c2410c] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9a3412] sm:text-sm"
              >
                Search
              </button>
            </form>

            {searchOpen && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white text-[#0f172a] shadow-[0_8px_24px_rgba(15,23,42,0.1)]">
                {searchResults.hubs.length > 0 && (
                  <div className="border-b border-[#f1f5f9] p-3">
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                      Popular Portals &amp; Guides
                    </div>
                    {searchResults.hubs.map((hub) => (
                      <Link
                        key={hub.href}
                        href={hub.href}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => closeDesktopSearch(true)}
                        className="block rounded-lg px-3 py-2 hover:bg-[#fff3ee]"
                      >
                        <div className="text-xs font-semibold text-[#c2410c]">{hub.title}</div>
                        <div className="text-[11px] text-[#475569]">{hub.subtitle}</div>
                      </Link>
                    ))}
                  </div>
                )}

                {searchResults.colleges.length > 0 && (
                  <div className="p-3">
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                      Verified Institutions
                    </div>
                    {searchResults.colleges.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/colleges/${col.slug}/`}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => closeDesktopSearch(true)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-[#f8fafc]"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#0f172a]">{col.name}</div>
                          <div className="text-[11px] text-[#475569]">
                            {col.cityName} · {col.ownership}
                          </div>
                        </div>
                        <ArrowRightIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                      </Link>
                    ))}
                  </div>
                )}

                {searchResults.hubs.length === 0 && searchResults.colleges.length === 0 && (
                  <div className="p-4 text-xs text-[#475569]">
                    No direct matches found. Try searching for IIT, NIT, KIIT, CBSE, CHSE, OSSP, or NSP.
                  </div>
                )}
              </div>
            )}
          </div>

          <Link
            href="/colleges/odisha/"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
          >
            <BookmarkIcon className="h-3.5 w-3.5 text-[#c2410c]" filled={shortlistedSlugs.length > 0} />
            <span>Saved</span>
            <span className="num-mono rounded-full bg-white px-1.5 py-0.5 text-[11px] text-[#c2410c]">
              {shortlistedSlugs.length}
            </span>
          </Link>
        </div>

        {/* Unified Desktop & Tablet Nav Bar + Flush Mega-Menu Container (zero hover gap) */}
        <div
          ref={navMegaRef}
          onMouseEnter={handleCancelClose}
          onMouseLeave={handleScheduleClose}
          className="relative z-40 hidden border-t border-[#f1f5f9] bg-slate-50 md:block"
        >
          <nav aria-label="Primary navigation">
            <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-0.5 px-4 sm:px-6 lg:justify-start lg:gap-1 lg:px-8">
              {MEGA_MENU.map((cat) => {
                const isActive = !searchOpen && activeMenuId === cat.id;
                return (
                  <div
                    key={cat.id}
                    onMouseEnter={() => handleHoverOpenCategory(cat.id)}
                    className={`shrink-0 ${cat.hideOnTablet ? 'hidden lg:block' : ''}`}
                  >
                    <Link
                      href={cat.href}
                      onClick={() => {
                        clearHoverTimers();
                        closeDesktopSearch(true);
                        setActiveMenuId(null);
                      }}
                      className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 px-2.5 py-2.5 text-xs font-medium tracking-wide transition lg:px-3 ${
                        isActive
                          ? 'border-orange-600 text-orange-600'
                          : 'border-transparent text-slate-800 hover:border-orange-600 hover:text-orange-600'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <ChevronDownIcon className={`h-3.5 w-3.5 opacity-75 transition-transform ${isActive ? 'rotate-180' : ''}`} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Desktop & Tablet Mega-Menu Panel (flush top-full inside same container) */}
          {!searchOpen && activeCategory && activeSection && (
            <div className="absolute left-0 right-0 top-full z-40 border-t border-[#e2e8f0] border-b border-[#e2e8f0] bg-white text-slate-900 shadow-[0_16px_32px_rgba(15,23,42,0.12)]">
              <div className="mx-auto grid max-w-7xl grid-cols-12 px-4 sm:px-6 lg:px-8">
                {/* Left Section Rail — auto-hidden cleanly when category has only 1 section */}
                {showLeftRail && (
                  <div className="col-span-3 border-r border-slate-100 bg-slate-50 py-3">
                    {activeCategory.sections.map((sec, idx) => {
                      const selected = idx === activeSectionIdx;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onMouseEnter={() => setActiveSectionIdx(idx)}
                          onClick={() => setActiveSectionIdx(idx)}
                          className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-semibold transition ${
                            selected
                              ? 'border-l-4 border-orange-600 bg-white text-orange-600'
                              : 'text-slate-700 hover:bg-white hover:text-orange-600'
                          }`}
                        >
                          <span>{sec.label}</span>
                          <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Middle Directory Links (pure bg-white + hover:bg-orange-50 hover:text-orange-600) */}
                <div className={`${showLeftRail ? 'col-span-5' : 'col-span-7'} bg-white p-5`}>
                  <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.3px] text-slate-500">
                    {activeSection.label}
                  </div>
                  <ul className={showLeftRail ? 'space-y-1' : 'grid grid-cols-2 gap-1.5'}>
                    {activeSection.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => {
                            clearHoverTimers();
                            setActiveMenuId(null);
                          }}
                          className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-orange-50 hover:text-orange-600"
                        >
                          <span>{item.label}</span>
                          <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 opacity-45" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column (subtle bg-slate-50/80 rounded-xl panel with crisp contrast) */}
                <div className={`${showLeftRail ? 'col-span-4' : 'col-span-5'} py-4 pl-2 pr-0`}>
                  <div className="h-full rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                    <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.3px] text-slate-900">
                      {activeSection.featuredTitle}
                    </div>
                    <ul className="space-y-1">
                      {activeSection.featuredLinks.map((feat) => (
                        <li key={feat.href}>
                          <Link
                            href={feat.href}
                            onClick={() => {
                              clearHoverTimers();
                              setActiveMenuId(null);
                            }}
                            className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-white hover:text-orange-600"
                          >
                            <span>{feat.label}</span>
                            <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-orange-600 opacity-75" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Full-Screen Mobile Search Overlay (< 768px) */}
      {mobileSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Odisha College Directory"
          className="fixed inset-0 z-50 flex flex-col bg-white md:hidden"
        >
          <div className="flex h-14 items-center gap-2 border-b border-[#e2e8f0] px-2.5">
            <form onSubmit={handleSearchSubmit} className="relative flex flex-1 items-center">
              <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-[#94a3b8]" />
              <input
                ref={mobileSearchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, courses, exams, CBSE, OSSP..."
                aria-label="Mobile directory search"
                className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3 text-base text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#ff5522] focus:bg-white focus:outline-none"
              />
            </form>
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              aria-label="Close search"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] text-[#475569] hover:text-[#0f172a]"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                Trending Quick Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING_SEARCH_PILLS.map((pill) =>
                  pill.href ? (
                    <Link
                      key={pill.label}
                      href={pill.href}
                      onClick={() => setMobileSearchOpen(false)}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                    >
                      {pill.label}
                    </Link>
                  ) : (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={() => setSearchQuery(pill.query || pill.label)}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
                    >
                      {pill.label}
                    </button>
                  ),
                )}
              </div>
            </div>

            {searchResults.hubs.length > 0 && (
              <div>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                  Courses, Exams &amp; Guides
                </div>
                <div className="divide-y divide-[#f1f5f9] rounded-xl border border-[#e2e8f0] bg-white">
                  {searchResults.hubs.map((hub) => (
                    <Link
                      key={hub.href}
                      href={hub.href}
                      onClick={() => setMobileSearchOpen(false)}
                      className="flex min-h-[44px] items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#fff3ee]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[#c2410c]">{hub.title}</div>
                        <div className="truncate text-[11px] text-[#475569]">{hub.subtitle}</div>
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {searchResults.colleges.length > 0 && (
              <div>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                  Matching Institutions
                </div>
                <div className="divide-y divide-[#f1f5f9] rounded-xl border border-[#e2e8f0] bg-white">
                  {searchResults.colleges.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/colleges/${col.slug}/`}
                      onClick={() => setMobileSearchOpen(false)}
                      className="flex min-h-[44px] items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#f8fafc]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[#0f172a]">{col.name}</div>
                        <div className="truncate text-[11px] text-[#475569]">
                          {col.cityName} · {col.ownership} · {col.courses.slice(0, 2).join(', ')}
                        </div>
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {searchResults.hubs.length === 0 && searchResults.colleges.length === 0 && (
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs text-[#475569]">
                No matches found. Try IIT, NIT, KIIT, B.Tech, MBA, NEET, OJEE, CBSE, CHSE, or OSSP.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Slide-Over Accordion Drawer (< 768px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-50 flex md:hidden"
        >
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/45 transition-opacity"
          />

          <div className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-white text-[#0f172a] shadow-2xl">
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#e2e8f0] px-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 font-semibold text-[#0f172a]"
              >
                <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#c2410c] text-xs font-semibold text-white">
                  OC
                </span>
                <span className="text-sm">{siteName}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 divide-y divide-[#f1f5f9] overflow-y-auto px-3 py-2">
              {MEGA_MENU.map((cat) => {
                const isOpen = Boolean(expandedMobileCats[cat.id]);
                const allSectionLinks = cat.sections.flatMap((sec) => [
                  ...sec.links,
                  ...sec.featuredLinks,
                ]);
                const dedupedLinks = allSectionLinks.filter(
                  (item, idx, arr) => arr.findIndex((x) => x.href === item.href) === idx,
                );

                return (
                  <div key={cat.id} className="py-1">
                    <div className="flex min-h-[44px] items-center justify-between gap-2">
                      <Link
                        href={cat.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[44px] flex-1 items-center px-2 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c]"
                      >
                        {cat.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleMobileCategory(cat.id)}
                        aria-expanded={isOpen}
                        aria-label={`Toggle ${cat.label} links`}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#475569] hover:bg-[#f8fafc] hover:text-[#c2410c]"
                      >
                        <ChevronDownIcon className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180 text-[#c2410c]' : ''}`} />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mb-2 space-y-0.5 rounded-xl bg-[#f8fafc] p-2">
                        {dedupedLinks.map((lnk) => (
                          <Link
                            key={lnk.href}
                            href={lnk.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium text-[#1e293b] hover:bg-white hover:text-[#c2410c]"
                          >
                            <span>{lnk.label}</span>
                            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[#e2e8f0] bg-[#f8fafc] p-3">
              <Link
                href="/colleges/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs font-semibold text-[#0f172a]"
              >
                All India Colleges
              </Link>
              <Link
                href="/compare/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#c2410c] px-3 text-xs font-semibold text-white"
              >
                Compare Colleges
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
