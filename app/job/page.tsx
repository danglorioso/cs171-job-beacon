"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import JobBeaconHeader, { useLiveClock } from "../components/JobBeaconHeader";
import {
  formatJobCompany,
  formatJobLocation,
  formatJobTerms,
  markApplied,
  matchingMustHaves,
  useAlertJob,
  type Job,
} from "../components/jobs";
import { usePreferences } from "../components/preferences";
import { ACTION_BLUE, CREAM } from "../components/tokens";

function JobDetails({ job }: { job: Job }) {
  const [prefs] = usePreferences();

  return (
    <section className="rounded-[17px] bg-white px-[35px] pt-[20px] pb-[17px]">
      <h1 className="text-[21px] font-bold leading-[25px]">{job.title}</h1>
      <div className="mt-[14px] flex justify-between text-[16px] leading-[19px]">
        <p>{job.company}<br />{formatJobLocation(job)}</p>
        <p className="text-right">{formatJobCompany(job)}<br />{formatJobTerms(job)}</p>
      </div>
      <p className="mt-[21px] text-[16px] leading-[19px]">Matching MUST-HAVES:</p>
      {/* Pills shrink with an ellipsis rather than overflow if several long must-haves match. */}
      <div className="mt-[9px] flex h-[28px] gap-[21px]">
        {matchingMustHaves(job, prefs).map(({ label }) => <span key={label} className="flex h-[28px] min-w-0 items-center rounded-[5px] bg-[#AFE8B8] px-[17px] text-[16px] leading-none"><span className="truncate leading-[19px]">{label}</span></span>)}
      </div>
    </section>
  );
}

function Button({ children, onClick, className = "", style }: { children: React.ReactNode; onClick: () => void; className?: string; style?: React.CSSProperties }) {
  return <button type="button" onClick={onClick} style={style} className={`cursor-pointer rounded-[5px] text-[24px] font-bold leading-none ${className}`}>{children}</button>;
}

function JobActions({ job }: { job: Job }) {
  const router = useRouter();
  const [applied, setApplied] = useState(false);

  function apply() {
    setApplied(true);
    markApplied(job);
  }

  return applied ? (
    <div className="absolute inset-x-[34px] bottom-[35px] flex items-center">
      <Button onClick={() => router.push("/home")} className="h-[59px] w-[173px] bg-black text-white">Close</Button>
      <p className="ml-[86px] flex items-center gap-[10px] text-[27px] font-bold"><span className="flex size-[35px] items-center justify-center rounded-[3px] bg-[#62ba7e] text-[27px] text-white">✓</span>Sent to LinkedIn!</p>
      <Button onClick={() => router.push("/practice")} className="ml-auto h-[59px] w-[233px] bg-[#4F5BF6] text-[16px] text-white">Continue to Interview Prep</Button>
    </div>
  ) : (
    <div className="absolute inset-x-[34px] bottom-[35px] flex justify-between">
      <Button onClick={() => router.push("/home")} className="h-[59px] w-[173px] bg-black text-white">Reject</Button>
      <Button onClick={apply} className="h-[59px] w-[173px] text-white" style={{ backgroundColor: ACTION_BLUE }}>Apply</Button>
    </div>
  );
}

export default function JobPage() {
  const time = useLiveClock();
  const { job, n } = useAlertJob();

  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <JobBeaconHeader time={time ?? "--:--"} />
      <main className="relative flex-1 px-[23px] pt-[25px]">
        <JobDetails job={job} />
        {/* Keyed by alert, so each new alert's job starts un-applied (this page stays mounted between visits). */}
        <JobActions key={n} job={job} />
      </main>
    </div>
  );
}
