import Link from "next/link";
import BeaconIcon from "./components/BeaconIcon";
import BootGate from "./components/BootGate";
import { BEGIN_GREEN, CREAM } from "./components/tokens";

function ArrowIcon() {
  return (
    <svg width="21" height="19" viewBox="0 0 20 18" fill="none" aria-hidden="true">
      <path
        d="M1 9h17M10.5 1.5 18 9l-7.5 7.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WelcomePage() {
  return (
    <BootGate>
      <Welcome />
    </BootGate>
  );
}

function Welcome() {
  return (
    <div className="relative h-full min-h-full text-black" style={{ backgroundColor: CREAM }}>
      <h1 className="absolute inset-x-0 top-[78px] text-center text-[38px] font-bold leading-[46px]">
        Hello,
      </h1>
      <p className="absolute inset-x-0 top-[135px] flex items-center justify-center text-[38px] font-bold leading-[46px]">
        Welcome to
        <span className="ml-[17px] mr-[7px] flex">
          <BeaconIcon size={41} />
        </span>
        Job Beacon!
      </p>

      <p className="absolute inset-x-0 top-[223px] text-center text-[24.5px] leading-[29px]">
        Let&rsquo;s set up your job preferences:
      </p>

      <Link
        href="/setup/wifi"
        className="absolute left-1/2 top-[284px] flex h-[54px] w-[249px] -translate-x-1/2 items-center justify-center gap-[10px] rounded-[10px] border-[1.5px] border-black pt-[4px] text-[26px] font-bold leading-none"
        style={{ backgroundColor: BEGIN_GREEN }}
      >
        BEGIN
        <ArrowIcon />
      </Link>
    </div>
  );
}
