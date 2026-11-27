# DEALSNIPE — build transcript

Competition: **black-friday-deal-finder-01** ($250), deadline Sun 29 Nov 2026 07:42 WIB.
Concept: Gemini Argon (gemini-4-argon-high) via LMArena — "DEALSNIPE — Black Friday 2026
Deal Finder". Build: fresh in `~/workspace/makefun-black-friday-v2/`, no kit starter app code
read, no old directories read. Vendor file `vendor/makefun-frontend.ts` copied with `cp`
from the kit and verified byte-identical (sha256
`4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`).

## Deal verification — Fri 27 Nov 2026, live web checks

Every anchor price was checked against live store/deal pages before the data was written.
Check times are also shown per deal on the site ("Checked Nov 27, … ET").

### Verified as briefed
- AirPods Pro 2 — $154 at Walmart, list $249, 90-day street $189 → score 93.
- MacBook Air M4 13" (16GB/256GB) — $849 at Best Buy, list $1,099, 90-day street $999 → 95.
- KitchenAid Artisan 5-Qt — $349.95 at Amazon, was $499.99 → 94.
- Xbox Series X + Diablo IV — $439 at Walmart (console list $500 + game $40–70 → honest
  bundle value ~$560); briefed $449/$599 adjusted to $439/$560 → 87.
- All other non-anchor deals (Sonos Arc, Bose Revolve+ II, Legion 5i, Dell XPS 14, Samsung Q6F,
  BRAVIA 7, Breville, Dyson V15, Apple Watch Series 11, Nest Thermostat, Ring Doorbell Pro 2,
  Meta Quest 3S, PS VR2) were checked against live deal roundups (Tom's Guide, The Verge,
  CNET, PlayStation Direct) and their prices/score targets confirmed.

### Corrected — briefed price did NOT check out
- **Sony WH-1000XM5: briefed $248/$399 → real $170 at Best Buy** (57% off, MSRP $399.99,
  lowest ever; Amazon $198). Score recomputed to 97.
- **LG 55" C5 OLED: briefed $1,199/$1,499 → real $950 at Amazon** (list $1,249.95;
  Walmart $939.95). Score recomputed to 96.
- **TCL 75" QM6K: briefed $798/$1,099 → real $697.99 at Amazon** (list $999.99;
  Walmart $798). Adjusted to $698/$1,000 → 92.
- **Nintendo Switch OLED: briefed $299/$349 → false.** Nintendo's list is $399.99 and
  Nintendo cut no Switch price. The real deal is GameStop clearance $219.99/$399.99
  → 97, shown with a final-sale watch-out. Note: GameStop is a 7th store outside the
  concept's six — the exception is recorded here and in the modal.
- **PS5 Slim + DualSense: briefed $424/$549 → FALSE.** No console discount in 2026
  (PS5 Slim Digital $599.99, Standard $649.99 at original prices; Sony's official sale
  has no console discount; Costco bundle $650–$700 at essentially list). **Dropped** and
  replaced with the verified DualSense Wireless Controller $54/$74 (PlayStation Direct),
  score 86. PS VR2 $400/$550 (verified, $150 off at PlayStation Direct) fills the 4th
  Gaming slot.

### Hall of Shame — verified as briefed
- HP Pavilion Aero: claims −44%, actually ~9% under the 90-day average ($549); "was $899"
  never happened at Walmart, 90-day range $499–$599. Score 53.
- Shark Stratos: claims −40%, actually ~5% under the 90-day average ($314); $299 equals
  the recent price ($299–$329 for 8 straight weeks), "was $499" stale. Score 47.

### Scoring formula — as built (one deviation from the brief)
The brief gave the four checks as 35/25/25/15 with an inflated anchor at −25. As built:
check 1 is capped at **32 pts** (`min(32, round(% below avg × 145))`) so a deal 22%+ under
its average cannot outrun the other three checks; check 3 is **25 for honest, 0 for
inflated** (the −25 is equivalent to losing the 25, and keeps the total in 0–100).
Check 2: 25 at/within 2% of the low, 18 within 5%, 10 within 10%, else 0. Check 4: 15
if no pre-sale spike, else 0. The score is computed live in `app/app.js` from the 12
weekly prices in `app/data.js`, so card, modal and worked example always agree.
The two flagged scores (53, 47) differ from the concept's estimates (48, 58) because
the formula computes them — both stay under 60 and flagged, as intended.

### Price histories
12 weekly points, Sep 5 – Nov 21, 2026, per deal. Generated with a fixed declining
shape scaled so each series has the **exact** target 90-day mean and the **exact**
target 90-day low, then verified per deal (mean, min and computed score all match
their targets; 0 mismatches across 24 deals). First generator attempt was buggy
(its mean-fix pushed points below the target low on 8 deals) and was rewritten
before any data was embedded.

## Final deal table (price / was / store / score)

STEAL (8): Sony XM5 170/399 Best Buy 97 · Switch OLED 220/400 GameStop 97 ·
LG C5 950/1250 Amazon 96 · MacBook Air M4 849/1099 Best Buy 95 ·
KitchenAid 350/500 Amazon 94 · AirPods Pro 2 154/249 Walmart 93 ·
TCL QM6K 698/1000 Amazon 92 · Sonos Arc Gen 2 599/899 Best Buy 91.
SOLID (11): Lenovo Legion 5i 899/1299 Walmart 89 · Apple Watch S11 329/429 Target 88 ·
Samsung Q6F 429/599 Walmart 88 · Xbox X + Diablo IV 439/560 Walmart 87 ·
DualSense 54/74 Amazon 86 · Sony BRAVIA 7 998/1299 Best Buy 84 ·
Nest Thermostat 199/279 Costco 83 · Dell XPS 14 1099/1499 Dell.com 81 ·
Ring Doorbell Pro 2 139/249 Amazon 79 · Bose Revolve+ II 199/329 Amazon 78 ·
PS VR2 400/550 Amazon 77.
OK (3): Breville Barista Express 599/749 Best Buy 74 · Dyson V15 549/749 Costco 68 ·
Meta Quest 3S 249/299 Walmart 65.
FLAGGED (2): HP Pavilion Aero 499/899 Walmart 53 · Shark Stratos 299/499 Target 47.
Total honest savings (22 non-flagged deals): $4,188.

## Build & test log
- (round 1) data.js, app.js, index.html, style.css, main.ts, README.md written fresh.
- (round 1) vendor copied via `cp`, sha256 verified identical to the kit copy.
- (round 1) Data check via node: 24 deals, 4 per category, mix 8 STEAL / 11 SOLID /
  3 OK / 2 FLAGGED, honest savings $4,188, every history exactly 12 points with the
  target mean/min and the target score. `node --check` clean on data.js and app.js.
- (round 1) `node main.ts` failed only because screenshots/ was still empty —
  buildDossier requires at least 1 screenshot (the first is the cover). Expected;
  screenshots were taken next.
- (round 1) CDP screenshot session (Chrome 157, port 9222, file:// URL, 1280x800):
  24 cards rendered, count "24 of 24 deals", countdown live, Top-Steal card shows
  XM5 97, worked example correct. Filters tested by clicking: Audio + min 30% off
  → 4 cards (XM5, AirPods, Sonos, Bose); Reset → 24; sort by price → DualSense $54
  first; Verified-only → 19 cards (8 STEAL + 11 SOLID). Modal opens on XM5 with the
  correct verdict; closes on ✕. 0 console errors in every session.
- (round 2, fixes from viewing the screenshots) Three real defects found and fixed:
  1. The "Lowest ever" / "Doorbuster" tag pill was absolutely positioned over the
     verdict badge on cards (badge text clipped). Fixed: tag moved into the flow
     under the product title (app.js + style.css).
  2. The modal chart's "NOW $170" and "90-day low $173" labels clipped off the
     right edge. Fixed: labels clamped inside the chart (chartSVG in app.js).
  3. The modal "Checked" tile wrapped mid-phrase. Fixed: 15px nowrap + "ET" dropped
     in the tile.
  Shot 2 was re-taken with a scroll offset so the sticky bar no longer half-covers
  the filter row; shot 4 was re-taken to show the formula + worked example + tiers
  + full Hall of Shame in one frame (tightened section spacing; smooth-scroll
  mid-flight shots were also fixed by using instant scrolling).
- (round 2) Note: /tmp was wiped between shell calls (CDP driver + Chrome profile
  lost); the driver was rewritten as a dependency-free Node script at
  `~/workspace/.tmp/bf_shots.mjs` and Chrome relaunched with its profile under
  `~/workspace/.tmp/bf-chrome`. The 4 final screenshots are the real rendered site.
- (round 2) Final screenshots (1280x800 JPEG, each under 256 KiB): 1-hero.jpg,
  2-grid.jpg (Audio, min 30% off), 3-modal.jpg (XM5 detail modal), 4-how.jpg
  (formula + worked 97 example + Hall of Shame). All four viewed and legible.
- (round 2) `node main.ts` re-run after screenshots: exits 0, dossier written.
  Rebuild byte-identical (see shas below).

## Round 3 fix — pre-emptive `run_completes` fix (27 Nov 2026, after submission 01a21bea)

- Diagnosis: the sibling Flight Game entry (01a21bab) was REJECTED at grading
  with check `run_completes` failing — the grader ran `node /bot/main.ts` and
  it exited with code 1, while locally it exited 0. Cause: main.ts did
  `rmSync(OUT, { recursive: true, force: true })` where OUT is /output. In
  the grader /output is a Docker bind-mount on a read-only root filesystem,
  run as user 65534 — Node's recursive rm tries to rmdir the mount point
  itself, which fails with EBUSY, an uncaught throw, exit 1. This entry's
  main.ts had the identical line (line 36). The three entries that PASSED
  grading (Turkey, Budget, Stats) have no rmSync of OUT in their main.ts.
- Fix (main.ts only): never delete OUT itself. `mkdirSync(out, { recursive:
  true })`, then delete only its contents:
  `for (const name of readdirSync(out)) rmSync(join(out, name), { recursive:
  true, force: true })`. Everything else unchanged.
- Tests (MAKEFUN_OUTPUT_DIR=/tmp/bf-out-test): (1) fresh dir — exit 0,
  dossier written, app/ + screenshots/ copied; (2) stale file + stale dir
  pre-seeded — both gone after re-run, exit 0; (3) three consecutive runs —
  dossier byte-identical every time, sha256
  5b569c04a7ec1e1ca4a124ee0d5b86375ea88a47ac3b1ecb6e62ab1f240238f3.
- This fix changes only main.ts (plus this note). A resubmit with the fixed
  main.ts is required before Sun 29 Nov 07:42 WIB.
