import Link from "next/link";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function WifiScreen() {
  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[92px] bg-white">
        <Link href="/settings" className="absolute left-[34.5px] top-[31.5px] whitespace-nowrap text-[20.25px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[361px] top-[39px] whitespace-nowrap text-[23.25px] font-bold leading-none">Wifi Settings</h1>
      </header>

      <p className="absolute left-[63px] top-[115.5px] whitespace-nowrap text-[32.25px] font-bold leading-none">Currently Connected to: Tufts_Secure</p>
      <p className="absolute left-[62px] top-[172px] whitespace-nowrap text-[32.25px] font-bold leading-none">Connect to WiFi:</p>
      <div className="absolute left-[63px] top-[222.5px] h-[150px] w-[726px] rounded-[7px] border border-black bg-[#D9D9D9]" />
      <div className="absolute left-[63px] top-[273.25px] h-[1px] w-[726px] bg-black" />
      <div className="absolute left-[63px] top-[324.5px] h-[1px] w-[726px] bg-black" />
      <p className="absolute left-[76.5px] top-[238.5px] whitespace-nowrap text-[25.5px] font-bold leading-none">Max&rsquo;s iPhone Hotspot</p>
      <Link href="/settings/wifi/password" aria-label="Max's iPhone Hotspot" className="absolute left-[63px] top-[222.5px] h-[50.75px] w-[726px]" />
      <p className="absolute left-[77px] top-[284.5px] whitespace-nowrap text-[26px] font-bold leading-none">Tufts_Wireless</p>
      <Link href="/settings/wifi/redirect" aria-label="Tufts_Wireless" className="absolute left-[63px] top-[273.25px] h-[51.25px] w-[726px]" />
      <p className="absolute left-[77px] top-[336px] whitespace-nowrap text-[26.5px] font-bold leading-none">Other</p>
      <Link href="/settings/wifi/login" aria-label="Other" className="absolute left-[63px] top-[324.5px] h-[48px] w-[726px]" />
    </div>
  );
}
