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
5. **Implement only the iPhone screen.** In the Figma frames, the iPhone screen is the white area inside the pink device casing. Do not build the pink casing or the dashed beacon outline above it; those depict the physical product.
6. **Hard-code example data** (job titles, counts, companies, must-haves) exactly as shown in the design. It will be replaced with real data later.
7. **Do not wire buttons to screens until instructed.** Buttons stay inert until the team says which screen they open and that screen is built.
8. **Clocks show the user's live current time**, not the time printed in the mockup.
9. **Flag every approximation.** If something can't be matched exactly (missing icon asset, color estimated from a screenshot), say so explicitly instead of silently guessing.

## Device and screen spec

- Target device: iPhone 17-class, 19.5:9 aspect ratio, **landscape**: **852 × 393 CSS px**.
- PWA manifest (`public/manifest.json`) locks orientation to `landscape`.
- Desktop browser (mouse/trackpad, detected with `@media (hover: hover) and (pointer: fine)`): the app renders inside a device frame whose interior is exactly the 852 × 393 Figma canvas, with rounded corners and a black bezel. There is no dynamic island in the frame.
- Real iPhone (touch): the app fills the viewport and respects `env(safe-area-inset-*)`, so content is inset slightly from the real Dynamic Island.
- The frame lives in `app/components/DeviceShell.tsx` (`.device-frame` / `.device-frame__screen`) and `app/globals.css`. Do not change its dimensions without team approval.
- Prototype-testing controls appear **only in the desktop view, outside the bezel**, and are hidden on a real iPhone:
  - a **Wizard-of-Oz "Trigger job alert" button** below the frame. It's enabled only on the home screens (awake and asleep), notifications, settings, and interview prep. It's disabled during boot-up, on Welcome, and during setup. The allowed routes are listed in `ALERT_ALLOWED_ROUTES` in `DeviceShell.tsx`, which currently contains only `/home`. **Add the notifications, settings, and interview prep routes there when you build those screens.**
  - a **"Simulate LinkedIn linked" button**, enabled only on `/setup/linkedin`. It fires the `LINKEDIN_LINKED_EVENT` window event (`app/components/wizard.ts`), which the page listens for;
  - a **"Reset simulation" button** next to it. It does a full page reload of `/`, which clears all in-memory state and replays the boot-up screen, like power-cycling the device. If prototype state is ever persisted (e.g. setup answers in `localStorage`), clear it here too.
  - a **simulated beacon** above the frame on every screen. When it's off, it's a dashed outline dome (418 × 103, matching the Figma references). While an alert is showing, it's a solid yellow glowing dome (486 × 115). The dashes are light gray (`#D9D9D9`) rather than the references' black, so they show against the dark desktop backdrop.
  These will move to a separate facilitator/admin side later. Don't put testing controls inside the phone screen.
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
  --window-size=912,660 \
  --screenshot=/tmp/out.png \
  --virtual-time-budget=4000 --hide-scrollbars \
  http://localhost:3000/home
```

- With `--window-size=912,660`, the 852 × 393 screen starts at pixel (30, 149) in the capture. That's 24px of page padding, plus 115px reserved for the beacon dome, plus the 10px bezel.
- `--virtual-time-budget=65000` fast-forwards 65 seconds, which captures the `/home` sleep state.
- States that need a click (such as the job alert) can't be captured with `--screenshot` alone. Drive Chrome with `--remote-debugging-port` over the DevTools protocol (Node 22 has a built-in `WebSocket`), click the element with `Runtime.evaluate`, then call `Page.captureScreenshot`.
- For exact matching, measure **both** the reference PNG and your screenshot with Python + Pillow (PIL). Sample exact hex colors from the reference, find the bounding box of the dark text pixels on each line, and compare widths and centers after scaling. Aim for within 1–2 px.

## Current state

| Route | Screen | Notes |
|---|---|---|
| `/` | Boot-up | Shown on every fresh load of `/`, which is also what launching the installed PWA opens. A progress bar fills over 5 s, then Welcome appears (`app/components/BootGate.tsx`). Loading `/home` directly skips it. |
| `/` | Welcome | Shown after boot. "BEGIN" links to `/setup/wifi`. |
| `/setup/wifi` | Setup step 1: Wi-Fi | Lists Tufts_Secure, Tufts_Wireless, and Other. Choosing one shows Connecting... for 2 s. **Prototype rule:** only Tufts_Secure connects (no password), and the other two always end on Connection Failed. Cancel and Go Back return to the list. Connected! shows for 2 s, then goes to `/setup/linkedin`. The design's username+password, password-only, and WLAN-redirect screens aren't built because no network leads to them. If they're added, use the iPhone's native keyboard (team decision), not the keyboard drawn in the design. |
| `/setup/linkedin` | Setup step 2: LinkedIn | Simulated, since the app can't actually connect to LinkedIn. Shows a QR code and the hard-coded code "VK3-7CA". The QR is real and scannable; it opens https://www.linkedin.com (`app/components/LinkedInQr.tsx`, generated once with the `qrcode` npm CLI). The facilitator's **"Simulate LinkedIn linked"** button shows "Connected! One last step..." for 2 s, then moves on. **Skip** moves on immediately. **Back** returns to the Wi-Fi list. "Moves on" means `/setup/preferences`. |
| `/setup/preferences` | Setup step 3: job preferences | An overview of six fields. Tapping a field opens its panel:<br>- **Location**: the native iPhone keyboard. "Did you mean: Medford, MA?" appears once anything is typed; tapping it saves "Medford, MA", and Enter saves the typed text.<br>- **Job Type**: tap one option.<br>- **Salary Range**, **Location Range**, **Company Size**: sliders. Tapping the blue value button saves.<br>- **Benefits**: multi-select, then Save. **Optional.**<br>**Complete** appears once the five required fields are set (everything except Benefits), and goes to the awake `/home`. **Back** goes to `/setup/linkedin`. Slider ranges (team decision): 5–100 miles in steps of 5; >$15–>$100/hr in steps of $1; company size >10/50/100/500/1,000/5,000. Sliders open at the Figma example values (20 miles, >$28/hr, >100 employees) when unset. Knob positions differ from the Figma, which assumed other ranges. |
| `/home` | Home (awake) | Live clock. Tapping the time puts the screen to sleep immediately. Bell, gear, and Practice buttons are not wired yet. |
| `/home` | Home (sleeping) | Shown after 60 s with no taps. Tapping anywhere wakes it; that first tap does not trigger the button under it. |
| post-setup screens | Job alert | Triggered by the Wizard-of-Oz button. Replaces the current screen and lights the simulated beacon. Never auto-sleeps. Dismissed by the X, or by tapping anywhere except See Job / Manage Alerts / Practice. Dismissing always lands on `/home`, awake. See Job, Manage Alerts, and Practice are not wired yet. |

Shared pieces (in `app/components/`):

- `BeaconIcon.tsx`: the radar-style Job Beacon logo, used on every screen.
- `StatusChrome.tsx`: `CenteredBrandHeader` and `StatusPills`, the bottom pill bar shared by the sleep and alert screens.
- `JobAlertScreen.tsx`: the job alert screen. `DeviceShell.tsx`: the device frame, alert state, beacon dome, and trigger button.
- `icons.tsx`: the icon SVGs. `tokens.ts`: the colors.
- `SetupChrome.tsx`: `SetupHeader` ("Step N of 3" plus progress dots) and `SetupButton` (gray bordered button), shared by all setup steps.
- `BootGate.tsx`: the boot-up screen. It wraps Welcome and swaps to it after 5 s.
- **`preferences.ts`: the saved job preferences. Use this for the settings page too; don't create a second store.**
  - `const [prefs, updatePrefs] = usePreferences()` reads the preferences and re-renders when they change. `updatePrefs({ jobType: "Full-time" })` saves a partial update.
  - Values are persisted to `localStorage` under the key `jobBeacon.preferences`, so they survive reloads and app relaunches. Reset simulation calls `clearPreferences()`.
  - `null` means "not set". `benefits: []` means no benefits were chosen; Benefits is optional, so `isComplete()` ignores it. The allowed values are the exported `JOB_TYPES`, `BENEFITS`, `COMPANY_SIZES`, `LOCATION_RANGE`, and `SALARY_RANGE`.
  - Use the `format*` helpers so every screen shows values the same way (e.g. `formatSalary(28)` gives `>$28/hr`).
  - The home screen's "YOUR MUST-HAVES" pills read this store (`mustHaves()` in `app/home/page.tsx`).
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

## Gotchas

- **Stale CSS in dev:** the Turbopack dev server sometimes serves an old stylesheet after you add new Tailwind arbitrary classes. If a style change doesn't show up, stop the server, run `rm -rf .next`, and restart it. Alternatively, verify against `npm run build && npx next start -p 3001`.
- **Pages don't unmount when you navigate away.** `cacheComponents: true` makes Next.js keep up to 3 visited routes alive but hidden (React `<Activity>`), and returning restores their state and re-runs their effects. A flow page left in a "Connected!" state would come back in that state and redirect again. Any page that should start fresh on each visit must reset its state in a `useLayoutEffect` cleanup (see `app/setup/wifi/page.tsx`). Details: `node_modules/next/dist/docs/01-app/02-guides/preserving-ui-state.md`. In tests, hidden pages stay in the DOM, so filter elements with `el.checkVisibility()` before clicking them.
- **Next.js 16 differs from older versions.** Read the docs in `node_modules/next/dist/docs/` before using a Next.js API (see the managed block above).
