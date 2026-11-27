# DEALSNIPE — Black Friday 2026 Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/idinlabs-dev/makefun-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/idinlabs-dev/makefun-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the [Black Friday Deal Finder](https://make.fun/bounty/black-friday-deal-finder-01) bounty on make.fun.

## The idea

**Every deal price-checked. No fake was.** Black Friday "discounts" are
full of inflated anchor prices — a $899 "was" that never happened, a
price quietly hiked in October and then "cut". DEALSNIPE tracks 24 real
deals for 90 days and scores each one 0–100 from four auditable checks:

| Check | Points | What it measures |
|---|---|---|
| % below 90-day average | up to 32 | How far under the 12-week average the sale price sits |
| At the 90-day low | up to 25 | 25 at the low, 18 within 5%, 10 within 10% |
| "Was" price is honest | 25 | The anchor matches MSRP or a shelf price held 4+ weeks |
| No pre-sale spike | 15 | No October hike, then a "cut" |

Badges: **VERIFIED STEAL** 90+ · **SOLID** 75+ · **OK** 60+ ·
**INFLATED "WAS"** under 60. Two deals (HP Pavilion Aero 13", Shark
Stratos) are deliberately flagged to prove the detector does not
green-light everything — see the Hall of Shame on the site.

## The deals

24 deals, 6 categories × 4: Audio, Laptops & Computing, TVs & Home
Theater, Home & Kitchen, Gaming, Smart Home & Wearables. Every price
was checked by hand on Fri Nov 27, 2026 against live store and deal
pages — see [TRANSCRIPT.md](TRANSCRIPT.md) for the check log, including
the prices that did **not** check out and were corrected (Sony XM5 $248
→ $170 at Best Buy; LG C5 $1,199 → $950 at Amazon; the briefed PS5 Slim
bundle at $424 was false — Sony cut no console price in 2026 — and was
replaced by the verified DualSense at $54).

## The site

- Hero: "EVERY DEAL PRICE-CHECKED. NO FAKE WAS." + live countdown to
  Cyber Monday + a rotating Top-Steal card.
- Sticky filters: search, min-%-off slider, sort (trust / % / $ / price),
  category pills, store chips, Verified-only (75+) and Hide-flagged
  toggles, Reset.
- Every card: store pill, verdict badge + score, rating + reviews, sale
  vs struck-through usual price, $ saved, 90-day sparkline with the low
  marked, and the check timestamp.
- Detail modal: big price, 90-day chart with the average line, low / avg /
  MSRP tiles, the four evidence checks with their points, and a verdict
  with a watch-out box where one applies.
- "How the signal works" (formula + a worked 97-point example) and the
  Hall of Shame.

Static site, no network at runtime: all deals, histories and scores are
inline in `app/data.js`; the score is computed in `app/app.js` from the
same 12 weekly prices, so the card, the modal and the worked example can
never disagree. No external fonts or images.

## Run it

```sh
node main.ts          # hand-in: copies app/ + screenshots/ to /output, writes dossier.json, exits 0
```

`main.ts` is a hand-in program, not a server. To preview the site
locally, serve `app/` with any static server.

## Layout

- `main.ts` — hand-in entrypoint (Node 22)
- `vendor/makefun-frontend.ts` — kit vendor file, copied unchanged
- `app/index.html`, `app/style.css`, `app/app.js`, `app/data.js` — the site
- `screenshots/` — 4 screenshots of the real site
- `TRANSCRIPT.md` — build log: verification, corrections, test results
