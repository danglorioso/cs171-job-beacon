import { connection, NextResponse, type NextRequest } from "next/server";
import { getRedis, pushCommand } from "../../wizard/store";
import { callbackUrl, doneUrl, linkedInCredentials, STATE_COOKIE, TOKEN_URL, type PairingResult } from "../oauth";

// LinkedIn sends the participant back here after they sign in (or cancel). On success, tell the device it's paired.

const CANCEL_ERRORS = new Set(["user_cancelled_login", "user_cancelled_authorize"]);

/** Exchanges the authorization code, which proves the sign-in really happened. The token itself is thrown away. */
async function confirmSignIn(request: NextRequest, code: string): Promise<boolean> {
  const credentials = linkedInCredentials();
  if (!credentials) return false;
  try {
    const res = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        redirect_uri: callbackUrl(request),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const data: unknown = await res.json().catch(() => null);
    const hasToken = !!data && typeof data === "object" && typeof (data as { access_token?: unknown }).access_token === "string";
    if (!res.ok || !hasToken) {
      const error = data && typeof data === "object" ? (data as { error?: unknown }).error : undefined;
      console.error(`LinkedIn token exchange failed: HTTP ${res.status}${typeof error === "string" ? ` (${error})` : ""}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error("LinkedIn token exchange failed:", e instanceof Error ? e.message : e);
    return false;
  }
}

async function pair(request: NextRequest): Promise<PairingResult> {
  const params = request.nextUrl.searchParams;
  const expected = request.cookies.get(STATE_COOKIE)?.value;
  // A missing or different state means the sign-in didn't start from this browser in the last 10 minutes.
  if (!expected || params.get("state") !== expected) return "expired";

  const error = params.get("error");
  if (error) return CANCEL_ERRORS.has(error) ? "cancelled" : "error";

  const code = params.get("code");
  if (!code || !(await confirmSignIn(request, code))) return "error";

  const redis = getRedis();
  if (!redis) {
    console.error("LinkedIn sign-in succeeded but the Wizard-of-Oz store isn't configured, so the device wasn't told.");
    return "error";
  }
  await pushCommand(redis, "linkedin-linked", "linkedin");
  return "linked";
}

export async function GET(request: NextRequest) {
  await connection();
  // Redirect (rather than render here) so reloading the result page doesn't reuse the one-time code.
  const response = NextResponse.redirect(doneUrl(request, await pair(request)), 303);
  response.cookies.delete({ name: STATE_COOKIE, path: "/api/linkedin" });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
