"use client";

import { useCallback, useEffect, useState } from "react";
import { findJob } from "../components/jobs";
import { ACTION_BLUE, CREAM } from "../components/tokens";
import {
  COMMAND_MAX_AGE_MS,
  WIZARD_POLL_MS,
  type DeviceStatus,
  type WizardCommand,
  type WizardCommandType,
} from "../components/wizard";

// Facilitator-only page (Milestone 5a, "Wizard-of-Oz"). Open it on the facilitator's laptop; the participant never sees it.
// Commands go through /api/wizard to every copy of the app running on this deployment, which checks in every second.
// Deliberately simple (team decision, 2026-12-10): the connected devices, the buttons, and recent commands, with no other text.
// A button is grayed out when no connected device could act on it.

type Status = { now: number; devices: DeviceStatus[]; commands: WizardCommand[] };

type Action = {
  label: string;
  command: WizardCommandType;
  /** Whether at least one connected device would act on the command. */
  canSend: (devices: DeviceStatus[]) => boolean;
};

const ACTIONS: Action[] = [
  { label: "Send job match alert", command: "job-alert", canSend: (devices) => devices.some((d) => !d.alertActive) },
  { label: "LinkedIn paired", command: "linkedin-linked", canSend: (devices) => devices.some((d) => d.pathname === "/setup/linkedin") },
  { label: "Reset", command: "reset", canSend: (devices) => devices.length > 0 },
];

const COMMAND_LABELS: Record<WizardCommandType, string> = {
  "job-alert": "Send job match alert",
  "linkedin-linked": "LinkedIn paired",
  reset: "Reset",
};

const timeOf = (ms: number) => new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });

function deliveryLabel(command: WizardCommand, status: Status) {
  if (status.devices.some((d) => d.since !== null && d.since >= command.seq)) return "Delivered";
  if (status.devices.length === 0) return "Device offline";
  return status.now - command.at > COMMAND_MAX_AGE_MS ? "Not delivered (expired)" : "Waiting for device…";
}

const SCREENS: [route: string, name: string][] = [
  ["/setup/wifi", "Setup step 1 · Wi-Fi"],
  ["/setup/linkedin", "Setup step 2 · LinkedIn"],
  ["/setup/preferences", "Setup step 3 · Job preferences"],
  ["/home", "Home"],
  ["/job", "Job details"],
  ["/notifications", "Notifications"],
  ["/practice", "Interview practice"],
  ["/settings", "Settings"],
];

function screenName(device: DeviceStatus) {
  if (device.alertActive) return "Job alert";
  if (device.pathname === "/") return "Boot-up / Welcome";
  const match = SCREENS.find(([route]) => device.pathname === route || device.pathname.startsWith(`${route}/`));
  return match ? match[1] : device.pathname;
}

/** The job in the device's last alert, and whether it fits the scenario card (for scoring Task 2). */
function LastAlertJob({ jobId }: { jobId: string | null }) {
  const job = findJob(jobId);
  return (
    <p>
      Last alert:{" "}
      {job ? (
        <>
          <strong>{job.role} @ {job.company}</strong> ·{" "}
          {job.breaks ? <span className="text-amber-700">breaks scenario: {job.breaks}</span> : <span className="text-emerald-700">fits the scenario</span>}
        </>
      ) : (
        "none yet"
      )}
    </p>
  );
}

function DeviceCard({ device, now }: { device: DeviceStatus; now: number }) {
  return (
    <li className="flex flex-col gap-[4px] rounded-[17px] bg-white px-[23px] py-[15px] text-[15px] leading-[18px]">
      <p className="flex">
        <strong>{device.kind === "touch" ? "iPhone (touch)" : "Desktop browser"}</strong>
        <span className="ml-auto text-neutral-500">seen {Math.max(0, Math.round((now - device.at) / 1000))}s ago</span>
      </p>
      <p>
        Screen: <strong>{screenName(device)}</strong> <code className="text-[13px] text-neutral-500">{device.pathname}</code>
      </p>
      <p className="flex items-center gap-[6px]">
        Beacon:
        <span
          className="inline-block size-[12px] rounded-full border border-black"
          style={{ backgroundColor: device.alertActive ? "#FFFF54" : "transparent" }}
        />
        {device.alertActive ? "lit" : "off"}
      </p>
      <LastAlertJob jobId={device.jobId} />
    </li>
  );
}

export default function ControlPanel() {
  const [status, setStatus] = useState<Status | null>(null);
  const [sending, setSending] = useState(false);
  const devices = status?.devices ?? [];

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/wizard", { cache: "no-store" });
      setStatus(res.ok ? await res.json() : { now: Date.now(), devices: [], commands: [] });
    } catch {
      setStatus({ now: Date.now(), devices: [], commands: [] });
    }
  }, []);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    async function tick() {
      if (document.visibilityState === "visible") await refresh();
      if (!stopped) timer = setTimeout(tick, WIZARD_POLL_MS);
    }
    tick();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [refresh]);

  async function send(command: WizardCommandType) {
    if (command === "reset" && !window.confirm("Reset the device? This clears all saved data and replays boot-up.")) return;
    setSending(true);
    try {
      await fetch("/api/wizard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: command }),
      });
    } catch {
      // Server unreachable: refresh() below finds no devices, so every button grays out.
    }
    await refresh();
    setSending(false);
  }

  return (
    <div className="min-h-dvh px-8 pt-[48px] text-black" style={{ backgroundColor: CREAM }}>
      <div className="mx-auto flex w-full max-w-[400px] flex-col gap-[24px] pb-[48px]">
        <h1 className="text-[32px] font-bold leading-[39px]">Wizard-of-Oz Control</h1>

        <section className="flex flex-col gap-[8px]">
          <p className="text-[15px] leading-[18px]">DEVICE</p>
          {status === null ? (
            <p className="text-[15px] leading-[18px] text-neutral-500">Connecting…</p>
          ) : devices.length === 0 ? (
            <p className="rounded-[17px] bg-white px-[23px] py-[15px] text-[15px] leading-[18px]">
              No device connected. Open Job Beacon on the test iPhone; it checks in every second.
            </p>
          ) : (
            <ul className="flex flex-col gap-[8px]">
              {devices.map((device) => (
                <DeviceCard key={device.deviceId} device={device} now={status.now} />
              ))}
            </ul>
          )}
          {devices.length > 1 && (
            <p className="text-[15px] leading-[18px] text-amber-700">{devices.length} devices connected. Commands go to all of them.</p>
          )}
        </section>

        <section className="flex flex-col gap-[16px]">
          {ACTIONS.map((action) => (
            <button
              key={action.command}
              type="button"
              onClick={() => send(action.command)}
              disabled={sending || !action.canSend(devices)}
              className="h-[59px] rounded-[5px] text-[24px] font-bold leading-none text-white enabled:cursor-pointer disabled:opacity-40"
              style={{ backgroundColor: ACTION_BLUE }}
            >
              {action.label}
            </button>
          ))}
        </section>

        <section className="flex flex-col gap-[8px]">
          <p className="text-[15px] leading-[18px]">RECENT COMMANDS</p>
          {status === null || status.commands.length === 0 ? (
            <p className="text-[15px] leading-[18px] text-neutral-500">None yet.</p>
          ) : (
            <ul className="rounded-[17px] bg-white px-[23px] py-[7px] text-[15px] leading-[18px]">
              {status.commands.map((command) => (
                <li key={command.seq} className="flex gap-[12px] border-t border-neutral-200 py-[8px] first:border-t-0">
                  <span className="shrink-0 tabular-nums text-neutral-500">{timeOf(command.at)}</span>
                  <span>
                    {COMMAND_LABELS[command.type] ?? command.type}
                    {command.via === "linkedin" && <span className="text-neutral-500"> · participant signed in to LinkedIn</span>}
                  </span>
                  <span className="ml-auto shrink-0 text-neutral-500">{deliveryLabel(command, status)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
