<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Job Beacon — Team Implementation Rules

These rules apply to everyone working in this repo, human or AI coding agent. Everything above the `END:nextjs-agent-rules` marker is managed by Next.js; keep project rules below it.

## Product context

Job Beacon is an alarm-clock-like physical device with a beacon on top that lights up when a job posting matches the user's selected preferences. This app is that device's touchscreen interface. It runs on an iPhone as a Progressive Web App (PWA) installed from the browser ("Add to Home Screen").

## Working rules

1. **Build only from the team's Figma designs.** Do not invent screens, features, copy, or styling that aren't in a provided design.
2. **Do not do more than what is asked.** No extra features, refactors, or "improvements" beyond the request.
3. **Ask before assuming.** If anything is ambiguous (sizes, behavior, which screen a button opens, colors), ask a clarifying question before implementing. Do not make assumptions without permission.
4. **Every reference image must be implemented exactly** — layout, spacing, sizes, proportions, colors, text, and icon placement. "Close enough" is not acceptable; fidelity to the Figma designs is graded.
5. **Screens are the iPhone screen only.** In the Figma frames, the iPhone screen is the white area inside the pink device casing; that's what each screen implements. The casing, feet, desk, and beacon are drawn once, around the screen, in the desktop view only (team decision, 2026-12-03; see below). Never draw them inside a screen.
6. **Hard-code example data** (job titles, counts, companies, must-haves) exactly as shown in the design. It will be replaced with real data later.
7. **Do not wire buttons to screens until instructed.** Buttons stay inert until the team says which screen they open and that screen is built.
8. **Clocks show the user's live current time**, not the time printed in the mockup.
9. **Flag every approximation.** If something can't be matched exactly (missing icon asset, color estimated from a screenshot), say so explicitly instead of silently guessing.

## Device and screen spec

- Target device: iPhone 17-class, 19.5:9 aspect ratio, **landscape**: **852 × 393 CSS px**.
- PWA manifest (`public/manifest.json`) locks orientation to `landscape`. iOS ignores that lock and has no API to lock orientation, so on a phone held upright (portrait, touch) `globals.css` draws the whole app turned 90° clockwise. It reads upright once the phone is turned left, even with Rotation Lock on, and the safe-area insets follow the phone's physical edges. Anything that does its own pointer math must handle the turned axis; see `Slider.tsx`. Native `<input type="range">` tracks correctly in WebKit (all iPhone browsers) but not in Chromium.
- Desktop browser (mouse/trackpad, detected with `@media (hover: hover) and (pointer: fine)`): for realistic testing, the app is drawn as the physical device on a desk, following the team's device sketch: a cream wall, a brown desk, the pink casing (32px thick incl. a 3px black outline, 45px outer radius) around a screen of exactly 852 × 393 with 28px corners, two 120 × 58 feet (120px in from each side), and the beacon dome on top. The sketch's text labels and arrows are annotations and aren't drawn. Colors and sizes were estimated by eye from the sketch; replace them with Figma values if the team exports the casing.
- Real iPhone (touch): the app fills the viewport and respects `env(safe-area-inset-*)`, so content is inset slightly from the real Dynamic Island.
- The scene lives in `app/components/DeviceShell.tsx` (`.device-stage` / `.device-casing` / `.device-frame` / `.device-frame__screen` / `.device-foot`) and `app/globals.css` (sizes and colors are CSS variables at the top). Do not change its dimensions without team approval.
- A **simulated beacon** sits above the casing on every screen (desktop view only). When it's off, it's a black dashed outline dome (418 × 103, matching the Figma references). While an alert is showing, it's a solid yellow glowing dome (486 × 115).
- **No testing controls are shown anywhere the participant can see** (team decision, 2026-12-03). The facilitator drives the prototype from **`/control`** on their own laptop, and the participant uses the app on the test iPhone or a desktop browser. See "Wizard-of-Oz backend" below. Don't add testing buttons to the device view or inside the phone screen.
  - The one exception: on `/` in the desktop view, a small "Wizard-of-Oz control →" link sits on the desk in the bottom-right corner, outside the device (`.control-link`, team decision, 2026-12-06). It never appears on the real iPhone or inside the phone screen.
  - **Send job match alert**: works on any screen, including boot-up and setup (team decision), but not on top of an alert that's already showing.
  - **LinkedIn paired**: fires the `LINKEDIN_LINKED_EVENT` window event (`app/components/wizard.ts`), which `/setup/linkedin` listens for; ignored on other screens. The real LinkedIn sign-in sends this same command automatically (see "LinkedIn sign-in" below).
  - **Reset**: `resetSimulation()` in `DeviceShell.tsx` clears all persisted prototype state (`clearPreferences()`, `clearSettings()`, `clearJobs()`), then does a full page reload of `/`, which clears all in-memory state and replays the boot-up screen, like power-cycling the device. If you persist any new prototype state, clear it here too.
- Font: **Inter** everywhere (loaded with `next/font/google` in `app/layout.tsx`). Some Figma frames (e.g. boot-up) were drawn in Roboto; the team decided to keep Inter and match the reference **text widths**. Letter heights will differ slightly on those frames.

## Implementing a Figma screen

1. Get the best possible source: a 2× PNG export of the frame, plus exact values from Figma Dev Mode (hex colors, font sizes and weights, spacing). Pasted screenshots lose precision; they are a last resort.
2. Compute the scale: `852 / (width of the iPhone screen in the reference image, in px)`. Multiply every reference measurement by this factor.
3. Size text from measured **text widths**, not from cap-height estimates (cap-height estimates ran about 12% too large in practice).
4. Use exact arbitrary values (`text-[15px]`, `pt-[23px]`, `rounded-[17px]`) rather than the nearest Tailwind preset.
5. Text in the designs is black (`#000`) unless the design shows otherwise. Check weights carefully: section labels such as "YOUR JOBS" are regular weight, not bold.

## Verification (required before calling a screen done)

Screenshot the real rendered app and compare it to the reference. Checking markup with curl is not enough.

```bash
# Start the dev server, wait until it responds, then (macOS Chrome path; adjust for your OS):
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-sandbox \
  --window-size=1000,800 \
  --screenshot=/tmp/out.png \
  --virtual-time-budget=4000 --hide-scrollbars \
  http://localhost:3000/home
```

- With `--window-size=1000,800`, the 852 × 393 screen starts at pixel (74, 171) in the capture. Vertically, that's 24px of page padding, plus 115px reserved for the beacon dome, plus the 32px casing. Horizontally, the 916px-wide casing is centered, so (1000 − 916) / 2 + 32 = 74.
- `--virtual-time-budget=65000` fast-forwards 65 seconds, which captures the `/home` sleep state.
- States that need a click (such as the job alert) can't be captured with `--screenshot` alone. Drive Chrome with `--remote-debugging-port` over the DevTools protocol (Node 22 has a built-in `WebSocket`), click the element with `Runtime.evaluate`, then call `Page.captureScreenshot`.
- For exact matching, measure **both** the reference PNG and your screenshot with Python + Pillow (PIL). Sample exact hex colors from the reference, find the bounding box of the dark text pixels on each line, and compare widths and centers after scaling. Aim for within 1–2 px.

## Current state

| Route | Screen | Notes |
|---|---|---|
| `/` | Boot-up | Shown on every fresh load of `/`, which is also what launching the installed PWA opens. A progress bar fills over 5 s, then Welcome appears (`app/components/BootGate.tsx`). Loading `/home` directly skips it. |
| `/` | Welcome | Shown after boot. "BEGIN" links to `/setup/wifi`. |
| `/setup/wifi` | Setup step 1: Wi-Fi | Lists Tufts_Secure, Tufts_Wireless, and Other. Choosing one shows Connecting... for 2 s. **Prototype rule:** only Tufts_Secure connects (no password), and the other two always end on Connection Failed. Cancel and Go Back return to the list. Connected! shows for 2 s, then goes to `/setup/linkedin`. The design's username+password, password-only, and WLAN-redirect screens aren't built because no network leads to them. If they're added, use the iPhone's native keyboard (team decision), not the keyboard drawn in the design. |
| `/setup/linkedin` | Setup step 2: LinkedIn | Shows a QR code. The design's "go to beacon.link/go and enter: VK3-7CA" text was removed as out of date (team decision, 2026-12-03). The QR is real and scannable. It opens https://cs171.danglorioso.com/api/linkedin, which starts a real LinkedIn sign-in on the participant's own phone (see "LinkedIn sign-in" below). `app/components/LinkedInQr.tsx` was generated once with the `qrcode` npm CLI. It's 29 × 29 modules, where the Figma's QR was a placeholder. A finished sign-in, or the facilitator's **LinkedIn paired** command (`/control`), shows "Connected! One last step..." for 2 s, then moves on. **Skip** moves on immediately. **Back** returns to the Wi-Fi list. "Moves on" means `/setup/preferences`. |
| `/setup/preferences` | Setup step 3: job preferences | An overview of six fields. Tapping a field opens its panel:<br>- **Location**: the native iPhone keyboard. "Did you mean: Medford, MA?" appears once anything is typed; tapping it saves "Medford, MA", and Enter saves the typed text.<br>- **Job Type**: tap one option.<br>- **Salary Range**, **Location Range**, **Company Size**: sliders. Tapping the blue value button saves.<br>- **Benefits**: multi-select, then Save. **Optional.**<br>**Complete** appears once the five required fields are set (everything except Benefits), and goes to the awake `/home`. **Back** goes to `/setup/linkedin`. Slider ranges (team decision): 5–100 miles in steps of 5; >$15–>$100/hr in steps of $1; company size >10/50/100/500/1,000/5,000. Sliders open at the Figma example values (20 miles, >$28/hr, >100 employees) when unset. Knob positions differ from the Figma, which assumed other ranges. |
| `/home` | Home (awake) | Live clock. Tapping the time puts the screen to sleep immediately. The Interview Practice card names the last job applied to (Mystic Motion Labs, the Figma example, until then). |
| `/home` | Home (sleeping) | Shown after 60 s with no taps. Tapping anywhere wakes it; that first tap does not trigger the button under it. |
| any screen | Job alert | Triggered by the "Send job match alert" command (`/control`). Shows the next mock job and plays the chime. Replaces the current screen and lights the simulated beacon. Never auto-sleeps. Dismissed by the X, or by tapping anywhere except See Job / Manage Alerts / Practice. Dismissing always lands on `/home`, awake, even if the alert interrupted setup. |
| `/job` | Job details | The current alert's job (the Figma example if no alert has arrived). "Matching MUST-HAVES" lists only the saved must-haves this job meets, in the Figma's order (pay is in the details, not a pill). **Apply** shows "Sent to LinkedIn!" and records the job as applied. Each new alert starts the page fresh. |

| `/control` | Wizard-of-Oz control (facilitator only) | Full page, outside the device; not a Figma screen. Deliberately simple, in the app's style (cream page, white cards, Action blue buttons; team decision, 2026-12-10): each connected device (current screen, beacon lit/off, last check-in, last alert's job and whether it fits the scenario), then three stacked buttons (**Send job match alert**, **LinkedIn paired**, **Reset**), then recent commands with delivery status. No per-button explanations. A button is grayed out, without explanation, when no connected device could act on it, e.g. no alert while one is showing. Reset asks for confirmation. The evaluation plan's **Application complete** command was dropped because its screen was never designed. |

Shared pieces (in `app/components/`):

- `BeaconIcon.tsx`: the radar-style Job Beacon logo, used on every screen.
- `StatusChrome.tsx`: `CenteredBrandHeader` and `StatusPills`, the bottom pill bar shared by the sleep and alert screens.
- `JobAlertScreen.tsx`: the job alert screen. `DeviceShell.tsx`: the device scene, alert state, beacon dome, and remote commands.
- `jobs.ts`: the **mock job postings** for alerts (all companies fictional, Boston-area robotics/software roles for the scenario's CS-robotics student). Each alert takes the next job from a shuffled pool of 12, with no repeats until all have been shown. 8 fit the scenario card (full-time, ≤ 10 miles from Medford, 100+ employees, health insurance). 4 each break exactly one criterion, visibly on the job page: Lowell (22 miles), Tiny Torque (~25 employees), an internship, and a part-time role. `FIGMA_JOB` (Mystic Motion Labs) is the design's example: it shows before any alert and is the applied job until the participant applies to one. `useAlertJob()` / `useAppliedJob()` read the store; the applied job persists under `jobBeacon.appliedJob` and drives home's Interview Practice card and the practice screens. Keep the alert's `<role> @ <company>` within the 648px card at 30.85px bold (the longest today is 616px).
- `icons.tsx`: the icon SVGs. `tokens.ts`: the colors.
- `SetupChrome.tsx`: `SetupHeader` ("Step N of 3" plus progress dots) and `SetupButton` (gray bordered button), shared by all setup steps.
- `BootGate.tsx`: the boot-up screen. It wraps Welcome and swaps to it after 5 s.
- `wizard.ts`: Wizard-of-Oz command types and timings, shared by the device, `/control`, and the API. `useRemoteWizard.ts`: the device's polling loop. `chime.ts`: the job-alert chime. It's a **placeholder** synthesized with Web Audio (two sine notes, B5 → E6), since there's no sound file yet. It's unlocked by the first tap or click, because browsers block audio until then.
- **`preferences.ts`: the saved job preferences, shared by setup, home, Settings, and the job page. Don't create a second store.**
  - `const [prefs, updatePrefs] = usePreferences()` reads the preferences and re-renders when they change. `updatePrefs({ jobType: "Full-time" })` saves a partial update.
  - Values are persisted to `localStorage` under the key `jobBeacon.preferences`, so they survive reloads and app relaunches. Reset simulation calls `clearPreferences()`.
  - `null` means "not set". `benefits: []` means no benefits were chosen; Benefits is optional, so `isComplete()` ignores it. The allowed values are the exported `JOB_TYPES`, `BENEFITS`, `COMPANY_SIZES`, `LOCATION_RANGE`, and `SALARY_RANGE`.
  - Use the `format*` helpers so every screen shows values the same way (e.g. `formatSalary(28)` gives `>$28/hr`).
  - Setup, home, and the Settings job-preference screens all read and write this store. Settings sliders use setup's ranges (team decision), so their knob positions differ from the Settings Figma. `rangeToPosition` / `positionToRange` / `companySizeToPosition` / `positionToCompanySize` convert. `app/settings/store.ts` now holds only the alarm settings.
  - `mustHaves()` builds the "YOUR MUST-HAVES" pills for home; the job details page shows the subset the job actually meets (`matchingMustHaves()` in `jobs.ts`).
    - Wording follows the home Figma: "≤ 20 miles from Medford, MA", "100+ employees", "Health insurance".
    - All selected benefits share one pill. Salary gets its own pill once it's set.
    - Any unset field shows the design's example, so `/home` still matches the Figma before setup is done. Once setup is complete, an empty Benefits selection means no benefits pill.

Colors in `tokens.ts`:

| Use | Hex | Source |
|---|---|---|
| Cream background | `#F3F3F0` | sampled from reference PNG |
| Must-have pill gray | `#D9D9D9` | sampled from reference PNG |
| Gold link text | `#C39D34` | sampled from reference PNG |
| Action blue (See Job, Practice, Manage Alerts) | `#4F5BF6` | sampled from reference PNG |
| Logo stroke / fill | `#1F48F5` / `#D0DBFC` | sampled from reference PNG |
| Beacon dome | `#FFFF54` | sampled from reference PNG |
| Boot progress track / fill | `#E2E2E2` / `#999999` | sampled from reference PNG |
| Setup list/button border | `#A6A6A6` | sampled from reference PNG (low-res overview) |
| Preference slider fill / track | `#4986E7` / `#C3C3C3` | sampled from reference PNG (low-res overview) |
| Preference field/chip border, Back border | `#808080`, `#3D3D3C` | inferred by downsampling our render to match the low-res reference |
| Selected benefit chip | `#BAE4B8` (border `#5D725C`) | sampled from reference PNG (low-res overview) |
| BEGIN button green | `#DCE8D3` | **estimate** (no saved reference file) |

- The bell, gear, mic, and bookmark icons use Material icon shapes as stand-ins. The hourglass, arrows, and logo are hand-drawn SVGs. Swap in exported Figma SVGs when available.

## Wizard-of-Oz backend

- Store: **Upstash Redis** (`job-beacon-wizard`, Vercel Marketplace, pay-as-you-go, `iad1`), connected to the `cs171` Vercel project. Its env vars are `KV_REST_API_URL` / `KV_REST_API_TOKEN`; run `vercel env pull` to get them locally. Without them, the API returns 503, the device stops polling, and nothing can trigger alerts.
- Every copy of the app (`DeviceShell` → `useRemoteWizard`) POSTs `/api/wizard/device` once a second while visible. It reports its screen, its alert state, and the last command it received, and gets back any newer commands. `/control` polls `GET /api/wizard` and sends commands with `POST /api/wizard` (`{ "type": "job-alert" | "linkedin-linked" | "reset" }`).
- Commands are appended to a Redis list, so a command's sequence number is its list position. A device that just loaded starts from the end of the list and never replays old commands. Commands older than 30 s are skipped.
- The device ignores a job alert while another is showing, and LinkedIn paired anywhere but `/setup/linkedin`.
- Each device also reports the job in its last alert; `/control` shows it with whether it fits the scenario card (`breaks` in `jobs.ts`), to help score Task 2. It's in memory only, so a page reload clears it.
- Redis keys are prefixed with the environment (`jobBeacon:wizard:production|preview|local`), so local dev and preview deployments never drive the production test phone.
- Commands go to **every** connected device on that environment. `/control` warns when more than one is connected. The endpoints have no authentication: anyone who knows the URL can send commands.

### LinkedIn sign-in (setup step 2)

The pairing is real. The job alerts after it stay mock.

- Flow: "Sign In with LinkedIn using OpenID Connect", authorization code flow (`app/api/linkedin/`):
  1. The QR code opens `GET /api/linkedin`. It sets a 10-minute `jb_linkedin_state` cookie (CSRF) and redirects to LinkedIn with scope `openid profile`.
  2. LinkedIn redirects to `/api/linkedin/callback`. The callback checks the state and exchanges the code, which proves the sign-in was real. It then pushes `linkedin-linked` with `via: "linkedin"`, and `/control` labels that command "participant signed in to LinkedIn".
  3. The participant's phone ends on `/api/linkedin/done`, a plain HTML page (not a Figma screen). It says whether the sign-in was linked, cancelled, expired, or failed.
- **Nothing about the participant is read or stored.** The access token is thrown away and the ID token is never decoded. Don't add profile reads without team approval and participant consent.
- Env vars: `LINKEDIN_CLIENT_ID` / `LINKEDIN_CLIENT_SECRET`, from the LinkedIn developer app's Auth tab.
  - Without them, the QR code just opens https://www.linkedin.com, and the facilitator presses **LinkedIn paired**. `GET /api/wizard` reports whether sign-in is on (`linkedInSignIn`).
  - The app's Redirect URLs must include `https://cs171.danglorioso.com/api/linkedin/callback`.
- The QR code always points at production. LinkedIn only redirects to registered https URLs, so sign-in can't be completed against a local or preview server. The callback signals the production devices only.

## Gotchas

- **Stale CSS in dev:** the Turbopack dev server sometimes serves an old stylesheet after you add new Tailwind arbitrary classes. If a style change doesn't show up, stop the server, run `rm -rf .next`, and restart it. Alternatively, verify against `npm run build && npx next start -p 3001`.
- **After `npm run build`, clear `.next` before `npm run dev`.** A dev server started on top of leftover build output recompiled and reloaded the page in a loop. Each reload restarted the Wizard-of-Oz polling, so remote commands never arrived. Fix: stop the server, `rm -rf .next`, restart.
- **Pages don't unmount when you navigate away.** `cacheComponents: true` makes Next.js keep up to 3 visited routes alive but hidden (React `<Activity>`), and returning restores their state and re-runs their effects. A flow page left in a "Connected!" state would come back in that state and redirect again. Any page that should start fresh on each visit must reset its state in a `useLayoutEffect` cleanup (see `app/setup/wifi/page.tsx`). Details: `node_modules/next/dist/docs/01-app/02-guides/preserving-ui-state.md`. In tests, hidden pages stay in the DOM, so filter elements with `el.checkVisibility()` before clicking them.
- **Polling pauses in hidden tabs.** A device tab that isn't visible doesn't check in, so `/control` shows it as disconnected. When testing both on one machine, put the device and `/control` in separate windows, not tabs.
- **Next.js 16 differs from older versions.** Read the docs in `node_modules/next/dist/docs/` before using a Next.js API (see the managed block above).
