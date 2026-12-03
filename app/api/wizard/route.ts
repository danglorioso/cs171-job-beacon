import { connection } from "next/server";
import { isWizardCommand } from "../../components/wizard";
import { linkedInCredentials } from "../linkedin/oauth";
import { getRedis, notConfigured, pushCommand, readStatus } from "./store";

// Facilitator control page (/control): GET polls device status, POST sends a command.

export async function GET() {
  await connection();
  const redis = getRedis();
  if (!redis) return notConfigured();
  return Response.json({ ...(await readStatus(redis)), linkedInSignIn: linkedInCredentials() !== null });
}

export async function POST(request: Request) {
  const redis = getRedis();
  if (!redis) return notConfigured();
  const body: unknown = await request.json().catch(() => null);
  const type = body && typeof body === "object" ? (body as { type?: unknown }).type : undefined;
  if (!isWizardCommand(type)) return Response.json({ error: "Unknown command." }, { status: 400 });
  return Response.json({ seq: await pushCommand(redis, type) });
}
