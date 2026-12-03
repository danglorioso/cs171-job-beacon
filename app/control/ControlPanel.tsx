"use client";

import { useCallback, useEffect, useState } from "react";
import { findJob } from "../components/jobs";
import {
  COMMAND_MAX_AGE_MS,
  WIZARD_POLL_MS,
  type DeviceStatus,
  type WizardCommand,
  type WizardCommandType,
} from "../components/wizard";

// Facilitator-only page (Milestone 5a, "Wizard-of-Oz"). Open it on the facilitator's laptop; the participant never sees it.
// Commands go through /api/wizard to every copy of the app running on this deployment, which checks in every second.

/** linkedInSignIn: whether the QR code starts a real LinkedIn sign-in (LINKEDIN_CLIENT_ID / _SECRET are set). */
type Status = { now: number; devices: DeviceStatus[]; commands: WizardCommand[]; linkedInSignIn: boolean };

type Action = {
  label: string;
  when: string;
  command: WizardCommandType | null;
  /** Why the button is disabled right now, or null if it can be sent. */
  blockedBy: (devices: DeviceStatus[]) => string | null;
};

const ACTIONS: Action[] = [
  {
    label: "LinkedIn paired",
    when: "Task 1. Sent automatically when the participant signs in to LinkedIn from the QR code. Press it yourself if they can't or won't sign in.",
    command: "linkedin-linked",
    blockedBy: (devices) =>
      devices.some((d) => d.pathname === "/setup/linkedin") ? null : "Device must be on setup step 2 (LinkedIn).",
  },
  {
    label: "Send job match alert",
    when: "Task 2, about 10 seconds after the task card is put down. Shows the next mock job, lights the beacon, and plays the chime.",
    command: "job-alert",
    blockedBy: (devices) => (devices.some((d) => !d.alertActive) ? null : "A job alert is already showing."),
  },
  {
    label: "Application complete",
    when: "Task 2, when they say they've finished applying on their phone.",
    command: null,
    blockedBy: () => "Not built yet: this screen needs a design.",
  },
  {
    label: "Reset",
    when: "Between participants. Replays boot-up and clears all saved data (preferences, settings, applied job).",
    command: "reset",
    blockedBy: () => null,
  },
];

const COMMAND_LABELS: Record<WizardCommandType, string> = {
  "linkedin-linked": "LinkedIn paired",
  "job-alert": "Send job match alert",
  reset: "Reset",
};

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

const timeOf = (ms: number) => new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });

function deliveryLabel(command: WizardCommand, status: Status) {
  if (status.devices.some((d) => d.since !== null && d.since >= command.seq)) return "Delivered";
  if (status.devices.length === 0) return "Device offline";
  return status.now - command.at > COMMAND_MAX_AGE_MS ? "Not delivered (expired)" : "Waiting for device…";
}

/** The job in the device's last alert, and whether it fits the scenario card (for scoring Task 2). */
function LastAlertJob({ jobId }: { jobId: string | null }) {
  const job = findJob(jobId);
  return (
    <span className="basis-full text-neutral-300">
      Last alert:{" "}
      {job ? (
        <>
          <strong>{job.role} @ {job.company}</strong> ·{" "}
          {job.breaks ? <span className="text-amber-300">breaks scenario: {job.breaks}</span> : <span className="text-emerald-300">fits the scenario</span>}
        </>
      ) : (
        "none yet"
      )}
    </span>
  );
}

export default function ControlPanel() {
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState<WizardCommandType | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/wizard", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Server error ${res.status}`);
      setStatus(data);
      setError(null);
    } catch (e) {
      setError(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Can't reach the server.");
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

  async function send(action: Action) {
    if (!action.command) return;
    if (action.command === "reset" && !window.confirm("Reset the device? This clears all saved data and replays boot-up.")) return;
    setSending(action.command);
    try {
      const res = await fetch("/api/wizard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: action.command }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? `Server error ${res.status}`);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't send the command.");
    } finally {
      setSending(null);
    }
  }

  const devices = status?.devices ?? [];

  return (
    <div className="min-h-dvh bg-neutral-900 px-8 py-8 text-neutral-100">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold">Job Beacon · Wizard-of-Oz control</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Facilitator only. Keep this screen away from the participant.
        </p>

        {error && (
          <p role="alert" className="mt-4 rounded-md border border-red-500/60 bg-red-950 px-4 py-2 text-sm text-red-200">
            {error}
          </p>
        )}

        <section className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">Device</h2>
          {status === null ? (
            <p className="mt-2 text-sm text-neutral-400">Connecting…</p>
          ) : devices.length === 0 ? (
            <p className="mt-2 rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm">
              No device connected. Open Job Beacon on the test iPhone; it checks in every second.
            </p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2">
              {devices.map((device) => (
                <li key={device.deviceId} className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm">
                  <span className="font-semibold">{device.kind === "touch" ? "iPhone (touch)" : "Desktop browser"}</span>
                  <span>
                    Screen: <strong>{screenName(device)}</strong>{" "}
                    <code className="text-xs text-neutral-400">{device.pathname}</code>
                  </span>
                  <span className="flex items-center gap-2">
                    Beacon:
                    <span
                      className="inline-block size-3 rounded-full border border-neutral-500"
                      style={{ backgroundColor: device.alertActive ? "#FFFF54" : "transparent" }}
                    />
                    {device.alertActive ? "lit" : "off"}
                  </span>
                  <span className="ml-auto text-neutral-400">
                    seen {Math.max(0, Math.round((status.now - device.at) / 1000))}s ago
                  </span>
                  <LastAlertJob jobId={device.jobId} />
                </li>
              ))}
            </ul>
          )}
          {devices.length > 1 && (
            <p className="mt-2 text-sm text-amber-300">
              {devices.length} devices connected. Commands go to all of them.
            </p>
          )}
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">Commands</h2>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {ACTIONS.map((action) => {
              const blocked = devices.length === 0 ? "No device connected." : action.blockedBy(devices);
              return (
                <div key={action.label} className="flex flex-col rounded-md border border-neutral-700 bg-neutral-800 p-4">
                  <button
                    type="button"
                    onClick={() => send(action)}
                    disabled={blocked !== null || sending !== null}
                    className="rounded-md border border-neutral-500 bg-neutral-700 px-4 py-2 text-base font-semibold text-white enabled:cursor-pointer enabled:hover:bg-neutral-600 disabled:opacity-40"
                  >
                    {sending !== null && sending === action.command ? "Sending…" : action.label}
                  </button>
                  <p className="mt-2 text-sm text-neutral-300">{action.when}</p>
                  {action.command === "linkedin-linked" && status && (
                    <p className="mt-1 text-sm text-neutral-400">
                      {status.linkedInSignIn
                        ? "LinkedIn sign-in is on."
                        : "LinkedIn sign-in is off (LINKEDIN_CLIENT_ID / LINKEDIN_CLIENT_SECRET not set): the QR code only opens linkedin.com, so press this yourself."}
                    </p>
                  )}
                  {blocked && <p className="mt-1 text-sm text-neutral-500">{blocked}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">Recent commands</h2>
          {status === null || status.commands.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-500">None yet.</p>
          ) : (
            <table className="mt-2 w-full text-left text-sm">
              <tbody>
                {status.commands.map((command) => (
                  <tr key={command.seq} className="border-t border-neutral-800">
                    <td className="py-1.5 pr-4 text-neutral-400 tabular-nums">{timeOf(command.at)}</td>
                    <td className="py-1.5 pr-4">
                      {COMMAND_LABELS[command.type] ?? command.type}
                      {command.via === "linkedin" && <span className="text-neutral-400"> · participant signed in to LinkedIn</span>}
                    </td>
                    <td className="py-1.5 text-neutral-400">{deliveryLabel(command, status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
