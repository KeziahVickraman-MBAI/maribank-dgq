# Banking on good data: MariBank hyperpersonalisation mockups

Group G · ACCT673 Data Governance and Quality · SMU

Concept mockups for our deck. The same toy "Next Best Action" engine runs on **clean data** and on **dirty data**. On dirty data it sends a wrong or embarrassing prompt, and a **data quality gate** holds it back.
Everything here is synthetic, and the app is labelled "Concept mockup — not the real MariBank app".

## The component scenes (one slide each, 1280 × 720)

Component order on the overview: **1 Cross-sell · 2 Consumer targeting · 3 Customer experience.** `/overview` is approved; don't change it. The detail scenes start from the same phone screens.

| URL | Page | What it shows |
| --- | --- | --- |
| `/overview` | 4 | Three phones, one per component, under a "Data + AI" block; the bank's analytics view beside targeting and the customer's personal insights card (animated) beside customer experience. |
| `/cross-sell` | 5 | Point cards (left) + phone in the "Interactive demo" frame (right), 5 steps: home → Courts S$2,400 → checks → "Spread it out?" → instalment plan and "Response logged to profile". |
| `/customer-experience` | 6 | Same layout, 4 steps: birthday confetti → code BDAY-7F3K → "Your year with Mari" insight → "My spending this month" with "Set a budget". |
| `/targeting` | 7 | A toggle between "What the customer sees" (Priya, Marcus, Aisha, with callouts pointing at the phone) and "What the bank sees" (data feeds strip, segment table ranked by value, drill-down funnel for the selected row, one-prompt-a-day overlap panel). |

The page numbers and section labels ("02  Component 1: Cross-sell" …) are in `components/scene/meta.ts`.

Controls:

| Input | What it does |
| --- | --- |
| ← / → | Previous / next scene |
| Click the phone | Next step. The animation plays by itself and waits at each tap: "See my plan", "Claim my code", "See my spending". |
| R | Replay the current animation |
| T | Targeting: switch customer view ↔ bank view |
| Esc | Targeting: close the segment drawer |
| `?present=1` | Hide the scene switcher and the Replay button |
| `?step=N` | Freeze cross-sell or customer experience on step N |
| `?view=bank&from=priya` | Targeting: open on the bank view with that customer's insight highlighted. On `/targeting-bank-detail`, `?seg=idle&from=aisha` pre-selects a segment |

Where the wording lives (all in `data/scenarios.ts`):

| Section | What it holds |
| --- | --- |
| `CROSS_SELL_DETAIL` and `CUSTOMER_EXPERIENCE_DETAIL` | Point cards, step captions, which card lights up on which step |
| `CROSS_SELL_SCENE` and `BIRTHDAY_SCENE` | The phone copy |
| `TARGET_CUSTOMERS` and `TARGETING_DETAIL.callouts` | Customer feeds and the callouts |
| `bankView` | The bank view on `/targeting`: today vs with AI, the three insights (audiences come from `bankRow()`), team review panel, weekly counters. Times and volumes are our assumptions |
| `bankDetail` | The backup view at `/targeting-bank-detail` (segment table, funnel, CDE health, overlap): feeds, CDE scores, segments, derived by `bankRow()` and `bankOverlap()` |

## Other routes

| URL | What it is |
| --- | --- |
| `/ecosystem` | Appendix A: MariBank as an ecosystem bank (Sea Limited with Shopee, Garena, Monee and MariBank). Also in the deck's appendix. |
| `/` (e.g. `/#5`) | The whole deck, 31 slides: the 26 PowerPoint slides plus the three detail mockups, each right after its component slide (13 Cross-sell, 15 Targeting, 17 Customer experience), and, as the first two appendix slides, the ecosystem scene (A, 23) and MariBank Singapore's business model (B, 24, `components/scene/BusinessModelScene.tsx`, wording in `BUSINESS_MODEL_SCENE`). The .pptx appendix slides follow as C–I (25–31): the web deck moves their letters on by two. The two icons at the top right of slide 3 open slides 23 and 24. Slide 4 shows the overview scene. On slide 15, Next switches from the customer view to the bank view before moving on. |
| `/dirty-data-demo` | The clean vs dirty data demo with the data quality gate, unchanged, kept for the data quality slides. |
| `/phone/crosssell?scenario=loan&data=dirty&gate=on` | One phone from the dirty-data demo (used for `exports/phones/`). |

### Presenting

The toolbar appears when you move the pointer to the bottom edge of the window:

**◀ [n] / 31 ▶** · **Show: all · old only · new only** · **Reveal** · **Notes** · **Demo** (the three component slides) · **Phone PNG** (slide 4) · **Download .pptx** · **Print / PDF** · **Full screen**

| Key | Action |
| --- | --- |
| → / Space | Next (the next block when Reveal is "one by one") |
| ← | Previous |
| Home / End | First / last slide |
| G | Type a slide number |
| V | Reveal: all at once ↔ one by one |
| N | Speaker notes (taken from the .pptx) |
| D | Open the interactive demo full screen from a component slide |
| P | Print or save as PDF, one slide per page |
| F | Full screen |

- **Download .pptx** gives you the group's PowerPoint file itself, with speaker notes.
- **Print / PDF** prints all 31 slides at 1280 × 720 with every block shown. In print the phone mockups are sized with `zoom` (Chrome's PDF output can clip a scaled phone) and the scrolling "All 33 rules" list shrinks to fit its box, so every page prints whole (print rules at the end of `app/globals.css`).
- **Phone PNG** saves slide 4's phone, in its current state, as a 2× PNG.

## NEW slides from the CDE and data quality update

18 slides were added next to the old ones so the two versions can be compared. Nothing old was edited, removed or reordered. Every new slide has an id starting `new-` and a small **NEW** pill in the top-right corner.

- **Order:** one file, `data/slideOrder.ts`, one line per slide, old slides commented as such. To cut a slide, delete its line. `replaces` says which old slide a new one could stand in for.
- **Left out and moved (in `data/slideOrder.ts`):** PowerPoint slide 24, "Financial assumptions behind the S$2.8m a year", is cut (its figures had no basis). PowerPoint slide 5, "The climb starts at base camp", is moved to the appendix (`appendix: true`), after the ecosystem and business model scenes; its header becomes "Appendix: data journey" (`MOVED_LABEL` in `components/deck/DeckApp.tsx`). Appendix letters are set by each slide's place, so cutting or moving a slide leaves no gap; scene page numbers follow the current show mode.
- **Show toggle:** in the toolbar, **Show: all · old only · new only**. "Old only" is exactly the deck as it was before the update. The choice is remembered, or set it with `?show=old|new|all`.
- **`?present=1`:** hides the NEW pills and the Show toggle (the deck is `all` unless you add `?show=…`).
- **Content:** `data/foundation.ts` (domains, the ten CDE groups, the seven-stage flow, appendix tables), `data/dq.ts` (the 33 rules, thresholds, November results, the dashboard, costs, remediation, the three component copies), `data/config.ts` (the test population, `POPULATION`), `data/newSlideMeta.ts` (titles, step settings, speaker notes). The slides themselves are in `components/new/`.
- **Steps:** on the walkthrough slide, → or a click moves on a step, ← goes back, **R** replays. The "How we test" slide plays by itself.
- **TODO after cutting:** renumber. The agenda ranges and the appendix divider follow the order, but the page numbers printed on the mockup scenes are set in `components/scene/meta.ts`.

## Screens that are not 16:9

On a screen with a different shape (a 16:10 MacBook, say), the deck fills the spare space with bands that continue each slide's edge colours, so the slide looks full screen. The colours are sampled from the rendered slides into `data/deck-edges.json`. After changing a slide's background or edge content, rebuild and re-sample:

```bash
npm run build && node scripts/edge-colours.mjs
```

The bands keep only the flat colours an edge starts and ends on, so a photo or drawing that runs off the edge is not smeared into streaks. The orange cover slides (title, thank you, appendix) sit on white bands instead, set in `EDGE_OVERRIDES` (`components/deck/DeckApp.tsx`), so their edges stay visible. In full screen the title slide fills the screen with its own design instead: orange, with the photo (person, card and cream curve) drawn at full screen height (`TitleFill`), so nothing is cut short or faded.

## Updating the slides from the PowerPoint

The web slides are generated from the .pptx, so the text, positions, colours, tables, chart, pictures and speaker notes all match it. After you edit the deck in PowerPoint:

```bash
python3 scripts/pptx-to-deck.py "Group G - MariBank Hyperpersonalisation Slides (Draft 3).pptx"
```

The script applies `RENAMES` (currently Kez → Keziah on the title and Thank you slides and in the speaker notes) to the web deck and to the downloadable copy. It never changes the source file.

This rewrites `data/deck.json` and `public/deck-media/`, and copies the .pptx to `public/` for the Download button. It only reads the deck; it never changes it.

The valuation slide's "Full workings" button opens appendix scene `valuation` (`components/scene/ValuationScene.tsx`, tables in `WORKINGS` in `components/slides/StrategySlides.tsx`), placed in `data/slideOrder.ts` after the data journey; appendix scenes take their letter from their place. PowerPoint slides 6 and 7 (data strategy; valuing the data) are rebuilt from the group report (page 02, Appendices C and D) in `components/slides/StrategySlides.tsx`, with the wording and figures in `STRATEGY` and `VALUE` there. They keep the .pptx header and footer and have new speaker notes (`NOTES` in `components/deck/DeckApp.tsx`). The value boxes on the three component slides (PowerPoint 12 to 14 and their copies new-12 to new-14) show the report's lever and financial value instead of the old S$ figures (`VALUE_BOX` in the same file).

Slides 1 (title), 2 (agenda), 3 (introduction to MariBank), the thank-you slide and the appendix divider use the layout of the group's PDF deck, drawn in `components/slides/Covers.tsx` and `components/slides/IntroSlide.tsx`. Their words still come from the .pptx, so the script updates them too, except the slide 3 wording that is not in the .pptx (the title, the Sea Group panel, the scope line and the proposed innovation), which is in `INTRO` at the top of `IntroSlide.tsx`. Slide 3 leaves out the financials on the .pptx slide. The agenda and appendix work out the web-deck slide numbers themselves, and clicking a row jumps to that slide. Scenes placed in the appendix (the ecosystem and the business model, A and B) are added to the appendix list from `components/scene/meta.ts`, and the list is lettered in slide order.

On slide 4, the deck's phone picture and its "Replace this frame…" caption are swapped for the live demo. Everything else on slide 4 comes from the deck. If the demo frame or the three cards move in the deck, update `FRAME` and `CARDS` in `components/slides/Slide04.tsx`.

## Run locally

Needs Node 18.18 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (it can be the folder itself or a subfolder of a repo).
2. On vercel.com: **Add New → Project → Import** the repo. Leave **Root Directory** as the repo root (`./`).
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
| `exports/0-overview.png` | Overview, 2560 × 1440 |
| `exports/1-cross-sell-step1.png` … `step5.png` | Every cross-sell step, 2560 × 1440 |
| `exports/2-customer-experience-step1.png` … `step4.png` | Every customer experience step, 2560 × 1440 |
| `exports/3-targeting-customer-priya.png`, `-marcus.png`, `-aisha.png` | Customer view, one per customer tab |
| `exports/3-targeting-bank-insights.png`, `3-targeting-bank-approved.png` | Bank view with all insights in, and after Approve on the first one. `node scripts/export-bank.mjs` re-exports only these two (with a layout check) and leaves the rest of `exports/` alone |
| `exports/1-cross-sell.mp4`, `2-customer-experience.mp4` | The animations, H.264, 1280 × 720 (made with the project's own ffmpeg, `ffmpeg-static`) |
| `exports/phones/…` | Phone-only PNGs from `/dirty-data-demo` |

Each run clears `exports/` first. If a server is already running, use `BASE_URL=http://localhost:3000 npm run export:only`.

## Fonts

The deck uses the fonts of the group's PDF: **Fraunces** for headings and **Figtree** for everything else, both from Google Fonts (loaded in `app/layout.tsx`). Fraunces is set without its "wonky" alternate letters. Both fonts run wider than the Cambria and Calibri the .pptx was laid out in, so slides drawn from the .pptx scale their text (`FONT_SCALE` in `components/deck/PptxSlide.tsx`) and lines break where they do in the deck.

If `npm run dev` logs "Failed to download `Fraunces` from Google Fonts" with a certificate error, a proxy or antivirus is inspecting HTTPS. Start the server with Windows' certificates instead:

```powershell
$env:NODE_OPTIONS = "--use-system-ca"; npm run dev
```
