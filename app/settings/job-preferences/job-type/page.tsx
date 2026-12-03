"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { roboto } from "../../../fonts";
import { EXAMPLE_JOB_TYPE, JOB_TYPES, usePreferences } from "../../../components/preferences";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function JobPreferencesJobTypeScreen() {
  const router = useRouter();
  const [prefs, updatePrefs] = usePreferences();
  const jobType = prefs.jobType ?? EXAMPLE_JOB_TYPE;
  const choose = (value: string) => {
    // Typed text that names a known type is saved in its standard spelling.
    updatePrefs({ jobType: JOB_TYPES.find((type) => type.toLowerCase() === value.toLowerCase()) ?? value });
    router.push("/settings/job-preferences");
  };

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[91.5px] bg-white">
        <Link href="/settings/job-preferences" className="absolute left-[38px] top-[41.5px] whitespace-nowrap text-[20px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[335px] top-[35px] whitespace-nowrap text-[23px] font-bold leading-none">Job Preferences</h1>
      </header>

      <p className="absolute left-[62px] top-[112px] whitespace-nowrap text-[32.25px] font-bold leading-none">Change job preferences</p>
      <p className="absolute left-[382.5px] top-[166.5px] whitespace-nowrap text-[19.25px] font-light leading-none">Job Type</p>
      <input
        type="text"
        aria-label="Job Type"
        className="absolute left-[342px] top-[191px] h-[39px] w-[168px] rounded-[6px] border border-black bg-white px-[8px] text-[18px] outline-none"
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          const typed = e.currentTarget.value.trim();
          if (typed) choose(typed);
          else router.push("/settings/job-preferences");
        }}
      />
      <button
        type="button"
        onClick={() => choose("Internship")}
        className={`absolute left-[147.5px] top-[254px] h-[40px] w-[169px] rounded-[6px] bg-[#4C5BFF] ${jobType === "Internship" ? "shadow-[inset_0_0_0_1px_#000]" : ""}`}
      >
        <span className={`${roboto.className} absolute left-[48.5px] top-[12.5px] whitespace-nowrap text-[16.25px] font-bold leading-none text-white`}>Internship</span>
      </button>
      <button
        type="button"
        onClick={() => choose("Part-time")}
        className={`absolute left-[341.5px] top-[254.5px] h-[39.5px] w-[169px] rounded-[6px] bg-[#4C5BFF] ${jobType === "Part-time" ? "shadow-[inset_0_0_0_1px_#000]" : ""}`}
      >
        <span className={`${roboto.className} absolute left-[48.5px] top-[12px] whitespace-nowrap text-[16px] font-bold leading-none text-white`}>Part-time</span>
      </button>
      <button
        type="button"
        onClick={() => choose("Full-time")}
        className={`absolute left-[527.5px] top-[254.5px] h-[39.5px] w-[168.5px] rounded-[6px] bg-[#4C5BFF] ${jobType === "Full-time" ? "shadow-[inset_0_0_0_1px_#000]" : ""}`}
      >
        <span className={`${roboto.className} absolute left-[56.5px] top-[12px] whitespace-nowrap text-[16px] font-bold leading-none text-white`}>Full-time</span>
      </button>
    </div>
  );
}
