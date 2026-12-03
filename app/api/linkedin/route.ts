import { connection, NextResponse, type NextRequest } from "next/server";
import {
  AUTHORIZE_URL,
  callbackUrl,
  FALLBACK_URL,
  linkedInCredentials,
  SCOPE,
  STATE_COOKIE,
  STATE_MAX_AGE_S,
} from "./oauth";

// The QR code on /setup/linkedin opens this URL on the participant's own phone: start the LinkedIn sign-in.

export async function GET(request: NextRequest) {
  await connection();
  const credentials = linkedInCredentials();
  if (!credentials) return NextResponse.redirect(FALLBACK_URL);

  const state = crypto.randomUUID();
  const authorize = new URL(AUTHORIZE_URL);
  authorize.search = new URLSearchParams({
    response_type: "code",
    client_id: credentials.clientId,
    redirect_uri: callbackUrl(request),
    state,
    scope: SCOPE,
  }).toString();

  const response = NextResponse.redirect(authorize);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    // Lax still sends the cookie on LinkedIn's top-level redirect back to the callback.
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/api/linkedin",
    maxAge: STATE_MAX_AGE_S,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
