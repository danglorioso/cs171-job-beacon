import Link from "next/link";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";

export default function SettingsScreen() {
  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[63px] bg-white">
        <Link href="/home" className="absolute left-[34.5px] top-[23.5px] whitespace-nowrap text-[20.25px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Home
        </Link>
        <h1 className="absolute left-[341px] top-[21px] whitespace-nowrap text-[23.25px] font-bold leading-none">General Settings</h1>
      </header>

      <p className="absolute left-[205px] top-[96.5px] whitespace-nowrap text-[25.25px] font-light leading-none">Wi-Fi</p>
      <Link
        href="/settings/wifi"
        className="absolute left-[85px] top-[126.5px] h-[59.5px] w-[299.5px] rounded-[6px] border border-black bg-white"
      >
        <span className="absolute left-[38.5px] top-[18.5px] whitespace-nowrap text-[19px] font-light leading-none">Change Wi-Fi</span>
      </Link>
      <p className="absolute left-[528.5px] top-[93px] whitespace-nowrap text-[26px] font-light leading-none">Alarm Settings</p>
      <Link
        href="/settings/alarm"
        className="absolute left-[461px] top-[125.5px] h-[60px] w-[300px] rounded-[6px] border border-black bg-white"
      >
        <span className="absolute left-[48px] top-[21px] whitespace-nowrap text-[19.25px] font-light leading-none">Change alarm settings...</span>
      </Link>
      <p className="absolute left-[133.5px] top-[208px] whitespace-nowrap text-[25.5px] font-light leading-none">Job Preferences</p>
      <Link
        href="/settings/job-preferences"
        className="absolute left-[85px] top-[239.5px] h-[59.5px] w-[299.5px] rounded-[6px] border border-black bg-white"
      >
        <span className="absolute left-[43.5px] top-[19px] whitespace-nowrap text-[19.25px] font-light leading-none">Change preferences...</span>
      </Link>
      <Link
        href="/home"
        className="absolute left-[588px] top-[317px] h-[58px] w-[173px] rounded-[6px] bg-black"
      >
        <span className="absolute left-[51px] top-[16.5px] whitespace-nowrap text-[25.5px] font-bold leading-none text-white">Back</span>
      </Link>
    </div>
  );
}
