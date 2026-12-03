"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { roboto } from "../../../fonts";
import { effectiveBenefits, usePreferences, type Benefit } from "../../../components/preferences";

const ON_GREEN = "#AEE6B4";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function JobPreferencesBenefitsScreen() {
  const router = useRouter();
  const [prefs, updatePrefs] = usePreferences();
  // Green = turned on. Toggles stay in this draft until Save.
  const [draft, setDraft] = useState<Benefit[] | null>(null);
  const selected = draft ?? effectiveBenefits(prefs);
  const toggle = (benefit: Benefit) =>
    setDraft(selected.includes(benefit) ? selected.filter((b) => b !== benefit) : [...selected, benefit]);

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[102.5px] bg-white">
        <Link href="/settings/job-preferences" className="absolute left-[38px] top-[52.5px] whitespace-nowrap text-[20px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[335px] top-[46px] whitespace-nowrap text-[23px] font-bold leading-none">Job Preferences</h1>
      </header>

      <p className="absolute left-[62px] top-[112px] whitespace-nowrap text-[32.25px] font-bold leading-none">Change job preferences</p>
      <p className="absolute left-[392.5px] top-[166px] whitespace-nowrap text-[19.5px] leading-none">Benefits</p>
      <button
        type="button"
        aria-pressed={selected.includes("Dental")}
        onClick={() => toggle("Dental")}
        className="absolute left-[91.5px] top-[203px] h-[39.5px] w-[169px] rounded-[6px] border border-black"
        style={{ backgroundColor: selected.includes("Dental") ? ON_GREEN : "white" }}
      >
        <span className={`${roboto.className} absolute left-[60px] top-[11px] whitespace-nowrap text-[16.25px] leading-none`}>Dental</span>
      </button>
      <button
        type="button"
        aria-pressed={selected.includes("Health Insurance")}
        onClick={() => toggle("Health Insurance")}
        className="absolute left-[352px] top-[204px] h-[40px] w-[169px] rounded-[6px] border border-black"
        style={{ backgroundColor: selected.includes("Health Insurance") ? ON_GREEN : "white" }}
      >
        <span className={`${roboto.className} absolute left-[22px] top-[11.5px] whitespace-nowrap text-[16px] leading-none`}>Health Insurance</span>
      </button>
      <button
        type="button"
        aria-pressed={selected.includes("401k Match")}
        onClick={() => toggle("401k Match")}
        className="absolute left-[612px] top-[205px] h-[39.5px] w-[169px] rounded-[6px] border border-black"
        style={{ backgroundColor: selected.includes("401k Match") ? ON_GREEN : "white" }}
      >
        <span className={`${roboto.className} absolute left-[40px] top-[11px] whitespace-nowrap text-[16.25px] leading-none`}>401k Match</span>
      </button>
      <button
        type="button"
        onClick={() => {
          updatePrefs({ benefits: selected });
          router.push("/settings/job-preferences");
        }}
        className="absolute left-[334px] top-[322px] h-[39.5px] w-[199px] rounded-[8px] bg-[#4C5BFF]"
      >
        <span className={`${roboto.className} absolute left-[81.5px] top-[12px] whitespace-nowrap text-[16.5px] font-bold leading-none text-white`}>Save</span>
      </button>
    </div>
  );
}
