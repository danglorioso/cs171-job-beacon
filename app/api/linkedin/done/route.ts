import { connection, type NextRequest } from "next/server";
import type { PairingResult } from "../oauth";

// What the participant's own phone shows after the LinkedIn sign-in. Plain HTML on purpose: it isn't a Job Beacon
// screen, has no Figma design, and must not load the app (which would make that phone a second "device" on /control).

const MESSAGES: Record<PairingResult, { title: string; body: string }> = {
  linked: { title: "LinkedIn connected", body: "You can put your phone down and go back to Job Beacon." },
  cancelled: { title: "LinkedIn sign-in cancelled", body: "To link LinkedIn, scan the QR code on Job Beacon again." },
  expired: { title: "This link has expired", body: "Scan the QR code on Job Beacon again." },
  error: { title: "Couldn't connect LinkedIn", body: "Scan the QR code on Job Beacon to try again." },
};

const isResult = (value: string | null): value is PairingResult => value !== null && Object.hasOwn(MESSAGES, value);

export async function GET(request: NextRequest) {
  await connection();
  const result = request.nextUrl.searchParams.get("result");
  const { title, body } = MESSAGES[isResult(result) ? result : "error"];
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Job Beacon · ${title}</title>
<style>
  body { margin: 0; min-height: 100dvh; display: grid; place-items: center; padding: 24px; box-sizing: border-box;
         font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #F3F3F0; color: #000; text-align: center; }
  h1 { font-size: 24px; margin: 0 0 8px; }
  p { font-size: 17px; margin: 0; }
</style>
</head>
<body><main><h1>${title}</h1><p>${body}</p></main></body>
</html>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
