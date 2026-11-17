"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiPasswordScreen() {
  const router = useRouter();

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[94.5px] bg-white">
        <Link href="/settings/wifi" className="absolute left-[34.5px] top-[33.5px] whitespace-nowrap text-[20.5px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[361px] top-[26.5px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[161.5px] top-[157.5px] whitespace-nowrap text-[32px] font-bold leading-none">Password:</p>
      <input
        type="password"
        aria-label="Password"
        className="absolute left-[330px] top-[153.5px] h-[42.5px] w-[354.5px] rounded-[6px] border border-black bg-white px-[8px] text-[18px] outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter") router.push("/settings/wifi/connecting");
        }}
      />
    </div>
  );
}
