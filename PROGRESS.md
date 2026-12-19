# Progress checkpoint — Limra Electronics redesign (MOTION.md/DESIGN.md/IMPLEMENTATION.md)

Updated 2026-12-18. **Four-section FAQ ready for approval.** Business terms remain subject to [owner confirmation](docs/faq-client-checklist.md).

## Compact FAQ redesign · 2026-12-18

- [Desktop](qa/faq-glass-2026-12-18/FAQ.webm) · [Mobile](qa/faq-glass-2026-12-18/FAQ-phone.webm) · [Screenshots, verification and rollback steps](qa/faq-glass-2026-12-18/VERIFICATION.md) · [Checkpoint](rollback/faq-glass-2026-12-18.zip)
- Replaced the earlier FAQ trust panels and long timeline with glass conversation models, one transforming phone and laptop scene, five categories with 12 editable answers and one closing booking link. The Home, Services and booking page components, shared navigation, footer and transition code remain unchanged.
- Build, type checks, source lint, design lint and desktop and emulated mobile Playwright checks passed. Repository lint retains one warning in an old rollback copy. Physical mobile GPU performance remains unverified.

## FAQ and site-wide refinement · 2026-12-18

- [Rollback](rollback/faq-2026-12-18.zip) contains 429 files, including the previous About source. Compared SHA-256 for every file with the working copy before editing. Archive SHA-256 `e15e1ca709e3e92be563d88c8eb56287c5af7583793f79cbd38c0476de80fe48`.
- [Desktop video](qa/faq-2026-12-18/FAQ.webm) · [Phone video](qa/faq-2026-12-18/FAQ-phone.webm) · [Desktop still](qa/faq-2026-12-18/full1440.png) · [Tablet still](qa/faq-2026-12-18/full820.png) · [Phone still](qa/faq-2026-12-18/full390.png) · [Verification, measurements and content audit](qa/faq-2026-12-18/VERIFICATION.md).
- The four public pages now use FAQ in place of About. Updated shared navigation, footer, route direction and sitemap. The old address redirects permanently. A compact link follows the existing Home journey. The Services catalogue, Home animation code and booking form are unchanged.
- [FAQ copy](src/data/faq.ts) holds 25 entries across six headings, including the earlier Home questions. [Client confirmation checklist](docs/faq-client-checklist.md) is internal. The illustrated timeline uses [studio artwork](docs/faq-artwork.md) and the live Services laptop where supported.
- Resolved unwanted scroll anchoring when switching answers near the end. All 25 controls passed on desktop and emulated phone. Checked navigation, Home and Services motion, reduced motion, the laptop fallback and all 18 enquiry links. No messages or calls were sent.
- Production build, TypeScript, source lint and design token lint passed. Repository lint has one existing warning in a TV rollback. Slowest observed animation callback interval was 66.7ms on this computer. Physical devices and other browser engines remain untested.

## Booking refinements · 2026-12-18

- [Verified rollback](rollback/booking-final-2026-12-18.zip) covers 431 files checked against disk before changes. SHA-256 `5a42ae36d288eeb21bce459faf8da2ac1873f5c4fdfa92752010df6b64460af6`.
- [Desktop](qa/booking-final/Desktop.png) · [Phone](qa/booking-final/Mobile.png) · [Expanded enquiry](qa/booking-final/guided390.png) · [Verification](qa/booking-final/VERIFICATION.md).
- Both configured voice numbers are separate links. The form now offers WhatsApp and one standard email draft. The disclosure reads “Add more details (optional)”. Confirmed that direct visits start unselected and that examples stay out of the drafts.
- The root layout uses the homepage header and footer on every route. Retired the older navigation and footer selected during the reported hydration mismatch. Reproduced a second issue on slow routes and handled the skipped transition without disabling the development indicator.

## Guided repair enquiry · 2026-12-18

- Created the [rollback checkpoint](rollback/booking-2026-12-18.zip) before implementation. Verified 445 entries by SHA-256 against disk and checked source and public file coverage. Archive SHA-256 `EF20861D1A3DE374767623292C0E917253699CDD3341AEBAF075EF1E11ECF50F`. Generated files, dependencies, previous checkpoints, logs and QA are excluded.
- [Desktop walkthrough](qa/booking-2026-12-18/Desktop.webm) · [Phone walkthrough](qa/booking-2026-12-18/Mobile.webm) · [Desktop form](qa/booking-2026-12-18/guided1440.png) · [Phone form](qa/booking-2026-12-18/guided390.png) · [Verification and client checklist](qa/booking-2026-12-18/VERIFICATION.md).
- Direct contact works without completing any fields. The optional enquiry adapts to all eight services and Other / Not sure. A single message supplies WhatsApp, Gmail and standard email drafts. Customers review and send in their app. The site stores no drafts and confirms no appointment. Service area and hours remain unverified and hidden.
- Preserved Home and Services layouts. Both household links now select Other / Not sure. Updated obsolete preview wording on Home and the archived TV and laptop links. The [implementation notes](IMPLEMENTATION.md), [design](DESIGN.md) and [motion](MOTION.md) describe the current behaviour.
- Playwright checks passed for 18 public and eight archived entry links, category and fault handling, touch, keyboard, reduced motion, routing, draft encoding and missing contacts. Reviewed screenshots and video frames. External applications and physical devices were outside the test scope. No messages or calls were sent.
- Next production build, TypeScript, source ESLint and design lint passed. Full repository lint retained one existing warning in the TV rollback copy.

## Services exhibition · 2026-12-18

- [Rollback checkpoint](rollback/services-2026-12-18.zip) created before edits. Verified 428 archive entries against disk by SHA-256 and checked source and public file coverage. Archive SHA-256 `BB052A171A5075ADBA27222549B52858D617BC8B9D81E8CCA775FD5CC5F4157E`. Excludes generated builds, dependencies, previous checkpoints, logs and QA captures.
- [Desktop walkthrough](qa/services-2026-12-18/Services.webm) · [Mobile walkthrough](qa/services-2026-12-18/Mobile.webm) · Full-page stills with reduced motion for [desktop](qa/services-2026-12-18/reduced1440.png), [tablet](qa/services-2026-12-18/reduced820.png) and [phone](qa/services-2026-12-18/reduced390.png).
- An illustrated quick index leads to eight chapters covering all 24 supplied types. Desktop keeps the labels under the mast. Smaller layouts use two rows with a return link in each chapter. All chapters link directly to the preview. See [design](DESIGN.md), [motion](MOTION.md), [asset sources](ASSETS.md) and [query contract](IMPLEMENTATION.md).
- The primary routes are Home, Services, About and Book a repair. Shared navigation and Home’s contact links follow this structure. The archived appliance pages and their original data remain available by URL. The booking introduction now contains the confirmed WhatsApp, email and both voice links. The form remains a local preview. No messages, phone calls or booking confirmations were sent.
- [Booking checks](qa/services-2026-12-18/booking.json) covered all eight selections, invalid, absent and repeated query values, and the permanent redirect from `/contact` to `/book-a-repair#contact`. [Quick navigation](qa/services-2026-12-18/navigation.json) covered all eight destinations at 1440, 820 and 390px. Fixed an early tablet highlight and a keyboard positioning error caused by the desktop link’s hidden thumbnail area.
- The first production sweep found [desktop](qa/services-2026-12-18/timing1440.json) and [phone](qa/services-2026-12-18/timing390.json) callback gaps up to 583ms and 242ms during main-thread 3D creation. The TV and laptop now use independent offscreen workers, with matching stills as fallback. The follow-up sweep of 601 animation callbacks in each viewport measured a p95 of 8.6ms for both. [Desktop](qa/services-2026-12-18/worker-timing1440.json) had four intervals over 50ms with a maximum of 117ms and one small initial text shift of 0.00076. [Emulated phone](qa/services-2026-12-18/worker-timing390.json) peaked at 26ms with no recorded shift. These timings describe the main thread in headless Edge on this machine. They do not measure actual GPU presentation or predict performance on physical phones.

- [Final browser checks](qa/services-2026-12-18/final-smoke.json) passed on desktop and emulated phone with accelerated graphics and with GPU and software WebGL disabled. Verified Home navigation in both directions, TV and laptop activation, contact destination, touch, keyboard, hover, rapid scrolling and [desktop](qa/services-2026-12-18/reverse1440.json) and [phone](qa/services-2026-12-18/reverse390.json) reverse frames. No browser errors or failed HTTP responses were recorded in the final smoke run. Reviewed both videos and full-length screenshots. Edge intermittently omitted the blue lines from full-page desktop captures while the viewport and video showed them correctly. The linked desktop still is a checked repeat capture of the same build.
- Production build, TypeScript, source lint and token lint passed. Repository-wide lint found one unused variable in an older archived copy of BookingPreview. Browser checks used Edge via Playwright, including phone and tablet emulation. No physical-device or cross-browser performance claims.

## Final homepage polish · 2026-12-18

- [Rollback archive](rollback/home-polish-2026-12-18.zip) created before implementation. The archive contains 426 entries, including source, artwork, configuration and guides. Dependencies and generated builds are excluded.
- [Desktop recording](qa/home-polish-2026-12-18/Home.webm) · [Phone recording](qa/home-polish-2026-12-18/Mobile.webm) · [Full desktop](qa/home-polish-2026-12-18/reduced1440.png) · [Full phone](qa/home-polish-2026-12-18/reduced390.png). The full-page stills use reduced motion to show all content in normal reading order. The recordings show the sticky sequences and scroll-linked ending.
- Five native disclosures now follow How it works. Each question can stay open while another is read. The closing keeps the approved headline, with two lines that reveal on scroll. The footer groups the wordmark, description, navigation, direct links and Back to top. See [DESIGN.md](DESIGN.md) and [MOTION.md](MOTION.md).
- The owner confirmed the WhatsApp, Gmail and two phone numbers, including the +91 prefix. The first phone number is the main call action. Both are linked in the footer. Shared configuration also supplies existing phone and email slots elsewhere. Service area, hours and address remain unset. Booking is still a preview and sends or stores nothing. No external messages or calls were made.
- Kept the approved hero, header, product animation, gallery and four repair chapters in place. The gallery already provides lift, shadows, colour feedback and focus. [Sampled reverse frames](qa/home-polish-2026-12-18/comparisons.json) matched for TV, laptop and the middle two repair chapters at both widths. Some before/after product pixels differed in the hero and phone gallery. The differences were confined to product imagery, with no corresponding changes to those assets or layouts.

- Playwright in headless Edge covered 1440 × 900 and 390 × 844 touch emulation. Reviewed intermediate frames and checked additional widths from 320px through 1280px. Tested all five questions with Enter, Space and taps, plus focus order, rapid toggling, hover, reduced motion, menu dismissal, Back to top, [footer destinations, contact targets and eight booking selections](qa/home-polish-2026-12-18/links.json). [Desktop](qa/home-polish-2026-12-18/transitions1440.json) and [phone](qa/home-polish-2026-12-18/transitions390.json) measurements show intermediate FAQ heights and opacity in both directions. Older browsers may switch disclosure height immediately. Physical phones and other browsers remain unverified.
- Production build, TypeScript, source lint and design token lint passed. Repository lint reported one existing unused variable in the archived TV review copy of BookingPreview. No packages or assets added to the running site.
- A warmed full-page forward and reverse pass measured 541 animation callback intervals per viewport. [Desktop](qa/home-polish-2026-12-18/final-timing1440.json) p95 8.5ms, max 41.7ms, CLS 0.0028. [Emulated phone](qa/home-polish-2026-12-18/final-timing390.json) p95 8.6ms, max 17.3ms, CLS 0.0014. These are callback timings on this computer. In an isolated test holding the existing laptop shadow still, the recurring shifts disappeared. A small initial desktop text shift remained. Preserved the approved hero and laptop animation.

## How it works — approval checkpoint, 2026-12-17

- [Desktop walkthrough](qa/how-it-works-2026-12-17/FinalHome.webm) · [Phone walkthrough](qa/how-it-works-2026-12-17/FinalMobile.webm) · [Desktop reduced motion](qa/how-it-works-2026-12-17/reduce1440.png) · [Phone reduced motion](qa/how-it-works-2026-12-17/reduce390.png) · [Pre-change checkpoint](rollback/how-it-works-2026-12-17.zip)
- Home now follows one laptop through an illustrative phone enquiry, direct discussion, inspection and return to use. The new section sits between the gallery and the existing contact invitation. The header, gallery, earlier animations, other pages and booking preview remain in place. Contact details still require verification. The example phone exchange sends nothing.
- The sticky stage samples native scroll and has four keyboard and touch jump buttons. Captions settle independently so pausing between chapters keeps words readable. Under 640px high or with reduced motion, the section releases the pin and shows all copy in order. Missing or lost WebGL uses four pre-rendered poses on the same white stage.
- Inspected forward, intermediate and reverse frames. Corrected phone clipping, the handoff behind the notebook, clipped captions, the short tablet layout and unnecessary per-frame phone texture uploads. In the production run, matched forward and reverse captures for steps two and three on both viewports. Hero and gallery captures matched the pre-change baseline at desktop and mobile sizes.
- Playwright in Edge checked the touch and keyboard controls, reduced motion, disabled and lost WebGL, 15 stage sizes including short landscape, and [homepage regressions](qa/how-it-works-2026-12-17/checks.json) including eight booking selections, navigation and 13 HTTP routes. Production build, TypeScript, source lint and legacy token lint passed.
- Native frame callback timings during a forward and reverse sweep on Intel UHD, 241 samples each. [Desktop](qa/how-it-works-2026-12-17/final-timing1440.json) p95 8.6ms, max 25.6ms. [Emulated phone](qa/how-it-works-2026-12-17/final-timing390.json) p95 8.5ms, max 8.9ms. No interval above 50ms in either final sweep. Actual device performance, other browsers and GPU presentation timing remain unverified.

## Porcelain Home — 2026-12-17

- [Plan, live Apple study and storyboard](docs/superpowers/plans/2026-12-17-porcelain.md) · [Asset inventory](ASSETS.md) · [Pre-change rollback](rollback/porcelain-2026-12-17.zip). The archive has 406 entries including source, assets, local tools, configuration, guides and lockfile. Generated dependencies, builds, logs and earlier evidence are outside the archive.
- [Desktop comparison](qa/porcelain-2026-12-17/comparison1440.png) · [Phone comparison](qa/porcelain-2026-12-17/comparison390.png) · [Animated poses](qa/porcelain-2026-12-17/sequence.png) · [Desktop video](qa/porcelain-2026-12-17/FinalHome.webm) · [Mobile video](qa/porcelain-2026-12-17/FinalMobile.webm).
- [Desktop full page](qa/porcelain-2026-12-17/full1440.png) · [Mobile full page](qa/porcelain-2026-12-17/full390.png). Browser full-page captures retain the empty scroll distance reserved by the sticky viewport. Use [desktop](qa/porcelain-2026-12-17/reduced.png) and [phone](qa/porcelain-2026-12-17/static390.png) reduced-motion captures to read the full page in normal flow.
- Reviewed the rendered hero before the remaining chapters. Used separate portrait framing after seeing the wide crop leave too much space on tablets. The first 3D pass exposed clipped trim, an embedded second bezel and partially obscured headings. Adjusted camera framing, screen texture, lettering, silver finish and moving shadow. Forward and reverse captures at 18% matched byte for byte on both viewport sizes.
- Edge Playwright [regression results](qa/porcelain-2026-12-17/checks.json) cover 18 widths from 320 to 1920px, hover, keyboard preselection for eight services, touch, menu Escape and focus restoration, Contact, return navigation and 13 HTTP routes. Confirmed image loading and fallback with WebGL disabled, forced context loss and reduced motion. Build, TypeScript, source ESLint and legacy token lint passed. No packages were added.
- Local production animation-frame timing on Intel UHD, 241 samples per viewport, moving forward and backward. [Desktop](qa/porcelain-2026-12-17/final-timing1440.json) p95 8.5ms, max 41.6ms. [Emulated phone](qa/porcelain-2026-12-17/final-timing390.json) p95 8.4ms, max 9.1ms. [Earlier desktop run](qa/porcelain-2026-12-17/timing1440.json) had two intervals over 50ms. Scheduling intervals do not measure GPU presentation or field performance. Safari, Firefox and physical phones remain unverified.
- The Home links reach the existing Contact and booking preview pages. Verified phone, WhatsApp and email are absent. No enquiry or appointment is sent, stored or confirmed. Client details are needed before activation.

## Rejected Daylight studio benchmark — 2026-12-17

- [Design system and reference study](STUDIO.md) · [Asset sources](ASSETS.md) · [Before](qa/home-studio-2026-12-17/before0.png) · [Desktop](qa/home-studio-2026-12-17/desktop.png) · [Mobile](qa/home-studio-2026-12-17/mobile.png)
- [Desktop walkthrough](qa/home-studio-2026-12-17/FinalHome.webm) · [Mobile walkthrough](qa/home-studio-2026-12-17/FinalMobile.webm) · [Mid-scroll](qa/home-studio-2026-12-17/scroll.png) · [Image change](qa/home-studio-2026-12-17/change.png) · [Reverse](qa/home-studio-2026-12-17/reverse.png)
- The [rollback archive](rollback/home-studio-2026-12-17.zip) contains 386 entries including source, public assets, art, guides, local skills, configuration, package manifest and lockfile. Rebuild dependencies and generated caches on restoration. Prior QA, backups and logs remain separately on disk.
- The Home route has an original L signature, local DM Sans and Instrument Serif, a daylight appliance composition, an interactive service index, a first-person introduction and an enquiry invitation. The generated stills avoid added WebGL work. The service list links directly to the existing preview. No dependencies or paid services added.
- Visual review found streaks at the lighting seam, tight tablet spacing, unclear category destinations and a partial reveal when changing breakpoints. Adjusted the crop, spacing and cue. The final mask transitions only between products, with one previous image underneath. Reviewed the actual responsive captures and sampled the WebM recordings. Visual acceptance remains with the owner.
- Playwright with Edge checked 18 widths from 320 to 1920px for content overflow. Tested menu open, Escape and focus return, touch booking and Contact, all eight hover previews, keyboard focus and Enter, Back, reduced motion, scroll reversal and [booking preselection](qa/home-studio-2026-12-17/journeys.json). Rendered the five core routes and TV and laptop pages, with HTTP 200 on all eight detail routes. No uncaught page exceptions or failed HTTP responses in the final checks.
- Local production scroll samples over 181 animation frames gave 95th percentile intervals of [8.4 ms at 1440 × 900](qa/home-studio-2026-12-17/isolated1440.json) and [8.5 ms at 390 × 844](qa/home-studio-2026-12-17/isolated390.json). Both returned to the starting transform. [A concurrent recording run](qa/home-studio-2026-12-17/timing390.json) had three intervals over 50 ms in mobile emulation. These measurements cover browser scheduling on this host. Physical phones, Safari, Firefox and field performance remain untested.
- Production build, typecheck, source ESLint and design lint passed. The design CLI validates the legacy token file. Repository-wide ESLint also reports one pre-existing unused variable inside an archived rollback copy.
- Booking is a preview. Nothing is delivered, saved or scheduled. Phone, WhatsApp, email, service area and hours still require verified client input. See [STUDIO.md](STUDIO.md) for the remaining content needs.

## Visual acceptance correction pass — 2026-12-15 (four defects)

Reproduced first with Playwright screenshots (`qa/repro*.png`, `qa/repro2*.png`), then one focused correction pass. No specification changes, no new dependencies, no secondary-page work.

**1. Homepage hero (split layout, readable nav, persistent actions, no collisions)**
- Root cause: pinned stage centred copy over a centred square TV; no booking actions in the pinned version; B/C passage windows overlapped at 54%; mast text was navy `#0B1D33` on the navy hero.
- Fix (`Hero.tsx`, `SiteNav.tsx`, `globals.css`): desktop grid copy cols 1–5 / TV cols 6–12 at the DESIGN.md edge (`max(48px,(100vw−1320px)/2)`), passages reserve tallest-copy height with exchanges at 16–20 / 40–44 / 72–76% (MOTION.md), persistent "Choose an appliance" + "Book a repair", progress rule + Skip in a reserved 40px bottom row, passage/progress writes via refs (no per-pixel state). Mast ink now follows `data-tone` sections sampled at the bar midpoint.

**2. Television animation (five layers, rotation, backlight, restored screen)**
- Root causes: `tvPose.samplePose` clamped scroll percent 0–100 to 0–1, freezing the pose between keys 0–18 and conflating driver P; trim was a solid box with a black aperture plane in front of the screen artwork; LED emission never driven by L; `TVStage` disposed/recreated the renderer on every progress change and leaked canvases (observed 2→7).
- Fix (`tvPose.ts`, `tvScene.ts`, `TVStage.tsx`): correct 0–100 clamp + per-key P (`img`); hollow four-bar trim; LCD glass + procedural sun/sea shader reveal (left→right, feathered); LED emissive `1.15·L` + tray glow; blue hairline on tray lower edge (44–72%, grows 54–66%); soft radial contact shadow; single canvas, dynamic import, imperative `draw(percent)`, one `dispose()`.

**3. Appliance selector (oversized dark rectangle)**
- Root cause: `li w-full` inside `w-max` ul made each slide 15,246px in a 1,216px rail; track offset used the whole-track width.
- Fix (`ServiceShowcase.tsx`): slides `basis-[92%]` of the rail (measured 1201px of 1305px, 8% next-slide glimpse), track tween 440ms `cubic-bezier(.22,.75,.18,1)` from measured slide width, pointer drag follows finger 1:1 with end resistance and 18%/velocity release, inactive panels `inert` + `aria-hidden`, moving 2px tab underline, rail-local tab scrolling, polite status, visible H2 on Home / sr-only heading on Services. Existing JPGs remain the documented temporary editorial crops (IMPLEMENTATION.md) at correct 3:2 sizing.

**4. Page transitions (stationary readable navbar, both directions, no duplicate headers)**
- Root causes: header computed `view-transition-name: none` (CSS expected `"background-color: transparent"` with a space; DOM serialized without); no tone sampling; 700ms timeout never resolved the commit gate; no focus-to-main; broken document title (`"true"` → `""`).
- Fix (`RouteCoordinator.tsx`, `SiteNav.tsx`, `globals.css`, `layout.tsx`): real `data-view-transition-name="mast"`, travel state renders mast white with ink outline, ranked directions with `--enter/--exit`, commit gate resolves on timeout with `skipTransition()`, popstate cancels pending work, scroll-to-top + tone sample + focus `main#main` on commit, metadata title fixed. Exactly one header verified at every sample.

Verification evidence (Playwright, 1440×900 unless noted):
- Hero screenshots at 0/36/54/66/84/96% (`qa/fix-hero-*.png`, `qa/final-hero-96.png`): split layout with H1 right edge 590px < canvas left 631px; layers visibly separate at 54% (trim/LCD/diffuser/lit tray/rear); backlight + hairline at 66%; restored picture at 96%; reverse-to-0 matches opening frame; exactly one passage visible per checkpoint; canvas count stable at 1.
- Selector: all seven states (`qa/fix-selector-0..6.png`) — tab, count `01/07`…`07/07`, title, and `/book-a-repair?service={id}` + `/services/{id}` links synchronized; image 679×452; keyboard End/ArrowLeft/Home correct; 6 inert panels.
- Transitions (`qa/fix-trans-*`, `qa/final-trans-fwd340.png`): forward and reverse mid-flight screenshots show content travelling horizontally under a stationary mast; header rect identical at all samples; `headers=1` throughout; focus lands on `main`.
- Mobile 390×844 spot-check: stacked copy/actions/TV, no overlap, no horizontal overflow.
- Console/page errors during final passes: none. `tsc --noEmit` clean, `eslint` 0 errors (1 pre-existing warning in untouched `BookingPreview.tsx`), `next build` passes.

Remaining blockers (unchanged gates 4–6, not started per instructions):
- Final art: procedural TV geometry/texture and temporary JPG crops are stand-ins; production renders, exploded passes and the GLB/HDR assets in IMPLEMENTATION.md are not yet produced (the TV temp photo visibly shows streaming-service logos).
- Per-page `<title>` metadata for secondary routes (layout default now applies; Home has its own).
- Full acceptance matrix (viewports, reduced-motion before/after mount, context-loss, performance) still pending.
- Passage block reserves tallest-copy height per DESIGN.md, leaving a visible gap under shorter passages B–D; flagged as spec-compliant but worth a design review.

## Stack (verified)

Next.js 16.5.1 (Turbopack), React 19, Tailwind CSS v4, Motion 15, Lucide React.
Added: three@0.180.0 + @types/three@0.180.0 for the TVStage Three.js renderer.

## Milestone 1 — Genuine multi-page routing + persistent transparent navbar + directional transitions — COMPLETE

Files created/modified:
- src/components/RouteCoordinator.tsx — View Transition API coordinator with path ranks (Home 0, Services 10, details 11–17, About 20, Book 30, Contact 40), 700ms timeout gate, direction CSS variables (--enter/--exit), scroll-to-top + focus restore on commit
- src/components/RouteLink.tsx — Trusted internal Link wrapper using coordinator.navigate; prevents default on ordinary clicks, passes modified clicks through
- src/components/SiteNav.tsx — Persistent fixed mast, fully transparent at all times, z-50, 80px height, Inter 20/24 600, five links in order (Home, Services, About, Book a repair, Contact), 28px gap, active 2px underline, aria-current=page, mobile dialog with Escape-to-close
- src/app/layout.tsx — RouteCoordinatorProvider + SiteNav + Footer shell; each page emits main#main with data-path and tabIndex -1
- src/app/globals.css — view-transition CSS (depart/arrive keyframes, ::view-transition-group/root/mast), mast styling, contain: paint on main
- New route pages: app/page.tsx (/), app/services/page.tsx, app/services/[id]/page.tsx, app/about/page.tsx, app/book-a-repair/page.tsx, app/contact/page.tsx
- Rewritten: BookingPreview.tsx (initialService prop, DESIGN.md field layout, local validation, no submit/storage)

Verification evidence:
- `next build` passes; `tsc --noEmit` clean; `eslint .` clean (warnings only); `designmd lint DESIGN.md` 0 errors
- Browser: / → /contact → /services → /services/tv → /book-a-repair?service=tv all load with signs +,−,+,+
- Persistent mast visible on all routes (no duplicate nav), exactly one history entry per committed click
- TV detail page shows correct copy, image, symptoms, booking link with ?service=tv query

## Milestone 2 — Scroll-driven television disassembly film — COMPLETE (prototype geometry)

Files created:
- src/lib/tvPose.ts — Pure sample(percent) function per MOTION.md §2 key table (0/18/36/54/66/84/96/100), ease = v²(3−2v), layer offsets (rear −.39E, tray −.17E, diffuser +.03E, lcd +.23E, trim +.41E), E/L/P drivers
- src/lib/tvScene.ts — Three.js scene (dynamically importable), procedural five-group model per IMPLEMENTATION.md §5 recipe (rear shell, LED tray, diffuser, LCD, trim), studio lighting (key −3,4,3 / rim 3,2,−2 / fill 0,1,4), draw()/resize()/dispose()
- src/components/TVStage.tsx — Canvas slot, init + draw loop, ResizeObserver, DPR cap 1.5
- Rewritten: src/components/Hero.tsx — 400svh pinned track, 100svh sticky stage, TVStage behind DOM copy, passages A–D crossfade over 16–20/40–44/72–76 windows, 96×2 progress rule, Skip animation link to #appliances, reduced-motion fallback (normal flow + closed poster)

Verification evidence:
- Hero renders at p=0: "Sound, but no picture?" H1, black TV silhouette, progress rule at 0%, Skip animation link
- Three.js canvas renders without console errors
- E at 0/54/84 = 0/1/0 (asserted in tvPose logic); separation at 54 increases by .80m; P=1 at 96

## Milestone 3 — Interactive seven-appliance horizontal showcase — COMPLETE

Files modified:
- src/data/services.ts — Added tab, detailImage, prompt fields per DESIGN.md §4 shared service content; faults/prompt verbatim per the table
- src/components/ServiceShowcase.tsx — Rewritten as horizontal tablist selector: seven text tabs with 2px blue baseline under selection, 48 high, 28 gap; horizontal drag on art (8px lock, 1.3|dy| threshold, .2 end resistance, 18%/0.45pxms advance); Prev/Next (ChevronLeft/Right 20 stroke 1.75); 8% next-slide glimpse; 01/07 count; product 3:2; booking query carried via /book-a-repair?service={id}; tablist keyboard (ArrowLeft/Right/Home/End), roving tabIndex, aria-selected/aria-controls; polite status announcement

Verification evidence:
- /services renders seven tabs (TVs, Refrigerators, Microwaves, Washing machines, ACs, Projectors, Home theatre)
- TV tab selected (blue underline), product image 3:2, count "01 / 07", booking + view-service links
- Browser: /book-a-repair?service=tv preselects TV in BookingPreview

## Gate 4 — Final art and resilience — COMPLETE (2026-12-15)

**Asset feasibility first:** AI generation probed three times and is unavailable (OpenCode provider: "Invalid credential" for Seedream 5.5 and Grok Imagine; OpenRouter FLUX: "Insufficient credits"). Recorded in `ASSETS.md`; nothing disguised as photography.

**3D television (`src/lib/tvScene.ts`):** RoundedBox bevels on all five groups, RoomEnvironment studio reflections at 0.65 intensity, ACES tone mapping, instanced LED lenses (84), diffuser aluminium frame, tray driver strip with chips, LCD backplate + glass sheen, recessed rear panel with vent slits, foot pads, softer contact shadow. Pose contract unchanged (E separation, L emission, P reveal, hairline). Screen artwork repainted richer (sun glow, clouds, sparkle, vignette) as a canvas texture.

**Appliance imagery:** seven original procedural Three.js studio renders + seven detail crops (`art/art-render.html` → `art/products-raw/` → sharp → `public/products/*.webp`, 6–47 KB each), DESIGN.md shot recipe (yaw −16°, 7° elevation, contact shadows, transparent cutouts on porcelain). Brand-free, cohesive. Wired through `src/data/services.ts`. Legacy Unsplash/Wikimedia photos superseded (files retained; `tv.jpg` still only on About pending Gate 5).

**Fallbacks (all verified in Playwright):**
- Context loss at 54%: `webglcontextlost` → closed-TV poster (`/film/closed.webp`), copy/actions intact (`qa/g4-fallback-contextloss.png`).
- Blocked WebGL: init failure → same poster (`qa/g4-final-blocked.png`).
- Reduced motion before mount: static flow, poster + passages B–D as articles (`qa/g4-reduced-before.png`).
- Reduced motion after mount: Hero now subscribes to media-query changes and swaps in place (`qa/g4-reduced-after2.png`).
- Short landscape 1280×600: H1, actions and canvas all in view (`qa/g4-short-landscape.png`).
- Missing selector image: silhouette slot with appliance icon + name (`qa/g4-missing-image2.png`).
- Reverse playback and checkpoints 0/54/96 re-verified (`qa/g4-final-hero-*.png`); mobile 390px hero/selector checked (`qa/g4-final-mobile*.png`); transit mast stationary (`qa/g4-final-transit.png`).

**Craft polish within Gate 4 scope:** footer rebuilt to DESIGN.md (navy, brand + tagline, mast-order links to real routes; legacy serif/italic/dead anchors removed), tracked-uppercase label removed on Home example, washer drum/glass and projector lens material fixes from render inspection.

Limitations: product visuals are clean procedural renders, not photographs — photographic generation remains unavailable (see blocker above); reduced-motion stills beyond the closed poster (exploded/restored) not yet produced; About page still uses the legacy `tv.jpg` (Gate 5).

## Gate 4 regression fix — static poster instead of 3D (2026-12-15)

User browser showed the static poster instead of the interactive TV. Diagnosis and fix only; no new artwork or secondary-page changes.

- **Mechanism:** the poster renders only when `TVStage` catches an init failure, reduced motion is active, or the WebGL context is lost. Gate 4 made init fragile in real browsers: (1) PMREM/`RoomEnvironment` ran unguarded inside `init()` — the most driver-sensitive step — so an environment failure aborted the whole scene; (2) the new `webglcontextlost` handler permanently swapped to the poster with no recovery. Headless Chromium (SwiftShader) never hits either path, which is why local verification passed while the user's GPU-triggered path failed. Reduced-motion and WebGL2 were ruled out: both builds render the canvas in clean Chromium and the scene worked pre-Gate-4 on the same machine.
- **Fix (`src/lib/tvScene.ts`, `src/components/TVStage.tsx`):** RoundedBox/RoomEnvironment are now optional dynamic imports (plain boxes/no-env fallback); PMREM is wrapped so failure only loses reflections, never the scene; on context restore the scene is rebuilt against the same canvas node (canvas now stays mounted, poster overlays during the outage). Legitimate fallbacks preserved: genuine renderer-creation failure and reduced motion still show the poster/static sequence.
- **Verification:** dev + production (`next start`, port 3001) in clean Chromium contexts — canvas present, no poster at 0/36/54/66/84/96%, reverse-to-0 correct, no page errors (`qa/diag-prod-hero-*.png`); forced context loss at 54% shows poster, forced restore rebuilds the exploded scene at the same pose (`qa/diag-fix2-restored.png`).
- **Premium TV model options (zero licence cost):** Blender is not installed (registry/paths/`where /r` all empty). A genuinely premium model is achievable at zero cost via free Blender + a `bpy` script authored to the IMPLEMENTATION.md dimensions recipe (GLB, five groups, ≤1.6 MB) once Blender is installed; without an install, the ceiling is the current enhanced Three.js procedural model (exportable to GLB via GLTFExporter at no cost, same visual ceiling). AI image generation remains unavailable (credentials/credits, see ASSETS.md).

## Homepage redesign — 2026-12-15 (homepage only, awaiting approval)

Rollback checkpoint: `rollback/homepage-pre-redesign-2026-12-15/` (page, hero, selector, nav, footer, coordinator, services data, TV engine). No other pages redesigned; routing/transitions and the 3D engine untouched.

**Shared data change (authorized):** eighth category **Laptops** added to `src/data/services.ts` (index 02, faults, prompt, interim procedural render `public/products/laptop.webp`). Downstream: `/services/laptop` static route generates, booking preview gains the option automatically, RouteCoordinator rank order updated (details now 11–18), detail-page prompt map gained the laptop line. Indices renumbered 01–08.

**Homepage composition (top to bottom):**
1. **Hero film** — same scroll-driven TV sequence; presentation refined: larger framed set with soft studio light pool, tighter passage stack. Authorized copy deviation from DESIGN.md: H1 is now "Electronics & appliance repair" with lead naming TVs, laptops and home appliances (was TV-symptom headline), so the business is clear in the first seconds.
2. **Service exploration** — redesigned selector: all eight categories, larger product visuals (8/4 column split), **single** Prev/Next pair for the whole rail (per-slide duplicates removed), synchronized count/links, drag + keyboard + tabs preserved.
3. **Cinematic chapters** — revived legacy `ScrollShowcase` sticky pattern, refined: four restorations (TV, refrigerator, washer, projector) with clip-mask image reveals, scale drift, tighter text crossfades (fixed a mid-transition text collision found in screenshots), progress rule. Product renders on porcelain panels instead of room photos; faults as quiet inline text, no pills.
4. **Capabilities index** — "One bench, eight kinds of repair": ruled rows for all eight categories linking to detail pages, faults at right.
5. **Process** — revived `ProcessSteps` sticky pattern, refined: sticky heading + callout (existing washer example copy), scroll-scrubbed progress line and step emphasis, honest copy (describe fault → what still works → anything remembered). No invented claims.
6. **Booking band** — navy, oversized outline "Repair" backdrop type, truthful preview disclosure, CTAs to booking preview and services.

**Motion/tech notes:** React Bits/Aceternity/Magic UI patterns were studied but implemented natively with the existing Motion library — no new dependencies. `useMountedReducedMotion` is now reactive to preference changes (used by chapters/process; hero already was). Premium component libraries were not vendored because every chosen pattern was achievable with installed tooling.

**Verification (Playwright, production build):** hero checkpoints 0/36/54/66/84/96 + reverse (`qa/home-hero-*.png`); all eight selector states synchronized with single controls (`qa/home-selector-*.png`); chapters mid-transition clean after fix (`qa/home2-chapters-mid.png`); process/capabilities/booking (`qa/home-*.png`); mobile hero/chapters/booking, no horizontal overflow (`qa/home2-mobile-*.png`); reduced-motion static chapters with hero poster (`qa/home2-reduced-chapters.png`); transit mast stationary/readable (`qa/home2-transit.png`); `/services/laptop` returns 200. TypeScript clean, ESLint 0 errors, `next build` passes. One Unslop pass applied (chapter text collision fixed; no pills/uppercase labels/serif on the homepage).

**Known limits:** laptop visual is an interim procedural render consistent with the set, not a photograph; About page still uses legacy `tv.jpg` (Gate 5); per-page titles for secondary routes still default (Gate 5).

## Homepage refinement pass — 2026-12-15 (targeted, awaiting review)

Layout/sections/functionality preserved. Only the three requested areas changed:

- **Hero text overlap fixed:** passage exchanges are now hard-sequential (outgoing fully exits by the window midpoint, incoming enters after) — verified at 17/18/19/41/42/43/74% with no glyph collision (`qa/refine4-hero-*.png`). Lead A widened to 44ch.
- **Return-to-Home TV disappearance diagnosed:** on Back/link returns the hero first drew pose 0 before scroll restoration completed (brief wrong-pose flash), and `dispose()` never released the WebGL context, so repeated visits could exhaust the browser context limit. Fixes: `renderer.forceContextLoss()` on dispose, `pageshow` + delayed scroll recompute in Hero, double-draw (immediate + next frame) after TVStage init/restore. Verified: link-return draws by ~250ms, Back-return settles at restored scroll (1458px, 54% pose) with canvas live (`qa/refine2-back.png`), five round trips clean.
- **Framing:** TV slot enlarged (`calc(100svh - 156px)`, max 840px) over the existing studio light pool; engine/pose contract untouched.
- **Navbar:** light-tone halo strengthened to a full white outline stack (dark tone already had the navy stack) — readable over product imagery and split boundaries, still transparent, no pill/glass (verified over selector image, `qa/refine-nav-over-image.png`).
- **Chapters immersion:** borderless product floats on navy (panel chrome removed), stronger scale (1.10→1.0) + horizontal parallax drift, track tightened 90vh→80vh per chapter, visual 62vh→68vh. Removed a ghost-numeral backdrop that read as stray blobs behind tall products, and fixed the progress counter/label leading the visuals by half a chapter (now nearest-chapter rounding).

Production build passes; TypeScript clean; ESLint 0 errors. Screenshots: `qa/refine*.png`, `qa/refine2-*.png`, `qa/refine4-*.png`.

## Homepage refinement round 2 — 2026-12-15 (review pending)

- **Carousel removed from homepage:** `ServiceShowcase` no longer rendered on `/` (component retained for `/services`, shared functionality intact). Hero navy now flows straight into the chapters band. Hero "Choose an appliance" scrolls to and focuses `#capabilities-heading`; "Skip animation" targets `#chapters-heading`.
- **Cursor-following previews restored** in Capabilities (`src/components/CapabilitiesList.tsx`): lerped follow with velocity tilt, crossfade between all eight renders, row highlight + arrow shift, clamped inside the viewport, hidden on row/section leave, keyboard-focus preview anchored to the row, static crossfade under reduced motion, never rendered on touch (`hover: none`) devices. Portal-rendered to `body` because `main { contain: paint }` otherwise becomes the fixed containing block (preview painted thousands of px off-viewport — caught in verification).
- **Hero composition:** TV slot enlarged (`calc(100svh − 140px)`, max 860px); CTA hover transitions added. Engine untouched.
- **Chapters:** borderless product visuals (no rectangular panel), stronger scale/parallax, track tightened to 65vh/chapter, visual 74vh, ghost numeral removed, progress label aligned to nearest chapter.
- **Navbar:** footer now carries `data-tone="dark"` (was unstamped, so tone fell back to light ink at page bottom); light-tone halo strengthened in the previous pass.

Verified in production build via Playwright: hero checkpoints + reverse + mid-transition frames (17–19/42%), Back-return, chapters boundary, hover previews (laptop/projector/home-theatre clamped in viewport), keyboard preview, row-leave hide, touch exclusion, reduced-motion static preview, mobile layout, transit unchanged. Screenshots `qa/refine5-*.png`, `qa/refine6-*.png`, `qa/refine7-*.png`. TypeScript clean, ESLint 0 errors, build passes.

## Homepage refinement round 3 — 2026-12-15 (review pending)

Rollback checkpoint: `rollback/homepage-refine2-2026-12-15/`. Targeted changes only; layout/sections/palette/fonts preserved, no new dependencies or assets.

- **Hero:** TV slot enlarged (`calc(100svh − 140px)`, max 860px) with a stronger studio light pool; synchronized technical annotations added (Front glass 28–62%, Backlight array 50–78%, Picture restored 84%+, desktop only, driven from the same scroll progress in `applyProgress`); CTA hover transitions + arrow nudge on booking band. Passage exchanges are now hard-sequential (outgoing clears by the midpoint, incoming enters after) — no glyph collisions at 17/18/19/41/42/43/74% (`qa/refine4-hero-*.png`).
- **Return-to-Home TV loss diagnosed and fixed:** on Back/link returns the hero drew pose 0 before scroll restoration (wrong-pose flash), and repeated visits accumulated WebGL contexts (dispose never released them). Fixes: `forceContextLoss()` on dispose, `pageshow` + delayed recompute in Hero, double-draw after init/restore in TVStage. Verified link-return (~250ms), Back-return settling at restored 54% pose, five round trips (`qa/refine2-back.png`, `qa/refine-back2-*.png`).
- **Hero→chapters transition:** the awkward white divider (navy-on-navy border) is gone; chapters are now a porcelain/white product environment (`bg-surface`, light ink) directly after the navy hero — crisp contrast with no line. Capabilities stays neutral porcelain below it.
- **Chapters:** TV story replaced by **Laptop** ("Power button, answered") so the sequence doesn't repeat the hero; visuals enlarged (78vh stage, borderless floats with drop shadow, scale + x/y parallax, clip reveals); track tightened to 58vh/chapter; text exchanges hard-sequential (no collisions, verified at boundaries); progress counter/label aligned to nearest chapter.
- **Capabilities rows rebuilt to reference layout:** appliance icon + number, full service name (e.g. Television repair), short description beneath, symptoms in their own column, and a per-row **"Book this repair"** action (`/book-a-repair?service={id}` — preselects in the existing preview, verified for all eight). Hover preview hardened: images preload on mount, previous image retained until the next has loaded (no blank/stale flash), 160ms delayed clear prevents row-to-row flicker, viewport clamping, portal rendering (previous round). All eight previews verified loaded + visible; touch devices never render the preview.
- **Process alignment:** progress rail now spans the full sticky block (heading + counter + example card), first step top-aligns with the heading (`first:pt-0`), steps tightened to 62vh, example card gained an accent left rule.
- **Booking/footer:** booking CTA enlarged with arrow micro-interaction, outline backdrop softened (0.14→0.09 stroke), bottom border added so the band hands off cleanly to the navy footer. Footer gained `data-tone="dark"` (shared component, attribute only) so mast ink stays correct at page bottom.
- **Navbar:** light-tone halo upgraded to a full white outline stack; transparent/stationary throughout, verified over imagery, split boundaries, and mid-transition.

Verification (production build, Playwright): hero checkpoints + reverse + mid-transition frames, Back-return, chapters boundaries, all eight hover previews + booking hrefs, keyboard preview, reduced-motion (static chapters/process, static preview), touch exclusion, mobile rows, transit. TypeScript clean, ESLint 0 errors, `next build` passes. Note: an orphaned previous prod server once served stale chunks (unstyled HTML) during verification — killed and restarted clean; no app code involved. Screenshots: `qa/refine8-*.png`, `qa/refine9-*.png`, `qa/refine10-*.png`.

Remaining limitations: hero annotations are slot-relative approximations (the set rotates/moves beneath them); laptop chapter/preview use the interim procedural render; About page still uses legacy `tv.jpg` (Gate 5).

## Homepage refinement round 4 — 2026-12-15 (review pending)

Rollback checkpoint: `rollback/homepage-refine3-2026-12-15/`. Targeted changes only.

- **Navbar collisions (root-cause fix):** a fixed fade mask (`104px`, `linear-gradient` to transparent) now sits under the mast; scrolling content dissolves into the current section ground colour (sampled per-section via `data-ground`, switched with the existing tone sampler) before it can intersect nav text. Mask hides during page travel. No pill/glass/container; existing halos unchanged. Verified mid-scroll at section boundaries (`qa/refine11-nav-collision.png`). Footer gained `data-ground` in the previous round.
- **Hero:** animated scroll indicator (bottom centre, fades out after scroll starts) and a synchronized four-segment repair-stage progress indicator (Assembled / Glass lifts / Backlight on / Picture restored, filled from the same scroll progress). TV slot enlarged again (`calc(100svh − 140px)`, max 860px) with floor glow; annotations from round 3 retained. Engine untouched.
- **Chapters:** product visuals larger (80vh stage, zero internal padding, stronger scale/parallax), track tightened to 52vh/chapter. Visual transitions are now hard-sequential (outgoing exits fully before incoming reveals — no ghosting), matching the hero/chapter text treatment. Reverse playback preserved.
- **Service list:** rows rebuilt to the reference layout — appliance icon + number, full service name, one-line description (new concise per-service lines, single-line clamp on desktop), symptoms column, and per-row "Book this repair ↗" preselecting the booking preview. Preview card enlarged (400×260, minimal padding), floats *above* the cursor (never over the CTA), viewport-clamped, preload + retain-previous-until-loaded logic retained. All eight previews and booking hrefs verified; touch exclusion and keyboard/reduced-motion behavior re-verified.
- **Process:** counter/rail/emphasis now derive from one shared top-trigger (40% viewport) state — counter correctly reads 03/03 on step three (previously stuck at 01/03). Rail spans the full sticky block; steps tightened to 56vh; first step aligns with the heading.
- **Booking:** oversized outline text removed; right side now carries a tilted TV render in a soft light pool, balancing the copy column. CTA enlarged with arrow micro-interaction; bottom border hands off to the footer.

Verification (production build, Playwright): hero checkpoints/midpoints/reverse, nav-collision frames at section boundaries, chapters boundaries, all eight hover previews + booking links, keyboard preview, reduced motion, touch exclusion, mobile rows, transit. TypeScript clean, ESLint 0 errors, build passes. Note: `rollback/` added to tsconfig excludes (checkpoint copies are not project sources). Screenshots: `qa/refine11-*.png`.

Remaining limitations: annotations are slot-relative approximations; laptop visuals remain interim procedural renders; About page still uses legacy `tv.jpg` (Gate 5).

## Homepage refinement round 5 — 2026-12-15 (review pending)

Rollback checkpoint: `rollback/homepage-refine3-2026-12-15/` (round 4) and `rollback/homepage-refine4-2026-12-15/` (this round's start). Targeted changes only.

- **Navbar collisions (root-cause fix):** scrolling content now dissolves through a fixed fade mask under the mast — a `linear-gradient` from the current section's ground colour (sampled per-section via `data-ground` alongside the existing tone state, max one update per ground change) to transparent over 104px. Mask hides during page travel. Transparent/stationary mast preserved; no pill/glass/shadow escalation. Verified at section boundaries and over imagery (`qa/refine11-nav-collision.png`). Footer stamped `data-ground` in round 4; booking ground `#060F1E`.
- **Hero:** animated scroll indicator (bottom centre under the set, fades out once scrolling starts, static under reduced motion) and a synchronized **repair-stage progress track** spanning the full hero width beneath headline + television (Assembled / Glass lifts / Backlight on / Picture restored, filled from the same scroll progress). TV slot enlarged again (`calc(100svh − 120px)`, max 900px) with a floor glow; presentation scale ×1.15 inside the scene (pose/camera keys unchanged, exploded view verified unclipped at 54%).
- **Chapters:** visuals enlarged via scale compensation for the transparent padding inside the renders (`scale-[1.3]` desktop, `[1.18]` stacked — products now fill ~70–80% of their stage without touching shared assets), track tightened to 52vh/chapter, visual stage 80vh. Visual crossfades are hard-sequential (outgoing exits before incoming reveals — no ghosted double appliance, no empty frames beyond the sub-100ms exchange instant), text exchanges likewise sequential. Reverse playback verified.
- **Service list:** descriptions shortened to one-line statements (per-service lines in `CapabilitiesList`, single-line clamp on desktop; symptoms column unchanged). Preview card enlarged to 400×260 with minimal padding, offset above the cursor so it never covers the row's booking action, viewport-clamped. Row layout (icon+number, full name, description, symptoms, Book this repair) unchanged from round 3 reference build.
- **Process:** single shared trigger state (40% viewport line) drives counter, rail, and step emphasis — counter correctly reaches 03/03 (previously stuck at 01/03). Steps are now compact natural-height blocks (no stretched 62vh fields), section padding reduced, first step aligns with the sticky heading, rail spans heading + counter + example card. Total process scroll distance roughly halved.
- **Booking:** oversized outline text removed; right side now carries the TV render in a light pool beside the copy, CTA enlarged with arrow micro-interaction, bottom border retained for the footer handoff.

Verification (production build, Playwright): hero 0/17–19/42/54/63/96% + reverse (`qa/refine12-*.png`, `qa/refine13-hero0.png`), chapters boundary + settled, process at step 3 (counter 03/03), booking, mobile hero/process/capabilities, reduced motion, touch exclusion. TypeScript clean, ESLint 0 errors, build passes. Known limitation: hero annotations remain slot-relative approximations over the moving set; laptop imagery remains the interim procedural render.

## Homepage refinement round 6 — 2026-12-15 (finishing changes, review pending)

Rollback checkpoint: `rollback/homepage-refine5-2026-12-15/`. Only the six requested items changed.

- **Four-stage strip removed entirely** (labels, fills, divider row, and its `applyProgress` loop). Freed space returned to the television: slot enlarged to `calc(100svh − 108px)` (max 920px) with tighter stage padding; presentation scale from round 5 retained. Hero bottom row now carries only the progress rule, the animated scroll hint under the set, and the hidden skip link.
- **Skip link:** no longer visible; retained as an `sr-only` link that appears on keyboard focus (130×40px, accent fill) and still jumps to the chapters heading. Verified unfocused 1×1px and visible on focus.
- **Annotations simplified:** two remain — "Backlight array" (50–78%) and "Picture restored" (84%+); "Front glass" removed, leader lines shortened. Storytelling beats preserved.
- **Copy naturalized:** laptop chapter title "Power button, answered" → **"A laptop that won't start"**; refrigerator "Cold, steady again" → **"Cold and steady again"**.
- **Booking button consistency:** booking-band primary now uses the exact hero primary spec (52px, px-6, text-base) with the same hover deepen + arrow micro-interaction; capabilities "Book this repair" actions gained the shared underline hover treatment. Secondary links remain underlined text in both places.

Verified (production build, Playwright): hero 0/63/96% (strip absent, single backlight annotation, larger set), skip-link focus behavior, chapters title/copy, mobile hero (canvas live, no overflow), booking band. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/refine14-*.png`.

## Services page redesign — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-redesign-2026-12-16/`. Scope: `/services` only — homepage, detail pages, routing/transitions, and shared `ServiceShowcase` component untouched (no longer used by this page).

- **Hero (`ServicesHero.tsx`):** asymmetric porcelain introduction — oversized left-aligned headline ("Repairs for everyday machines."), booking + catalogue actions, and a layered product collage (refrigerator / television / washing machine / laptop renders) with per-layer scroll parallax (transforms derived from section position, naturally reversible, cleared under reduced motion). No centred headline, no whitespace filler.
- **Catalogue (`ServicesCatalogue.tsx`):** sticky product stage (desktop) driven by scrolling/hover/focus through eight large typographic entries — service name, short description, symptoms, filled "Book this repair" (preselected) and underlined "Explore service" actions. Stage crossfade/scale transitions, counter, and emphasis dimming share one activation state (40% viewport trigger, same pattern as the homepage process). Mobile: per-entry image panels, no sticky stage. Reduced motion: instant swaps, no dimming/parallax.
- **FAQ:** page-level duplicate heading removed (the `Faq` component already ships its own); its internals restyled to the current system (sentence-case label, no serif italic), ground stamped for the nav fade mask, and the outdated "seven appliance types" corrected to eight.

Verification (production build, Playwright): hero parallax transforms distinct per layer and reversing; catalogue activation progresses TV→…→home-theatre at successive scroll depths with matching stage images; all eight booking hrefs (`?service=…`) and detail links present; mobile layout with inline panels and no overflow; reduced-motion static hero (transforms cleared) and catalogue; nav tone/fade correct on light grounds. TypeScript clean, ESLint 0 errors, build passes (15 routes incl. `/services/laptop`). Screenshots: `qa/svc-hero-top.png`, `qa/refine-svc-*.png`, `qa/svc2-*.png`.

Remaining limitations: catalogue entries are ~42vh on desktop (total catalogue scroll ≈ 3.4 screens — inherent to eight entries with a sticky stage); hero collage layers are slot-relative approximations; `ServiceShowcase` is now unused by any page (retained, not deleted).

## Services refinement round — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-refine-2026-12-16/`. Services page only; homepage untouched.

- **Hero recomposed as a bench scene:** products now sit on a shared baseline (fridge back-left, television centre-back, washer front-right, laptop front-left) over a common ground shadow, instead of the scattered float. Layers enlarged (52/64/38/54% widths, ×1.35 render scale) with gentler parallax speeds; the scene starts below navbar clearance and never enters the mast area. Transition into the catalogue is the selector bar sticking under the mast.
- **Quick selector:** sticky chip bar (icon + tab label for all eight) pinned under the navbar while the catalogue scrolls; click smooth-scrolls to the entry (instant under reduced motion), scrollspy highlights the active category, rail auto-centres without moving the page. Keyboard-native buttons; mobile horizontal rail.
- **Catalogue:** rectangular stage chrome removed — products float borderless on the surface with scale compensation (×1.3) for render padding, so appliances occupy ~70–80% of the stage. Perspective drift (`rotateY` ±5° + translateY) derived from the active entry's local scroll progress inside a 1200px perspective stage. One shared activation state drives stage, counter, selector, and emphasis; inactive entries dim to 0.62 (readable). Entries tightened to 36vh minimums.
- **FAQ:** duplicate page heading removed (component owns its heading now); legacy serif-italic/uppercase label restyled to the current system; tighter padding; "seven appliance types" corrected to eight.
- **Closing CTA:** compact navy bar ("Not sure what's wrong?" + preview action) before the footer — deliberately different from the homepage booking band (no giant type, no product visual).
- **"1 Issue" indicator root-caused and fixed:** dev console showed exactly one error — `404` for `/favicon.ico`. Added `src/app/icon.svg` (navy L mark); dev now loads with zero console errors and zero failed responses, verified in a fresh context.

Verification (production + dev builds, Playwright): hero scene + parallax at top/mid-scroll, selector click → Projector chip active + matching stage image, scrollspy progression across depths, all eight booking/detail href sets, FAQ/closing renders, mobile hero/catalogue (no overflow, eight chips), reduced-motion (transforms cleared, instant swaps), reverse catalogue scroll. TypeScript clean, ESLint 0 errors, `next build` passes (16 routes incl. `/icon.svg`). Screenshots: `qa/svc3-*.png`.

Remaining limitations: hero layer positions are slot-relative approximations; laptop imagery remains the interim procedural render; `ServiceShowcase` remains unused by any page (retained).

## Services refinement round 2 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-refine2-2026-12-16/`. Services page only (plus the one-prop detail-image priority fix below); homepage, FAQ content, booking band, and footer unchanged this round.

- **Hero recomposed as a bench scene:** products now sit on a shared baseline in depth order (refrigerator back-left, television centre-back, washing machine front-right, laptop front) over a common ground shadow, enlarged (52/66/38/54% widths, ×1.5 render scale) with gentler coordinated parallax. Scene starts below navbar clearance; hero-to-catalogue transition is the sticky stage continuing under the same porcelain-to-white ground change.
- **Quick selector removed entirely** (chips, icons, active indicators, sticky bar, scrollIntoView logic and its reserved spacing). Space reclaimed: catalogue starts directly with the entry column; sticky stage raised to `top-24`. All eight entries, detail links, and preselected booking actions preserved and re-verified.
- **Catalogue stage:** border/background/rounded panel removed — products float on the surface with scale compensation (×1.5 active) for the renders' internal padding, occupying ~70–80% of the stage. Appliance-specific drift: entry-parity direction with `rotateY` ±5° and translateX/Y from the active entry's local scroll progress inside a 1200px perspective stage. One shared activation state (scroll trigger at 40% viewport, hover, focus) drives image, counter, and emphasis; inactive entries at 0.62 opacity remain readable. Entries tightened to 36vh minimums. Reverse playback verified (stage returns to the earlier appliance).
- **Dev "1 Issue" indicator root-caused and fixed:** reproducing the navigation sequence on the dev server showed exactly one console warning, appearing only after navigating to a service detail page — Next/Image flags the detail hero image as LCP without `loading="eager"`. Fixed by adding `priority` to that image in `src/app/services/[id]/page.tsx` (technical one-prop fix, no redesign). Dev now loads and navigates Home → Services → detail → booking → home with **zero console errors/warnings and zero failed responses** (the earlier favicon 404 remains fixed via `icon.svg`).

Verification (production + dev, Playwright): hero scene and parallax, catalogue activation at multiple depths both directions, all eight booking/detail href sets, mobile layout, reduced-motion behaviour. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/svc3-*.png`, `qa/svc4-*.png`.

Remaining limitations: hero layer positions remain slot-relative approximations; catalogue stage drift is subtle by design; `ServiceShowcase` remains unused (retained).

## Services refinement round 2 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-refine2-2026-12-16/` (plus round-3 checkpoint `rollback/services-refine3-2026-12-16/` taken before this round). Services page only; homepage, FAQ content, and footer untouched this round.

- **Hero ~30% larger appliances:** layer widths raised (52/78/42/60%), render scale ×1.62, collage height 580px desktop, hero bottom padding tightened (pb-16). Coordinated movement: per-layer parallax retained plus a whole-scene scale settle from the same scroll progress; transforms cleared under reduced motion. Scene remains below navbar clearance at all scroll positions.
- **Catalogue:** stage panel chrome removed entirely — products float borderless on the surface with per-appliance scale compensation (1.44–1.64 by index, compensating each render's internal padding) so visible appliances fill ~70–80% of the stage. Appliance-specific drift: direction alternates per entry with `rotateY` ±5° and translateX/Y from local scroll progress in a 1200px perspective stage. Inactive entries are no longer dimmed (verified computed opacity 1.0 for all) — emphasis now comes from the accent left bar, accent title/index colour on the active entry, and the stage itself. Entries tightened to 36vh minimums; one shared activation state (scroll trigger/hover/focus) drives image, counter, and emphasis; reverse playback verified.
- **Quick selector removed** (also requested this round): sticky chip bar, icons, active indicators, jump logic, and its reserved spacing deleted. Catalogue now starts directly with the entries; sticky stage raised to `top-24`. All eight entries with detail links and preselected booking actions preserved and re-verified.
- **FAQ:** accordion refined (0.45s ease, hover surface tint, open questions turn accent, icon rotation retained); layout/content preserved.
- **Closing section:** compact bar replaced with a substantial editorial composition — large headline, truthful preview copy, filled preview CTA + "Contact us instead" secondary, and a tilted laptop render in a light pool balancing the right side. Bottom border hands off to the footer.

Verification (production build, Playwright): hero at top/parallax/scroll, catalogue activation + drift at multiple depths both directions, inactive readability (opacity 1.0), booking/detail href sets, FAQ open state, closing section, mobile hero/catalogue (no overflow), reduced motion. TypeScript clean, ESLint 0 errors, build passes. Before/after at identical 1440×900: `qa/svc4-hero.png` → `qa/svc5-hero.png`; catalogue `qa/svc4-catalogue-tv.png` → `qa/svc5-catalogue-mid.png`; closing `qa/svc3-closing.png` → `qa/svc5-closing.png`.

Remaining limitations: hero layer positions remain slot-relative approximations; per-appliance scales are tuned constants, not measured from each render's alpha bounds; laptop imagery remains the interim procedural render.

## Services refinement round 3 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-refine4-2026-12-16/`. Services page only; homepage, FAQ content, navbar, and footer untouched.

- **Hero arrangement recomposed:** products spread along a shared baseline in depth order (refrigerator far-left fully visible, television centre-back, washing machine front-right, laptop front-centre below the TV), widths 36/62/30/44% with ×1.5 render scale — every appliance recognizable without occlusion hiding doors, screens, or drums. Coordinated movement: per-layer parallax plus a whole-scene scale settle from the same scroll progress; hero bottom padding tightened so the scene hands off directly into the catalogue.
- **Distinct screens:** laptop render re-created with a code-editor desktop texture (dark window, sidebar, abstract code bars — no text) via the existing harness, processed back to the same `public/products/laptop*.webp` paths. TV keeps the sea still; closing-section laptop shows the same new screen. (Verified after purging the Next image cache, which initially served the stale sea variant through the optimizer.)
- **Catalogue ghosting eliminated:** stage image opacity transitions removed (transform-only transitions remain), so exactly one appliance is ever visible — the laptop↔refrigerator double-image reported in the recording cannot occur; activation, counter, and stage image share the single `active` state. Verified zero partially-transparent stage images across boundary frames in both directions.
- **Counter placement:** moved to the stage's top-left clear area, aligned with the entries column, clear of the product shadow.
- **Closing laptop:** enlarged (max-width 560px, ×1.18 scale) for visual balance against the headline.

Verification (production build, Playwright): hero at top/mid-scroll, catalogue boundary frames both directions (single-product frames, counter in sync), inactive entries at full opacity, closing section, mobile hero/catalogue (no overflow), reduced motion. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/svc6-*.png`.

Remaining limitations: hero layer positions remain slot-relative approximations; per-appliance stage scales are tuned constants; laptop screen content is an abstract editor illustration (no readable text, by design).

## Services refinement round 3 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-refine4-2026-12-16/`. Services page only.

- **Hero recomposed to the reference arrangement:** refrigerator rear-left (tall, fully visible), television rear-right/centre large, washing machine right, microwave front-right small, laptop foreground front-centre — all on a shared floor plane with consistent contact shadows, bench shadow strip, and a subtle halo arc behind the rear pair. Layer widths/scales tuned so every appliance is recognizable without awkward occlusion; coordinated parallax (per-layer rates + whole-scene settle) retained and adapted to the new positions. Headline, buttons, background, and navbar unchanged.
- **Catalogue sync verified end-to-end:** one `active` state drives stage image, counter, accent title/index, and drift transform. Opacity swaps are now instant (transform-only transitions), eliminating the laptop↔refrigerator ghosting from lagged CSS opacity transitions — measured zero partially-transparent stage images at boundary frames in both directions, with stage/counter/title matching at every sampled depth (02/04/06/08 and reverse).
- **Counter placement:** moved to the stage's top-left clear area.
- **Closing laptop:** enlarged ~25% (620px max-width ×1.22 scale, wider right column) with no clipping against the section edge.

Verification (production build, Playwright): hero at top and mid-parallax, catalogue sync at four depths forward and two reverse, closing section, mobile hero/catalogue (no overflow). TypeScript clean, build passes. Before/after at identical 1440×900: `qa/svc6-hero.png` → `qa/svc7-hero.png`. Note: a stale Next image-optimizer cache initially served the pre-re-render laptop screen in the hero; purging `.next/cache` and restarting cleared it (closing-section plain `<img>` was unaffected).

## Services hero artwork swap — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-artwork-2026-12-16/`. Services hero only; catalogue, FAQ, booking section, homepage, and all other routes unchanged.

- The user-supplied premium composite artwork (saved as `art/services-hero-source.png`, 1672×941) replaced the procedural layer collage in `ServicesHero`. Optimized with sharp to `public/images/services-hero.webp` (1600×900, 75 KB); proportions, lighting, and reflections preserved untouched.
- Placement: artwork occupies the full right-hand column (560px tall desktop, 340–420px mobile) at ×1.06 scale. Edges blend seamlessly into the porcelain ground via a composite CSS mask (horizontal linear edge fades intersected with a radial fade) — no visible rectangular boundary on desktop or mobile. One mask iteration was needed: a single radial fade left a visible seam; the intersected linear+radial mask dissolves all four edges while keeping every product fully opaque.
- Motion: the composite drifts (`translateY`) and settles in scale from the same section-scroll progress as before; transforms are position-derived so forward/reverse playback matches exactly (verified identical transform at rest before/after a scroll excursion). Reduced motion clears transforms.
- Note: after swapping the file, Next's image optimizer briefly served the previous laptop render from cache in the hero; purging `.next/cache` + restart cleared it (recorded for future asset swaps).

Verification (production build, Playwright): desktop hero at top/parallax/reverse, mobile hero, zero page errors; TypeScript clean, build passes. Screenshots: `qa/svc8-hero-top.png` (before), `qa/svc10-hero.png` (after). Source asset retained at `art/services-hero-source.png` (user-supplied; rights remain with the supplier).

## Services hero artwork enlargement — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-artwork2-2026-12-16/`. Hero artwork integration only; catalogue, FAQ, booking, footer, navbar, and homepage untouched.

- Artwork enlarged ~37% (visible image height ≈540px vs ≈393px at 1440×900): visual column widened to 7/12, container height `78svh` (max 680px), image scale ×1.28. Composite linear+radial mask retained — all four edges dissolve into the porcelain ground with no rectangular boundary; appliances (including the washer's right edge) stay fully opaque inside the mask's black zone because each product sits inside the ellipse's opaque core. Fridge/TV/laptop/washer/microwave arrangement, lighting, and reflections are the supplied artwork itself, unmodified.
- Desktop hero is now exactly one viewport (`min-h-svh`, measured 900px at 900px viewport; catalogue top at exactly 900px — nothing from the next section peeks into the first viewport). Headline block and artwork are vertically centred against each other.
- Scroll choreography adapted to the single composite: position-derived `translateY` + scale settle on the artwork wrapper (verified identical transform before/after a scroll excursion for natural reverse playback; cleared under reduced motion).
- Mobile: artwork stacks below the copy at full width with the same edge blending; no horizontal overflow.

Verification (production build, Playwright): desktop hero top/parallax/reverse geometry (hero height = viewport height, catalogue top = 900px), mobile hero, zero page errors. TypeScript clean, build passes. Before/after at identical 1440×900: `qa/svc10-hero.png` → `qa/svc9-hero-top.png`.

## Services hero full-bleed integration — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-artwork3-2026-12-16/`. Hero artwork integration only.

- The contained, edge-masked rectangle was replaced with a **full-bleed background layer**: the supplied composite now spans the entire hero (`absolute inset-0`, `object-cover` on desktop), so there are no image element edges inside the section at all — its ambient lighting, arc halo, floor reflections, and horizon continue to every edge of the viewport. Two full-width veils sit above it: a left ground-colour gradient that keeps copy readable while letting the studio light through on the right, and a bottom white gradient that hands off into the catalogue. No borders, rounded containers, or card styling.
- Scroll choreography adapted to the single layer: position-derived `translateY` drift + scale settle on the artwork wrapper (verified identical transform returning to top — natural reverse playback), cleared under reduced motion.
- Mobile: the artwork switches to contained positioning in the lower stage (`object-contain`, anchored bottom) under a top copy veil, so all five appliances stay recognizable instead of being cover-cropped away. Headline zone sits on quiet porcelain.
- Headline, description, actions, background colour, and transparent navbar unchanged. Catalogue, FAQ, booking, footer, homepage, and other routes untouched.

Verification (production build, Playwright): desktop hero at top/parallax/reverse (transform values identical on return), mobile hero, zero page errors. TypeScript clean, build passes. Screenshots: `qa/svc11-hero-top.png` (contained version), `qa/svc12-hero-top.png` / `qa/svc12-mobile-hero.png` (full-bleed).

## Services hero transparent artwork — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/services-artwork3-2026-12-16/` (full-bleed version) and `rollback/services-artwork4-2026-12-16/` (pre-swap hero). Hero integration only.

- User-supplied transparent composite (`art/services-hero.png`, verified genuine alpha: 1641×958, alpha mean 158/255) optimized with sharp to `public/products/services-hero.webp` (1600×934, 180 KB, alpha preserved). The supplied file's pixels are used as-is — no procedural recreation.
- Full-bleed background treatment and all CSS mask workarounds removed. The artwork now sits in the right-hand column (7/12, up to 68svh) with a CSS radial glow behind it, a blurred ground-shadow ellipse beneath it, and the image's own alpha silhouette drop shadow — appliances read as physically present on the page ground, with no rectangular boundary in any direction.
- Scroll choreography adapted: the whole composite (glow + shadow + image move together) drifts/scales from section progress; verified identical transform on return to top (natural reverse), cleared under reduced motion.
- Mobile: artwork contained in the lower stage at full width under the copy; all five appliances recognizable, no overflow.

Verification (production build, Playwright): desktop + mobile hero renders (`qa/svc13-hero-top.png`, `qa/svc13-mobile-hero.png`), parallax mid-frame, reverse transform equality, zero page errors. TypeScript clean, build passes. The opaque full-bleed WebP (`public/images/services-hero.webp`) is superseded but retained on disk; the transparent asset is authoritative.

## Television detail page redesign — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/tv-detail-2026-12-16/`. Scope: `/services/tv` only — the shared detail template and the other seven pages are byte-identical to before (verified: only `id === "tv"` branches to the new design in `src/app/services/[id]/page.tsx`).

**Architecture (reusable for the remaining seven):** `TvServicePage` (server composition) + `TvHero`, `FaultExplorer`, `TvProcess`, `TvFaq` client components, all driven by plain serializable service fields (the full `Service` object, which carries a Lucide icon function, cannot cross the server→client boundary — components accept narrow picked types). Fault data is a typed `Fault[]` (`id/title/detail/effect`); later pages can supply their own fault sets, visuals, and effects through the same components.

- **Hero:** navy studio stage, large television render with glow + contact shadow, single-layer scroll parallax/settle (position-derived, reverses naturally, static under reduced motion). Book action preselects television; secondary link scrolls to the fault explorer. No disassembly sequence (reserved for the homepage).
- **Fault explorer:** six television faults (black screen, backlight, audio, power/restart, lines/flickering, smart/software) as large typographic rows with arrow-key navigation and `aria-pressed`; the stage shows the television render with a screen-aligned CSS effect per fault (blackout, uneven backlight patches with subtle flicker, animated audio bars, power icon + LED, scan lines, loading spinner + Wi-Fi-off badge). Overlay geometry was measured from the asset's pixels with sharp (screen = left 22.4%, top 22.3%, width 52.7%, height 47.9% of `tv.webp`) after the first estimate visibly overshot the bezel. Copy explicitly states symptoms are illustrative, not a diagnosis. Reduced motion disables flicker/eq/spin animations.
- **Capabilities:** editorial split — sticky heading + layered-glass detail crop on the left, ruled repair-area rows on the right (picture/backlight, power, sound, smart features). No brands, prices, timings, or guarantees claimed.
- **Process:** compact three-step strip (describe → diagnose → repair/test) with a scroll-filled progress rule; natural heights, no excessive scrolling.
- **FAQ + closing:** four television-specific questions with concise truthful answers (including the preview disclosure), then a navy closing band with the television visual and a preselected "Book this repair" CTA.

Verification (production build, Playwright): hero top/parallax, all six fault states with matching headings/pressed states, arrow-key navigation (smart → lines), keyboard focus, reduced-motion (no flicker classes), capabilities/process/FAQ/closing renders, mobile hero + explorer (no overflow), all booking hrefs preselect `service=tv`. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/tv-*.png`, `qa/tv2-*.png`.

Remaining limitations: fault effects are illustrative overlays, not simulations of internal faults; screen geometry is measured for this render only (other appliances need their own measurements when their pages are redesigned).

## Television detail refinement — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/tv-refine-2026-12-16/`. Television page only; homepage, Services page, and the other seven detail pages untouched.

- **Hero:** television enlarged (×1.18 presentation scale inside the existing parallax transform) with a true perspective treatment — the set rotates −10°→−2° as it settles from a three-quarter angle to near-frontal while drifting/scales via the same position-derived progress (reverses naturally, static under reduced motion). No disassembly content; existing glow/contact-shadow grounding retained.
- **Fault explorer as signature piece:** stage television enlarged (×1.18) with the screen overlay geometry recomputed from the measured screen bounds at that scale (left 17.4%, top 17.3%, width 62.2%, height 56.5% of the stage), so effects track the display exactly. Selector restyled: filled accent index chips, larger active titles, hover shift + surface tint clearly distinct from the active state (accent bar + chip + title colour). Explanation sits directly beneath the television with a symptom-associated preselected "Book this repair" action and the illustrative-not-diagnostic disclaimer retained. Flicker softened to gentle dips (0.84/0.92 opacity) — no rapid flashing; audio/power/smart symptoms use safe indicators (waveform bars, power glyph + LED, spinner + Wi-Fi-off badge).
- **Capabilities rebuilt as scroll-linked editorial** (`TvCapabilities`): sticky visual stage crossfades per row with a distinct treatment each — layered-glass detail crop (picture/backlight), darkened set with power glyph (power), waveform (sound), spinner + Wi-Fi badge (smart) — instead of repeating one image. Heading is a single full-width `h2` (mobile/desktop share one labelledby target). Rows activate from the same 40% trigger as the catalogue pattern.

Verification (production build, Playwright): hero top/parallax, all six fault states (pressed state + heading sync, arrow-key travel), effect alignment screenshots (black/lines/audio), capabilities activation deep in scroll, mobile hero/explorer (no overflow), reduced motion (no `.fault-flicker` elements). TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/tv3-*.png`.

Remaining limitations: fault effects remain stylized overlays on the render (not simulations of internal faults); screen geometry is tuned to this render's framing; capability visuals reuse the same set image with different treatments rather than dedicated photography.

## Television detail refinement round 2 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/tv-refine2-2026-12-16/`. Television page only; homepage, Services page, FAQ content, booking section, and footer untouched. (The navbar ground-sampling threshold change below is in the shared `SiteNav` but only affects fade-mask colour timing, not layout or ink behaviour on other pages.)

- **Hero:** television enlarged ~35% (visual column 7→8 of 12, copy narrowed to 4, image scale ×1.3) inside a stronger studio environment (deeper accent glow, floor gradient, firmer contact shadow). The set now rotates from a three-quarter angle to near-frontal (`perspective(1200px) rotateY(−10°→−2°)`) while drifting/scales on scroll — a presentation settle, not the homepage disassembly. Description rewritten to state capabilities (picture/backlight, power, sound, software) instead of narrating from the old short copy.
- **Fault explorer enlarged and fitted to one viewport:** stage television scaled ×1.38 with the screen overlay geometry recomputed from the measured screen bounds at that scale (left 11.9%, top 11.8%, width 72.7%, height 66.1%), so effects still land exactly on the display. Selector restyled (filled index chips, hover shift distinctly different from active accent), explanation + preselected booking action sit in a row directly beneath the television, section padding and intro copy compacted. At the `#fault-explorer` anchor on a 900px viewport the CTA bottom lands at 899px — the complete interactive experience fits the first viewport at its anchor. All six demonstrations verified (black/backlight/audio/power/lines/smart), flicker softened to gentle dips (0.84/0.92) with no rapid flashing; keyboard arrows and reduced-motion (no flicker/eq/spin classes) verified.
- **Capabilities de-rectangled:** sticky stage panel chrome (border/background/rounded box) removed — visuals float borderless with inherent shadows; the picture/backlight detail crop gets a radial edge mask instead of a hard rectangle. Stage opacity transitions removed (instant swap at activation, eliminating laptop↔refrigerator-style ghosting during scroll changes; verified single visible image per frame). Rows tightened to 34vh minimums.
- **Navbar transition lag fixed:** fade-mask ground colour is now sampled at the bar's bottom edge (80px) instead of the midpoint, so the mask colour transitions in step with content arriving under the mast rather than a beat after the ink switch. Ink tone still sampled at the midpoint; transparency and travel behaviour unchanged.

Verification (production build, Playwright): hero top/parallax/reverse transforms, fault states + keyboard, capabilities activation, mobile hero/explorer (no overflow), reduced motion. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/tv4-*.png`, `qa/tv5-*.png`, `qa/tv6-*.png`, `qa/tv7-*.png`.

Remaining limitations: fault effects remain illustrative overlays; explorer fits one viewport at ≥900px-tall desktop viewports (shorter viewports scroll slightly); screen geometry is tuned to this render's framing.

## Television detail refinement round 2 — 2026-12-16 (review pending)

Rollback checkpoint: `rollback/tv-refine3-2026-12-16/`. Television page only (plus the shared nav fade-timing correction noted below); homepage, Services, FAQ content, booking, and footer untouched.

- **Hero fills one viewport:** section is now `min-h-svh` flex-centred on desktop (measured exactly 900px at 900px viewport; the fault section starts precisely at the fold). Television enlarged ~35% by widening its column to 8/12 and raising presentation scale to ×1.3, grounded by a firmer dual contact shadow and a stronger accent glow. Movement is now a perspective settle (rotateY −10°→−2° via in-transform `perspective(1200px)`) plus drift — distinct from the homepage disassembly, position-derived so it reverses naturally.
- **Fault explorer fits one viewport at its anchor:** stage enlarged (×1.38) with screen geometry recomputed from the measured bounds at that scale; selector/stage gap tightened (gap-14→10, rows py-5→py-4), grid rebalanced 5/7, section padding reduced. Measured via the real hero anchor link: booking CTA bottom lands at 896px in a 900px viewport — selector, television, explanation, and CTA all visible without scrolling. Explanation + preselected booking action sit in one row directly beneath the television. Flicker softened further (0.84/0.92 dips). All six demonstrations, keyboard arrows, and reduced-motion states re-verified.
- **Capabilities de-rectangled:** sticky stage chrome (border/background/rounded panel) removed — visuals float borderless; stage swaps are instant (no opacity transition), eliminating ghosted overlaps during scroll changes. Per-capability framing varies: picture row uses the layered-glass detail crop (radially edge-masked), power/sound/smart rows use different crops of the set render (`object-position` 28%/74%/50% at ×1.45–1.55) with their own treatments, so no two rows show the same framing. Rows tightened to 34vh minimums.
- **Navbar strip fixed at the root:** the fade-mask ground colour is again sampled at the same midpoint as the ink tone (the earlier bottom-edge sampling made mask and ink disagree mid-boundary, producing the visible navy/white strip mismatch). Mask height reduced 104→92px with the solid zone ending at 62%, so the transition band is thinner and both values flip in the same frame — verified across the hero→fault boundary at four scroll positions (tone and fade always agree).

Verification (production build, Playwright): hero geometry (900px = viewport, catalogue/explorer top at fold), fault anchor fit (CTA 896/900), boundary frames, capabilities activation, mobile hero/explorer, reduced motion. TypeScript clean, ESLint 0 errors, build passes. Screenshots: `qa/tv8-*.png`.

Remaining limitations: fault effects remain illustrative overlays; screen geometry is tuned to this render's framing; capability crops reuse the set render at different framings rather than dedicated photography.

## Television repair review — 2026-12-17

The starting point is in [rollback/tv-review-2026-12-17](rollback/tv-review-2026-12-17/) with the original source tree and progress log. This folder has no Git metadata. To roll back this pass, restore the original files from that checkpoint and remove the four additions `TvParts.tsx`, `TvSet.tsx`, `TvService.module.css` and `data/tvFaults.ts` under their respective source directories.

### Changes and findings

- The hero already filled a 900px desktop. At 1280×720 it was 761px tall. The new layout fits both sizes, grounds the existing product at its feet and moves with scroll position. The Home film is unchanged.
- The old anchor reserved 80px of the navy hero. A separate fixed 92px fade also painted across the boundary. The TV anchor now lands at the section top. Each section keeps its own ground under the transparent mast. The shared header, router and approved pages are unchanged.
- All six demonstrations share the same screen geometry. The old rectangular mask extended beyond the angled bezel. The new polygon follows the glass. Effects are bounded and illustrative, with no looping flashes. The active button, single display, live description and booking link update together. Arrow keys, Home, End and native button activation work.
- The explorer previously passed only the appliance. It now passes one known symptom ID. The hero and closing links include a symptom only after a deliberate selection. The preview accepts a single recognised TV ID, allows editing and discards an untouched suggestion on appliance change. Unknown, repeated and non-TV symptom parameters leave the description empty. No personal details enter the URL.
- The shared preview previously validated untouched fields on blur. Removing the resulting error summary moved the review button by about 112px during a click. Errors now appear for visited fields or on review, and update as corrections are made. The first click works. Booking stays local. Nothing is sent or reserved.
- Four original inline component illustrations in `TvParts.tsx` explain the backlight, power supply, speakers and smart TV board. At desktop sizes each follows its corresponding paragraph. Short, mobile and reduced-motion layouts show the drawings inline. The review caught and fixed a collision as the last illustration left the sticky area and a mask covering the FAQ heading. The repair steps are shorter, the FAQ uses native disclosures, and the closing preview reflects the chosen symptom.

### Production verification

Playwright with local Chromium against the Next production build. OpenCode's native skill loader, Context7 and Playwright MCP were unavailable in this session. Used local skill files, installed Next guides and the cached Playwright package. No package, font, branding, backend or other service-page changes.

| Check | Result |
| --- | --- |
| Layout and interactions | All six symptoms, rapid changes, visible keyboard focus and FAQ controls passed at 320×568, 375×812, 390×844, 768×1024, 844×390, 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. No page-level horizontal overflow. |
| Fit | At 1280×720 the action ended at 628px, formerly 849px. At 1440×900 it ended at 758px. At 390×844 it ended at 808px. Short phones and landscape allow normal vertical scrolling. |
| Motion | Compared 17 scroll positions in both directions, including the hero, section boundary, component changes and progress rule. Matching transforms and progress. Reduced motion tested at 1440×900 and 390×844 and by changing the preference on the page. |
| Booking and navigation | Tested all six preview mappings, all three TV booking actions, invalid query handling, review, edit and clear, with zero write requests in the review flow. Keyboard skip and anchor focus, mobile Escape, reverse travel to Services, forward travel to preview and Back to the prior 900px position passed. One mast at y=0 during travel. |
| Approved pages | Saved 1440×900 reduced-motion Home and Services hero captures match their baseline hashes. Some concurrent Services captures varied in the composite artwork. Two isolated reruns matched exactly. Source comparison found no changes to either page. |
| Build | TypeScript, production build, source ESLint and both DESIGN.md lint checks passed. Repository ESLint had zero errors and one unused-constant warning in the untouched rollback copy of BookingPreview. |

### Screenshots

| View | Before | After |
| --- | --- | --- |
| Desktop 1440×900 | [Hero](qa/tv-review-2026-12-17/before-1440-hero.png) · [Explorer](qa/tv-review-2026-12-17/before-1440-explorer.png) | [Hero](qa/tv-review-2026-12-17/after-1440-hero.png) · [Explorer](qa/tv-review-2026-12-17/after-1440-explorer.png) |
| Laptop 1280×720 | [Explorer](qa/tv-review-2026-12-17/before-1280-explorer.png) | [Explorer](qa/tv-review-2026-12-17/after-1280-explorer.png) |
| Mobile 390×844 | [Hero](qa/tv-review-2026-12-17/before-390-hero.png) · [Explorer](qa/tv-review-2026-12-17/before-390-explorer.png) | [Hero](qa/tv-review-2026-12-17/after-390-hero.png) · [Explorer](qa/tv-review-2026-12-17/after-390-explorer.png) |

[Evidence folder](qa/tv-review-2026-12-17/) includes desktop and mobile `fault-*` shots, `scroll-*` frames, route transitions and matching section views. Use `after-*` for final results. The `review-*` files record the intermediate pass.

### Remaining limits

The existing TV artwork is interim. The component illustrations are explanatory and do not depict a specific model. Tests used Chromium emulation, without physical-device or manual screen-reader testing. The approved Services catalogue still uses a normal document link into TV, so this inbound path has no horizontal travel. It was left untouched under the page-only scope. No other category has been started.

## Television repair creative reset

2026-12-17 · Awaiting visual approval. This replaces the rejected review above. The [rollback archive](rollback/tv-direction-2026-12-17/before.zip) contains the previous source tree, progress log and asset register. New assets are listed in [ASSETS.md](ASSETS.md). No Git metadata was available.

### Direction and implementation

- Rendered references included [Apple](https://www.apple.com/airpods-pro/) for scale, [Bang & Olufsen](https://www.bang-olufsen.com/en/us/televisions/beovision-harmony) for lighting and close detail, [Linear](https://linear.app/) for control hierarchy and [Monument](https://monument.tv/) for large masked type. The [Awwwards listing](https://www.awwwards.com/sites/monument) informed the reference selection. No reference assets were shipped. Igloo and Lusion stalled during loading, so their full sequences were excluded from the assessment.
- Reviewed the opening and fault explorer in Chromium first. Adjusted headline clipping, product scale and scroll alignment before extending the design. “Bring back the picture.” leads into six visual choices on the same television. The selected example, live explanation and editable preview share one symptom ID. General booking links start without a symptom until the customer chooses one.
- The existing Home model exposed simplified geometry at close range. No suitable free, verified production mesh was secured. The TV detail page uses original generated imagery, perspective transforms, pointer lighting and masked effects. The viewpoint is limited to the angles the images support. No WebGL context, new package or paid service is needed here.
- A reversible move across one illustrated chassis links the backlight, power supply, speakers and main board. Inline crops replace the moving camera on compact and reduced-motion layouts. The test probe, repair explanation, native FAQ and closing artwork lead to the preview. The black stage, Manrope type and footer contrast correction are scoped to this route.
- Used local skill files in place of OpenCode's native loader, the installed Next guides, Context7 through its HTTPS MCP endpoint and cached Playwright with Chromium. Neither the backend nor the other appliance pages were developed.

### Checks and review material

- [Desktop walkthrough](qa/tv-direction-2026-12-17/TV-walkthrough.webm) and [evidence folder](qa/tv-direction-2026-12-17/). The full-page stills use reduced motion so each component can be read. The video shows the moving layout.
- [Previous opening](qa/tv-direction-2026-12-17/before-1440-hero.png) · [New opening](qa/tv-direction-2026-12-17/after-1440-hero.png) · [Previous explorer](qa/tv-direction-2026-12-17/before-1440-explorer.png) · [New explorer](qa/tv-direction-2026-12-17/after-1440-explorer.png) · [Desktop full page](qa/tv-direction-2026-12-17/after-1440-full.png) · [Mobile full page](qa/tv-direction-2026-12-17/after-390-full.png).
- Production Playwright checks covered 320×568, 375×812, 390×844, 768×1024, 844×390, 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. Checked all six symptoms, rapid selection, keyboard, hover, touch, FAQ, overflow, forward and reverse scrolling, component jumps and reduced motion. After the last timing and naming changes, rechecked the transition frames, six mappings, keyboard and mobile preview flows. No write requests occurred. Back returned to the prior 900px position.
- Compared 44 checkpoint source files. Only the TV branch and TV components changed. Home and Services baseline images matched at 1440×900 with reduced motion. One concurrent Services capture differed in the composite image, then the isolated check matched exactly.
- TypeScript, source ESLint, both design lint checks and the production build passed. Repository ESLint had one unused constant warning in the older rollback copy of BookingPreview and zero errors.
- Chromium emulation only. Physical hardware, screen readers and other browser engines remain unverified. The approved Services catalogue retains its normal document navigation into this page. No booking is sent or reserved.

## Television repair refinement and catalogue synchronisation

2026-12-17 · [Rollback checkpoint with source and progress log](rollback/tv-polish-2026-12-17.zip) · [Production walkthrough](qa/tv-polish-2026-12-17/TV-refinement.webm) · [Review folder](qa/tv-polish-2026-12-17/)

### Television repair

- Kept the black stage, blue screen, local Manrope and existing illustrations. Adjusted the variable font weights, letter spacing and line heights to emphasise “picture.” and give the explanation headings more contrast. Enlarged the symptom previews and labels, added distinct hover and press feedback and shortened the illustrative disclaimer.
- The glass highlight follows the camera angle and pointer. The base has a more defined contact shadow. Rotation settles as the TV reaches the explorer. The component view pulls back between targets, with a moving blue indicator and a fixed light and shading layer. The repair copy explains how an intermittent fault is checked. The closing prompt explains how to add detail to the selected symptom. Booking remains a local preview.
- [Opening before](qa/tv-polish-2026-12-17/before-1440-hero.png) · [Opening after](qa/tv-polish-2026-12-17/after-1440-hero.png) · [Explorer](qa/tv-polish-2026-12-17/after-1440-fault.png) · [Component transition](qa/tv-polish-2026-12-17/sample-2520.png) · [Mobile interaction](qa/tv-polish-2026-12-17/lines-390.png) · [Closing](qa/tv-polish-2026-12-17/after-390-close.png)

### Services defect

With the pointer away from the list, the TV stayed selected while scrolling the development catalogue. Production reproduced this under reduced motion. The first effect cleanup could leave a cancelled frame ID in the shared ref. Reduced motion also skipped scroll registration entirely. A frame ID local to each effect now tracks updates, and reduced motion disables the stage transform while keeping selection active. Hit testing also found scaled invisible images intercepting hover over the list. The decorative layer now ignores pointer events. Only ServicesCatalogue logic and hit testing changed on Services.

[Development before](qa/tv-polish-2026-12-17/dev-before-services-no-preference2.png) · [Development after](qa/tv-polish-2026-12-17/dev-after-services-no-preference2.png) · [Reduced motion before](qa/tv-polish-2026-12-17/before-services-reduce4.png) · [Reduced motion after](qa/tv-polish-2026-12-17/after-services-reduce4.png)

### Verification

- Playwright and Chromium covered 320×568, 390×844, 768×1024, 844×390, 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. Checked all six faults, touch, hover, keyboard, FAQ, reduced motion, horizontal overflow, and matching camera and component states at 13 positions in both directions. The six preview descriptions matched. Validation, edit, clear and Back passed with zero write requests. Short and landscape layouts allow vertical scrolling.
- Verified all eight catalogue selections in sequence and on the way back, plus focus, hover and live motion preference changes. Production build generated 16 pages. TypeScript, source ESLint and both design checks passed. Repository ESLint reported one unused constant in the older rollback copy of BookingPreview.
- In 1.6-second scripted scroll samples, Chromium animation frame callbacks averaged 60 fps for the hero in both directions and the component section at 1440×900 and 390×844. Desktop component timing had averaged 51 fps before moving the shading to the fixed overlay. The phone uses inline crops. These are local browser timings. Physical devices, other engines and manual screen reader use remain unverified. The TV presentation uses the existing layered imagery with a limited range of viewing angles.

## Laptop repair

2026-12-17 · [Rollback archive](rollback/laptop-start-2026-12-17.zip) · [52-second walkthrough](qa/laptop-2026-12-17/Laptop-repair.webm) · [Screenshots](qa/laptop-2026-12-17/) · [Assets and licences](ASSETS.md)

### Creative and engineering decisions

- Kept the black studio, ice-blue emphasis and local type used on Television repair. A closed laptop opens on its hinge as the customer scrolls. The camera moves from the edge and ports to the keys and illuminated display. It settles in front of the customer for six interactive examples.
- The original Three.js model uses an articulated display, side sockets, instanced keys and textured metal. The scene is local to the component and draws on demand. Geometry, textures and renderer are disposed on cleanup. The existing catalogue still had a fixed camera and simplified keys. The new model supplies the page and all of its fallback product renders.
- The interior uses a tilted, layered example chassis. Highlighted regions move into view for cooling, motherboard, RAM and storage, and battery. Reassembled views show the keyboard, touchpad and display. Compact screens and reduced motion use direct selection. This illustration shows one possible arrangement.
- The repair section follows a specific customer observation about the charging angle. Native FAQ disclosures use a reusable ServiceQuestions component. The closing prompt reflects the selected symptom. The preview accepts a single known symptom for the matching appliance. A general booking starts with only Laptop repair selected. The preview stays editable and local.
- The two existing source files edited were the service detail route and booking route. New components, scoped styles, data and scene modules support Laptop repair. No new dependency or backend work.

### Verification and limits

- Compared rendered pages before coding. [Previous laptop template](qa/laptop-2026-12-17/before3.png) · [Closed](qa/laptop-2026-12-17/final1440-s0.png) · [Opening](qa/laptop-2026-12-17/pose-1440-0.46.png) · [Keyboard example](qa/laptop-2026-12-17/demo-1440-input.png) · [Inside](qa/laptop-2026-12-17/final1440-p2.png) · [Mobile](qa/laptop-2026-12-17/full-390.png). Full-page stills show the reduced-motion layout. The walkthrough shows the software rendering path.
- Chromium with SwiftShader averaged 5 fps desktop and 14–16 fps mobile when forced to render the model live. Software rendering now plays 64 poses from the same model (2.47 MB of WebP sheets). In 2.6-second production scroll samples, frame callbacks averaged 54 fps forward at 1440×900 and 55 at 390×844. Both averaged 60 in reverse and through the component section. Each first forward run had three frames over 50 ms. Reduced motion, data saving and short screens use stills. Context loss and failed media loading fall back to the static presentation.
- Verified the actual Three.js path separately by overriding the capability probe in the test browser. Checked pointer lighting, six distinct screen renders and a simulated context loss. Hardware GPU performance, physical devices, other engines and manual screen readers remain unverified.
- Playwright covered 320×568, 390×844, 768×1024, 844×390, 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. Checked horizontal overflow, all six faults, hover, taps, arrows, Home and End, FAQ activation and reduced motion. Compared eight positions forward and backward on desktop and phone. Short phones and landscape use natural vertical scrolling.
- All six laptop preview descriptions matched. Tested general booking, the closing action, edit, appliance changes, invalid and repeated IDs and shared power IDs across TV and laptop. No write requests occurred. Verified all eight catalogue selections and navigation from Services through Laptop repair to preview. Rechecked TV symptom selection and preview.
- Home and TV hero captures matched baseline bytes. A repeatable image difference on Services was confined to the composite product artwork. Visual review found the same framing, copy and layout. The approved page sources matched the checkpoint.
- Production build generated 16 pages. TypeScript and source ESLint passed. Repository ESLint reported one unused constant in the previous TV rollback copy. Next needed access to the existing Google Fonts URLs during the build.

## Acceptance gates still pending (next session)

4. ~~Final art and resilience~~ — DONE 2026-12-15 (see Gate 4 section above)
5. Page build — root DESIGN.md token migration, design-tokens/DESIGN.md reconciliation, all routes populated, invalid ID 404, form validation edge cases
6. Release check — npm run typecheck/lint/design:lint/build, Playwright at 320×568/390×844/768×1024/1024×768/1440×900/1920×1080

## Known limitations

- Three.js uses prototype procedural geometry (not final production artwork) — permitted for first three milestones per IMPLEMENTATION.md §9
- Playwright MCP is available and was used for the 2026-12-15 correction-pass screenshots (`qa/fix-*.png`, `qa/final-*.png`); reproduction shots are `qa/repro*.png`
- Booking remains a preview only (no backend)
- `metadataBase` unset (build falls back to localhost)

## How to resume

```powershell
cmd /c "npm run build"        # production build check
cmd /c "npm run dev"          # dev server at http://localhost:3000
cmd /c "npx tsc --noEmit"     # typecheck
cmd /c "npx eslint ."         # lint
cmd /c "npx -p @google/design.md designmd lint DESIGN.md"
```
