"use client";

import { useEffect, useState } from "react";
import BeaconIcon from "../components/BeaconIcon";

const SLEEP_AFTER_MS = 60_000;

const GOLD = "#C9A22F";
const PRACTICE_BLUE = "#505EF5";
const CREAM = "#F3F3EF";
const PILL_GRAY = "#D9D9D9";

function BellIcon() {
  return (
    <svg width="27" height="33" viewBox="4 2.5 16 19.5" fill="currentColor" aria-hidden="true">
      <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="37" height="37" viewBox="2.7 2.7 18.6 18.6" fill="currentColor" aria-hidden="true">
      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
    </svg>
  );
}

function HourglassIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="3 3 18 18" fill="currentColor" aria-hidden="true">
      <path d="M3 3h18v2.2H3zM3 18.8h18V21H3zM5 5.2h14L12 12zM12 12l7 6.8H5z" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg width="12" height="15.5" viewBox="5 3 14 18" fill="currentColor" aria-hidden="true">
      <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15-5-2.18L7 18V5h10v13z" />
    </svg>
  );
}

function MicIcon({ height = 15.5 }: { height?: number }) {
  return (
    <svg
      width={(height * 14) / 19}
      height={height}
      viewBox="5 2 14 19"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
    </svg>
  );
}

function LongArrowIcon() {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <path
        d="M0 5h15M11 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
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
        className="flex h-full min-h-full flex-col text-black"
        onPointerDown={handleActivity}
        onClickCapture={blockWhileAsleep}
      >
        <header className="flex h-[63px] shrink-0 items-center justify-center gap-[10px] bg-white pr-[20px]">
          <BeaconIcon size={34} />
          <span className="text-[28px] font-bold leading-none">Job Beacon</span>
        </header>

        <main
          className="relative flex-1 min-h-0"
          style={{ backgroundColor: CREAM }}
        >
          <div className="absolute inset-x-0 top-[85px] flex items-baseline justify-center gap-[18px] leading-none">
            <span className="text-[88px] font-bold tracking-[-0.02em]">{clockMain}</span>
            <span className="text-[63px] font-normal">{clockPeriod}</span>
          </div>
          <p className="absolute inset-x-0 top-[177px] text-center text-[15px] leading-[18px]">
            312 new posts scanned today &bull; 0 matches
          </p>

          <div className="absolute inset-x-0 bottom-[20px] flex justify-between pl-[28px] pr-[25px]">
            <div className="flex h-[51px] w-[351px] items-center gap-[9px] rounded-[14px] bg-white pl-[20px] text-[15px] leading-none">
              <HourglassIcon size={14} />
              NO NEW JOBS &bull; CHECKED 4 MINS AGO
            </div>
            <div className="flex h-[51px] w-[381px] items-center rounded-[14px] bg-white pl-[25px] pr-[13px] text-[15px] leading-none">
              <MicIcon height={14} />
              <span className="ml-[8px]">INTERVIEW PRACTICE</span>
              <button
                type="button"
                className="ml-auto flex h-[31px] w-[93px] items-center justify-center rounded-[4px] text-[15px] font-bold text-white"
                style={{ backgroundColor: PRACTICE_BLUE }}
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
      className="flex h-full min-h-full flex-col text-black"
      onPointerDown={handleActivity}
    >
      <header className="relative flex h-[62px] shrink-0 items-center bg-white pl-[37px] pr-[35px]">
        <BeaconIcon size={34} />
        <span className="ml-[10px] text-[28px] font-bold leading-none">Job Beacon</span>

        <span className="absolute left-[51.4%] -translate-x-1/2 text-[24px] leading-none">
          {time ?? "--:--"}
        </span>

        <div className="ml-auto flex items-center gap-[30px]">
          <button type="button" aria-label="Notifications" className="flex">
            <BellIcon />
          </button>
          <button type="button" aria-label="Settings" className="flex">
            <GearIcon />
          </button>
        </div>
      </header>

      <main
        className="grid flex-1 min-h-0 grid-cols-[400fr_383fr] gap-x-[22px] pt-[16px] pb-[20px] pl-[24px] pr-[25px]"
        style={{ backgroundColor: CREAM }}
      >
        <section className="flex min-h-0 flex-col rounded-[17px] bg-white pt-[23px] pb-[21px] px-[27px]">
          <div className="flex items-center gap-[8px] text-[20px] font-bold leading-[24px]">
            <HourglassIcon />
            Watching for jobs that fit you...
          </div>
          <p className="mt-[18px] text-[15px] leading-[19px]">
            Last checked 4 mins ago &bull; 312 new posts scanned today &bull; 0 met
            all your must-haves
          </p>

          <div className="mt-auto">
            <p className="text-[15px] leading-[18px]">YOUR MUST-HAVES</p>
            <div className="mt-[12px] flex flex-wrap gap-[7px]">
              {MUST_HAVES.map((tag) => (
                <span
                  key={tag}
                  className="flex h-[29px] items-center rounded-[5px] px-[7px] text-[15px] leading-none"
                  style={{ backgroundColor: PILL_GRAY }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="flex min-h-0 flex-col gap-[19px]">
          <section className="h-[108px] shrink-0 rounded-[17px] bg-white pt-[13px] px-[23px]">
            <div className="flex items-center gap-[8px] pl-[2px] text-[15px] leading-[18px]">
              <BookmarkIcon />
              YOUR JOBS
            </div>
            <p className="mt-[4px] text-[20px] font-bold leading-[24px]">
              3 saved jobs &bull; 2 applied
            </p>
            <p
              className="mt-[6px] flex items-center gap-[7px] text-[15px] leading-[18px]"
              style={{ color: GOLD }}
            >
              Northfield Dynamics closes in 2 days (11/11)
              <LongArrowIcon />
            </p>
          </section>

          <section className="flex min-h-0 flex-1 flex-col rounded-[17px] bg-white pt-[15px] px-[23px]">
            <div className="flex items-center gap-[8px] pl-[2px] text-[15px] leading-[18px]">
              <MicIcon />
              INTERVIEW PRACTICE
            </div>
            <p className="mt-[12px] text-[20px] font-bold leading-[24px]">
              Mystic Motion Labs
            </p>
            <p className="mt-[6px] text-[15px] leading-[18px]">
              Applied 3 days ago &bull; 5 questions ready
            </p>
            <button
              type="button"
              className="mt-[20px] ml-[8px] flex h-[31px] w-[94px] items-center justify-center rounded-[4px] text-[15px] font-bold text-white"
              style={{ backgroundColor: PRACTICE_BLUE }}
            >
              Practice
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
