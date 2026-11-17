import Link from "next/link";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiConnectedScreen() {
  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[100.5px] bg-white">
        <Link href="/settings/wifi" className="absolute left-[34.5px] top-[39.5px] whitespace-nowrap text-[20.5px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[361px] top-[32px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[321px] top-[178.5px] whitespace-nowrap text-[32.5px] font-bold leading-none">Connected!</p>
    </div>
  );
}
