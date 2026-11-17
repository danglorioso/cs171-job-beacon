"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import JobAlertScreen from "./JobAlertScreen";
import { clearPreferences } from "./preferences";
import { LINKEDIN_LINKED_EVENT } from "./wizard";

// Alerts can't arrive before boot-up and setup are finished: only home, notifications, settings, and interview prep.
const ALERT_ALLOWED_ROUTES = ["/home"];

export default function DeviceShell({ children }: { children: ReactNode }) {
  const [alertActive, setAlertActive] = useState(false);
  const [alertDestination, setAlertDestination] = useState<"/job" | "/practice" | "/settings/alarm" | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const alertAllowed = ALERT_ALLOWED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  useLayoutEffect(() => {
    if (alertDestination === pathname) {
      queueMicrotask(() => {
        setAlertActive(false);
        setAlertDestination(null);
      });
    }
  }, [alertDestination, pathname]);

  function dismissAlert() {
    setAlertActive(false);
    if (pathname !== "/home") router.push("/home");
  }

  function resetSimulation() {
    clearPreferences();
    // A full reload (not router.push) is required: it clears all in-memory state and replays boot even when already on "/".
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  }

  function navigateFromAlert(href: "/job" | "/practice" | "/settings/alarm") {
    setAlertDestination(href);
    router.push(href);
  }

  return (
    <div className="device-stage">
      <div className="beacon-sim" data-on={alertActive} aria-hidden="true">
        {alertActive ? (
          <div className="beacon-sim__lit" />
        ) : (
          <svg width="418" height="103" viewBox="0 0 418 103" fill="none" className="mb-[1.5px]">
            <path
              d="M1.75 101.25V51.5A207.25 49.75 0 0 1 416.25 51.5V101.25Z"
              stroke="#D9D9D9"
              strokeWidth="3.5"
              strokeDasharray="13.3 12.4"
            />
          </svg>
        )}
      </div>

      <div className="device-frame">
        <div className="device-frame__screen">
          {alertActive ? <JobAlertScreen onDismiss={dismissAlert} onSeeJob={() => navigateFromAlert("/job")} onPractice={() => navigateFromAlert("/practice")} onManageAlerts={() => navigateFromAlert("/settings/alarm")} /> : children}
        </div>
      </div>

      <div className="wizard-controls">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setAlertActive(true)}
            disabled={alertActive || !alertAllowed}
            title={alertAllowed ? undefined : "Available after boot-up and setup"}
            className="rounded-md border border-neutral-500 bg-neutral-800 px-4 py-2 text-sm font-medium text-white enabled:hover:bg-neutral-700 disabled:opacity-40"
          >
            {alertActive ? "Job alert showing" : "Trigger job alert (Wizard of Oz)"}
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(LINKEDIN_LINKED_EVENT))}
            disabled={pathname !== "/setup/linkedin"}
            title={pathname === "/setup/linkedin" ? undefined : "Available on setup step 2"}
            className="rounded-md border border-neutral-500 bg-neutral-800 px-4 py-2 text-sm font-medium text-white enabled:hover:bg-neutral-700 disabled:opacity-40"
          >
            Simulate LinkedIn linked
          </button>
          <button
            type="button"
            onClick={resetSimulation}
            className="rounded-md border border-neutral-500 bg-neutral-800 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
          >
            Reset simulation
          </button>
        </div>
      </div>
    </div>
  );
}
