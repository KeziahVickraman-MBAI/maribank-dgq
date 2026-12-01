# Banking on good data: MariBank hyperpersonalisation mockups

Group G · ACCT673 Data Governance and Quality · SMU

Concept mockups for our deck. The same toy "Next Best Action" engine runs on **clean data** and on **dirty data**. On dirty data it sends a wrong or embarrassing prompt, and a **data quality gate** holds it back.
Everything here is synthetic, and the app is labelled "Concept mockup — not the real MariBank app".

## The four component scenes (one slide each, 1280 × 720)

Component order: **1 Cross-sell · 2 Customer experience · 3 Data-driven consumer targeting.**

| URL | Slide | What it shows |
| --- | --- | --- |
| `/overview` | 4 · 02 Our innovation | Three phones side by side, one per component. Static. |
| `/cross-sell` | 12 · 06 Component 1 | A purchase triggers the Instant Loan nudge (4 steps), next to the trigger → checks → decision → response flow. |
| `/customer-experience` | 13 · 07 Component 2 | The birthday treat: confetti, code reveal, then an insight with an action button (3 steps). |
| `/targeting` | 14 · 08 Component 3 | What the customer sees (Priya, Marcus, Aisha) next to what the bank sees (lineage, KPIs, six segment tiles, charts). |

Controls on every scene:

- Click, or press →, to advance the animation. After the last step, → goes to the next scene. ← goes back.
- **R** replays the animation.
- The scenes autoplay: cross-sell runs to the nudge by itself; on the birthday scene, the insight follows the code reveal by itself.
- `?present=1` hides the Replay button and the scene switcher.
- `?step=N` freezes the scene on step N.
- On `/targeting`, clicking a customer tab highlights that customer's segment tile. Hovering a lineage chip shows its inputs. "Send for approval" turns into "Pending approval".

All scene copy and numbers live in `data/scenarios.ts`, in the sections `CROSS_SELL_SCENE`, `BIRTHDAY_SCENE`, `TARGET_CUSTOMERS`, `LINEAGE`, `KPIS`, `SEGMENTS`, `BASE_SPEND` and `LIVE_CAMPAIGN`. Section labels, titles and page numbers are in `components/scene/meta.ts`.

## Other routes

| URL | What it is |
| --- | --- |
| `/` (e.g. `/#4`) | The whole deck, all 26 slides. Slide 4 shows the overview scene. On slides 12, 13 and 14, **Demo** (or D) opens the cross-sell, customer experience and targeting scenes. |
| `/dirty-data-demo` | The clean vs dirty data demo with the data quality gate, unchanged, kept for the data quality slides. |
| `/phone/crosssell?scenario=loan&data=dirty&gate=on` | One phone from the dirty-data demo (used for `exports/phones/`). |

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
npm run export       # builds, starts a temporary server, saves everything, stops it
```

| File | What it is |
| --- | --- |
| `exports/0-overview.png`, `1-cross-sell.png`, `2-customer-experience.png`, `3-targeting.png` | Final state of each scene, 2560 × 1440 |
| `exports/1-cross-sell-step1.png` … `step4.png` | Each animation step, for building the animation in PowerPoint |
| `exports/2-customer-experience-step1.png` … `step3.png` | Same, for the birthday scene |
| `exports/1-cross-sell.gif`, `2-customer-experience.gif` | The animations as GIFs (960 × 540); these play in PowerPoint on Mac and Windows |
| `exports/1-cross-sell.webm`, `2-customer-experience.webm` | The same animations as video (1280 × 720) |
| `exports/*.mp4` | Only made if `ffmpeg` is installed (`brew install ffmpeg`) |
| `exports/phones/…` | Phone-only PNGs from the dirty-data demo |

Each run clears `exports/` first. If a server is already running, use `BASE_URL=http://localhost:3000 npm run export:only`.

## Fonts

Cambria and Calibri are used when the browser can find them (most Windows machines with Office). Otherwise the app uses Caladea and Carlito, free fonts with near-identical letter widths. Carlito matches Calibri exactly. Caladea runs about 4% narrower than Cambria, so when Cambria is missing the app adds a little letter-spacing to serif text, and lines break where they do in the deck.
