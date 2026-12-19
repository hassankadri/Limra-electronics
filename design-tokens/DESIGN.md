---
version: alpha
name: Limra Electronics Design System
description: Midnight-to-porcelain editorial system for premium appliance repair. Dark cinematic chapters resolve into calm porcelain service surfaces; royal blue is the single power signal.
colors:
  primary: "#0B1D33"
  secondary: "#42526B"
  accent: "#2456E6"
  neutral: "#F7F5F0"
  surface: "#FFFFFF"
  muted: "#E8EBEF"
  line: "#D9DEE6"
typography:
  display:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: 4.5rem
    fontWeight: 600
    lineHeight: 1.02
  h1:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: 2.75rem
    fontWeight: 600
    lineHeight: 1.08
  body:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  serif:
    fontFamily: "'Instrument Serif', Georgia, serif"
    fontSize: 1.15em
    fontWeight: 400
    lineHeight: 1.1
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 10px
  lg: 20px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
---

## Overview

Concept: restoring technology to life. The page behaves like a power-on sequence — midnight navy cinematic chapters (hero, scroll showcase) give way to porcelain service surfaces (services, process, booking). Royal blue is reserved for action and focus: it is the signal that a machine is back on.

Typography carries the editorial voice: tight Inter grotesque headlines with a single Instrument Serif italic word per headline as the human accent, and JetBrains Mono micro-labels that read like service plates and spec sheets. Layouts are asymmetric and spacious; imagery is real appliance photography, heavily cropped and masked, never decorative stock filler.

Anti-patterns (rejected): purple/blue gradient washes, rounded-everything card grids, glassmorphism on content surfaces, fabricated statistics/reviews/brands, emoji icons, glow effects. Depth comes from masking, scale, and scroll-linked movement — not shadows or blur.

## Colors

- **Primary (#0B1D33):** Midnight navy for cinematic surfaces, headlines on porcelain, and footer.
- **Secondary (#42526B):** Slate body-support text; AA on porcelain and white.
- **Accent (#2456E6):** Royal blue for calls to action, focus rings, progress hairlines, and the power indicator. White on accent passes AA for normal text.
- **Neutral (#F7F5F0):** Warm porcelain page ground for light chapters.
- **Surface (#FFFFFF):** Cards, form fields, and raised panels on porcelain.
- **Muted (#E8EBEF):** Soft grey fills, skeleton and hover washes.
- **Line (#D9DEE6):** Hairline borders and dividers on light surfaces; on navy use white at low opacity.

Dark chapters invert type to porcelain; secondary text on navy is a light slate (#A9BAD2) to hold AA. Color is never the only carrier of state.

## Typography

- **Display/Headlines:** Inter 600, tight leading (1.02–1.08), slight negative tracking. One serif-italic accent word per headline maximum.
- **Body:** Inter 400 at 17px/1.65 for comfortable reading at all ages; measure capped near 62ch.
- **Serif accent:** Instrument Serif italic for emotional words ("life", "restored"). Never for body copy or UI labels.
- **Mono labels:** JetBrains Mono uppercase micro-labels with wide tracking for section eyebrows, indexes (01–07), and technical notes.

Hierarchy: one h1 (hero), h2 per section, h3 for steps/items. No skipped levels.

## Layout

12-column editorial grid on a 1440px shell with generous gutters; mobile-first stacking below 768px. Density is spacious: section padding steps 96px (mobile) → 160px (desktop). Asymmetry is structural — offset imagery, overlapping captions, and alternating alignments — while reading order in the DOM stays strictly logical.

Canonical section order: navigation, cinematic hero, scroll showcase, interactive services, three-step process, why Limra, FAQ, booking preview, footer, sticky mobile booking bar. Brands, statistics, and testimonials render only from confirmed data in the central site config; absent data hides the block entirely.

Imagery: local, licensed photography only (see ASSETS.md). Photos are masked (arch, inset clip, full-bleed) and scroll-scrubbed for scale/position; no parallax that blocks reading. All expensive motion degrades to static final states under `prefers-reduced-motion` and on small screens.

## Motion

Motion (the `motion` package) is the single animation system; no GSAP or Three.js on this homepage — layered 2.5D photography gives more realism per kilobyte than modeled 3D without assets. Scroll-linked transforms use `useScroll`/`useTransform` on transform and opacity only. Entrance motion is restrained (rise + mask reveal, 150–300ms micro-interactions; showcase scrub follows scroll without hijacking it). Every scroll-scrubbed sequence renders its final readable state when reduced motion is preferred, and pauses offscreen.
