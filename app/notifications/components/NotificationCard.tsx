import type { Notification } from "../types";
import CompanyMark from "./CompanyMark";

const ALERT_BLUE = "#C4D7F6";
const APPLY_GREEN = "#DCE8D3";
const APPLIED_PEACH = "#FBE3C8";

function ExternalLinkIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4 10 14M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function NotificationCard({ notification }: { notification: Notification }) {
  const { title, location, time, applied, company } = notification;

  return (
    <article className="relative flex h-[70px] shrink-0 items-center rounded-[14px] px-[14px]" style={{ backgroundColor: ALERT_BLUE }}>
      <CompanyMark company={company} />
      <div className="min-w-0 pl-[16px] leading-none">
        <h2 className="whitespace-nowrap text-[17px] font-normal leading-[20px]">{title}</h2>
        <p className="mt-[3px] text-[13px] leading-[15px] text-[#4a5568]">{location}</p>
      </div>
      <span className="absolute right-[20px] top-[8px] text-[13px] leading-none text-[#4a5568]">{time}</span>
      {applied ? (
        <span className="ml-auto mr-[72px] flex h-[41px] w-[118px] items-center justify-center rounded-[7px] border border-black/60 text-[16px]" style={{ backgroundColor: APPLIED_PEACH }}>Applied</span>
      ) : (
        <button type="button" className="ml-auto mr-[72px] flex h-[41px] w-[118px] items-center justify-center gap-[8px] rounded-[7px] border border-black/60 text-[16px] font-bold" style={{ backgroundColor: APPLY_GREEN }}>Apply <ExternalLinkIcon /></button>
      )}
    </article>
  );
}
