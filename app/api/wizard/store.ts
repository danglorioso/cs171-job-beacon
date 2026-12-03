import { Redis } from "@upstash/redis";
import {
  COMMAND_MAX_AGE_MS,
  DEVICE_ONLINE_MS,
  type DeviceReport,
  type DeviceStatus,
  type WizardCommand,
  type WizardCommandType,
} from "../../components/wizard";

// Upstash Redis, provisioned through the Vercel Marketplace (env vars from `vercel env pull`).
// Keys are namespaced per environment so local dev and preview deployments never drive the production test phone.
const PREFIX = `jobBeacon:wizard:${process.env.VERCEL_ENV ?? "local"}`;
// Commands are appended with RPUSH, so a command's seq is simply the list length after its push (atomic, no counter).
const COMMANDS_KEY = `${PREFIX}:commands`;
// Hash of deviceId -> DeviceStatus.
const DEVICES_KEY = `${PREFIX}:devices`;

const KEY_TTL_S = 7 * 24 * 60 * 60;
const FORGET_DEVICE_MS = 60_000;
const RECENT_COMMANDS = 10;

type StoredCommand = Omit<WizardCommand, "seq">;

let client: Redis | null | undefined;

/** Null when the Redis env vars are missing (e.g. a teammate running locally without `vercel env pull`). */
export function getRedis(): Redis | null {
  if (client === undefined) {
    const url = process.env.KV_REST_API_URL;
    const token = process.env.KV_REST_API_TOKEN;
    client = url && token ? new Redis({ url, token }) : null;
  }
  return client;
}

export const notConfigured = () =>
  Response.json({ error: "Wizard-of-Oz backend not configured (missing KV_REST_API_URL / KV_REST_API_TOKEN)." }, { status: 503 });

export async function pushCommand(redis: Redis, type: WizardCommandType, via?: StoredCommand["via"]): Promise<number> {
  const command: StoredCommand = via ? { type, at: Date.now(), via } : { type, at: Date.now() };
  const [seq] = await redis.multi().rpush(COMMANDS_KEY, command).expire(COMMANDS_KEY, KEY_TTL_S).exec<[number, number]>();
  return seq;
}

/** Records the device's status and returns the commands it hasn't received yet. */
export async function checkIn(redis: Redis, report: DeviceReport): Promise<{ cursor: number; commands: WizardCommand[] }> {
  const now = Date.now();
  const status: DeviceStatus = { ...report, at: now };
  const [, , total] = await redis
    .pipeline()
    .hset(DEVICES_KEY, { [report.deviceId]: status })
    .expire(DEVICES_KEY, KEY_TTL_S)
    .llen(COMMANDS_KEY)
    .exec<[number, number, number]>();

  // Nothing new. Also covers the first check-in after a page load (since === null) and a cleared list
  // (since > total): start from the current end so old commands are never replayed.
  if (report.since === null || report.since >= total) return { cursor: total, commands: [] };

  const since = report.since;
  const stored = await redis.lrange<StoredCommand>(COMMANDS_KEY, since, -1);
  const commands = stored
    .map((command, i) => ({ ...command, seq: since + i + 1 }))
    .filter((command) => now - command.at <= COMMAND_MAX_AGE_MS);
  return { cursor: since + stored.length, commands };
}

/** Connected devices and the most recent commands, for the control page. */
export async function readStatus(redis: Redis): Promise<{ now: number; devices: DeviceStatus[]; commands: WizardCommand[] }> {
  const [devicesById, total, recent] = await redis
    .multi()
    .hgetall<Record<string, DeviceStatus>>(DEVICES_KEY)
    .llen(COMMANDS_KEY)
    .lrange<StoredCommand>(COMMANDS_KEY, -RECENT_COMMANDS, -1)
    .exec<[Record<string, DeviceStatus> | null, number, StoredCommand[]]>();

  const now = Date.now();
  const all = Object.values(devicesById ?? {});
  const forgotten = all.filter((device) => now - device.at > FORGET_DEVICE_MS).map((device) => device.deviceId);
  if (forgotten.length > 0) await redis.hdel(DEVICES_KEY, ...forgotten);

  const devices = all
    .filter((device) => now - device.at <= DEVICE_ONLINE_MS)
    .sort((a, b) => a.deviceId.localeCompare(b.deviceId));
  const first = total - recent.length + 1;
  const commands = recent.map((command, i) => ({ ...command, seq: first + i })).reverse();
  return { now, devices, commands };
}
