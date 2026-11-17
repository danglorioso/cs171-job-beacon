import Link from "next/link";
import { roboto } from "../../../fonts";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiFailedScreen() {
  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[92px] bg-white">
        <Link href="/settings/wifi" className="absolute left-[34.5px] top-[31.5px] whitespace-nowrap text-[20.25px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[361px] top-[23.5px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[291px] top-[167px] whitespace-nowrap text-[32.25px] font-bold leading-none">Connection Failed</p>
      <Link
        href="/settings/wifi"
        className="absolute left-[364px] top-[228px] h-[43.5px] w-[137px] rounded-[8px] border border-black bg-[#D9D9D9]"
      >
        <span className={`${roboto.className} absolute left-[36.5px] top-[13px] whitespace-nowrap text-[16.25px] font-bold leading-none`}>Go Back</span>
      </Link>
    </div>
  );
}
