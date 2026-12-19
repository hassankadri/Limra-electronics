# Porcelain · Limra Home design and implementation plan

The product comes first. A full-width product panorama keeps the three silhouettes legible. A typographic opening would push the hardware below the fold. A looping film would dictate the pace. Use one grounded portrait followed by an interactive shot with native scroll.

## Render study

Playwright opened [AirPods Pro](https://www.apple.com/airpods-pro/) at 1440 × 900 and 390 × 844. See `qa/porcelain-2026-12-17/apple*.png` and `detail7.4.png` through `detail9.5.png`. Desktop used a full-bleed moving subject, a 64/68 headline at weight 600, 56/60 chapter headings and 17/25 explanatory text. It aligned the headline low on the left and centred it under a closer crop on phones. A 52px desktop local bar kept the action in reach. A 900px sticky frame turned the earpiece from exterior to internals, with short passages changing sides. Some running UI animations measured 320 ms linear. The product positions tracked scroll, so no fixed timeline or inferred proprietary easing is assumed. The reference uses much more running length than a repair enquiry needs. No Apple media, brand elements or implementation are used.

## Art direction

White floor and backdrop throughout, ink #17191D, supporting grey #565D66, blue #0066CC. Use the project's OFL Manrope with 700–800 display weight and measured negative tracking. Centre the opening above a single calm line of supporting text. Use a slim fixed navigation strip, a custom continuous pulse mark, blue primary action and chevron links. Let product shape, brushed silver and blue screen landscapes carry the colour. Allow generous margins on desktop, a dedicated taller photograph on phones and visible focus on all actions.

## Scroll storyboard and order

1. Home page and scoped navigation. Prototype the opening with an unbranded group still. Inspect in Playwright at 1440 and 390 before adding chapters. Verify crop, immediate booking, direct Contact link and scale against the rendered references.
2. One white sticky stage. The television turns, separates along its depth axis, lights up and closes. Short copy changes with restoration. Hand over to a slim laptop on the same visual axis. Its real hinge opens and the camera moves around it. Sample absolute progress, use short eased masks for text and avoid per-frame React updates. Keep scrolling reversible. Static restored poses in normal document flow for reduced motion and devices without usable WebGL.
3. Release into an airy, borderless service gallery. Each product goes directly to the service-specific preview. Add a low-key invitation for other electrical work and a personal closing. Direct contact depends on verified details. Never send or persist preview enquiries.
4. Check both directions, the masks, context failure, touch, focus, mobile navigation, booking query, assets and timing. Record production walkthroughs, compare screenshots and run build, type and lint checks. Stop at Home for approval. Preserve previous scenes and all other pages.
