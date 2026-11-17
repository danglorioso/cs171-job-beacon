"use client";

import { useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import JobAlertScreen from "./JobAlertScreen";

export default function DeviceShell({ children }: { children: ReactNode }) {
  const [alertActive, setAlertActive] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  function dismissAlert() {
    setAlertActive(false);
    if (pathname !== "/home") router.push("/home");
  }

  return (
    <div className="device-stage">
      <div className="beacon-sim" data-on={alertActive} aria-hidden="true" />

      <div className="device-frame">
        <div className="device-frame__screen">
          {alertActive ? <JobAlertScreen onDismiss={dismissAlert} /> : children}
        </div>
      </div>

      <div className="wizard-controls">
        <button
          type="button"
          onClick={() => setAlertActive(true)}
          disabled={alertActive}
          className="rounded-md border border-neutral-500 bg-neutral-800 px-4 py-2 text-sm font-medium text-white enabled:hover:bg-neutral-700 disabled:opacity-40"
        >
          {alertActive ? "Job alert showing" : "Trigger job alert (Wizard of Oz)"}
        </button>
      </div>
    </div>
  );
}
