"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import JobBeaconHeader, { useLiveClock } from "../components/JobBeaconHeader";
import { ACTION_BLUE, CREAM } from "../components/tokens";

const MUST_HAVES = ["Full-time", "100+ employees", "Health insurance", "≤ 30 mins from Medford, MA"];

function JobDetails() {
  return (
    <section className="rounded-[17px] bg-white px-[35px] pt-[20px] pb-[17px]">
      <h1 className="text-[21px] font-bold leading-[25px]">Humanoid Robotics Software Engineer</h1>
      <div className="mt-[14px] flex justify-between text-[16px] leading-[19px]">
        <p>Mystic Motion Labs<br />Medford, MA • 2 miles</p>
        <p className="text-right">~85 employees • founded in 2019<br />Paid, $28/hr • Summer 2027 • Posted 1 hr ago</p>
      </div>
      <p className="mt-[21px] text-[16px] leading-[19px]">Matching MUST-HAVES:</p>
      <div className="mt-[9px] flex gap-[21px]">
        {MUST_HAVES.map((mustHave) => <span key={mustHave} className="flex h-[28px] items-center rounded-[5px] bg-[#AFE8B8] px-[17px] text-[16px] leading-none">{mustHave}</span>)}
      </div>
    </section>
  );
}

function Button({ children, onClick, className = "", style }: { children: React.ReactNode; onClick: () => void; className?: string; style?: React.CSSProperties }) {
  return <button type="button" onClick={onClick} style={style} className={`cursor-pointer rounded-[5px] text-[24px] font-bold leading-none ${className}`}>{children}</button>;
}

export default function JobPage() {
  const router = useRouter();
  const time = useLiveClock();
  const [applied, setApplied] = useState(false);

  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <JobBeaconHeader time={time ?? "--:--"} />
      <main className="relative flex-1 px-[23px] pt-[25px]">
        <JobDetails />
        {applied ? (
          <div className="absolute inset-x-[34px] bottom-[35px] flex items-center">
            <Button onClick={() => router.push("/home")} className="h-[59px] w-[173px] bg-black text-white">Close</Button>
            <p className="ml-[86px] flex items-center gap-[10px] text-[27px] font-bold"><span className="flex size-[35px] items-center justify-center rounded-[3px] bg-[#62ba7e] text-[27px] text-white">✓</span>Sent to LinkedIn!</p>
            <Button onClick={() => router.push("/practice")} className="ml-auto h-[59px] w-[233px] bg-[#4F5BF6] text-[16px] text-white">Continue to Interview Prep</Button>
          </div>
        ) : (
          <div className="absolute inset-x-[34px] bottom-[35px] flex justify-between">
            <Button onClick={() => router.push("/home")} className="h-[59px] w-[173px] bg-black text-white">Reject</Button>
            <Button onClick={() => setApplied(true)} className="h-[59px] w-[173px] text-white" style={{ backgroundColor: ACTION_BLUE }}>Apply</Button>
          </div>
        )}
      </main>
    </div>
  );
}
