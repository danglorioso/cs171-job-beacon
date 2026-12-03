"use client";

import { useEffect, useEffectEvent } from "react";
import { WIZARD_POLL_MS, type DeviceReport, type WizardCommand, type WizardCommandType } from "./wizard";

const DEVICE_ID_KEY = "jobBeacon.deviceId";
const DESKTOP_QUERY = "(hover: hover) and (pointer: fine)";

// Kept for the tab's lifetime (sessionStorage) so a Reset reload doesn't show up as a new device on /control.
function getDeviceId() {
  try {
    const saved = sessionStorage.getItem(DEVICE_ID_KEY);
    if (saved) return saved;
    const id = Math.random().toString(36).slice(2, 12);
    sessionStorage.setItem(DEVICE_ID_KEY, id);
    return id;
  } catch {
    return Math.random().toString(36).slice(2, 12);
  }
}

type Status = Pick<DeviceReport, "pathname" | "alertActive" | "alertAllowed">;

/**
 * Checks in with the Wizard-of-Oz backend every second while the app is visible:
 * reports this device's status and runs any commands the facilitator sent from /control.
 */
export function useRemoteWizard({
  enabled,
  status,
  onCommand,
}: {
  enabled: boolean;
  status: Status;
  onCommand: (type: WizardCommandType) => void;
}) {
  const getStatus = useEffectEvent(() => status);
  const runCommand = useEffectEvent(onCommand);

  useEffect(() => {
    if (!enabled) return;
    const deviceId = getDeviceId();
    const kind = window.matchMedia(DESKTOP_QUERY).matches ? "desktop" : "touch";
    let since: number | null = null;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function tick() {
      if (document.visibilityState === "visible") {
        try {
          const report: DeviceReport = { deviceId, kind, since, ...getStatus() };
          const res = await fetch("/api/wizard/device", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(report),
            cache: "no-store",
          });
          if (stopped) return;
          // Backend not configured (no Redis env vars): stop polling; the desktop buttons still work.
          if (res.status === 503) return;
          if (res.ok) {
            const data: { cursor: number; commands: WizardCommand[] } = await res.json();
            if (stopped) return;
            since = data.cursor;
            for (const command of data.commands) runCommand(command.type);
          }
        } catch {
          // Offline or a dropped request: try again on the next tick.
        }
      }
      if (!stopped) timer = setTimeout(tick, WIZARD_POLL_MS);
    }

    tick();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [enabled]);
}
