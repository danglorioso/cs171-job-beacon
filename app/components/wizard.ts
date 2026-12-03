// Wizard-of-Oz plumbing shared by the device (DeviceShell), the facilitator control page (/control), and the API (/api/wizard).

// Window events fired by the Wizard-of-Oz controls (desktop buttons or remote commands).
export const LINKEDIN_LINKED_EVENT = "jb:linkedin-linked";

// Remote commands the facilitator can send from /control. "Application complete" is not here yet: its screen has no design.
export const WIZARD_COMMANDS = ["linkedin-linked", "job-alert", "reset"] as const;
export type WizardCommandType = (typeof WIZARD_COMMANDS)[number];

export const isWizardCommand = (value: unknown): value is WizardCommandType =>
  typeof value === "string" && (WIZARD_COMMANDS as readonly string[]).includes(value);

/**
 * A command as stored on the server. `seq` is its 1-based position in the command list.
 * `via` is set when the app sent the command itself rather than the facilitator: "linkedin" means the
 * participant finished the real LinkedIn sign-in (/api/linkedin/callback).
 */
export type WizardCommand = { seq: number; type: WizardCommandType; at: number; via?: "linkedin" };

/** What each running copy of the app reports about itself on every poll. */
export type DeviceReport = {
  deviceId: string;
  kind: "touch" | "desktop";
  pathname: string;
  alertActive: boolean;
  /** Job in the current or last alert (null before the first alert). */
  jobId: string | null;
  /** Highest command seq this device has received (null until its first poll). */
  since: number | null;
};

export type DeviceStatus = DeviceReport & { at: number };

/** The device and the control page both check in this often. */
export const WIZARD_POLL_MS = 1000;
/** A device counts as connected if it checked in this recently. */
export const DEVICE_ONLINE_MS = 5000;
/** Commands older than this are skipped, so a device that reconnects doesn't replay old commands. */
export const COMMAND_MAX_AGE_MS = 30_000;
