import Link from "next/link";
import { roboto } from "../../../fonts";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiRedirectScreen() {
  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[100.5px] bg-white">
        <Link href="/settings/wifi" className="absolute left-[35.5px] top-[39.5px] whitespace-nowrap text-[20.5px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[362px] top-[32px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[219.5px] top-[177px] whitespace-nowrap text-[32.25px] font-bold leading-none">Allow WLAN Login redirect?</p>
      <Link
        href="/settings/wifi/connecting"
        className="absolute left-[327px] top-[228.5px] h-[40px] w-[199px] rounded-[6px] bg-[#4C5BFF]"
      >
        <span className={`${roboto.className} absolute left-[57.5px] top-[12px] whitespace-nowrap text-[16.25px] font-bold leading-none text-white`}>Redirect me</span>
      </Link>
      <Link
        href="/settings/wifi"
        className="absolute left-[359.5px] top-[282.5px] h-[43.5px] w-[136.5px] rounded-[8px] border border-black bg-[#D9D9D9]"
      >
        <span className={`${roboto.className} absolute left-[37.5px] top-[13px] whitespace-nowrap text-[16.25px] font-bold leading-none`}>Go back</span>
      </Link>
    </div>
  );
}
