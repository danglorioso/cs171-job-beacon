export default function BeaconIcon({ size = "1em" }: { size?: number | string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0.5 0.5 23 23"
      fill="none"
      className="inline-block shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" fill="#C9D3F8" stroke="#3B63E0" strokeWidth="1" />
      <circle cx="12" cy="12" r="7" stroke="#3B63E0" strokeWidth="1" />
      <circle cx="12" cy="12" r="2.6" fill="#E4E9FC" stroke="#3B63E0" strokeWidth="1" />
      <path d="M12 12 19.5 4.5" stroke="#3B63E0" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
