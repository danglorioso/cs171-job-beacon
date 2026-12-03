import type { DeviceReport } from "../../../components/wizard";
import { checkIn, getRedis, notConfigured } from "../store";

// Every running copy of the app POSTs here once a second: it reports its status and receives pending commands.

function parseReport(body: unknown): DeviceReport | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const valid =
    typeof b.deviceId === "string" && /^[a-z0-9]{1,32}$/.test(b.deviceId) &&
    (b.kind === "touch" || b.kind === "desktop") &&
    typeof b.pathname === "string" && b.pathname.startsWith("/") && b.pathname.length <= 200 &&
    typeof b.alertActive === "boolean" &&
    (b.jobId === null || (typeof b.jobId === "string" && /^[a-z0-9-]{1,40}$/.test(b.jobId))) &&
    (b.since === null || (Number.isSafeInteger(b.since) && (b.since as number) >= 0));
  if (!valid) return null;
  return {
    deviceId: b.deviceId as string,
    kind: b.kind as DeviceReport["kind"],
    pathname: b.pathname as string,
    alertActive: b.alertActive as boolean,
    jobId: b.jobId as string | null,
    since: b.since as number | null,
  };
}

export async function POST(request: Request) {
  const redis = getRedis();
  if (!redis) return notConfigured();
  const report = parseReport(await request.json().catch(() => null));
  if (!report) return Response.json({ error: "Invalid device report." }, { status: 400 });
  return Response.json(await checkIn(redis, report));
}
