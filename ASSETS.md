# Visual assets — sources and licences

## FAQ · 18 December 2026

The current FAQ uses original Three.js conversation geometry and studio shaders in src/app/faq/glass.ts. The phone and laptop reuse the Home models and local aurora, inside and power textures. Public fallbacks in public/faq are transparent WebP captures of the WebGL canvases. dialogue.webp and dots.webp are the bubble scenes. stages.webp contains four vertically stacked frames in stage order. The [previous artwork record](docs/faq-artwork.md) is retained for the superseded page.

## Services exhibition · 18 December 2026

The Services route uses the eight existing Porcelain product thumbnails and Manrope. Its new `public/catalogue` folder contains 13 WebPs totalling 549,606 bytes across both hero sizes. The responsive picture selects one hero. No external image hosts, purchased assets, branded product photos or additional libraries.

| Files | Origin |
| --- | --- |
| lineup, lineup-small | Original unbranded studio illustration from the built-in image generator, job 26e43927. Exported at 1536px and 810px wide. |
| refrigerator, washing-machine, microwave, desktop | Four crops of the generated product sheet 20623f6c. The open door and warm cavity are photographic poses. |
| air-conditioner, left, center, right, projector | Three product studies from generated sheet 4b7c3366. The surround system is divided at the white spaces between the enclosures. |
| tv, laptop | Playwright renders of the project’s assembled television and silver laptop in the Services poses. The same Three.js models use `porcelain/wave.webp` and `laptop/aurora.webp` for their live screens. |

The existing Sharp package handled crop, white-point adjustment and WebP encoding. These are illustrative products. No endorsement or specific brand support is implied.

## Home repair process (2026-12-17)

The scene in `src/lib/repairJourney.ts` uses the existing laptop geometry, silver material, key legends and display. A new radiused phone, illustrated conversation rendered locally on canvas and articulated underside plate share the same scene. The internal illustration is the existing `public/laptop/inside.webp` mapped to a plane. The powered-off message attachment uses `power.webp` and the restored display uses `aurora.webp`. All are illustrative. The phone is not a messaging integration.

`public/porcelain/steps.webp` is a 1312 × 1056 sheet of four stills from this scene. The early captures in `qa/how-it-works-2026-12-17/fallback*.png` were packed with Sharp for fallback and reduced-motion use. No external models, added dependencies or paid services.

## Porcelain Home (2026-12-17)

The built-in image generator produced three original unbranded illustrations. No Apple content was imported. The studio scenes are illustrative and do not represent the owner's premises. Sharp compressed and cropped the source PNGs to files in `public/porcelain/`.

| Production asset | Origin and use |
| --- | --- |
| ensemble.webp | a8951d76, 2056 × 765 panoramic hero, 274,294 bytes |
| mobile.webp | 5fe1dd14, 1024 × 1024 alternate arrangement, 180,476 bytes |
| Eight service WebPs | 25102bdc, square crops of the two-row product sheet. The television and laptop also serve as still fallbacks |
| wave.webp | Display-only crop of the earlier TV picture with its surrounding bezel removed |

The disassembly, lighting, restoration, hinge and viewing angles are real-time Three.js on eligible devices. The pictures on the screens are textures. Laptop wallpaper is the existing `public/laptop/aurora.webp`. The silver alloy option is specific to Home. The wordmark uses a custom four-stroke SVG and the existing OFL Manrope font. No bought models or new packages. See the font licence and original model inventory below.

## Rejected Daylight studio Home benchmark (2026-12-17)

The new assets in `public/studio/` are original, unbranded AI illustrations generated for this project. They depict generic products and tools. They are neither client photography nor real-time 3D renders. No reference-site images, paid assets, external models or artist marks were incorporated. The original PNGs remain in the generation folder for this session. Sharp encoded the production WebPs.

| Files | Source and use |
| --- | --- |
| portrait.webp, light.webp | Output cb3f0cb6, 1254px square hero with a narrow sample of the left edge for continuous desktop lighting |
| tv, laptop, refrigerator, washing-machine | Output 1fb66055, four 615px square WebP crops |
| air-conditioner, microwave, projector, home-theatre | Output 318937be, four 615px square WebP crops |
| bench.webp | Output 073f4a92, 1672 × 941 precision tool still life |

The local [DM Sans variable](https://cdn.jsdelivr.net/fontsource/fonts/dm-sans:vf@latest/latin-wght-normal.woff2) and [Instrument Serif Italic](https://cdn.jsdelivr.net/fontsource/fonts/instrument-serif@latest/latin-400-italic.woff2) Latin files come from Fontsource. Both permit commercial use and redistribution under SIL Open Font License 1.1. Keep the [DM Sans licence](public/studio/dmsans-OFL.txt) and [Instrument Serif licence](public/studio/instrumentserif-OFL.txt) with them. The L mark is inline SVG drawn for this direction. Arrows and menu controls use existing Lucide icons. No additional dependencies.

## Laptop repair detail page (2026-12-17)

The laptop is an original, unbranded 320 × 212 mm illustrative model. [Geometry and lighting](src/lib/laptopScene.ts) and [surface artwork](src/lib/laptopTextures.ts) use the existing [Three.js MIT licence](https://github.com/mrdoob/three.js/blob/r180/LICENSE). The geometry uses separate extrusion and corner radii, instanced keys, a hinged display and an orthographic studio camera. The existing catalogue laptop was reviewed as a reference. Its fixed pose and simplified keyboard were unsuitable for this animation. No third-party mesh, stock photography or paid asset was used.

All files below are in `public/laptop/`. The built-in Codex image generator supplied three original illustrations, encoded with Sharp at WebP quality 88. The lighting, thermal colours, indicators, sample battery percentage and app messages illustrate possible symptoms. The component layout and charging scene are illustrative and make no claims about a particular device, technician or location.

| Artwork | Size in bytes | Purpose |
| --- | ---: | --- |
| `aurora.webp` | 212,330 | Mountain wallpaper for the display texture |
| `inside.webp` | 298,226 | Overhead example chassis used for the base and selected regions |
| `port.webp` | 82,490 | Charging port and test cable close-up |
| `closed.webp`, `open.webp` | 188,534 | Model renders for the opening and closing views |
| `power.webp`, `battery.webp`, `heat.webp`, `display.webp`, `input.webp`, `speed.webp` | 346,860 | Model renders of the six fault states |
| `film/0.webp` through `film/7.webp` | 2,474,700 | Software rendering fallback. Eight 4 × 2 sheets of 896 × 722 poses sampled from the articulated scene in row order, from closed to fully open. |

The page reuses the local [Manrope licence and font](public/tv/Manrope-OFL.txt) documented below, site Inter and existing Lucide icons. The physical model and its generated textures are recreated locally at runtime on supported hardware. The software fallback replays rendered frames and blends into the selected fault still.

## Television repair detail page (2026-12-17)

The three images in `public/tv/` are original AI-generated illustrations created with the built-in Codex image generator for this page. The PNG outputs were compressed to 1672 × 941 WebP with Sharp. No third-party photography, commercial model or brand artwork was imported. The images are illustrative and make no claim about Limra's premises, staff, equipment or the layout of a particular television.

| File | Bytes | Use |
| --- | ---: | --- |
| `picture.webp` | 216,892 | Front-facing television, glass and blue wave artwork. Reused for the symptom previews and closing crop. |
| `inside.webp` | 278,094 | Conceptual chassis shared by all four component views. Unsuitable as a service diagram. |
| `probe.webp` | 68,786 | Macro illustration of a gloved hand and test probe. |

[Manrope Latin variable](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2) is served locally as `public/tv/manrope-latin.woff2` (24,532 bytes). Copyright 2018 The Manrope Project Authors. The [SIL Open Font License 1.1](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) is [bundled with the font](public/tv/Manrope-OFL.txt). The font family is scoped to the TV page.

## Gate 4 procedural renders (2026-12-15)

AI image generation was tested first and is unavailable in this environment:
three probes failed (`opencode/seedream-5.5` and `opencode/grok-imagine-image-2.0`
returned "Invalid credential"; `openrouter/black-forest-labs/flux-3-1-image`
returned "Insufficient credits"). No placeholder is presented as a photograph.

Instead, the seven product visuals and detail crops are original procedural
studio renders produced in-browser with Three.js from project-authored
geometry (`art/art-render.html`, editable sources in `art/products-raw/`),
following the DESIGN.md shot recipe: front three-quarter view, yaw −16°,
camera 7° above centre, ~65mm-equivalent lens, RoomEnvironment studio
reflections at 0.65 intensity, soft elliptical contact shadow, transparent
background for compositing on the porcelain bench. Processed with sharp
(`art/process-products.mjs`) to:

| File | Size | Subject |
|---|---|---|
| `public/products/{id}.webp` | 1800×1200, 13–26 KB | Seven appliances, unbranded |
| `public/products/{id}-detail.webp` | 1200×900, 6–47 KB | Detail crops (TV lower corner, fridge gasket edge, microwave mesh/dial, washer drum, AC louvres from below, projector lens, speaker cone) |
| `public/film/closed.webp` | 1200×1200 | Assembled TV, dark screen — WebGL/reduced-motion poster fallback |
| `public/products/laptop.webp` + `laptop-detail.webp` | 1800×1200 / 1200×900 | Silver laptop (added for the eighth category, 2026-12-15 homepage redesign; same harness recipe, interim visual) |

| `public/images/services-hero.webp` | 1600×900, 75 KB | User-supplied premium composite for the Services hero (SUPERSEDED by the transparent asset below; retained on disk) |
| `public/products/services-hero.webp` | 1600×934, 180 KB, alpha | User-supplied transparent appliance composite for the Services hero (source `art/services-hero.png`, genuine alpha verified; rights remain with the supplier) |

The hero film's restored screen artwork is painted procedurally on a canvas
texture in `src/lib/tvScene.ts` (sun over cobalt sea), as IMPLEMENTATION.md
permits ("painted or rendered procedurally"). No external media, no logos,
no third-party rights are involved in the Gate 4 assets.

## Legacy photographs (retained files, mostly superseded)

All photographs are stored locally under `public/images/`. The site never
hotlinks external image URLs. Every file below was downloaded, then visually
inspected to confirm its subject before use. As of Gate 4 these are no longer
used by the selector or service templates; `tv.jpg` still appears only on the
About page pending Gate 5.

## Unsplash photographs (Unsplash License)

Licence: https://unsplash.com/license — free for commercial use, no
attribution required. Credited here voluntarily for transparency.
CDN source pattern: `https://images.unsplash.com/<photo-id>?q=80&w=1800&auto=format&fit=crop`

| Local file | Subject (visually verified) | Unsplash photo ID |
|---|---|---|
| `tv.jpg` | Television with streaming apps in a dark living room | `photo-1593359677879-a4bb92f829d1` |
| `refrigerator.jpg` | Open French-door refrigerator glowing in a dark kitchen | `photo-1536353284924-9220c464e262` |
| `microwave.jpg` | White microwave oven, close-up (small brand badge visible) | `photo-1585659722983-3a675dabf23d` |
| `washing-machine.jpg` | White front-load washing machine in a laundry room | `photo-1626806787461-102c1bfaaea1` |
| `projector.jpg` | Projector casting light through haze | `photo-1478720568477-152d9b164e26` |
| `home-theatre.jpg` | Bookshelf loudspeaker close-up | `photo-1545454675-3531b543be5d` |
| `cinema.jpg` | Empty cinema auditorium, red seats | `photo-1489599849927-2ee91cede3ba` |
| `kitchen.jpg` | Bright modern kitchen with built-in microwave | `photo-1556911220-bff31c812dba` |

## Wikimedia Commons photograph (CC BY-SA 4.0)

| Local file | Subject (visually verified) | Source |
|---|---|---|
| `air-conditioner.jpg` | Wall-mounted air conditioner, front view | https://commons.wikimedia.org/wiki/File:Air_conditioner_units_2023_-_Freidrich_interior.jpg |

Licence: CC BY-SA 4.0 — Infrogmation of New Orleans, via Wikimedia Commons.
Attribution is shown in the site footer (`siteConfig.airConditionerPhotoCredit`).

## Rejected candidates (inspected, not used)

Wrong-subject or off-brand downloads were discarded after visual inspection,
including a Samsung TV UI close-up, a retail display fridge, a toaster oven,
headphone and remote-with-logo shots, and rusty/dated air-conditioner photos.
This inventory describes the earlier homepage. The Daylight studio benchmark uses the illustrated assets documented above.
