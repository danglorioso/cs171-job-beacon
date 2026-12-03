"use client";

import { useMemo, useSyncExternalStore } from "react";

// Settings are saved in the browser (localStorage) so they survive reloads on the phone.
// Slider values are stored as a position from 0 (left) to 1 (right); the labels are derived from them.

export type JobPrefs = {
  location: string;
  jobType: string;
  locationRange: number;
  salary: number;
  companySize: number;
  benefits: string[];
};

export type AlarmSettings = {
  brightness: number;
  quietHours: boolean;
  from: number;
  to: number;
};

// Defaults reproduce the example values and slider positions in the Figma designs.
export const DEFAULT_JOB_PREFS: JobPrefs = {
  location: "Medford, MA",
  jobType: "Full-time",
  locationRange: 0.523,
  salary: 0.389,
  companySize: 0.389,
  benefits: ["Health Insurance"],
};

export const DEFAULT_ALARM: AlarmSettings = {
  brightness: 0.602,
  quietHours: true,
  from: 0.862,
  to: 0.218,
};

const JOB_KEY = "job-beacon:job-preferences";
const ALARM_KEY = "job-beacon:alarm";
const CHANGE_EVENT = "job-beacon:settings-changed";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function useStored<T extends object>(key: string, defaults: T): T {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
  return useMemo(() => {
    if (!raw) return defaults;
    try {
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }, [raw, defaults]);
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable (e.g. private browsing): the change just won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const useJobPrefs = () => useStored(JOB_KEY, DEFAULT_JOB_PREFS);
export const useAlarm = () => useStored(ALARM_KEY, DEFAULT_ALARM);

export function saveJobPrefs(changes: Partial<JobPrefs>) {
  let current = DEFAULT_JOB_PREFS;
  try {
    current = { ...DEFAULT_JOB_PREFS, ...JSON.parse(read(JOB_KEY) ?? "{}") };
  } catch {}
  write(JOB_KEY, { ...current, ...changes });
}

export function saveAlarm(settings: AlarmSettings) {
  write(ALARM_KEY, settings);
}

/** Reset simulation: back to the Figma defaults. */
export function clearSettings() {
  try {
    window.localStorage.removeItem(JOB_KEY);
    window.localStorage.removeItem(ALARM_KEY);
  } catch {
    // Storage unavailable: nothing was saved.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// ---- Labels shown for slider positions ----

function hourLabel(hour: number) {
  const h = ((hour % 24) + 24) % 24;
  const twelve = h % 12 === 0 ? 12 : h % 12;
  return `${twelve}${h < 12 ? "am" : "pm"}`;
}

// Quiet hours: "from" spans 6pm–12am, "to" spans 12am–6pm, in whole hours.
export const fromLabel = (v: number) => hourLabel(18 + Math.round(v * 6));
export const toLabel = (v: number) => hourLabel(Math.round(v * 18));

// Location range: 0–40 miles in steps of 5.
export const locationRangeLabel = (v: number) => `${Math.round(v * 8) * 5} miles`;

// Salary: $0–$72 per hour.
export const salaryLabel = (v: number) => `>$${Math.round(v * 72)}/hr`;

// Company size: preset steps.
const COMPANY_SIZES = [1, 10, 50, 100, 250, 500, 1000, 5000];
export const companySizeLabel = (v: number) =>
  `>${COMPANY_SIZES[Math.round(v * (COMPANY_SIZES.length - 1))]} employees`;

export const benefitsLabel = (benefits: string[]) => (benefits.length ? benefits.join(", ") : "None");
