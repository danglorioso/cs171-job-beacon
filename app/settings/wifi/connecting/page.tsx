"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { roboto } from "../../../fonts";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiConnectingScreen() {
  const router = useRouter();
  // Prototype: every connection attempt fails after 2 seconds.
  useEffect(() => {
    const id = setTimeout(() => router.push("/settings/wifi/failed"), 2000);
    return () => clearTimeout(id);
  }, [router]);

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[100.5px] bg-white">
        <Link href="/settings/wifi" className="absolute left-[34.5px] top-[39.5px] whitespace-nowrap text-[20.5px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[361px] top-[32px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[321px] top-[178.5px] whitespace-nowrap text-[32px] font-bold leading-none">Connecting...</p>
      <Link
        href="/settings/wifi"
        className="absolute left-[357.5px] top-[305.5px] h-[43.5px] w-[137px] rounded-[8px] border border-black bg-[#D9D9D9]"
      >
        <span className={`${roboto.className} absolute left-[43.5px] top-[13px] whitespace-nowrap text-[16.25px] font-bold leading-none`}>Cancel</span>
      </Link>
    </div>
  );
}
