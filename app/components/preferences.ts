"use client";

import { useCallback, useSyncExternalStore } from "react";

export const JOB_TYPES = ["Internship", "Part-time", "Full-time"] as const;
export type JobType = (typeof JOB_TYPES)[number];

export const BENEFITS = ["Dental", "Health Insurance", "401k Match"] as const;
export type Benefit = (typeof BENEFITS)[number];

export const LOCATION_RANGE = { min: 5, max: 100, step: 5, initial: 20 } as const;
export const SALARY_RANGE = { min: 15, max: 100, step: 1, initial: 28 } as const;
export const COMPANY_SIZES = [10, 50, 100, 500, 1000, 5000] as const;
export const COMPANY_SIZE_INITIAL = 100;

// null / empty means "not set yet".
export type Preferences = {
  location: string | null;
  jobType: JobType | null;
  salaryMinPerHour: number | null;
  locationRangeMiles: number | null;
  companySizeMin: number | null;
  benefits: Benefit[];
};

const EMPTY: Preferences = {
  location: null,
  jobType: null,
  salaryMinPerHour: null,
  locationRangeMiles: null,
  companySizeMin: null,
  benefits: [],
};

const STORAGE_KEY = "jobBeacon.preferences";
const listeners = new Set<() => void>();
let cache: Preferences | null = null;

function read(): Preferences {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Saved job preferences, shared by setup and settings and persisted to localStorage. */
export function usePreferences() {
  const preferences = useSyncExternalStore(subscribe, read, () => EMPTY);
  const updatePreferences = useCallback((patch: Partial<Preferences>) => {
    cache = { ...read(), ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    listeners.forEach((l) => l());
  }, []);
  return [preferences, updatePreferences] as const;
}

export function clearPreferences() {
  localStorage.removeItem(STORAGE_KEY);
  cache = null;
  listeners.forEach((l) => l());
}

/** All required fields are set. Benefits are optional. */
export function isComplete(p: Preferences) {
  return (
    p.location !== null &&
    p.jobType !== null &&
    p.salaryMinPerHour !== null &&
    p.locationRangeMiles !== null &&
    p.companySizeMin !== null
  );
}

export const formatSalary = (perHour: number) => `>$${perHour}/hr`;
export const formatMiles = (miles: number) => `${miles} miles`;
export const formatCompanySize = (min: number) => `>${min.toLocaleString("en-US")} employees`;
export const formatBenefits = (b: Benefit[]) => b.join(", ");
