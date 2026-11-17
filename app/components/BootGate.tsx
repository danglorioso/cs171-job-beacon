"use client";

import { useEffect, useState, type ReactNode } from "react";
import BeaconIcon from "./BeaconIcon";
import { BOOT_FILL, BOOT_TRACK, CREAM } from "./tokens";

const BOOT_MS = 5000;

function BootScreen() {
  return (
    <div className="relative h-full min-h-full text-black" style={{ backgroundColor: CREAM }}>
      <div className="absolute inset-x-0 top-[112.5px] flex items-center justify-center gap-[7px]">
        <BeaconIcon size={42} />
        <span className="text-[38.7px] font-bold leading-none">Job Beacon</span>
      </div>

      <div
        className="absolute left-[124.7px] top-[198.7px] h-[39.7px] w-[595.6px] rounded-full"
        style={{ backgroundColor: BOOT_TRACK }}
      >
        <div className="absolute inset-x-[14px] inset-y-[7.6px]">
          <div
            className="h-full rounded-full"
            style={{
              backgroundColor: BOOT_FILL,
              animation: `boot-fill ${BOOT_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <p className="absolute inset-x-0 top-[282px] text-center text-[24.7px] leading-[29px]">
        Starting up...
      </p>
    </div>
  );
}

export default function BootGate({ children }: { children: ReactNode }) {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setBooted(true), BOOT_MS);
    return () => clearTimeout(id);
  }, []);

  return booted ? children : <BootScreen />;
}
