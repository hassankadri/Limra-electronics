# Component and animation inventory

## Porcelain Home

The root route renders the responsive portrait, independent specialist introduction, contact actions and eight real service query links. `src/components/porcelain/HomeNav.tsx` supplies the compact navigation, native dialog and footer for Home only. The gallery and links work without the 3D layer. `Restoration.tsx` loads the two existing models when the stage approaches, observes size changes, samples progress on scroll frames and releases resources on unmount or context loss. Styling is scoped to `home.module.css`. See the [storyboard](docs/superpowers/plans/2026-12-17-porcelain.md).

## Rejected Daylight studio Home (archived)

`src/app/page.tsx` is a server page. It passes only the eight IDs, display names and numbers from the service inventory to `src/components/studio/RepairIndex.tsx`. Each option is a real link to the existing service query. Pointer entry and keyboard focus update the crop. Compact screens expose all eight thumbnails. `StudioNav` uses a native modal menu. `StudioBrand` owns the signature, shared booking action and closing navigation. The existing header and footer select these variants on the root path only. See [Daylight studio](STUDIO.md) for the visual system.

## Previous implementation

All components are original implementations in this repository. Premium
library patterns (cursor-following previews, masked headline reveals,
scroll-linked scrubs) were researched and rebuilt in one consistent design
system rather than vendored — no React Bits / Aceternity UI / Magic UI /
shadcn source code is included, which keeps licensing clean. shadcn MCP was
unavailable (Node 24 incompatibility, see TOOLKIT.md).

## Components

| Component | File | Purpose |
|---|---|---|
| Providers | `src/components/Providers.tsx` | MotionConfig with `reducedMotion="user"` for the whole tree |
| SiteNav | `src/components/SiteNav.tsx` | Transparent-to-glass fixed navigation; mobile menu with Escape-to-close, `aria-expanded`/`aria-controls` |
| Hero | `src/components/Hero.tsx` | Cinematic split hero: word-mask headline reveal, parallax arch photograph, glass service chips, dual CTA |
| ScrollShowcase | `src/components/ScrollShowcase.tsx` | Sticky 340vh scroll-scrubbed chapter sequence (TV, fridge, washer, projector): overlapping crossfades, curtain clip reveal, slow zoom, progress hairline + counter. Stacked fallback on mobile and reduced motion |
| ServiceShowcase | `src/components/ServiceShowcase.tsx` | Interactive 7-service editorial list with viewport-clamped cursor-following image preview (desktop), inline thumbnails (tablet/reduced), and image cards (mobile). Row selection preselects the booking appliance via a `limra:select-service` event |
| ProcessSteps | `src/components/ProcessSteps.tsx` | Sticky three-step repair story: crossfading step imagery beside scroll-activated steps. Stacked fallback on mobile/reduced motion |
| WhyLimra | `src/components/WhyLimra.tsx` | Numbered editorial value blocks (no fabricated proof) with cinema photograph |
| Faq | `src/components/Faq.tsx` | Single-open accordion with `aria-expanded`/`aria-controls`, height animation, static variant under reduced motion |
| BookingPreview | `src/components/BookingPreview.tsx` | Validated preview form (inline errors, focus-to-first-error, live summary) ending in an explicit "nothing sent" state. Listens for service preselection |
| Footer | `src/components/Footer.tsx` | Brand, explore/repair links, config-gated contact block, required CC BY-SA photo credit |
| MobileBookingBar | `src/components/MobileBookingBar.tsx` | Sticky mobile booking CTA with safe-area padding; call button appears only if a phone is configured |
| Reveal | `src/components/Reveal.tsx` | Restrained while-in-view fade/rise wrapper; static under reduced motion |

## Hooks and data

| File | Purpose |
|---|---|
| `src/hooks/useMountedReducedMotion.ts` | Hydration-safe reduced-motion flag (`useSyncExternalStore`): false on server/first render, then the OS preference |
| `src/lib/site.ts` | Central business config; unconfirmed facts are `null` and hidden by the UI |
| `src/data/services.ts` | The seven repair categories with faults, imagery, and Lucide icons |

## Animation system

Motion (`motion/react`) only — no GSAP, no Three.js. Scroll-linked work uses
`useScroll`/`useTransform` on opacity, scale, y, and clip-path. Every
scrubbed or structural animation has a static stacked equivalent under
`prefers-reduced-motion` and on small screens. Easing is one curve
(`[0.22, 1, 0.36, 1]`) throughout.
