"use client";

import Link from "next/link";
import { roboto } from "../../fonts";
import {
  COMPANY_SIZE_INITIAL,
  EXAMPLE_JOB_TYPE,
  EXAMPLE_LOCATION,
  LOCATION_RANGE,
  SALARY_RANGE,
  effectiveBenefits,
  formatBenefits,
  formatCompanySize,
  formatMiles,
  formatSalary,
  usePreferences,
} from "../../components/preferences";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function JobPreferencesScreen() {
  // The same saved preferences as setup and home. Unset fields show the Figma examples.
  const [saved] = usePreferences();
  const benefits = effectiveBenefits(saved);
  const prefs = {
    location: saved.location ?? EXAMPLE_LOCATION,
    jobType: saved.jobType ?? EXAMPLE_JOB_TYPE,
    salary: formatSalary(saved.salaryMinPerHour ?? SALARY_RANGE.initial),
    locationRange: formatMiles(saved.locationRangeMiles ?? LOCATION_RANGE.initial),
    companySize: formatCompanySize(saved.companySizeMin ?? COMPANY_SIZE_INITIAL),
    benefits: benefits.length ? formatBenefits(benefits) : "None",
  };

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[92px] bg-white">
        <Link href="/settings" className="absolute left-[38px] top-[42.5px] whitespace-nowrap text-[20px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[335px] top-[36px] whitespace-nowrap text-[23px] font-bold leading-none">Job Preferences</h1>
      </header>

      <p className="absolute left-[62px] top-[112px] whitespace-nowrap text-[32.25px] font-bold leading-none">Change job preferences</p>
      <p className="absolute left-[104.5px] top-[166px] whitespace-nowrap text-[19.5px] font-light leading-none">Location</p>
      <Link
        href="/settings/job-preferences/location"
        className="absolute left-[62.5px] top-[191px] h-[39px] w-[178.5px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[88px] top-[10.5px] max-w-[164px] -translate-x-1/2 truncate pb-[4px] text-[16px] leading-none`}>{prefs.location}</span>
      </Link>
      <p className="absolute left-[382.5px] top-[166.5px] whitespace-nowrap text-[19.25px] font-light leading-none">Job Type</p>
      <Link
        href="/settings/job-preferences/job-type"
        className="absolute left-[342px] top-[191px] h-[39px] w-[168px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[86px] top-[11px] max-w-[154px] -translate-x-1/2 truncate pb-[4px] text-[16.25px] leading-none`}>{prefs.jobType}</span>
      </Link>
      <p className="absolute left-[632.5px] top-[165.5px] whitespace-nowrap text-[19.25px] font-light leading-none">Salary Range</p>
      <Link
        href="/settings/job-preferences/salary-range"
        className="absolute left-[611px] top-[191px] h-[39px] w-[168.5px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[77.75px] top-[11px] max-w-[154px] -translate-x-1/2 truncate pb-[4px] text-[16.25px] leading-none`}>{prefs.salary}</span>
      </Link>
      <p className="absolute left-[79px] top-[241.5px] whitespace-nowrap text-[19.5px] font-light leading-none">Location Range</p>
      <Link
        href="/settings/job-preferences/location-range"
        className="absolute left-[62.5px] top-[266.5px] h-[39.5px] w-[178.5px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[87.75px] top-[10px] max-w-[164px] -translate-x-1/2 truncate pb-[4px] text-[16.25px] leading-none`}>{prefs.locationRange}</span>
      </Link>
      <p className="absolute left-[360px] top-[241.5px] whitespace-nowrap text-[19px] font-light leading-none">Company Size</p>
      <Link
        href="/settings/job-preferences/company-size"
        className="absolute left-[342px] top-[266.5px] h-[39.5px] w-[168px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[83.25px] top-[10px] max-w-[154px] -translate-x-1/2 truncate pb-[4px] text-[16.25px] leading-none`}>{prefs.companySize}</span>
      </Link>
      <p className="absolute left-[654.5px] top-[241px] whitespace-nowrap text-[19.5px] font-light leading-none">Benefits</p>
      <Link
        href="/settings/job-preferences/benefits"
        className="absolute left-[611px] top-[266.5px] h-[39.5px] w-[168.5px] rounded-[6px] border border-black bg-white"
      >
        <span className={`${roboto.className} absolute left-[83.5px] top-[11px] max-w-[154px] -translate-x-1/2 truncate pb-[4px] text-[16px] leading-none`}>{prefs.benefits}</span>
      </Link>
      <Link
        href="/settings"
        className="absolute left-[59px] top-[323px] h-[39.5px] w-[97px] rounded-[8px] border border-black bg-[#D9D9D9]"
      >
        <span className={`${roboto.className} absolute left-[29px] top-[11px] whitespace-nowrap text-[16.25px] font-bold leading-none`}>Back</span>
      </Link>
      <Link
        href="/settings"
        className="absolute left-[623px] top-[332px] h-[39.5px] w-[199px] rounded-[8px] bg-[#4C5BFF]"
      >
        <span className={`${roboto.className} absolute left-[38px] top-[12.5px] whitespace-nowrap text-[16px] font-bold leading-none text-white`}>Save &amp; Complete</span>
      </Link>
    </div>
  );
}
