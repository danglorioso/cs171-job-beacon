import type { Company } from "../types";

function GoogleMark() {
  return <svg width="34" height="34" viewBox="0 0 30 30"><path fill="#4285F4" d="M29.4 15.3c0-1-.1-2-.3-2.9H15v5.5h8.1a6.9 6.9 0 0 1-3 4.5v3.7H25c2.9-2.7 4.4-6.6 4.4-10.8Z" /><path fill="#34A853" d="M15 30c4.1 0 7.5-1.4 10-3.8l-4.9-3.7c-1.4.9-3.1 1.5-5.1 1.5-3.9 0-7.2-2.6-8.4-6.2H1.5v3.8A15 15 0 0 0 15 30Z" /><path fill="#FBBC05" d="M6.6 17.8A9 9 0 0 1 6.1 15c0-1 .2-1.9.5-2.8V8.4H1.5A15 15 0 0 0 0 15c0 2.4.6 4.6 1.5 6.6l5.1-3.8Z" /><path fill="#EA4335" d="M15 6c2.2 0 4.2.8 5.8 2.4L25.1 4C22.5 1.5 19.1 0 15 0A15 15 0 0 0 1.5 8.4l5.1 3.8C7.8 8.6 11.1 6 15 6Z" /></svg>;
}

function AmazonMark() {
  return <svg width="39" height="27" viewBox="0 0 35 24" fill="none"><path d="M2 16.5c8.2 5.2 20.5 5.3 30.2-1" stroke="white" strokeWidth="2.1" strokeLinecap="round" /><path d="m28.3 13.5 4 .6-1.2 3.8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function MetaMark() {
  return <svg width="37" height="28" viewBox="0 0 32 24" fill="none"><path d="M2.4 17.5C4.6 5.5 8.2 3.1 11.3 8.3l5.4 9.1c1.9 3.1 3.7 3.6 5.3.8L29.6 5" stroke="#087BF5" strokeWidth="3" strokeLinecap="round" /><path d="M2.4 17.5C4.5 22 7.8 21.7 11 16.3l3-5.1c2-3.4 4.5-4.2 7-2.3" stroke="#087BF5" strokeWidth="3" strokeLinecap="round" /></svg>;
}

export default function CompanyMark({ company }: { company: Company }) {
  const isAmazon = company === "amazon";
  const Mark = company === "google" ? GoogleMark : isAmazon ? AmazonMark : MetaMark;

  return <div className={`flex size-[50px] shrink-0 items-center justify-center rounded-[7px] ${isAmazon ? "bg-[#ff6200]" : "bg-white"}`} aria-hidden="true"><Mark /></div>;
}
