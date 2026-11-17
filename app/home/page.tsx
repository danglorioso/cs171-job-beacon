"use client";

import { useEffect, useState } from "react";

const SLEEP_AFTER_MS = 60_000;

function BeaconIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      className={`inline-block align-[-0.15em] ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="#7C8FE0" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="6" stroke="#7C8FE0" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.4" fill="#7C8FE0" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5c-3 0-5 2.2-5 5.5v3.2c0 .7-.3 1.4-.8 1.9L5 15.5h14l-1.2-1.4c-.5-.5-.8-1.2-.8-1.9V9c0-3.3-2-5.5-5-5.5Z"
        fill="currentColor"
      />
      <path
        d="M9.5 18a2.5 2.5 0 0 0 5 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
      <path
        d="M12 3v2.2M12 18.8V21M21 12h-2.2M5.2 12H3M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HourglassIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3h12M6 21h12M7 3c0 4 10 4 10 8s-10 4-10 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3h12v18l-6-4-6 4V3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="2" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5 11a7 7 0 0 0 14 0M12 18v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function useClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    }
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

const MUST_HAVES = [
  "Full-time",
  "≤ 30 mins from Medford, MA",
  "100+ employees",
  "Health insurance",
];

export default function HomeScreen() {
  const time = useClock();
  const [asleep, setAsleep] = useState(false);
  const [lastActivity, setLastActivity] = useState(0);

  useEffect(() => {
    if (asleep) return;
    const id = setTimeout(() => setAsleep(true), SLEEP_AFTER_MS);
    return () => clearTimeout(id);
  }, [asleep, lastActivity]);

  function handleActivity() {
    setLastActivity(Date.now());
    if (asleep) setAsleep(false);
  }

  function blockWhileAsleep(e: React.MouseEvent) {
    if (asleep) e.stopPropagation();
  }

  if (asleep) {
    const [clockMain, clockPeriod] = (time ?? "--:--").split(" ");
    return (
      <div
        className="flex h-full min-h-full flex-col"
        onPointerDown={handleActivity}
        onClickCapture={blockWhileAsleep}
      >
        <header className="flex h-12 shrink-0 items-center justify-center border-b border-neutral-200 bg-white px-4">
          <div className="flex items-center gap-1.5 text-[15px] font-extrabold text-neutral-900">
            <BeaconIcon className="text-lg" />
            Job Beacon
          </div>
        </header>

        <main className="flex flex-1 min-h-0 flex-col items-center justify-center gap-2.5 bg-[#F2F0E7] px-4 text-center">
          <div className="flex items-baseline gap-2">
            <span className="text-[54px] font-extrabold leading-none text-neutral-900">
              {clockMain}
            </span>
            <span className="text-2xl text-neutral-900">{clockPeriod}</span>
          </div>
          <p className="text-xs text-neutral-600">
            312 new posts scanned today &bull; 0 matches
          </p>

          <div className="mt-4 flex w-full items-stretch gap-2.5">
            <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-[11px] font-medium text-neutral-700">
              <HourglassIcon />
              NO NEW JOBS &bull; CHECKED 4 MINS AGO
            </div>
            <div className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-700">
                <MicIcon />
                INTERVIEW PRACTICE
              </span>
              <button
                type="button"
                className="shrink-0 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white"
              >
                Practice
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div
      className="flex h-full min-h-full flex-col"
      onPointerDown={handleActivity}
    >
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4">
        <div className="flex items-center gap-1.5 text-[15px] font-extrabold text-neutral-900">
          <BeaconIcon className="text-lg" />
          Job Beacon
        </div>
        <div className="text-sm font-medium text-neutral-800">{time ?? "--:--"}</div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-full p-1.5 text-neutral-900"
          >
            <BellIcon />
          </button>
          <button
            type="button"
            aria-label="Settings"
            className="rounded-full p-1.5 text-neutral-900"
          >
            <GearIcon />
          </button>
        </div>
      </header>

      <main className="grid flex-1 min-h-0 grid-cols-2 gap-2.5 overflow-y-auto bg-[#F2F0E7] p-2.5">
        <section className="flex min-h-0 flex-col rounded-2xl border border-neutral-200 bg-white p-3.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-neutral-900">
            <HourglassIcon />
            Watching for jobs that fit you&hellip;
          </div>
          <p className="mt-2 text-[11.5px] leading-snug text-neutral-600">
            Last checked 4 mins ago &bull; 312 new posts scanned today &bull; 0 met
            all your must-haves
          </p>

          <div className="mt-auto">
            <p className="text-[10.5px] font-semibold tracking-wide text-neutral-500">
              YOUR MUST-HAVES
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {MUST_HAVES.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-200 px-2.5 py-1 text-[10.5px] font-medium text-neutral-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="flex min-h-0 flex-col gap-2.5">
          <section className="rounded-2xl border border-neutral-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-wide text-neutral-500">
              <BookmarkIcon />
              YOUR JOBS
            </div>
            <p className="mt-1 text-sm font-bold text-neutral-900">
              3 saved jobs &bull; 2 applied
            </p>
            <p className="mt-1 text-[11.5px] font-semibold text-amber-700">
              Northfield Dynamics closes in 2 days (11/11) &rarr;
            </p>
          </section>

          <section className="flex min-h-0 flex-1 flex-col rounded-2xl border border-neutral-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-wide text-neutral-500">
              <MicIcon />
              INTERVIEW PRACTICE
            </div>
            <p className="mt-1 text-sm font-bold text-neutral-900">
              Mystic Motion Labs
            </p>
            <p className="mt-1 text-[11.5px] text-neutral-600">
              Applied 3 days ago &bull; 5 questions ready
            </p>
            <button
              type="button"
              className="mt-2 w-fit rounded-lg bg-indigo-600 px-3 py-1.5 text-[11.5px] font-bold text-white"
            >
              Practice
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
