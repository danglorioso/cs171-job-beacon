"use client";

import { useMemo, useSyncExternalStore } from "react";

// Alarm settings are saved in the browser (localStorage) so they survive reloads on the phone.
// Slider values are stored as a position from 0 (left) to 1 (right); the labels are derived from them.
// Job preferences live in app/components/preferences.ts, shared with setup and home.

export type AlarmSettings = {
  brightness: number;
  quietHours: boolean;
  from: number;
  to: number;
};

// Defaults reproduce the example values and slider positions in the Figma designs.
export const DEFAULT_ALARM: AlarmSettings = {
  brightness: 0.602,
  quietHours: true,
  from: 0.862,
  to: 0.218,
};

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

export const useAlarm = () => useStored(ALARM_KEY, DEFAULT_ALARM);

export function saveAlarm(settings: AlarmSettings) {
  write(ALARM_KEY, settings);
}

/** Reset simulation: back to the Figma defaults. */
export function clearSettings() {
  try {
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
