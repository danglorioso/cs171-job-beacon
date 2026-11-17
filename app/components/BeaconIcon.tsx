const STROKE = "#1F48F5";

export default function BeaconIcon({ size = "1em" }: { size?: number | string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className="inline-block shrink-0"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19.3" fill="#D0DBFC" stroke={STROKE} strokeWidth="1.1" />
      <path d="M19 8.64A11.4 11.4 0 1 0 31.27 18.28" stroke={STROKE} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="20" cy="20" r="4.2" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.1" />
      <path d="M22.97 17.03 35.2 4.6" stroke={STROKE} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
