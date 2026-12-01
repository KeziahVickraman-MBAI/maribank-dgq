# Banking on good data: MariBank hyperpersonalisation mockups

Group G · ACCT673 Data Governance and Quality · SMU

Concept mockups for our deck. The same toy "Next Best Action" engine runs on **clean data** and on **dirty data**. On dirty data it sends a wrong or embarrassing prompt, and a **data quality gate** holds it back.
Everything here is synthetic, and the app is labelled "Concept mockup — not the real MariBank app".

| URL | What it is |
| --- | --- |
| `/` | Slide 4 with the live demo inside the dashed frame, scaled to the window. Use this one in the slide. |
| `/deck/1` … `/deck/18` | Web copy of the deck. Slides 4, 12, 13 and 14 are built; the rest are placeholders for now. On 12 to 14, **Open demo** (or the `D` key) opens that component's demo. Arrow keys move between slides; `F` goes full screen. |
| `/phone/crosssell?scenario=loan&data=dirty&gate=on` | The phone on its own (used for the PNG exports). `data=clean\|dirty`, `gate=on\|off`, `bg=cream` (optional). |

## Run locally

Needs Node 18.18 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (it can be the folder itself or a subfolder of a repo).
2. On vercel.com: **Add New → Project → Import** the repo. If the app is in a subfolder, set **Root Directory** to `maribank-mockups`.
3. Framework preset: **Next.js**. Leave the build settings at their defaults and click **Deploy**.

Or from the command line: `npx vercel` (preview) and then `npx vercel --prod`.

To show it in PowerPoint, put the deployed `/` URL in the slide 4 frame with a web viewer add-in. You can also present straight from `/deck/4` in a browser.

## Edit the scenarios

All the data lives in **`data/scenarios.ts`**: customers, transactions, merchant codes, consent with timestamps, field-level as-of times and the offer table.

- **Copy on the prompt cards:** edit `APPROVED_OFFERS`. `{amount}`, `{merchant}`, `{voucher}`, `{balance}` and `{months}` are filled in automatically.
- **What goes wrong:** each scenario has a `clean` and a `dirty` snapshot. The dirty one changes the engine's copy (for example a 32-hour-old card status) and/or the golden sources (for example consent withdrawn in the register).
- **Caption under the phone:** edit `caption.clean`, `caption.dirty` and `caption.gated`. Keep each under about 120 characters so it fits the frame.
- **Which scenario a component opens on, and which one is exported as the hero:** edit `heroScenario` in `COMPONENTS`.
- **Merchant categories:** `MCC_TABLE` (codes 5999 and 7399 are marked `generic`) and `MERCHANT_NAME_HINTS` (the merchant-name check).

Logic:

- `lib/rules.ts` holds the risk-tiered thresholds and the gate's rules:
  - Tier 1 (100%): Customer ID, NRIC, consent, card status, offer terms
  - Tier 2 (99.5%): date of birth, transaction amount, balance as-of time
  - Tier 3 (97.5%): merchant code, which moves to Tier 2 for the dashboard

  Service levels are 1 hour for card status and 24 hours for balance.
- `lib/engine.ts` holds the engine. It runs triggers, then eligibility, then sends at most **one prompt per customer per day**, then applies the gate. Duplicate records break the one-a-day rule unless the gate merges them.

The slide text is in `data/deck.ts` and is copied word for word from the .pptx. Change the deck first, then copy the text across.

## Regenerate the exports for the slides

```bash
npm run export       # builds, starts a temporary server, saves PNGs, stops it
```

This saves 2× PNGs of the phone only (600 × 1240 px, transparent background) to `exports/`:

- `exports/1-crosssell-{clean,dirty,gated}.png`, `2-targeting-…`, `3-dashboard-…`: the hero scenario for each component
- `exports/all/<component>-<scenario>-<state>.png`: every scenario

`gated` means dirty data with the gate ON. For a cream background instead of transparent, run `BG=cream npm run export`. If a server is already running, use `BASE_URL=http://localhost:3000 npm run export:only`.

The first time, Playwright may ask you to run `npx playwright install chromium`.

## Fonts

Cambria and Calibri are used when they are installed (any machine with Office). Otherwise the app falls back to Caladea and Carlito, free fonts with the same letter widths, so lines break in the same places as in the deck.
