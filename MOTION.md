# The missing picture

> Home now follows [Porcelain](docs/superpowers/plans/2026-12-17-porcelain.md). The portrait withdraws on its CSS view timeline where supported. In one sticky viewport, native scroll progress drives the TV through 41.5%, hands over to the laptop from 41.5–70% and drives the hinge from 59–100%. A hard colour boundary moves across the words while keeping the entire sentence readable. No wheel or touch interception. The stage occupies 335svh on wide screens and 310svh on narrow or tall screens, including its visible height. Reduced motion, heights under 580px, missing hardware acceleration, failed assets or lost WebGL context give two unpinned stills. The shared route coordinator remains unchanged. The original contract follows for maintenance.

### Porcelain Home ending

The compact FAQ invitation follows the repair story in normal flow. The closing lines rise by 0.32em through a mask over 10–52% and 18–62% of section entry. This follows scroll in both directions without pinning. Reduced motion skips the reveal. Browsers without view timelines show the complete invitation.

### FAQ

The FAQ uses native scroll with no pinning. The two bubble canvases respond to pointer position and rest offscreen. The hero separates subtly on scroll. The single laptop scene follows the repair section from entry to the header. Picking a stage changes the pose without scrolling and maps further travel from that stage. Reduced motion uses matching stills and instant disclosure. A missing or lost WebGL context retains the stills and working stage buttons.

Question panels expand and collapse over 390ms with 220ms opacity and 320ms indicator rotation. The FAQ route opts out of browser scroll anchoring so the closing section cannot pull the viewport as an answer changes height.

### Porcelain Book a repair · 18 December 2026

The shared coordinator skips the snapshot if navigation is still waiting for the page after 700ms. A skipped transition rejects its ready promise. Handle that cancellation and let the destination receive focus when it mounts. An earlier transition must never cancel a newer one.

Keep the shared directional page transition. The blue line settles by 10px over 500ms. Each contact link settles over 400ms with a 55ms stagger, remaining readable and actionable throughout. The appliance thumbnail and symptoms appear over 250ms. The optional fields expand over 280ms where the browser can animate intrinsic height. Otherwise keep native disclosure behaviour. Reduced motion shows the settled layout immediately. Use normal page scrolling throughout.

### Porcelain Services · 18 December 2026

Use the document scrollbar and eight native anchors. The desktop thumbnail strip scrolls behind the fixed mast while its labels stay in reach. The active link follows the visible chapter. Product and type settle together on CSS view timelines. The fridge and microwave change interior light, the steel drum moves behind a soft mask, the AC descends, the two tower speakers spread and the projector lens brightens. The fixed doors and vent are part of the photographs.

Within 850px of the viewport the TV and laptop can each start a dedicated worker. Each worker owns its own OffscreenCanvas, Three.js resources and screen artwork. Only one pose is in flight per worker. On acknowledgement sample the current scroll position again. The television stays assembled while its angle and image change. The laptop hinge moves beside the desktop display. Leaving the margin terminates the worker. Reduced motion, missing worker support, lost WebGL or unsuitable acceleration leaves a still in the same footprint. Browsers without view timelines keep the CSS products in their settled positions.

The original motion contract follows. The visual story is illustrative. Never present a specific fault as diagnosed. Use [DESIGN.md](DESIGN.md) for words and geometry and [IMPLEMENTATION.md](IMPLEMENTATION.md) for files, media and gates.

## 1. Moving between pages

Keep the App Router. Render one persistent SiteNav alongside the changing page and footer in the root layout. One document scrollbar. No horizontal scroll container around routes, wheel interception, duplicated React trees, router internals or experimental flags.

Use real [Next Link](https://nextjs.org/docs/app/api-reference/components/link) hrefs. Rank paths after removing query, hash and trailing slash. Home 0, Services 10, archived detail pages 11–18, About 20, Book a repair 30. Sign d = sign(destination − current). Forward d=1 pushes the current viewport left by its entire width as the next enters from the right. Reverse d=−1 mirrors this. Same rank, unknown paths, external URLs, downloads, modified clicks, anchors, initial render and reload use normal navigation. Exact current link closes menu without pushing history.

**Commit protocol** (Next 16.5.1). A small client coordinator wraps children passed from the server. In Link onNavigate only, close any open dialog and restore scrolling before capture. For a ranked change call preventDefault once. Record href, destination pathname, direction and a monotonically increasing transaction id. Start [document.startViewTransition](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition) if supported and motion allowed. Its update callback calls router.push(href, { scroll: false }) exactly once and returns a promise. Create the promise before push. Push itself returns void. Resolve from a layout effect keyed on usePathname when the destination main with matching data-path exists. Place that marker inside the actual page, never a loading skeleton. Use static route content and reserve media dimensions. Set scroll to (0,0) instantly, sample navbar tone, then release capture. Focus destination main (tabIndex −1, preventScroll) after completion. Preserve the built-in route announcer and unique titles.

~~~ts
// Coordinator fragment. wait is the single outstanding commit gate.
function change(href: string, path: string, id: number) {
  return new Promise<void>(resolve => {
    wait.current = { path, id, resolve }
    router.push(href, { scroll: false })
  })
}
// In the layout effect, also invoked by the page marker on mount
const job = wait.current
if (job && job.id === currentId && pathname === job.path &&
    document.getElementById('main')?.dataset.path === pathname) {
  window.scrollTo({ top: 0, behavior: 'instant' })
  sampleTone()
  wait.current = null
  job.resolve()
}
~~~

Use the automatically captured root viewport for the moving pair, including footer. Fixed header alone gets view-transition-name: mast. Set pointer-events:none on ::view-transition so the real controls remain reachable. Give the mast group z-index:10 and root group 0. Set --enter:100% and --exit:-100% on html for forward, negate both for reverse. Clip root group to viewport. Keep html/body opaque. No opacity dip, shared-element resizing or blur.

~~~css
::view-transition-group(root), ::view-transition-group(mast),
::view-transition-new(mast) { animation: none; }
::view-transition-old(mast) { display: none; }
::view-transition-old(root), ::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: depart var(--travel, 520ms) cubic-bezier(.65,0,.25,1) both;
}
::view-transition-new(root) { animation-name: arrive; }
@keyframes depart { to { transform: translateX(var(--exit)); } }
@keyframes arrive { from { transform: translateX(var(--enter)); } }
~~~

- Below 768px use 380ms. With no snapshot API use the same signed distances on a page + footer wrapper, 160ms ease-in out, commit, then 220ms ease-out in. Remove transforms immediately afterwards. If commit takes >180ms show the incoming ground with the fixed nav and “Loading page…” status. Never transform an ancestor of the nav. Reduced motion bypasses all travel, including the fallback.
- While waiting for commit, coalesce further internal intents to the latest distinct target, including a return to the origin. After commit skip an obsolete animation with skipTransition(), then start the queued change from the committed path. During playback skip immediately on new intent. Ignore repeats. Settle canceled gates, clear timers and handle ready rejection. Use finished cleanup guarded by id. At 700ms without commit skip capture and release its promise, keep the push alive and finish scroll/focus on the matching mount. On redirect, route error or 5s timeout unlock and discard stale jobs. Never retry push automatically.
- Back/Forward takes precedence. On popstate cancel pending visual work and queue, invalidate id and let Next restore the history entry and scroll without a second push, top reset or synthetic click. Leave history.scrollRestoration at auto. Recompute story position and tone on pageshow and after restoration. Hash targets use scroll-margin-top equal to bar + 16px. No animation on history traversal, including native swipe back. Do not store form values in history.
- Fixed mast spans the viewport, top 0, z 50, background fully transparent at all times. No backdrop filter, container, border or scroll fill. Mark each full-width section with data-tone light/dark. Read its boundary at the bar midpoint once per scroll frame and switch ink instantly. For split boundaries and travel use a 2px contrasting paint-order stroke behind glyphs and double-stroke icons. Keep text and product artwork out of the mast's reading area by clipping the **inner content** of each intersecting section to the bottom of the mast (inset top = clamp(barBottom − innerRect.top, 0, innerRect.height)). Keep solid section ground full bleed. Apply to the sticky inner stage after positioning, never its scroll track. During travel use white with ink outline until final tone. Menu opens as a separate opaque native dialog. Escape and close restore trigger focus, navigation transfers focus to main.

## 2. Home film, one continuous shot

Use the layer separation principle of [Animorio](https://animorio.com/en/animations/espresso-machine-that-comes-apart-in-an-exploded-view-on-scroll/), the focused product selector of [Fizzi](https://fizzi-app.vercel.app/) and short sequential observations of [Noma](https://sohamumap.github.io/3d-scroll-website/). All artwork, camera keys, copy and models here are original proposals.

Pin a 100svh stage at top:0 within a 400svh track (320svh stacked). Start at document top. The first viewport **is** the hero. No splash. At 0 a thin highlight grazes black glass. At 18 the set turns, sound is implied by a short blue line below the screen. At 36 the glass clears the bezel. At 54 the open stack exposes the dark backlight. At 66 a strip of light traverses it. By 84 the layers reseat along their rails. At 96 the restored image fills the panel. Hold to 100, then the entire stage scrolls away normally. No audio or autoplay.

Use one transparent square renderer in the art slot, behind DOM copy. World units in metres, +X right, +Y up, +Z towards viewer. Origin at assembled centre, front normal +Z. Model width 1.20, height .69, depth .065 excluding feet. Rotate XYZ degrees about centre, then translate. Perspective camera looks at (0,0,0), up +Y, near .1, far 12, square aspect. Table uses vertical field of view. Change projection on FOV/size change. Scale is uniform. E is separation, L backlight intensity, P image reveal, each normalized.

|Scroll %|Root XYZ|Rotation XYZ °|Scale|Camera XYZ|FOV °|E|L|P|Copy|
|---:|---|---|---:|---|---:|---:|---:|---:|---|
|0|0,-.02,0|0,-13,0|1|.04,.13,2.28|36|0|0|0|A|
|18|.02,0,0|0,-25,0|1.02|.10,.10,2.23|36|0|0|0|A→B|
|36|.02,.02,0|0,-44,0|.98|.16,.15,2.32|38|.42|0|0|B|
|54|0,.02,0|0,-58,0|.94|.20,.20,2.48|39|1|0|0|C|
|66|0,.01,0|0,-55,0|.96|.16,.16,2.42|39|1|1|0|C|
|84|-.01,0,0|0,-18,0|1|.08,.10,2.30|37|0|1|0|D|
|96|0,-.02,0|0,-4,0|1.02|0,.04,2.30|36|0|1|1|D|
|100|0,-.02,0|0,-4,0|1.02|0,.04,2.30|36|0|1|1|D|

Offsets are local to the rotated set and added to each exported rest Z, never accumulated. Rear cover with feet −.39E, LED tray −.17E, diffuser +.03E, LCD +.23E, front trim +.41E. Keep pivots parallel. Equal progress on reverse returns each mesh exactly home. A 2px blue hairline traces the tray's lower edge via projected endpoints at 44–72%, extending left to right with L at 54–66%. Tray emission rises 0→1.15 behind that soft edge (width .04m). On the closed screen reveal original artwork left to right using P and a .06m feather, fully black at 0 and fully visible at 1. No light leaks around trim.

Lighting stays in world space. Studio reflection map at .65 intensity, broad upper left key from (−3,4,3), right rim (3,2,−2), fill (0,1,4), relative intensities 1/.65/.22. Cool rim, neutral key. Soft contact shadow follows feet, opacity .24, no floor horizon. Finish in sRGB. Layer order ground 0, shadow 1, render 2, projected rule 3, text 4, actions 5. Pointer events off for media.

~~~ts
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => v * v * (3 - 2 * v)
const p = 100 * clamp(-track.getBoundingClientRect().top /
  Math.max(1, track.offsetHeight - stage.offsetHeight))
const i = keys.findIndex(k => k.p >= p)
const a = keys[Math.max(0, i - 1)], b = keys[i]
const u = ease(clamp((p - a.p) / (b.p - a.p || 1)))
const mix = (x: number, y: number) => x + (y - x) * u
// Apply mix componentwise, then restZ + offset * mix(a.E, b.E).
~~~

Use passive scroll + one pending requestAnimationFrame. Read first, write once. No time-based smoothing, state updates per pixel or velocity-dependent drift. Recompute on resize, font readiness and route restore. Stop drawing outside track or when hidden. Use ResizeObserver on art slot. Dispose renderer, materials, geometry, textures and listeners on unmount.

Copy exchanges over 16–20, 40–44 and 72–76%. Local eased interval t. Outgoing opacity 1−t and y = −16t px, incoming opacity t and y = 16(1−t) px. Keep actions fixed in their own row. Blue rule under copy fills linearly with p. Render A as sole H1 and B–D as ordered DOM text. Never auto-announce scroll. Keep one accessible copy of each passage in reading order, no focusable controls inside fading text. “Skip animation” is a visible link to #appliances, instant scroll and focus the target heading.

## 3. Seven appliances on one bench

Home and Services share the selector. One source array, one active ID, no looping, timer or URL push per slide. Start with TV. The selected item drives image, description, index, service link and booking query atomically. Show one full product plus an 8% glimpse of the next at the right edge except at the end. Each slide spans 92% of the clipped rail. Preserve full controls outside the clip.

- Horizontal drag on art only, touch-action:pan-y pinch-zoom. After 8px lock horizontal only if |dx| > 1.3|dy|, then capture pointer. Preserve native vertical scroll and edge navigation within outer 24px. Follow finger 1:1 with .2 resistance at ends. On release advance one if |dx| ≥ 18% slide width or |velocity| ≥ .45px/ms over last 80ms with ≥16px travel. Left advances. Else return in 180ms. Cancel resets. Never capture wheel or keys globally.
- Previous/Next and seven named selectors work on click, Enter and Space. Use a labelled tablist with roving tabIndex, aria-selected, aria-controls and associated panels. Left/Right clamp by one, Home/End jump, focus follows tabs only for tablist keyboard actions. Arrows retain focus and use aria-disabled at limits with guarded handlers. One polite status after arrow/drag settle, e.g. “Refrigerator, 2 of 7”. Tab selection relies on native accessibility announcement. Inactive panels inert and hidden from assistive tech.
- Animate track to −index × measured slide width over 440ms desktop / 320ms stacked, cubic-bezier(.22,.75,.18,1). Incoming image scales .94→1 around its feet. Detail text moves 12px opposite travel to 0 over 240ms. Move blue underline to selected label in 240ms. On new input retarget from computed transform, cancel old completion, keep latest ID. Decode current and adjacent images first. Show reserved silhouette slot with appliance name if unavailable, never stale art. Recalculate on resize without animation. No JS exposes all seven real service links.

**Server and keyboard contract.** Before enhancement render seven named service links with their respective descriptions, plus the initial booking action. After hydration expose the same links inside the seven corresponding tab panels, with exactly one panel interactive. Give each tab and panel a unique ID pair. Keep the selected panel in the tab order when it begins with prose. Use a separate aria-hidden visual rail for dragging. A focused link must never be hidden by an index change. If focus was inside the outgoing panel, move focus to the incoming tab before marking the panel inert.

## 4. Fallback ladder

1. At <1024px keep the same shot and keys in a square below copy. If width <360px, height <700px, content doesn't fit at zoom, or reduced motion is requested, use normal flow with A + closed poster, B/C + exploded still and D + restored still. No pin, parallax, travel, animated selector or smooth scrolling in reduced mode. Make it the default server layout until enhancement is safe. Reserve enhanced dimensions with motion/size media queries when JS is available.
   For stacked layouts subtract mast height, tallest copy, action row, all gaps and 40px skip row from 100svh. Fit a square of side min(remainder, content width, 540px). Require side ≥ min(280px, content width) to pin. On desktop require room for the full tallest copy and controls beside the square. Recheck after fonts load. Preserve focus and the visible passage when switching. Use a no-script override to release any reserved track height. Focused elements behind the mast scroll into the clear area with a 16px gap.
2. On WebGL2 failure, context loss, data saver or sustained slow frames use five registered transparent render layers from the same model in a square CSS perspective stage (perspective 2.2 × slot width). Export at −45° with hidden faces rendered. At E=0 use a matching closed plate. Blend into layers at 12–26%, back to closed at 76–84%. Let q be each signed Z offset above. Apply translate3d(−.56qE × width, −.055qE × width, .32qE × width) to each layer individually. Apply scale from table and rotateY((yaw + 45) × .30deg) to their common preserve-3d parent. Stack rear to front. Keep the same light and picture masks, with restored plate above closed. Use local pixel values for transforms. This retains actual separation and occlusion. If 3D asset production is delayed, draw these passes separately from orthographic product measurements with bevels, shadow and reflections. Never slice a room photograph into pretend parts.
3. Cap DPR at 1.5 desktop / 1.25 stacked. If 30 moving frames average >25ms reduce to DPR 1. If next 30 average >33ms switch at current p without resetting scroll. Keep poster until first valid frame. If layered assets fail use the static sequence and report it. On preference change replace in place and anchor nearest passage. No empty pinned area or deliberate loading delay.
