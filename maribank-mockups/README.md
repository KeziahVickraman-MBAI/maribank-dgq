# Banking on good data: MariBank hyperpersonalisation mockups

Group G · ACCT673 Data Governance and Quality · SMU

Concept mockups for our deck. The same toy "Next Best Action" engine runs on **clean data** and on **dirty data**. On dirty data it sends a wrong or embarrassing prompt, and a **data quality gate** holds it back.
Everything here is synthetic, and the app is labelled "Concept mockup — not the real MariBank app".

| URL | What it is |
| --- | --- |
| `/` (e.g. `/#4`) | **The whole deck, all 26 slides**, one slide at a time. The number after `#` is the slide. Slide 4 has the live demo inside its frame. |
| `/demo` | Slide 4 on its own, scaled to the window. Use this to embed the live demo in PowerPoint. |
| `/phone/crosssell?scenario=loan&data=dirty&gate=on` | The phone on its own (used for the PNG exports). `data=clean\|dirty`, `gate=on\|off`, `bg=cream` (optional). |

### Presenting

The toolbar appears when you move the pointer to the bottom edge of the window:

**◀ [n] / 26 ▶** · **Reveal** · **Notes** · **Demo** (slides 12 to 14) · **Phone PNG** (slide 4) · **Download .pptx** · **Print / PDF** · **Full screen**

| Key | Action |
| --- | --- |
| → / Space | Next (the next block when Reveal is "one by one") |
| ← | Previous |
| Home / End | First / last slide |
| G | Type a slide number |
| V | Reveal: all at once ↔ one by one |
| N | Speaker notes (taken from the .pptx) |
| D | Open the interactive demo on slides 12 to 14 |
| P | Print or save as PDF, one slide per page |
| F | Full screen |

- **Download .pptx** gives you the group's PowerPoint file itself, with speaker notes.
- **Print / PDF** prints all 26 slides at 1280 × 720 with every block shown.
- **Phone PNG** saves slide 4's phone, in its current state, as a 2× PNG.

## Updating the slides from the PowerPoint

The web slides are generated from the .pptx, so the text, positions, colours, tables, chart, pictures and speaker notes all match it. After you edit the deck in PowerPoint:

```bash
python3 scripts/pptx-to-deck.py "../Group G - MariBank Hyperpersonalisation Slides (Draft 3).pptx"
```

This rewrites `data/deck.json` and `public/deck-media/`, and copies the .pptx to `public/` for the Download button. It only reads the deck; it never changes it.

On slide 4, the deck's phone picture and its "Replace this frame…" caption are swapped for the live demo. Everything else on slide 4 comes from the deck. If the demo frame or the three cards move in the deck, update `FRAME` and `CARDS` in `components/slides/Slide04.tsx`.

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

Present straight from the deployed `/` URL in a browser. To keep presenting from PowerPoint instead, put the deployed `/demo` URL in the slide 4 frame with a web viewer add-in.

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

Cambria and Calibri are used when the browser can find them (most Windows machines with Office). Otherwise the app uses Caladea and Carlito, free fonts with near-identical letter widths. Carlito matches Calibri exactly. Caladea runs about 4% narrower than Cambria, so when Cambria is missing the app adds a little letter-spacing to serif text, and lines break where they do in the deck.
