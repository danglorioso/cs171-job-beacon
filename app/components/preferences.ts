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
  /** One of JOB_TYPES from setup; Settings also accepts typed text. */
  jobType: string | null;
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

// Figma example values, shown wherever a field isn't set yet so screens still match the designs before setup.
export const EXAMPLE_LOCATION = "Medford, MA";
export const EXAMPLE_JOB_TYPE: JobType = "Full-time";
export const EXAMPLE_BENEFITS: Benefit[] = ["Health Insurance"];
// The home Figma's "≤ 30 mins" example; the scenario card equates 30 minutes with 10 miles by car.
export const EXAMPLE_RANGE_MILES = 10;

export const formatSalary = (perHour: number) => `>$${perHour}/hr`;
export const formatMiles = (miles: number) => `${miles} miles`;
export const formatCompanySize = (min: number) => `>${min.toLocaleString("en-US")} employees`;
export const formatBenefits = (b: Benefit[]) => b.join(", ");

/** Saved benefits, or the example while setup is incomplete. Once setup is complete, empty means "none". */
export const effectiveBenefits = (p: Preferences): Benefit[] =>
  p.benefits.length > 0 || isComplete(p) ? p.benefits : EXAMPLE_BENEFITS;

// ---- "YOUR MUST-HAVES" pills (home and job details) ----

export type MustHaveKind = "jobType" | "distance" | "salary" | "companySize" | "benefits";
export type MustHave = { kind: MustHaveKind; label: string };

const sentenceCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

// Wording follows the home Figma; any field not saved yet shows that design's example.
// All selected benefits share one pill. Salary gets its own pill once it's set.
export function mustHaves(p: Preferences): MustHave[] {
  const range = p.locationRangeMiles === null ? "≤ 30 mins" : `≤ ${p.locationRangeMiles} miles`;
  const benefits = effectiveBenefits(p);
  const pills: MustHave[] = [
    { kind: "jobType", label: p.jobType ?? EXAMPLE_JOB_TYPE },
    { kind: "distance", label: `${range} from ${p.location ?? EXAMPLE_LOCATION}` },
  ];
  if (p.salaryMinPerHour !== null) pills.push({ kind: "salary", label: formatSalary(p.salaryMinPerHour) });
  pills.push({
    kind: "companySize",
    label: `${(p.companySizeMin ?? COMPANY_SIZE_INITIAL).toLocaleString("en-US")}+ employees`,
  });
  if (benefits.length > 0) pills.push({ kind: "benefits", label: benefits.map(sentenceCase).join(", ") });
  return pills;
}

// ---- Settings sliders: position 0 (left) to 1 (right), on the same scales as setup ----

type Range = { min: number; max: number; step: number };

export const rangeToPosition = (value: number, r: Range) =>
  Math.min(1, Math.max(0, (value - r.min) / (r.max - r.min)));
export const positionToRange = (position: number, r: Range) =>
  Math.min(r.max, Math.max(r.min, r.min + Math.round((position * (r.max - r.min)) / r.step) * r.step));

const LAST_SIZE = COMPANY_SIZES.length - 1;
export const companySizeToPosition = (min: number) =>
  Math.max(0, COMPANY_SIZES.indexOf(min as (typeof COMPANY_SIZES)[number])) / LAST_SIZE;
export const positionToCompanySize = (position: number) => COMPANY_SIZES[Math.round(position * LAST_SIZE)];
