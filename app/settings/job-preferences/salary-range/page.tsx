"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Slider from "../../../components/Slider";
import { roboto } from "../../../fonts";
import { SALARY_RANGE, formatSalary, positionToRange, rangeToPosition, usePreferences } from "../../../components/preferences";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function JobPreferencesSalaryRangeScreen() {
  const router = useRouter();
  const [saved, updatePrefs] = usePreferences();
  // The slider moves a draft; tapping the value button saves it.
  const [draft, setDraft] = useState<number | null>(null);
  const value = draft ?? rangeToPosition(saved.salaryMinPerHour ?? SALARY_RANGE.initial, SALARY_RANGE);
  const salary = positionToRange(value, SALARY_RANGE);

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[89.5px] bg-white">
        <Link href="/settings/job-preferences" className="absolute left-[38px] top-[39.5px] whitespace-nowrap text-[20px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[335px] top-[33px] whitespace-nowrap text-[23px] font-bold leading-none">Job Preferences</h1>
      </header>

      <p className="absolute left-[62px] top-[112px] whitespace-nowrap text-[32.25px] font-bold leading-none">Change job preferences</p>
      <p className="absolute left-[359px] top-[178.5px] whitespace-nowrap text-[19.5px] font-light leading-none">Salary Range</p>
      <Slider
        x0={87.5} x1={743} trackTop={229.5} trackBottom={236} knobY={232.5} knobSize={12}
        value={value}
        onChange={setDraft}
        label="Salary range"
        valueText={formatSalary(salary)}
      />
      <button
        type="button"
        onClick={() => {
          updatePrefs({ salaryMinPerHour: salary });
          router.push("/settings/job-preferences");
        }}
        className="absolute left-[329px] top-[259.5px] h-[39.5px] w-[199px] rounded-[6px] bg-[#4C5BFF]"
      >
        <span className={`${roboto.className} absolute left-[99.5px] top-[12px] -translate-x-1/2 whitespace-nowrap text-[16.25px] font-bold leading-none text-white`}>{formatSalary(salary)}</span>
      </button>
    </div>
  );
}
