"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import TVStage, { type TVStageHandle } from "@/components/TVStage";
import RouteLink from "@/components/RouteLink";

const PASSAGES = [
  {
    id: "A",
    heading: "Electronics & appliance repair",
    lead: "Limra Electronics repairs TVs, laptops and home appliances. Choose yours and tell us what went wrong.",
    isH1: true,
  },
  {
    id: "B",
    heading: "The sound still works",
    lead: "That’s worth mentioning. It tells us the TV comes on, even though the screen stays dark.",
    isH1: false,
  },
  {
    id: "C",
    heading: "Behind the glass",
    lead: "On an LCD TV, a backlight shines through the screen. It’s one of the things to check when the picture disappears.",
    isH1: false,
  },
  {
    id: "D",
    heading: "The picture returns",
    lead: "That’s one possible repair. Your TV may need a different one.",
    isH1: false,
  },
] as const;

// MOTION.md §2: copy exchanges over 16-20%, 40-44% and 72-76%.
// Outgoing: opacity 1-t, y=-16t. Incoming: opacity t, y=16(1-t).
const WINDOWS: Record<string, { inStart?: number; inEnd?: number; outStart?: number; outEnd?: number }> = {
  A: { outStart: 16, outEnd: 20 },
  B: { inStart: 16, inEnd: 20, outStart: 40, outEnd: 44 },
  C: { inStart: 40, inEnd: 44, outStart: 72, outEnd: 76 },
  D: { inStart: 72, inEnd: 76 },
};

const ANNOTATIONS = [
  { id: "backlight", label: "Backlight array", inStart: 50, inEnd: 56, outStart: 72, outEnd: 78, className: "right-0 top-[54%]" },
  { id: "picture", label: "Picture restored", inStart: 84, inEnd: 90, outStart: 300, outEnd: 301, className: "right-0 bottom-[12%]" },
] as const;

function annotationOpacity(p: number, a: (typeof ANNOTATIONS)[number]): number {
  const fadeIn = Math.min(1, Math.max(0, (p - a.inStart) / (a.inEnd - a.inStart)));
  const fadeOut = Math.min(1, Math.max(0, (p - a.outStart) / (a.outEnd - a.outStart)));
  return fadeIn * (1 - fadeOut);
}

function passagePose(id: string, p: number): { opacity: number; ty: number } {
  const w = WINDOWS[id];
  if (w.inStart !== undefined && p < w.inStart) return { opacity: 0, ty: 16 };
  if (w.outEnd !== undefined && p >= w.outEnd) return { opacity: 0, ty: -16 };
  const smooth = (x: number) => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
  };
  if (w.inStart !== undefined && w.inEnd !== undefined && p >= w.inStart && p < w.inEnd) {
    const t = (p - w.inStart) / (w.inEnd - w.inStart);
    // Hard sequential exchange: incoming starts at the midpoint, after the
    // outgoing passage has fully exited — glyphs can never overlap.
    const tt = smooth((t - 0.5) / 0.35);
    return { opacity: tt, ty: 18 * (1 - tt) };
  }
  if (w.outStart !== undefined && w.outEnd !== undefined && p >= w.outStart && p < w.outEnd) {
    const t = (p - w.outStart) / (w.outEnd - w.outStart);
    const tt = smooth(t / 0.5);
    return { opacity: 1 - tt, ty: -14 * tt };
  }
  return { opacity: 1, ty: 0 };
}

export default function Hero() {
  // Reactive reduced-motion (Gate 4: preference changes after mount must
  // swap the pinned film for the static sequence in place).
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const [isStacked, setIsStacked] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tvStageRef = useRef<TVStageHandle>(null);
  const passageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const annotationRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const ruleFillRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const applyProgress = useCallback((p: number) => {
    tvStageRef.current?.draw(p);
    PASSAGES.forEach((passage, i) => {
      const el = passageRefs.current[i];
      if (!el) return;
      const { opacity, ty } = passagePose(passage.id, p);
      el.style.opacity = String(opacity);
      el.style.transform = `translateY(${ty}px)`;
      el.setAttribute("aria-hidden", opacity < 0.5 ? "true" : "false");
      el.style.pointerEvents = opacity < 0.5 ? "none" : "auto";
    });
    ANNOTATIONS.forEach((annotation, i) => {
      const el = annotationRefs.current[i];
      if (el) el.style.opacity = String(annotationOpacity(p, annotation));
    });
    if (scrollHintRef.current) {
      scrollHintRef.current.style.opacity = String(Math.max(0, 1 - Math.max(0, p - 2) / 8));
    }
    if (progressFillRef.current) progressFillRef.current.style.width = `${p}%`;
    if (ruleFillRef.current) ruleFillRef.current.style.width = `${p}%`;
  }, []);

  const updateFromScroll = useCallback(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const rect = track.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const range = Math.max(1, track.offsetHeight - stage.offsetHeight);
    const p = Math.min(100, Math.max(0, (-rect.top / range) * 100));
    applyProgress(p);
  }, [applyProgress]);

  useEffect(() => {
    if (reduceMotion) return;
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        updateFromScroll();
      });
    };
    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Back/Forward returns restore scroll around mount; recompute once the
    // browser has restored position so the first frames show the right pose.
    window.addEventListener("pageshow", onScroll);
    const restoreTimer = window.setTimeout(onScroll, 400);
    document.fonts?.ready.then(onScroll).catch(() => undefined);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pageshow", onScroll);
      window.clearTimeout(restoreTimer);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [reduceMotion, updateFromScroll]);

  const jumpToHeading = useCallback((headingId: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    const heading = document.getElementById(headingId);
    if (heading) {
      window.scrollTo({
        top: heading.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "instant",
      });
      heading.focus({ preventScroll: true });
    }
  }, []);
  const jumpToCapabilities = jumpToHeading("capabilities-heading");
  const jumpToChapters = jumpToHeading("chapters-heading");

  if (reduceMotion) {
    return (
      <section id="top" data-tone="dark" className="relative bg-primary text-white">
        <div className="mx-auto w-full px-5 pb-24 pt-24 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))] lg:pt-32">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <h1 className="text-balance text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-white">
                Electronics &amp; appliance repair
              </h1>
              <p className="mt-4 max-w-[42ch] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.5] tracking-[-0.008em] text-inverse">
                Limra Electronics repairs TVs, laptops and home appliances. Choose yours and tell us what went wrong.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#capabilities-heading"
                  onClick={jumpToCapabilities}
                  className="group inline-flex min-h-[52px] items-center rounded-md bg-accent px-6 text-base font-medium leading-[1.25] text-white transition-colors duration-200 hover:bg-hover focus-visible:outline-signal focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                >
                  Choose an appliance
                  <ArrowDown
                    className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <RouteLink
                  href="/book-a-repair"
                  className="inline-flex min-h-[48px] items-center text-base font-medium leading-[1.25] text-signal underline underline-offset-4 hover:decoration-2 focus-visible:outline-signal focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                >
                  Book a repair
                </RouteLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/film/closed.webp" alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            {PASSAGES.slice(1).map((passage) => (
              <article key={passage.id} className="lg:col-span-4">
                <h2 className="text-balance text-[clamp(1.875rem,3.5vw,3rem)] font-medium leading-[1.1] tracking-[-0.032em] text-white">
                  {passage.heading}
                </h2>
                <p className="mt-3 max-w-[34ch] leading-relaxed text-inverse">{passage.lead}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" data-tone="dark" data-ground="#0B1D33" className="relative bg-primary text-white">
      <div ref={trackRef} className="relative w-full" style={{ height: isStacked ? "320svh" : "400svh" }}>
        <div ref={stageRef} className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <div className="flex h-full flex-col px-5 pb-8 pt-20 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))] lg:pt-20">
            <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
              {/* Copy, columns 1-5 (desktop split) */}
              <div className="lg:col-span-5">
                <div className="grid">
                  {PASSAGES.map((passage, i) => (
                    <div
                      key={passage.id}
                      ref={(el) => {
                        passageRefs.current[i] = el;
                      }}
                      className="[grid-area:1/1]"
                      style={{ opacity: i === 0 ? 1 : 0 }}
                      aria-hidden={i !== 0}
                    >
                      {passage.isH1 ? (
                        <h1 className="text-balance text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-white">
                          {passage.heading}
                        </h1>
                      ) : (
                        <h2 className="text-balance text-[clamp(1.875rem,3.5vw,3rem)] font-medium leading-[1.1] tracking-[-0.032em] text-white">
                          {passage.heading}
                        </h2>
                      )}
                      <p
                        className={`mt-4 text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.5] tracking-[-0.008em] text-inverse ${
                          passage.id === "A" ? "max-w-[44ch]" : "max-w-[34ch]"
                        }`}
                      >
                        {passage.lead}
                      </p>
                    </div>
                  ))}
                </div>
                {/* Blue rule under copy, fills linearly with progress */}
                <div className="mt-6 h-[2px] w-24 bg-white/15" aria-hidden="true">
                  <div ref={ruleFillRef} className="h-full bg-accent" style={{ width: "0%" }} />
                </div>
                {/* Persistent actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#capabilities-heading"
                    onClick={jumpToCapabilities}
                    className="group inline-flex min-h-[52px] items-center rounded-md bg-accent px-6 text-base font-medium leading-[1.25] text-white transition-colors duration-200 hover:bg-hover active:translate-y-px focus-visible:outline-signal focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                  >
                    Choose an appliance
                    <ArrowDown
                      className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <RouteLink
                    href="/book-a-repair"
                    className="inline-flex min-h-[48px] items-center text-base font-medium leading-[1.25] text-signal underline underline-offset-4 hover:decoration-2 focus-visible:outline-signal focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                  >
                    Book a repair
                  </RouteLink>
                </div>
              </div>

              {/* Television, columns 6-12 */}
              <div className="lg:col-span-7">
                <div
                  className="relative mx-auto aspect-square w-full"
                  style={{
                    maxWidth: isStacked ? "min(86vw, 48svh, 540px)" : "min(100%, calc(100svh - 108px), 920px)",
                  }}
                >
                  {/* Soft studio light pool behind the set */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(145,181,255,0.14),transparent)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-[100%] bg-white/10 blur-2xl"
                  />
                  <TVStage ref={tvStageRef} />
                  {/* Technical annotations synchronized with the disassembly */}
                  {ANNOTATIONS.map((annotation, i) => (
                    <div
                      key={annotation.id}
                      ref={(el) => {
                        annotationRefs.current[i] = el;
                      }}
                      aria-hidden="true"
                      className={`pointer-events-none absolute z-20 hidden items-center gap-2 opacity-0 lg:flex ${annotation.className}`}
                    >
                      <span className="font-mono text-xs text-signal">{annotation.label}</span>
                      <span className="h-px w-7 bg-white/40" />
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Scroll hint under the set, clear of the stage track */}
          <div
            ref={scrollHintRef}
            aria-hidden="true"
            className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 lg:flex"
          >
            <span className="font-mono text-[11px] text-inverse">Scroll</span>
            <span className="relative block h-8 w-px overflow-hidden bg-white/20">
              <span className="scroll-dot absolute left-0 top-0 h-3 w-px bg-signal" />
            </span>
          </div>

          {/* Progress rule + skip, reserved 40px bottom row */}
          <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
            <div className="h-[2px] w-24 bg-white/15" aria-hidden="true">
              <div ref={progressFillRef} className="h-full bg-white" style={{ width: "0%" }} />
            </div>
            <div aria-hidden="true" className="hidden lg:block" />
            {/* Accessible alternative to the scroll indicator: skip the film */}
            <a
              href="#chapters-heading"
              onClick={jumpToChapters}
              className="sr-only focus:not-sr-only focus:inline-flex focus:min-h-[40px] focus:items-center focus:rounded-md focus:bg-accent focus:px-4 focus:text-sm focus:font-medium focus:text-white focus-visible:outline-signal focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
            >
              Skip animation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
