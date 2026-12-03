"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePreferences } from "../../../components/preferences";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function JobPreferencesLocationScreen() {
  const router = useRouter();
  const [, updatePrefs] = usePreferences();

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[97.5px] bg-white">
        <Link href="/settings/job-preferences" className="absolute left-[31.5px] top-[47.5px] whitespace-nowrap text-[20.25px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[328.5px] top-[41px] whitespace-nowrap text-[23px] font-bold leading-none">Job Preferences</h1>
      </header>

      <p className="absolute left-[62px] top-[112px] whitespace-nowrap text-[32.25px] font-bold leading-none">Change job preferences</p>
      <p className="absolute left-[57.5px] top-[172px] whitespace-nowrap text-[19.75px] font-light leading-none">Location (City, State)</p>
      <input
        type="text"
        aria-label="Location (City, State)"
        className="absolute left-[260px] top-[163px] h-[39.5px] w-[179px] rounded-[6px] border border-black bg-white px-[8px] text-[18px] outline-none"
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          const location = e.currentTarget.value.trim();
          if (location) updatePrefs({ location });
          router.push("/settings/job-preferences");
        }}
      />
      <p className="absolute left-[457.5px] top-[172px] whitespace-nowrap text-[19.25px] font-light leading-none">Did you mean:</p>
      <Link
        href="/settings/job-preferences"
        onClick={() => updatePrefs({ location: "Medford, MA" })}
        className="absolute left-[591px] top-[172px] whitespace-nowrap text-[19.25px] font-light leading-none">Medford, MA?</Link>
      <div className="absolute left-[593px] top-[193px] h-[1px] w-[123.5px] bg-black" />
    </div>
  );
}
