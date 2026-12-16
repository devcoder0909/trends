'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CompactCollegeInfo } from '@/lib/data/colleges';

export type { CompactCollegeInfo };

export interface SearchCollegeEntry {
  slug: string;
  name: string;
  shortName: string;
  cityName: string;
  district?: string;
  ownership: string;
  institutionType: string;
  naacGrade?: string;
  nirfSummary?: string;
  feeSummary?: string;
  placementSummary?: string;
  exams: string[];
  courses: string[];
  officialWebsite?: string;
  logoUrl?: string;
}

interface DirectoryContextValue {
  allColleges: SearchCollegeEntry[];
  shortlistedSlugs: string[];
  compareSlugs: string[];
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (open: boolean) => void;
  toggleShortlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  ensureCollegesLoaded: () => void;
}

const DirectoryContext = createContext<DirectoryContextValue | null>(null);

const SHORTLIST_KEY = 'odisha_college_shortlist_v1';
const COMPARE_KEY = 'odisha_college_compare_v1';

let cachedIndexPromise: Promise<SearchCollegeEntry[]> | null = null;
let cachedIndexData: SearchCollegeEntry[] | null = null;

function fetchCollegesIndex(): Promise<SearchCollegeEntry[]> {
  if (cachedIndexData) return Promise.resolve(cachedIndexData);
  if (!cachedIndexPromise) {
    cachedIndexPromise = fetch('/colleges-index.json', { credentials: 'same-origin' })
      .then((res) => (res.ok ? (res.json() as Promise<SearchCollegeEntry[]>) : []))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedIndexData = data;
          return data;
        }
        cachedIndexPromise = null;
        return [];
      })
      .catch(() => {
        cachedIndexPromise = null;
        return [];
      });
  }
  return cachedIndexPromise;
}

export function DirectoryProvider({ children }: { children: React.ReactNode }) {
  const [allColleges, setAllColleges] = useState<SearchCollegeEntry[]>(() => cachedIndexData ?? []);
  const [shortlistedSlugs, setShortlistedSlugs] = useState<string[]>([]);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);

  const ensureCollegesLoaded = useCallback(() => {
    if (cachedIndexData) {
      setAllColleges((prev) => (prev.length > 0 ? prev : cachedIndexData!));
      return;
    }
    void fetchCollegesIndex().then((data) => {
      if (data.length > 0) setAllColleges(data);
    });
  }, []);

  useEffect(() => {
    try {
      const savedShortlist = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || '[]');
      const hasShortlist = Array.isArray(savedShortlist) && savedShortlist.length > 0;
      if (Array.isArray(savedShortlist)) setShortlistedSlugs(savedShortlist);
      const savedCompare = JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
      const hasCompare = Array.isArray(savedCompare) && savedCompare.length > 0;
      if (Array.isArray(savedCompare)) setCompareSlugs(savedCompare.slice(0, 3));
      if (hasShortlist || hasCompare) {
        ensureCollegesLoaded();
      }
    } catch {
      // ignore storage errors
    }
  }, [ensureCollegesLoaded]);

  const toggleShortlist = (slug: string) => {
    ensureCollegesLoaded();
    setShortlistedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleCompare = (slug: string) => {
    ensureCollegesLoaded();
    setCompareSlugs((prev) => {
      let next: string[];
      if (prev.includes(slug)) {
        next = prev.filter((s) => s !== slug);
      } else if (prev.length >= 3) {
        next = [...prev.slice(1), slug];
      } else {
        next = [...prev, slug];
      }
      try {
        localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const clearCompare = () => {
    setCompareSlugs([]);
    setCompareDrawerOpen(false);
    try {
      localStorage.removeItem(COMPARE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <DirectoryContext.Provider
      value={{
        allColleges,
        shortlistedSlugs,
        compareSlugs,
        compareDrawerOpen,
        setCompareDrawerOpen,
        toggleShortlist,
        toggleCompare,
        clearCompare,
        ensureCollegesLoaded,
      }}
    >
      {children}
    </DirectoryContext.Provider>
  );
}

export function useDirectory() {
  const ctx = useContext(DirectoryContext);
  if (!ctx) {
    throw new Error('useDirectory must be used inside DirectoryProvider');
  }
  return ctx;
}
