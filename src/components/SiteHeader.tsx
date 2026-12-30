'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDirectory } from './DirectoryProvider';
import { SearchResultLogo } from './SearchResultLogo';
import {
  groupSearchResults,
  runSmartSearch,
  type SearchDisplayGroup,
  type SearchIndexItem,
  type SearchItemType,
} from '@/lib/search/smart-search';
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
          { label: 'Top MBA Colleges in Bhubaneswar', href: '/mba/bhubaneswar/' },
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
          { label: 'Bhubaneswar Management Feed', href: '/mba/bhubaneswar/' },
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
          { label: 'Top B.Tech Colleges in Bhubaneswar', href: '/btech/bhubaneswar/' },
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
          { label: 'Top MCA Colleges in Bhubaneswar', href: '/mca/bhubaneswar/' },
          { label: 'Top BCA Colleges in Odisha', href: '/bca-colleges-odisha/' },
          { label: 'Top BCA Colleges in Bhubaneswar', href: '/bca/bhubaneswar/' },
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
          { label: 'CBSE Class 10 & 12 Hub', href: '/cbse-board/' },
          { label: 'CBSE Class 10 Hub & Rules', href: '/cbse-class-10/' },
          { label: 'CBSE Class 12 Hub & Cutoffs', href: '/cbse-class-12/' },
          { label: 'CBSE Bhubaneswar Region Guide', href: '/cbse-bhubaneswar-region-odisha/' },
        ],
        featuredTitle: 'Featured CBSE Resources',
        featuredLinks: [
          { label: 'All Boards Hub', href: '/boards/' },
          { label: 'Courses After 12th Science', href: '/courses-after-12th-science/' },
          { label: 'Top Colleges After CBSE', href: '/colleges-odisha/' },
        ],
      },
      {
        id: 'cbse-syllabi',
        label: 'Syllabi & Career Paths',
        links: [
          { label: 'CBSE Class 10 Syllabus PDF', href: '/cbse-class-10-syllabus/' },
          { label: 'CBSE Class 12 Syllabus PDF', href: '/cbse-class-12-syllabus/' },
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
          { label: 'CHSE 10th & 12th (+2) Hub', href: '/chse-board/' },
          { label: 'CHSE Class 12 (+2) Guide & Result', href: '/chse-odisha-plus-2/' },
          { label: 'Odisha Class 10 (BSE HSC) Guide', href: '/bse-odisha-10th/' },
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
        featuredTitle: 'Key State Scholarships',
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
    id: 'schemes',
    label: 'SCHEMES',
    href: '/schemes/',
    hideOnTablet: true,
    sections: [
      {
        id: 'schemes-hub',
        label: 'Odisha Welfare & DBT Schemes',
        links: [
          { label: 'All Govt Schemes Hub', href: '/schemes/' },
          { label: 'Subhadra Yojana Odisha (₹50,000)', href: '/subhadra-yojana-odisha/' },
          { label: 'CM-KISAN Odisha (formerly KALIA)', href: '/cm-kisan-odisha/' },
        ],
        featuredTitle: 'Quick Self-Checks',
        featuredLinks: [
          { label: 'Subhadra Eligibility Checker', href: '/subhadra-yojana-odisha/#eligibility-checker' },
          { label: 'CM-KISAN Payout Estimator', href: '/cm-kisan-odisha/#eligibility-checker' },
        ],
      },
      {
        id: 'schemes-india',
        label: 'All-India DBT Schemes',
        links: [
          { label: 'Browse All-India Schemes Roadmap', href: '/schemes/#upcoming-schemes-heading' },
          { label: 'Subhadra vs Other State Schemes', href: '/subhadra-yojana-odisha/#state-comparison' },
          { label: 'CM-KISAN vs PM-KISAN Combo', href: '/cm-kisan-odisha/#kalia-pmkisan' },
        ],
        featuredTitle: 'Student Tie-Ins',
        featuredLinks: [
          { label: 'Krushi Vidya Nidhi (OSSP)', href: '/cm-kisan-odisha/#krushi-vidya-nidhi' },
          { label: 'Official Scam Safety Guide', href: '/subhadra-yojana-odisha/#official-safety' },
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

const EMPTY_POPULAR_COLLEGES: SearchIndexItem[] = [
  {
    t: 'KIIT – Kalinga Institute of Industrial Technology',
    u: '/colleges/kiit-bhubaneswar/',
    k: 'college',
    s: 'Bhubaneswar, Odisha · University',
    sn: 'KIIT Bhubaneswar',
    lg: '/images/colleges/kiit-bhubaneswar.webp',
    ow: 'Private',
  },
  {
    t: 'National Institute of Technology Rourkela',
    u: '/colleges/nit-rourkela/',
    k: 'college',
    s: 'Rourkela, Odisha · Government',
    sn: 'NIT Rourkela',
    lg: '/images/colleges/nit-rourkela.webp',
    ow: 'Government',
  },
  {
    t: 'All India Institute of Medical Sciences Bhubaneswar',
    u: '/colleges/aiims-bhubaneswar/',
    k: 'college',
    s: 'Bhubaneswar, Odisha · Government',
    sn: 'AIIMS Bhubaneswar',
    lg: '/images/colleges/aiims-bhubaneswar.webp',
    ow: 'Government',
  },
];

const EMPTY_POPULAR_EXAMS: SearchIndexItem[] = [
  {
    t: 'JEE Main 2027',
    u: '/exams/jee-main-2027/',
    k: 'exam',
    s: 'National · Engineering',
  },
  {
    t: 'NEET UG 2027',
    u: '/exams/neet-ug-2027/',
    k: 'exam',
    s: 'National · Medical',
  },
  {
    t: 'OJEE 2026',
    u: '/exams/ojee/',
    k: 'exam',
    s: 'State · B.Tech, MBA, MCA',
  },
];

const EMPTY_QUICK_LINKS: SearchIndexItem[] = [
  {
    t: 'CBSE Board 2027 Hub',
    u: '/cbse-board/',
    k: 'board',
    s: 'Date sheet, SQP & syllabus',
  },
  {
    t: 'All Colleges Directory',
    u: '/colleges/',
    k: 'course',
    s: 'Filter by course, city & fees',
  },
];

const FALLBACK_SEARCH_POOL: SearchIndexItem[] = [
  ...EMPTY_POPULAR_COLLEGES,
  ...EMPTY_POPULAR_EXAMS,
  ...EMPTY_QUICK_LINKS,
];

const SEARCH_TYPE_LABEL: Record<SearchItemType, string> = {
  college: 'College',
  exam: 'Exam',
  course: 'Course',
  board: 'Board',
  news: 'Update',
  scholarship: 'Scholarship',
  tool: 'Tool',
  compare: 'Compare',
  guide: 'Guide',
};

function SearchCollegeLogo({ item }: { item: SearchIndexItem }) {
  return <SearchResultLogo item={item} size="sm" />;
}

let cachedSearchIndex: SearchIndexItem[] | null = null;
let cachedSearchPromise: Promise<SearchIndexItem[]> | null = null;

function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedSearchIndex) return Promise.resolve(cachedSearchIndex);
  if (!cachedSearchPromise) {
    cachedSearchPromise = fetch('/search-index.json', { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchIndexItem[]>;
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedSearchIndex = data;
          return data;
        }
        throw new Error('Empty search index');
      })
      .catch((err) => {
        cachedSearchPromise = null;
        throw err;
      });
  }
  return cachedSearchPromise;
}

export function SiteHeader({ siteName }: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { shortlistedSlugs } = useDirectory();

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchIndex, setSearchIndex] = useState<SearchIndexItem[]>(() => cachedSearchIndex ?? []);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [activeResultIdx, setActiveResultIdx] = useState(-1);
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

  // 120ms debounce keeps fast typing smooth without re-scoring on every keystroke
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      setActiveResultIdx(-1);
      return;
    }
    const timer = setTimeout(() => {
      setDebouncedQuery(trimmed);
      setActiveResultIdx(-1);
    }, 120);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const activeCategory = useMemo(
    () => MEGA_MENU.find((m) => m.id === activeMenuId) || null,
    [activeMenuId],
  );

  const activeSection = activeCategory?.sections[activeSectionIdx] || activeCategory?.sections[0] || null;
  const showLeftRail = Boolean(activeCategory && activeCategory.sections.length > 1);

  const ensureSearchIndex = () => {
    if (cachedSearchIndex) {
      if (searchIndex.length === 0) setSearchIndex(cachedSearchIndex);
      setSearchError(false);
      return;
    }
    setSearchLoading(true);
    setSearchError(false);
    void loadSearchIndex()
      .then((data) => {
        setSearchIndex(data);
        setSearchLoading(false);
      })
      .catch(() => {
        setSearchError(true);
        setSearchLoading(false);
      });
  };

  const searchResults = useMemo((): {
    isEmptyQuery: boolean;
    total: number;
    flat: SearchIndexItem[];
    groups: Array<{ label: SearchDisplayGroup | string; items: SearchIndexItem[] }>;
  } => {
    const q = debouncedQuery.trim();
    if (!q) {
      const discoveryGroups = [
        { label: 'Popular Colleges', items: EMPTY_POPULAR_COLLEGES },
        { label: 'Popular Exams', items: EMPTY_POPULAR_EXAMS },
        { label: 'Quick Links', items: EMPTY_QUICK_LINKS },
      ];
      return {
        isEmptyQuery: true,
        total: 0,
        flat: discoveryGroups.flatMap((g) => g.items),
        groups: discoveryGroups,
      };
    }

    const pool = searchIndex.length > 0 ? searchIndex : FALLBACK_SEARCH_POOL;
    const ranked = runSmartSearch(pool, q, { limit: 8 });
    const grouped = groupSearchResults(ranked);
    const orderedFlat = grouped.flatMap((g) => g.entries.map((e) => e.item));

    return {
      isEmptyQuery: false,
      total: orderedFlat.length,
      flat: orderedFlat,
      groups: grouped.map((g) => ({
        label: g.label,
        items: g.entries.map((e) => e.item),
      })),
    };
  }, [debouncedQuery, searchIndex]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const list = searchResults.flat;
    if (e.key === 'ArrowDown') {
      if (list.length === 0) return;
      e.preventDefault();
      if (!searchOpen && !mobileSearchOpen) setSearchOpen(true);
      setActiveResultIdx((prev) => (prev + 1) % list.length);
    } else if (e.key === 'ArrowUp') {
      if (list.length === 0) return;
      e.preventDefault();
      setActiveResultIdx((prev) => (prev <= 0 ? list.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeDesktopSearch(true);
      setMobileSearchOpen(false);
    }
  };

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
    ensureSearchIndex();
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

  // Auto-focus full-screen mobile search input and lazily load unified search index when opened
  useEffect(() => {
    if (mobileSearchOpen) {
      ensureSearchIndex();
      const id = setTimeout(() => mobileSearchInputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    const chosen =
      activeResultIdx >= 0 && searchResults.flat[activeResultIdx]
        ? searchResults.flat[activeResultIdx]
        : searchResults.flat[0];
    const firstHref = chosen?.u || '/colleges/';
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
        {/* Mobile Sticky 56px Bar (< 768px): [Menu] [CENTERED LOGO] [Search] */}
        <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-2.5 md:hidden">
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

          <Link
            prefetch={false}
            href="/"
            aria-label={siteName}
            className="absolute left-1/2 top-1/2 inline-flex shrink-0 -translate-x-1/2 -translate-y-1/2 items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand-logo.png"
              alt={siteName}
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setMobileSearchOpen(true);
            }}
            aria-label="Search colleges, exams, boards, courses and news"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#c2410c]"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Tablet Sticky Top Bar (768px–1023px): [Menu] [CENTERED LOGO] [Search + Saved] */}
        <div className="relative z-50 mx-auto hidden h-14 max-w-7xl items-center justify-between px-4 sm:px-6 md:flex lg:hidden">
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

          <Link
            prefetch={false}
            href="/"
            aria-label={siteName}
            className="absolute left-1/2 top-1/2 inline-flex shrink-0 -translate-x-1/2 -translate-y-1/2 items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand-logo.png"
              alt={siteName}
              width={48}
              height={48}
              className="h-11 w-11 object-contain"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileSearchOpen(true);
              }}
              aria-label="Search colleges, exams, boards, courses and news"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] transition hover:bg-[#f1f5f9] hover:text-[#c2410c]"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link
              prefetch={false}
              href="/colleges/"
              aria-label={`Saved shortlist (${shortlistedSlugs.length})`}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
            >
              <BookmarkIcon className="h-3.5 w-3.5 text-[#c2410c]" filled={shortlistedSlugs.length > 0} />
              <span>Saved</span>
              <span className="num-mono rounded-full bg-white px-1.5 py-0.5 text-[11px] text-[#c2410c]">
                {shortlistedSlugs.length}
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Top Bar (>= 1024px) */}
        <div className="relative z-50 mx-auto hidden max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:flex lg:px-8">
          <Link prefetch={false} href="/" aria-label={siteName} className="inline-flex shrink-0 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand-logo.png"
              alt={siteName}
              width={52}
              height={52}
              className="h-12 w-12 object-contain"
            />
          </Link>

          {/* Desktop Global Search Bar */}
          <div ref={desktopSearchWrapperRef} className="relative z-50 max-w-md flex-1 lg:max-w-lg">
            <form
              onSubmit={handleSearchSubmit}
              toolname="header_global_search"
              tooldescription="Search colleges, courses, entrance exams, school boards, and education updates across TrendingRightNow."
              className="flex h-10 items-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-1 focus-within:border-[#ff5522]"
            >
              <SearchIcon className="ml-2 h-4 w-4 shrink-0 text-[#94a3b8]" />
              <input
                ref={desktopSearchInputRef}
                name="query"
                type="text"
                inputMode="search"
                toolparamdescription="Keywords for a college, course, entrance exam, board, or update to search."
                role="combobox"
                aria-expanded={searchOpen}
                aria-controls="desktop-search-listbox"
                aria-autocomplete="list"
                aria-activedescendant={
                  searchOpen && activeResultIdx >= 0 ? `desktop-search-opt-${activeResultIdx}` : undefined
                }
                value={searchQuery}
                onFocus={openDesktopSearch}
                onKeyDown={handleSearchKeyDown}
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
                aria-label="Search colleges, courses, exams and updates"
                placeholder="Search colleges, courses, exams (e.g. KIIT, BJB, OJEE)"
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
              <div
                id="desktop-search-listbox"
                role="listbox"
                aria-label="Search suggestions"
                className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[430px] overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white text-[#0f172a] shadow-[0_12px_32px_rgba(15,23,42,0.12)]"
              >
                {!searchResults.isEmptyQuery && (
                  <div className="flex items-center justify-between border-b border-[#f1f5f9] bg-[#f8fafc] px-3.5 py-1.5 text-[11px] text-[#475569]">
                    <span>
                      {searchLoading && searchIndex.length === 0
                        ? 'Searching…'
                        : searchError
                          ? 'Showing quick results (index unavailable)'
                          : `${searchResults.total} relevant result${searchResults.total === 1 ? '' : 's'}`}
                    </span>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setSearchQuery('');
                        setDebouncedQuery('');
                        setActiveResultIdx(-1);
                        desktopSearchInputRef.current?.focus();
                      }}
                      className="font-semibold text-[#c2410c] hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {searchResults.groups.map((group) => (
                  <div key={group.label} className="border-b border-[#f1f5f9] p-2 last:border-b-0">
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.4px] text-[#64748b]">
                      {group.label}
                    </div>
                    {group.items.map((item) => {
                      const flatIdx = searchResults.flat.findIndex((f) => f.u === item.u);
                      const isSelected = flatIdx === activeResultIdx;
                      const isCollege = item.k === 'college';
                      return (
                        <Link
                          prefetch={false}
                          key={item.u}
                          id={`desktop-search-opt-${flatIdx}`}
                          role="option"
                          aria-selected={isSelected}
                          href={item.u}
                          onMouseEnter={() => setActiveResultIdx(flatIdx)}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => closeDesktopSearch(true)}
                          className={`flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 transition ${
                            isSelected ? 'bg-[#fff3ee]' : 'hover:bg-[#f8fafc]'
                          }`}
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <SearchCollegeLogo item={item} />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate text-[13px] font-semibold text-[#0f172a]">
                                  {item.t}
                                </span>
                                <span className="shrink-0 rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]">
                                  {SEARCH_TYPE_LABEL[item.k]}
                                </span>
                              </div>
                              {item.s && (
                                <div className="mt-0.5 truncate text-[11px] text-[#64748b]">{item.s}</div>
                              )}
                            </div>
                          </div>
                          <ArrowRightIcon
                            className={`h-3.5 w-3.5 shrink-0 transition ${
                              isSelected ? 'text-[#c2410c]' : 'text-[#94a3b8]'
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>
                ))}

                {!searchResults.isEmptyQuery && searchResults.total === 0 && !searchLoading && (
                  <div className="p-4 text-center text-xs text-[#475569]">
                    No close matches for &ldquo;{debouncedQuery}&rdquo;. Try KIIT, BJB, SOA, ITER, Ravenshaw, OJEE, JEE Main, B.Tech, or MBA.
                  </div>
                )}

                {searchError && searchResults.isEmptyQuery && (
                  <div className="border-t border-[#f1f5f9] bg-[#fef2f2] px-3.5 py-2 text-[11px] text-[#b91c1c]">
                    Live index could not load — showing popular verified links.
                  </div>
                )}
              </div>
            )}
          </div>

          <Link prefetch={false}
            href="/colleges/"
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
                    <Link prefetch={false}
                      href={cat.href}
                      onClick={() => {
                        clearHoverTimers();
                        closeDesktopSearch(true);
                        setActiveMenuId(null);
                      }}
                      className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 px-2.5 py-2.5 text-xs font-medium tracking-wide transition lg:px-3 ${
                        isActive
                          ? 'border-[#c2410c] text-[#c2410c]'
                          : 'border-transparent text-slate-800 hover:border-[#c2410c] hover:text-[#c2410c]'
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
                              ? 'border-l-4 border-[#c2410c] bg-white text-[#c2410c]'
                              : 'text-slate-700 hover:bg-white hover:text-[#c2410c]'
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
                        <Link prefetch={false}
                          href={item.href}
                          onClick={() => {
                            clearHoverTimers();
                            setActiveMenuId(null);
                          }}
                          className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-orange-50 hover:text-[#c2410c]"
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
                          {feat.href.endsWith('.xml') ? (
                            <a
                              href={feat.href}
                              onClick={() => {
                                clearHoverTimers();
                                setActiveMenuId(null);
                              }}
                              className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-white hover:text-[#c2410c]"
                            >
                              <span>{feat.label}</span>
                              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c] opacity-85" />
                            </a>
                          ) : (
                            <Link prefetch={false}
                              href={feat.href}
                              onClick={() => {
                                clearHoverTimers();
                                setActiveMenuId(null);
                              }}
                              className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-white hover:text-[#c2410c]"
                            >
                              <span>{feat.label}</span>
                              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c] opacity-85" />
                            </Link>
                          )}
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

      {/* Full-Screen Mobile & Tablet Search Overlay (< 1024px) */}
      {mobileSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search India College & Exam Hub"
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex h-14 items-center gap-2 border-b border-[#e2e8f0] px-2.5">
            <form
              onSubmit={handleSearchSubmit}
              toolname="mobile_global_search"
              tooldescription="Search colleges, courses, entrance exams, school boards, and education updates across TrendingRightNow on mobile."
              className="relative flex flex-1 items-center"
            >
              <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-[#94a3b8]" />
              <input
                ref={mobileSearchInputRef}
                name="query"
                type="search"
                toolparamdescription="Keywords for a college, course, entrance exam, board, or update to search."
                role="combobox"
                aria-expanded={mobileSearchOpen}
                aria-controls="mobile-search-listbox"
                aria-autocomplete="list"
                aria-activedescendant={
                  mobileSearchOpen && activeResultIdx >= 0 ? `mobile-search-opt-${activeResultIdx}` : undefined
                }
                value={searchQuery}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, courses, exams (KIIT, BJB, OJEE)"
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

          <div
            id="mobile-search-listbox"
            role="listbox"
            aria-label="Mobile search suggestions"
            className="flex-1 space-y-3 overflow-y-auto p-3.5"
          >
            {!searchResults.isEmptyQuery && (
              <div className="flex items-center justify-between text-[11px] text-[#475569]">
                <span>
                  {searchLoading && searchIndex.length === 0
                    ? 'Searching…'
                    : searchError
                      ? 'Showing quick results (index unavailable)'
                      : `${searchResults.total} relevant result${searchResults.total === 1 ? '' : 's'}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDebouncedQuery('');
                    setActiveResultIdx(-1);
                    mobileSearchInputRef.current?.focus();
                  }}
                  className="font-semibold text-[#c2410c] hover:underline"
                >
                  Clear
                </button>
              </div>
            )}

            {searchResults.groups.map((group) => (
              <div key={group.label}>
                <div className="mb-1.5 px-1 text-[10px] font-semibold uppercase tracking-[0.4px] text-[#64748b]">
                  {group.label}
                </div>
                <div className="divide-y divide-[#f1f5f9] rounded-xl border border-[#e2e8f0] bg-white">
                  {group.items.map((item) => {
                    const flatIdx = searchResults.flat.findIndex((f) => f.u === item.u);
                    const isSelected = flatIdx === activeResultIdx;
                    const isCollege = item.k === 'college';
                    return (
                      <Link
                        prefetch={false}
                        key={item.u}
                        id={`mobile-search-opt-${flatIdx}`}
                        role="option"
                        aria-selected={isSelected}
                        href={item.u}
                        onClick={() => setMobileSearchOpen(false)}
                        className={`flex min-h-[48px] items-center justify-between gap-2.5 px-3 py-2.5 ${
                          isSelected ? 'bg-[#fff3ee]' : 'hover:bg-[#f8fafc]'
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <SearchCollegeLogo item={item} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-[13px] font-semibold text-[#0f172a]">
                                {item.t}
                              </span>
                              <span className="shrink-0 rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]">
                                {SEARCH_TYPE_LABEL[item.k]}
                              </span>
                            </div>
                            {item.s && (
                              <div className="mt-0.5 truncate text-[11px] text-[#64748b]">{item.s}</div>
                            )}
                          </div>
                        </div>
                        <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {!searchResults.isEmptyQuery && searchResults.total === 0 && !searchLoading && (
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-center text-xs text-[#475569]">
                No close matches for &ldquo;{debouncedQuery}&rdquo;. Try KIIT, BJB, SOA, ITER, Ravenshaw, OJEE, JEE Main, B.Tech, or MBA.
              </div>
            )}

            {searchError && searchResults.isEmptyQuery && (
              <div className="rounded-lg bg-[#fef2f2] px-3 py-2 text-[11px] text-[#b91c1c]">
                Live index could not load — showing popular verified links.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Slide-Over Accordion Drawer (< 1024px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/45 transition-opacity"
          />

          <div className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-white text-[#0f172a] shadow-2xl">
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#e2e8f0] px-4">
              <Link prefetch={false}
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={siteName}
                className="inline-flex items-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand-logo.png"
                  alt={siteName}
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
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
                      <Link prefetch={false}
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
                        {dedupedLinks.map((lnk) =>
                          lnk.href.endsWith('.xml') ? (
                            <a
                              key={lnk.href}
                              href={lnk.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium text-[#1e293b] hover:bg-white hover:text-[#c2410c]"
                            >
                              <span>{lnk.label}</span>
                              <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                            </a>
                          ) : (
                            <Link prefetch={false}
                              key={lnk.href}
                              href={lnk.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium text-[#1e293b] hover:bg-white hover:text-[#c2410c]"
                            >
                              <span>{lnk.label}</span>
                              <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[#e2e8f0] bg-[#f8fafc] p-3">
              <Link prefetch={false}
                href="/colleges/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-2 text-xs font-semibold text-[#0f172a]"
              >
                <BookmarkIcon className="h-3.5 w-3.5 text-[#c2410c]" filled={shortlistedSlugs.length > 0} />
                <span>Saved ({shortlistedSlugs.length})</span>
              </Link>
              <Link prefetch={false}
                href="/boards/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#e2e8f0] bg-white px-2 text-xs font-semibold text-[#0f172a]"
              >
                All Boards
              </Link>
              <Link prefetch={false}
                href="/compare/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#c2410c] px-2 text-xs font-semibold text-white"
              >
                Compare
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
