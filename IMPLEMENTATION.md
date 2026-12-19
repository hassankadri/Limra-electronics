# Limra Electronics implementation plan

## FAQ · 18 December 2026

The public routes are `/`, `/services`, `/faq` and `/book-a-repair` in that order. The former About page returns HTTP 308 to `/faq`. The sitemap uses `SITE_URL` if set and otherwise the request origin. Set the canonical origin before deployment when the site sits behind a proxy or serves multiple domains.

Edit the five categories and 12 answers in [src/data/faq.ts](src/data/faq.ts). Keep the [owner checklist](docs/faq-client-checklist.md) internal. Questions.tsx controls category and disclosure state. RepairStages.tsx loads the compact scene in repair.ts and shares the existing laptop rig and handset. Conversation.tsx loads glass.ts only when needed. No enquiry data is collected on this page.

## Book a repair · 18 December 2026

The guided enquiry supersedes the original preview requirements below. The server page accepts one exact `service` value from the shared catalogue or `other`. Missing, repeated and unknown service values leave the selector empty. For television and laptop links, a single known `symptom` selects the corresponding observation. `src/data/enquiry.ts` supplies the choices and examples. Changing appliance clears symptoms and preserves typed fields.

`src/app/book-a-repair/Enquiry.tsx` keeps the draft in component state. Appliance examples only populate the description placeholder. `src/lib/enquiry.ts` omits blank fields, normalises message line breaks and encodes text for WhatsApp and standard email. The site has no submission endpoint or draft storage. Opening a compose link passes those details to the chosen app. The customer must send the message there. No action confirms a repair.

Maintain verified contacts in `src/lib/site.ts`. WhatsApp and voice numbers are independent. Each configured voice number gets its own telephone link. A slash separates the numbers only when both are available. Missing destinations hide their actions. Keep service area and working hours null until confirmed. The legacy route `/contact` redirects permanently to `/book-a-repair#contact`.

The root layout renders `HomeNav` and `HomeFooter` directly on every route. Pathname controls the active link and the in-page booking anchor. Keep the header and footer component trees consistent between server and browser.

## Current Services implementation · 18 December 2026

The public order, category names, types and copy live in `src/data/catalogue.ts`. Each chapter uses `/services#<id>` and links directly to `/book-a-repair?service=<id>`. Keep the existing identifiers `refrigerator`, `washing-machine`, `tv`, `air-conditioner`, `laptop`, `microwave`, `home-theatre` and `projector` for compatibility with Home and archived links. Both household enquiry links use `?service=other`. The old service data remains for the archived pages.

> [Porcelain](docs/superpowers/plans/2026-12-17-porcelain.md) is the Home approval plan. The new route combines art-directed responsive stills and the two original Three.js models. Other routes retain their existing UI and preview logic until sign-off. The original implementation plan follows.

**Goal** — Give visitors a direct path from a recognisable symptom to a relevant repair preview. Preserve the film, horizontal navigation and appliance selector as first-class features.

**Architecture** — Keep Next App Router server pages and one persistent layout. Isolate motion, selector and preview in client components. Use the existing content model, native navigation semantics and one lazy 3D renderer on Home. No backend work.

**Contract** — [MOTION.md](MOTION.md) controls animation and fallback conditions. [DESIGN.md](DESIGN.md) controls tokens, copy, art direction and layout. Every new file and behaviour below is a proposal for OpenCode. This handoff changes documentation only.

## Verified baseline

- Local package manifests resolve Next 16.5.1, React and React DOM 19.3.1, Motion 15.0.2, lucide-react 1.91.0, Tailwind CSS 4.3.5 and @google/design.md 0.5.0. TypeScript declared ^6.0.3. Strict Mode is enabled. Keep the lockfile and versions. No framework upgrade required.
- src/app/page.tsx currently composes a single homepage. src/app/layout.tsx owns fonts, metadata, skip link and Providers. src/data/services.ts already has seven IDs, faults, images and getService. src/lib/site.ts has null contact, hours, area, brands and social fields. BookingPreview is local only. No verified booking endpoint or public canonical origin supplied.
- public/images contains nine JPGs, with provenance in [ASSETS.md](ASSETS.md). No model, exploded passes or product cutouts there. Existing token file and npm design:lint refer to design-tokens/DESIGN.md. The requested **root** DESIGN.md is the new target, so lint it directly until the migration below.
- API basis checked against installed node_modules/next/dist/docs/app/api-reference/components/link.md and functions/{use-router,use-pathname}.md. Context7 and OpenCode's skill tool were unavailable in the authoring session. Consult installed guides before coding, particularly dynamic routes, params and search params. Use [Next navigation](https://nextjs.org/docs/app/api-reference/functions/use-router) and the [browser snapshot API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) as specified. These are design decisions, not runtime test results.

## Route and module ownership

Paths relative to src. Keep the existing @/ alias.

|Page file|Public URL|Server output and title before site suffix|
|---|---|---|
|app/page.tsx|/|Film, selector, fault example. “Home appliance repair”|
|app/services/page.tsx|/services|Selector, FAQ. “Appliance repair services”|
|app/services/[id]/page.tsx|/services/{id}|One template, generateStaticParams from services. Await params, getService or notFound(). Use service name for title.|
|app/about/page.tsx|/about|Cutaway and symptom guide. “About Limra Electronics” as absolute title|
|app/book-a-repair/page.tsx|/book-a-repair?service={id}|Preview. “Book a repair”|
|app/contact/page.tsx|/contact|Configured channels and preparation note. “Contact”|

- **app/layout.tsx, app/globals.css, components/Providers.tsx** — keep html lang, skip link and Motion configuration. Mount RouteCoordinator, SiteNav and a single travel wrapper around page content + Footer. Each page emits one main#main with data-path and tabIndex −1. Keep server children server-rendered. Remove duplicate nav/footer and MobileBookingBar usage from Home. Editor must remove old anchors pointing at displaced sections. Preserve #appliances. Keep any no-JS navigation links usable, including a simple link list instead of an inert mobile trigger.
- **components/RouteCoordinator.tsx, components/RouteLink.tsx, components/SiteNav.tsx** — one client context for eligible Link navigation, commit, timeout, tone and history cancellation. RouteLink takes a trusted internal href and normal link children. Use the same path rank function for links in footer, selector, CTAs and menu. Close the menu before capture. Never set window.location for ordinary client navigation.
- **components/ScrollShowcase.tsx, components/Hero.tsx** — combine the two existing sections into one track. Keep poster, H1, descriptive text, links and still sequence server-visible. **components/TVStage.tsx** receives the art slot and current progress via a ref. **lib/tvPose.ts** is a pure sample(percent) function used by both renderers. **lib/tvScene.ts** dynamically imported only after capability checks. Expose draw(p), resize() and dispose(). Ignore late loader results after cleanup, dispose twice safely in development. No server import of window or WebGL.
- **data/services.ts, components/ServiceShowcase.tsx** — preserve order, IDs, index, name, short, faults, image and imageAlt. Add tab, prompt and detailImage. Derive detail and preview URLs from the same service object. Use one activeIndex, never separately mutable image and text indices. Keep real detail anchors for all seven in initial HTML. Enhance after mount to tab buttons and selected panel. Use the same component in both pages.
- **components/BookingPreview.tsx, lib/site.ts** — render preview inside a local Suspense boundary if using client useSearchParams for static page generation. Use getAll('service') and accept exactly one known value. Missing, repeated or invalid values leave the selector empty. Reinitialise on changed query. Validate locally, use no form action or named GET fields that can expose data. Leave controls disabled until handlers are ready. Clear state on leave, including hidden cached routes. No logging, analytics payloads, storage or query strings containing contact details. Keep business fields null until confirmed.
- **components/Faq.tsx, ProcessSteps.tsx, Footer.tsx** — adapt for Services, About and shared footer. Retire redundant homepage-only output from WhyLimra and Reveal where it conflicts with the layouts. Keep hooks/useMountedReducedMotion.ts. No blanket fade-in wrappers.
- **Metadata** — keep title template, replace the old tagline and unrelated open-graph still. Per route use the first descriptive sentence from DESIGN.md as description, service-specific for detail. Use the contact preparation copy for Contact and preview notice for Book. Provide canonical paths without query only after a production origin is confirmed. No placeholder domains, LocalBusiness claims or review schema. Server-render navigable URLs, one H1 and useful text without WebGL.

## Dependencies and assets

For genuine 3D propose [three r180](https://github.com/mrdoob/three.js/blob/r180/package.json) (0.180.0) and matching @types/three 0.180.x development types. Confirm registry availability and TypeScript compatibility at implementation before locking. These are proposed pins, absent today. Use its own [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html), [PerspectiveCamera](https://threejs.org/docs/pages/PerspectiveCamera.html) and [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html). No React renderer peer dependency. Prefer baked reflections if the chosen HDR loader differs across versions. Keep renderer out of shared bundles. Native CSS, pointer events and existing Motion cover remaining needs. No GSAP, smooth scrolling package, routing plugin, carousel, paid model, shadcn CLI or added UI runtime.

### Production manifest

All paths below are proposed under public/ unless specified. Store editable source art outside public, e.g. art/limra.blend. No external runtime fetches. Log creator, source URL, licence, date, modifications and attribution in ASSETS.md before shipping any new media.

|Output|Source and rights|Required preparation and maximum transfer|
|---|---|---|
|models/lcd.glb|Original project geometry authored in free [Blender](https://www.blender.org/download/) or built procedurally from the dimensions below. Retain source and commercial web rights. No external appliance mesh assumed.|Five independently movable groups, baked AO, ≤65k triangles, ≤32 draws, ≤1.6 MB including textures. No decoder dependency.|
|studio/bench.hdr|[Studio Small 09](https://polyhaven.com/a/studio_small_09), [Poly Haven CC0](https://polyhaven.com/license). Use the asset only.|Download during asset preparation, downsample to 512×256 for reflections, ≤400 KB. If unavailable use original studio lights and baked softbox reflections.|
|film/{closed,open,restored}.webp|Original renders from the same source at p=0,54,96. Original sky and sea painted or rendered procedurally.|1440 square alpha, 720 mobile variant. Closed ≤160 KB desktop, ≤90 KB mobile. Others ≤180 KB each. Use open for About. Export restored composition separately as social/repair.jpg 1200×630.|
|film/{rear,tray,diffuser,lcd,trim}.webp and film/light.webp|Same original source, or separately drawn vector plates following MOTION.md. No licensed photo cutouts.|1024 square RGBA with identical registration, assembled at −45°, include previously occluded geometry. Light pass masks illuminated tray. ≤650 KB combined.|
|products/{id}.webp and products/{id}-detail.webp|Seven original unbranded studio renders, each made to the DESIGN.md shot list. Own the models or obtain written commercial distribution rights.|1800×1200 and 1200×900, ≤180 KB each. Supply intrinsic dimensions and responsive sizes. Serve only active/adjacent art initially.|
|images/*.jpg|Existing project files only. Check [Unsplash licence](https://unsplash.com/license) and the [AC source](https://commons.wikimedia.org/wiki/File:Air_conditioner_units_2023_-_Freidrich_interior.jpg) per ASSETS.md.|During production use matching appliance photos as temporary editorial crops only. AC requires creator, source, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), change notice and same licence for adaptations. Skip cinema and kitchen fillers.|
|Inter and JetBrains Mono|Existing next/font/google choices. Preserve upstream font licences if self-hosting.|Latin upright only. Inter variable 400–600, Mono 500. If build network unavailable use licensed local WOFF2 files with next/font/local.|

**Buildable model recipe.** No marketplace dependency. Centre five local groups along Z, front facing +Z. Use millimetres below then convert to metres. Rear shell 1200×690×38 centred −13.5, radius 8, twin low V feet. Tray 1180×670×10 at +10.5, 12×7 shallow LED lenses inset within its depth. Diffuser 1176×666×5 at +18, satin white. LCD 1176×666×6 at +23.5 with separate image face. Hollow trim 1200×690×6 at +29.5, aperture 1160×650. Bevel visible edges 1–2mm. Material roughness shell .38, metal trim .26, glass .12, diffuser .72. Name nodes rear, tray, diffuser, lcd, trim and record rest transforms. Ensure trim is open and panel face renders ahead of glass without z-fighting. Test all five pivots before final art. Alternate procedural Three geometry uses this same contract without GLB or loader. Match stills to live camera, screen texture and shadow.

## Strict build order and gates

Each step starts by reproducing the missing behaviour. Finish its checks before proceeding. Prototype geometry is acceptable only inside the first three steps.

1. [ ] **Horizontal route rig.** Create all route shells, titles and markers, root layout, nav and coordinator. Test / → /contact → /services → TV → /book-a-repair?service=tv. Confirm signs +, −, +, +, no duplicate mast and exactly one history entry per committed click. Slow one route beyond 700ms, issue three rapid different clicks and then Back. Latest valid intent wins unless history intervenes. No stuck overlay, stale focus or second push.
2. [ ] **Film first pass.** Construct five groups from measurements, camera, light, DOM passages and progress sampler. Assert E at 0, 54, 84 equals 0, 1, 0. At 54 front and rear separation increases by .80m in local space. At 96 P=1. Compare forward and reverse at each key within .001 world units. Verify visible gaps, screen reveal, no object clipping or jumps and working skip before polish.
3. [ ] **Selector.** Bind seven IDs and booking query. Test keyboard, rapid reversal, pointer cancel, swipe and vertical scroll starting over art. TV → End must show Home theatre, 07 / 07, /services/home-theatre and ?service=home-theatre simultaneously. Check all seven mappings and endpoint controls. Confirm direct shared URLs work on reload.
4. [ ] **Final art and resilience.** Replace prototype materials with final assets. Test context loss at 54%, blocked model, reduced motion before and after mount, short landscape and missing image. Same copy and usable links remain, no freeze or blank track. Document any fallback and trigger. A static photo replacing normal supported-device playback fails this gate.
5. [ ] **Page build.** Apply root tokens and responsive layouts. Migrate design-tokens/DESIGN.md to match root token front matter and remove contradictory legacy instructions during implementation. Populate every route, all seven details, conditional contact and preview states. Verify invalid ID 404, repeated query ignored, empty and malformed form validation, edit/reset, zero submissions and no values in browser storage or URLs.
6. [ ] **Release check.** Run npm.cmd run typecheck, npm.cmd run lint, npm.cmd run design:lint and npm.cmd run build. Validate root separately with node_modules\.bin\designmd.cmd lint DESIGN.md. Check production output with npm.cmd run start and Playwright. Follow applicable AGENTS.md instructions. Record failing cases with route, browser, viewport and frame. No deployment implied.

## Acceptance matrix

|Area|Pass condition|
|---|---|
|Composition|Check 320×568, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. Grid edge error ≤2px. No page-level horizontal overflow, cut controls or covered focused content. One H1. Film at 0/36/54/66/96 and selector first/middle/last match the shot list.|
|Routing|Check all five top-level links in both directions, seven details, modifier clicks, new tabs, refresh, and direct deep links. Back to a previously scrolled page restores within 8px at unchanged viewport. Mast position changes ≤1px during travel. Normal forward navigation starts at top.|
|Access|Keyboard-only complete path, visible skip, Escape focus return, sensible landmarks, active state beyond colour, targets ≥44×44px. WCAG AA text ≥4.5:1, large text and controls ≥3:1. Test at 200% zoom and 320 CSS px reflow, forced colors and reduced motion. Verify manual screen-reader announcements and zero serious/critical automated findings.|
|Performance targets|On production mobile emulation at 4× CPU, 1.6 Mbps down, 150ms RTT, median of three cold loads, target LCP ≤2.5s and CLS ≤.10. Prioritise only closed poster, defer renderer until poster paint. No Three chunk on direct non-Home entry. On representative hardware target ≥55 fps desktop, ≥30 fps mobile during scrub, no continuous idle rendering. Target field INP ≤200ms at p75 when measurable.|
|Integrity|No made-up business data or brands. No booking network write or confirmation promise. Match null-state copy exactly. Check photo attribution where used and document original asset ownership.|

## Remaining dependencies

The original 3D and studio media still need production. The procedural build and registered passes are the specified routes around missing stock geometry. Business contact details, service coverage and canonical domain need owner confirmation before publishing those facts. Live booking requires a separate authorised project. Keep the preview truthful in the meantime. No frontend, browser performance or production build result is claimed by this specification.
