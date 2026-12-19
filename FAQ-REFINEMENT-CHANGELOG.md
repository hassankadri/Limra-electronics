# FAQ refinement changelog — 18 December 2026

Scope executed: approved plan only — FAQ section spacing, slower four-stage "What to expect" scroll animation (~2× effective travel), 12 → 20 questions (four per category), visible FAQ heading with demoted category/question headings and modest content sizing increases. No redesign, refactor, asset replacement, dependency installation, or unrelated-component changes.

## Rollback checkpoint (created before any source edit)

- `rollback/faq-refine-2026-12-18.zip` — 448 files, extracted-entry SHA-256 verification against the working tree: **0 mismatches**. Archive SHA-256 `5EAFF171C4F10A58CC003D7F2DFC46001B6D73D97333E41F6789D27456CB75D9`. Excludes `node_modules`, `.next`, `rollback/`, `qa/`, `.playwright-mcp/`, `*.log`, `tsconfig.tsbuildinfo` (same convention as prior checkpoints).
- The project is not a git repository (`git status` → "not a git repository"); the zip is the rollback mechanism. All pre-existing files were preserved; nothing was deleted.

## Modified files (5 source/docs files; diff-verified against the checkpoint)

A hash comparison of the working tree against every checkpoint entry after implementation lists exactly these five changed files and zero added source files. Home, Services, Book a repair, shared navigation/footer, route coordinator, and all other source files are byte-identical to the pre-change state.

### 1. `src/app/faq/RepairStages.tsx` — slower stage animation

Previous (`sample()`):

```ts
const span = Math.max(240, Math.min(innerHeight*.62, top + scrollY - 72));
const start = top + scrollY - 72 - span;
```

Updated:

```ts
const span = Math.max(480, innerHeight * 1.24);
const start = Math.max(0, top + scrollY - innerHeight);
```

Reason: the old span was **not** limited by the `.62` cap. Measured before-change values: at 1440×900 the cap was 558px but `top + scrollY − 72` was 527.7px, so the effective span was 527.7px; at 390×844 the cap was 523.3px but the effective span was 487.9px. Raising the cap alone would have changed nothing. The new span is ~2.1× the old effective distance, anchored where the section top enters the viewport (clamped to 0 at both tested sizes, where the section is already in the first viewport). The smoothing constant (`Math.exp(-elapsed / 95)`), the manual-click remap minimum (96px), stage rounding, IntersectionObserver gating, reduced-motion path, and the `stages.webp` sprite fallback are unchanged.

Measured stage transitions (Playwright, scroll sweep in 20–25px steps, 55–60ms settle per step; stage read from `aria-current="step"`):

| Viewport | Before (→1 / →2 / →3) | After (→1 / →2 / →3) | First→last travel |
|---|---|---|---|
| 1440×900 | 120 / 300 / 500px | 220 / 600 / 980px | 380px → **760px (2.00×)** |
| 390×844 | 125 / 300 / 475px | 225 / 575 / 925px | 350px → **700px (2.00×)** |

Reverse sweep after the change restores stages 3→2→1→0 (880 / 500 / 140px at 1440×900; the offset from the forward thresholds is the expected smoothing lag). Manual stage click test: clicking stage 2 then scrolling a further 40px keeps the clicked stage (no snap-away), as intended by the existing remap logic.

### 2. `src/data/faq.ts` — 12 → 20 questions (4 per category)

Added eight entries, first-person tone matching the existing copy, no invented prices, coverage, hours, parts origins, guarantees or refund terms. New answers are flagged for owner confirmation in `docs/faq-client-checklist.md` (see §5).

- General: "What if you’re not sure which appliance has the fault?" · "Can you look at more than one appliance in a visit?"
- Pricing: "What if the repair involves more work than first expected?"
- Repair process: "Can a repair be done on the same day?"
- Warranty & support: "What about servicing or maintenance, rather than a repair?" · "Who do I contact if I have a question after the repair?"
- Booking: "Can I send a photo or video of the problem?" · "What happens after I send an enquiry?"

Verified in the browser: panel counts [4, 4, 4, 4, 4], every question expands exclusively (one open at a time), closes on re-click, and open state resets on category change.

### 3. `src/app/faq/Questions.tsx` — visible heading, heading hierarchy

- Section: `aria-label="Frequently asked questions"` → `aria-labelledby="faq-heading"`, plus new `<h2 id="faq-heading" className={s.faqHeading}>Frequently asked questions</h2>` spanning the section grid (`grid-column: 1/-1`).
- Category panel titles: `<h2>` → `<h3>` ("General questions" special case retained).
- Question buttons: `<h3>` → `<h4>`.
- Resulting page hierarchy: H1 (hero) → H2 "What to expect." → H2 "Frequently asked questions" → H3 category → H4 questions → H2 "Still unsure?". Exactly one H1. Keyboard tab behaviour (roving tabindex, Arrow/Home/End, horizontal at ≤760px) unchanged and re-tested on desktop.

### 4. `src/app/faq/faq.module.css` — spacing, heading style, content sizing

Spacing was adjusted selectively by inspecting before-screenshots (hero→expect and questions→end were the tighter joins; expect→questions was already the largest combined gap), not by uniformly increasing every padding. All values stay on the DESIGN.md spacing scale semantics (`clamp()` ranges).

| Rule | Previous | Updated | At 1440px |
|---|---|---|---|
| `.hero` padding-block | `clamp(20px,2vw,36px) clamp(36px,3.5vw,65px)` | `clamp(24px,2vw,40px) clamp(48px,5vw,80px)` | bottom 50.4 → 72px |
| `.expect` padding-block | `clamp(42px,4vw,64px) clamp(48px,5vw,76px)` | `clamp(56px,5vw,80px) clamp(64px,6vw,96px)` | 57.6 → 72px top; 72 → 86.4px bottom |
| `.questions` padding-block | `clamp(52px,5.4vw,88px)` | `clamp(40px,4vw,64px) clamp(64px,6vw,96px)` | top 77.8 → 57.6px; bottom 77.8 → 86.4px |
| `.end` padding-block | `clamp(32px,3.3vw,60px)` | `clamp(40px,4vw,72px)` | 47.5 → 57.6px |
| Mobile (≤760px) `.hero` | `28px 24px` | `32px` | — |
| Mobile `.expect` | `44px` | `52px 56px` | — |
| Mobile `.questions` | `21px 0 42px` | `28px 0 48px` | — |
| Mobile `.end` | `20px … 40px` | `28px … 48px` | — |

Note on `.questions` top padding: it was deliberately **reduced** because the new H2 plus its margin now occupies that space; rail→category-list separation still increases (≈150px → ≈205px at 1440px including heading and margin), without creating an excessive empty band. Combined section joins at 1440px: hero→expect content 108 → 144px; questions→end content 126 → 144px.

Heading and sizing rules:

- New `.page .faqHeading { grid-column: 1/-1; font-size: clamp(1.9rem,2.8vw,2.6rem); letter-spacing: -.04em; line-height: 1.12; margin-bottom: clamp(20px,2.5vw,36px); }`, mobile `font-size: 1.85rem; margin-bottom: 18px`. The `.page` prefix is required: the shared `.home h2` rule in `home.module.css` (specificity 0,1,1) otherwise overrode the plain class and rendered the heading at 79.2px; `.page .faqHeading` renders it at 40.3px at 1440px (29.6px mobile), verified in-browser.
- `.page .panel h2` → `.page .panel h3`: `clamp(1.8rem,2.45vw,2.3rem)` / line-height 48px / margin-bottom 16px → `clamp(1.9rem,2.6vw,2.45rem)` / 52px / 20px (37.4px at 1440px). Mobile: `1.65rem / 4px` → `1.7rem / 8px`.
- `.item button` font-size: `clamp(1.09rem,1.48vw,1.35rem)` → `clamp(1.13rem,1.55vw,1.42rem)` (22.3px at 1440px); mobile `1.04rem` → `1.06rem`. Min-heights, grid split (`29% 1fr`) and answer `max-width: 65ch` unchanged.

### 5. `docs/faq-client-checklist.md` — owner-confirmation flags

Appended a section listing the eight drafted answers, each mapped to the existing checklist topic it touches (supported scope, multiple appliances, approval of additional work, timing, servicing scope, post-repair contact, preferred media, what happens after an enquiry). Nothing in the checklist was marked confirmed.

## New evidence files (not source)

Created under `qa/faq-refinement-2026-12-18/`:

- Before/after screenshots at identical viewports: `before|after-1440-top.png`, `before|after-1440-expect.png` (same scroll offset; before = stage 3, after = stage 2, demonstrating the slower pace), `before|after-1440-questions.png`, `before|after-390-top.png`, `before|after-390-expect.png`, `before|after-390-questions.png`.
- Regression screenshots at 1440×900: `before|after-home-1440.png`, `before|after-services-1440.png`, `before|after-book-1440.png`.
- `FAQ-walkthrough.webm` (1440×900 desktop recording: hero → slow stage scroll-through → questions heading → Pricing tab → newly added question expanded → page end).

## Test results (actual, this run)

- `npm.cmd run typecheck` — pass (no output).
- `npm.cmd run lint` — **0 errors**; 1 pre-existing warning (`FIELD_LIMITS` unused) inside the archived copy `rollback/tv-review-2026-12-17/…`, unchanged by this work (confirmed by checkpoint hash comparison).
- `npm.cmd run design:lint` — 0 errors, 0 warnings (1 info token summary).
- `npm.cmd run build` — pass, 18 pages generated (run on the pre-change state for baselines and on the final state).
- FAQ interactions (Playwright, 1440×900): all 5 tabs; all 20 questions open/close exclusively; category-change reset; ArrowDown tab navigation moves focus and selection; one H1; heading hierarchy as §3; zero console errors.
- Animation: forward and reverse sweeps at 1440×900 and 390×844 as tabled in §1; manual stage-click hold verified on mobile.
- Reduced motion (emulated): stage buttons still select poses instantly; all canvases remain without `data-ready` (still-image fallback), unchanged behaviour.
- Regression: Home, Services (8 chapters present), Book a repair (`?service=tv` preselects Television) load and render as before; shared nav present with FAQ correctly marked on `/faq`; after-screenshots reviewed against before-screenshots. Source-level proof: checkpoint hash diff (§header) shows no changes outside the five files above.
- `AGENTS.md` unchanged (SHA-256 `7110251D…B04`, identical before/after).

## Selective rollback instructions

The checkpoint zip contains the pre-change copy of every file. To roll back selectively, extract only the named entry/entries from `rollback/faq-refine-2026-12-18.zip` over the working tree, then rebuild (`npm.cmd run build`) and restart (`npm.cmd run start`):

| Roll back | Restore |
|---|---|
| Animation only | `src/app/faq/RepairStages.tsx` |
| Questions content only | `src/data/faq.ts` |
| Heading + sizing only | `src/app/faq/Questions.tsx` and `src/app/faq/faq.module.css` |
| Spacing only | `src/app/faq/faq.module.css` (note: this also reverts the heading style and panel/question sizing, which live in the same file) |
| Checklist flags only | `docs/faq-client-checklist.md` |
| Everything | All five files above |

No assets, dependencies, lockfile, or other files need touching for any rollback. QA evidence under `qa/faq-refinement-2026-12-18/` and this changelog are records only and may be kept or deleted independently.

## Not tested / open items

- Physical mobile GPU performance and non-Chromium engines (Safari/Firefox): not tested; only emulated Chromium at 1440×900 and 390×844 was exercised. The CSS view-timeline animations and WebGL fallback code paths are untouched, but were not re-verified this run beyond reduced-motion stills.
- Extreme viewports (very short landscape, very tall/narrow) for the new span formula: not measured; the formula is viewport-relative (`1.24 × innerHeight`, floor 480px) and anchored at section entry.
- Live screen-reader pass: heading hierarchy verified programmatically (tags/order), not with a screen reader.
- The eight new answers are drafts pending owner confirmation per `docs/faq-client-checklist.md`; MOTION.md's FAQ paragraph still describes the previous span behaviour and should be updated by the owner if the paced behaviour is accepted.
- No messages were sent and no enquiry was submitted during testing.
