"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BeaconIcon from "./BeaconIcon";
import { BellIcon, GearIcon } from "./icons";

export function useLiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function JobBeaconHeader({ time, onTimeClick }: { time: string; onTimeClick?: () => void }) {
  const router = useRouter();

  return (
    <header className="relative flex h-[62px] shrink-0 items-center bg-white pl-[37px] pr-[35px]">
      <BeaconIcon size={34} />
      <span className="ml-[10px] text-[28px] font-bold leading-none">Job Beacon</span>
      {onTimeClick ? (
        <button type="button" aria-label="Put screen to sleep" onClick={onTimeClick} className="absolute left-[51.4%] -translate-x-1/2 text-[24px] leading-none">{time}</button>
      ) : (
        <span className="absolute left-[51.4%] -translate-x-1/2 text-[24px] leading-none">{time}</span>
      )}
      <div className="ml-auto flex items-center gap-[30px]">
        <button type="button" aria-label="Notifications" onClick={() => router.push("/notifications")} className="flex cursor-pointer"><BellIcon /></button>
        <button type="button" aria-label="Settings" onClick={() => router.push("/settings")} className="flex cursor-pointer"><GearIcon /></button>
      </div>
    </header>
  );
}
