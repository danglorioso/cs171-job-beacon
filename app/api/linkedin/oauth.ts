import type { NextRequest } from "next/server";

// Real LinkedIn pairing for setup step 2: "Sign In with LinkedIn using OpenID Connect" (authorization code flow).
// The QR code on /setup/linkedin opens /api/linkedin, which sends the participant to LinkedIn. LinkedIn sends them back
// to /api/linkedin/callback, which confirms the sign-in and tells the device (the same "LinkedIn paired" command the
// facilitator can send from /control). Nothing about the participant is read or stored: the access token is discarded.

export const AUTHORIZE_URL = "https://www.linkedin.com/oauth/v2/authorization";
export const TOKEN_URL = "https://www.linkedin.com/oauth/v2/accessToken";
// "openid" alone isn't documented as allowed; "profile" (name and photo) is the smallest documented set. We never read it.
export const SCOPE = "openid profile";
/** Where the QR code leads when LinkedIn sign-in isn't configured (the QR's behavior before real pairing). */
export const FALLBACK_URL = "https://www.linkedin.com";

/** CSRF protection: a random value set before leaving for LinkedIn and checked when LinkedIn sends the participant back. */
export const STATE_COOKIE = "jb_linkedin_state";
export const STATE_MAX_AGE_S = 10 * 60;

export type PairingResult = "linked" | "cancelled" | "expired" | "error";

/** Null when LINKEDIN_CLIENT_ID / LINKEDIN_CLIENT_SECRET aren't set (e.g. a teammate's local copy). */
export function linkedInCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}

/** Must exactly match a Redirect URL registered on the LinkedIn app (Auth tab). */
export const callbackUrl = (request: NextRequest) => new URL("/api/linkedin/callback", request.nextUrl.origin).toString();

export const doneUrl = (request: NextRequest, result: PairingResult) =>
  new URL(`/api/linkedin/done?result=${result}`, request.nextUrl.origin);
