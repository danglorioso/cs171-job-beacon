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
- The frame lives in `app/layout.tsx` (`.device-frame` / `.device-frame__screen`) and `app/globals.css`. Do not change its dimensions without team approval.
- Font: **Inter** (loaded with `next/font/google` in `app/layout.tsx`).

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
  --window-size=912,480 \
  --screenshot=/tmp/out.png \
  --virtual-time-budget=4000 --hide-scrollbars \
  http://localhost:3000/home
```

- With `--window-size=912,480`, the 852 × 393 screen starts at pixel (30, 34) in the capture.
- `--virtual-time-budget=65000` fast-forwards 65 seconds, which captures the `/home` sleep state.
- For exact matching, measure the screenshot with Python + Pillow (PIL): find the bounding box of dark text pixels for each line and compare widths and centers to the scaled reference values. Aim for within 1–2 px.

## Current state

| Route | Screen | Notes |
|---|---|---|
| `/` | Welcome | "BEGIN" links to `/home`. A 3-page setup flow will be inserted between Welcome and Home later. |
| `/home` | Home (awake) | Live clock. Bell, gear, and Practice buttons are not wired yet. |
| `/home` | Home (sleeping) | Shown after 60 s with no taps. Tapping anywhere wakes it; that first tap does not trigger the button under it. |

Shared pieces:

- `app/components/BeaconIcon.tsx`: the radar-style Job Beacon logo, used on every screen.
- Colors currently in use, **estimated from screenshots** (replace them with Figma Dev Mode values when available):

| Use | Hex |
|---|---|
| Cream background | `#F3F3EF` |
| Must-have pill gray | `#D9D9D9` |
| Gold link text | `#C9A22F` |
| Practice button blue | `#505EF5` |
| BEGIN button green | `#DCE8D3` |
| Logo stroke / fill | `#3B63E0` / `#C9D3F8` |

- The bell, gear, mic, and bookmark icons use Material icon shapes as stand-ins. The hourglass, arrows, and logo are hand-drawn SVGs. Swap in exported Figma SVGs when available.

## Gotchas

- **Stale CSS in dev:** the Turbopack dev server sometimes serves an old stylesheet after you add new Tailwind arbitrary classes. If a style change doesn't show up, stop the server, run `rm -rf .next`, and restart it. Alternatively, verify against `npm run build && npx next start -p 3001`.
- **Next.js 16 differs from older versions.** Read the docs in `node_modules/next/dist/docs/` before using a Next.js API (see the managed block above).
