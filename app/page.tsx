import Link from "next/link";

function BeaconIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      className="inline-block align-[-0.1em]"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="#7C8FE0" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="6" stroke="#7C8FE0" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.4" fill="#7C8FE0" />
    </svg>
  );
}

export default function Welcome() {
  return (
    <div className="flex h-full min-h-full flex-col items-center justify-center gap-7 bg-[#F2F0E7] px-10 text-center text-neutral-900">
      <div className="text-[28px] font-extrabold leading-tight sm:text-[32px]">
        <p>Hello,</p>
        <p className="flex items-center justify-center gap-2">
          Welcome to <BeaconIcon /> Job Beacon!
        </p>
      </div>

      <p className="text-lg text-neutral-800">
        Let&rsquo;s set up your job preferences:
      </p>

      <Link
        href="/home"
        className="flex items-center gap-2 rounded-xl border-2 border-neutral-900 bg-[#D9E8CE] px-8 py-3.5 text-lg font-extrabold tracking-wide text-neutral-900"
      >
        BEGIN <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
