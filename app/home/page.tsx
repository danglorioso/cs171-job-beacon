"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import JobBeaconHeader, { useLiveClock } from "../components/JobBeaconHeader";
import {
  BookmarkIcon,
  HourglassIcon,
  LongArrowIcon,
  MicIcon,
} from "../components/icons";
import { formatSalary, isComplete, usePreferences, type Preferences } from "../components/preferences";
import { CenteredBrandHeader, StatusPills } from "../components/StatusChrome";
import { ACTION_BLUE, CREAM, GOLD, PILL_GRAY } from "../components/tokens";

const SLEEP_AFTER_MS = 60_000;

const sentenceCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

// Home-screen wording follows the home Figma; any field not saved yet shows that design's example.
// Benefits are optional, so once setup is complete an empty selection means "no benefits pill", not "unset".
function mustHaves(p: Preferences): string[] {
  const range = p.locationRangeMiles === null ? "≤ 30 mins" : `≤ ${p.locationRangeMiles} miles`;
  const benefits =
    p.benefits.length > 0
      ? p.benefits.map(sentenceCase).join(", ")
      : isComplete(p)
        ? null
        : "Health insurance";
  const pills = [
    p.jobType ?? "Full-time",
    `${range} from ${p.location ?? "Medford, MA"}`,
    p.companySizeMin === null ? "100+ employees" : `${p.companySizeMin.toLocaleString("en-US")}+ employees`,
  ];
  if (p.salaryMinPerHour !== null) pills.splice(2, 0, formatSalary(p.salaryMinPerHour));
  if (benefits) pills.push(benefits);
  return pills;
}

export default function HomeScreen() {
  const time = useLiveClock();
  const [prefs] = usePreferences();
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
        <CenteredBrandHeader />

        <main className="relative flex-1 min-h-0" style={{ backgroundColor: CREAM }}>
          <div className="absolute inset-x-0 top-[85px] flex items-baseline justify-center gap-[18px] leading-none">
            <span className="text-[88px] font-bold tracking-[-0.02em]">{clockMain}</span>
            <span className="text-[63px] font-normal">{clockPeriod}</span>
          </div>
          <p className="absolute inset-x-0 top-[177px] text-center text-[15px] leading-[18px]">
            312 new posts scanned today &bull; 0 matches
          </p>

          <StatusPills jobsLabel="NO NEW JOBS • CHECKED 4 MINS AGO" />
        </main>
      </div>
    );
  }

  return (
    <div
      className="flex h-full min-h-full flex-col text-black"
      onPointerDown={handleActivity}
    >
      <JobBeaconHeader time={time ?? "--:--"} onTimeClick={() => setAsleep(true)} />

      <main
        className="grid flex-1 min-h-0 grid-cols-[400fr_383fr] gap-x-[22px] pt-[16px] pb-[20px] pl-[24px] pr-[25px]"
        style={{ backgroundColor: CREAM }}
      >
        <section className="flex min-h-0 min-w-0 flex-col rounded-[17px] bg-white pt-[23px] pb-[21px] px-[27px]">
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
              {mustHaves(prefs).map((tag) => (
                <span
                  key={tag}
                  className="h-[29px] max-w-full truncate rounded-[5px] px-[7px] text-[15px] leading-[29px]"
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
            <Link
              href="/notifications"
              className="mt-[6px] flex w-fit cursor-pointer items-center gap-[7px] text-[15px] leading-[18px]"
              style={{ color: GOLD }}
            >
              Northfield Dynamics closes in 2 days (11/11)
              <LongArrowIcon />
            </Link>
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
            <Link
              href="/practice"
              className="mt-[20px] ml-[8px] flex h-[31px] w-[94px] cursor-pointer items-center justify-center rounded-[4px] text-[15px] font-bold text-white"
              style={{ backgroundColor: ACTION_BLUE }}
            >
              Practice
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
