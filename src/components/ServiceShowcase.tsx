"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useMotionValue } from "motion/react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { services } from "@/data/services";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

const TRACK_DURATION = 0.44;
const TRACK_EASE: [number, number, number, number] = [0.22, 0.75, 0.18, 1];

export default function ServiceShowcase({
  heading = "What needs fixing?",
  headingVisible = true,
}: {
  heading?: string;
  headingVisible?: boolean;
}) {
  const reduceMotion = useMountedReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [underline, setUnderline] = useState<{ left: number; width: number } | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const railRef = useRef<HTMLDivElement>(null);
  const trackOffset = useMotionValue(0);
  const trackAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    base: number;
    locked: boolean;
    samples: { x: number; t: number }[];
  } | null>(null);

  const slideWidth = useCallback(() => itemRefs.current[0]?.getBoundingClientRect().width ?? 0, []);
  const baseFor = useCallback((index: number) => -index * slideWidth(), [slideWidth]);

  const animateTo = useCallback(
    (index: number, instant = false) => {
      const target = baseFor(index);
      trackAnimation.current?.stop();
      if (instant || reduceMotion) {
        trackOffset.set(target);
        return;
      }
      trackAnimation.current = animate(trackOffset, target, {
        duration: TRACK_DURATION,
        ease: TRACK_EASE,
      });
    },
    [baseFor, reduceMotion, trackOffset],
  );

  // Initial placement + resize recalculation without animation.
  useLayoutEffect(() => {
    animateTo(activeIndex, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onResize = () => animateTo(activeIndex, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, animateTo]);

  // Slide + underline + tab rail position + announcement on selection change.
  useEffect(() => {
    animateTo(activeIndex);
    const tab = tabRefs.current[activeIndex];
    const rail = railRef.current;
    if (tab && rail) {
      setUnderline({ left: tab.offsetLeft, width: tab.offsetWidth });
      const targetLeft = Math.max(
        0,
        tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2,
      );
      rail.scrollTo({ left: targetLeft, behavior: reduceMotion ? "auto" : "smooth" });
    }
    setAnnouncement(`${services[activeIndex].name}, ${activeIndex + 1} of ${services.length}`);
  }, [activeIndex, animateTo, reduceMotion]);

  // If focus was inside a panel that just went inert, move it to the incoming tab.
  useEffect(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active.closest('[role="tabpanel"]')) {
      tabRefs.current[activeIndex]?.focus({ preventScroll: true });
    }
  }, [activeIndex]);

  const goTo = useCallback((index: number) => {
    setActiveIndex(Math.max(0, Math.min(services.length - 1, index)));
  }, []);

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          goTo(index - 1);
          tabRefs.current[Math.max(0, index - 1)]?.focus({ preventScroll: true });
          break;
        case "ArrowRight":
          event.preventDefault();
          goTo(index + 1);
          tabRefs.current[Math.min(services.length - 1, index + 1)]?.focus({ preventScroll: true });
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          tabRefs.current[0]?.focus({ preventScroll: true });
          break;
        case "End":
          event.preventDefault();
          goTo(services.length - 1);
          tabRefs.current[services.length - 1]?.focus({ preventScroll: true });
          break;
      }
    },
    [goTo],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      base: baseFor(activeIndex),
      locked: false,
      samples: [{ x: event.clientX, t: performance.now() }],
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.locked) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > 1.3 * Math.abs(dy)) {
        drag.locked = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        trackAnimation.current?.stop();
      } else {
        return;
      }
    }
    drag.samples.push({ x: event.clientX, t: performance.now() });
    if (drag.samples.length > 12) drag.samples.shift();
    const w = slideWidth();
    const min = -(services.length - 1) * w;
    let next = drag.base + dx;
    if (next > 0) next = next * 0.2;
    if (next < min) next = min + (next - min) * 0.2;
    trackOffset.set(next);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!drag.locked) return;
    const dx = event.clientX - drag.startX;
    const w = slideWidth() || 1;
    const now = performance.now();
    const recent = drag.samples.filter((s) => now - s.t <= 80);
    const first = recent[0];
    const velocity = first ? Math.abs(event.clientX - first.x) / Math.max(1, now - first.t) : 0;
    const shouldAdvance = Math.abs(dx) >= 0.18 * w || (velocity >= 0.45 && Math.abs(dx) >= 16);
    let next = activeIndex;
    if (shouldAdvance && dx < 0) next = Math.min(services.length - 1, activeIndex + 1);
    if (shouldAdvance && dx > 0) next = Math.max(0, activeIndex - 1);
    setActiveIndex(next);
    // animateTo effect runs on index change; snap-back when unchanged:
    if (next === activeIndex) animateTo(activeIndex);
  };

  return (
    <section id="appliances" data-tone="light" className="scroll-mt-24 bg-surface py-24 md:py-32" aria-labelledby="selector-heading">
      <div className="mx-auto w-full px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
        <h2
          id="selector-heading"
          tabIndex={-1}
          className={
            headingVisible
              ? "mb-8 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.032em] text-primary md:text-[3rem]"
              : "sr-only"
          }
        >
          {heading}
        </h2>

        {/* Tab rail with moving 2px blue baseline */}
        <div className="mb-10">
          <div ref={railRef} role="tablist" aria-label="Appliances" className="relative flex gap-7 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((svc, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={svc.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${svc.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${svc.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => goTo(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex min-h-[48px] shrink-0 items-center whitespace-nowrap text-base font-medium leading-[1.25] transition-colors duration-200 ${
                    isActive ? "text-accent" : "text-primary hover:text-secondary"
                  }`}
                >
                  {svc.tab}
                </button>
              );
            })}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-line" aria-hidden="true" />
            {underline ? (
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] bg-accent transition-[transform,width] duration-[240ms] ease-out"
                style={{ width: underline.width, transform: `translateX(${underline.left}px)` }}
              />
            ) : null}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>

        {/* Clipped rail: each slide 92% of the rail, 8% glimpse of the next */}
        <div
          className="relative overflow-hidden"
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <motion.ul className="flex w-full" style={{ x: trackOffset }}>
            {services.map((svc, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={svc.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  id={`panel-${svc.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${svc.id}`}
                  tabIndex={-1}
                  inert={!isActive}
                  aria-hidden={!isActive}
                  className="shrink-0 grow-0 basis-[92%]"
                >
                  <div className="grid items-center gap-10 pr-4 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-8">
                      <div className="relative aspect-[3/2] overflow-hidden rounded-md border border-line bg-neutral">
                        {brokenImages[svc.id] ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-neutral text-secondary">
                            <svc.icon className="h-16 w-16" strokeWidth={1.25} aria-hidden="true" />
                            <p className="text-base font-medium text-primary">{svc.name}</p>
                            <p className="text-sm text-secondary">Product image unavailable</p>
                          </div>
                        ) : (
                          <Image
                            src={svc.image}
                            alt=""
                            width={1800}
                            height={1200}
                            sizes="(max-width: 1023px) 92vw, 640px"
                            priority={index === 0}
                            onError={() => setBrokenImages((prev) => ({ ...prev, [svc.id]: true }))}
                            className="h-full w-full object-cover transition-transform duration-[440ms] ease-[cubic-bezier(0.22,0.75,0.18,1)]"
                            style={{ transform: isActive ? "scale(1)" : "scale(0.94)" }}
                            draggable={false}
                          />
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-4" key={isActive ? `active-${svc.id}` : svc.id}>
                      <p className="font-mono text-[0.8125rem] leading-[1.4] text-secondary">
                        {svc.index} / {String(services.length).padStart(2, "0")}
                      </p>
                      <h3 className="mt-4 text-[clamp(1.5rem,2.3vw,2rem)] font-medium leading-[1.18] tracking-[-0.022em] text-primary">
                        {svc.name}
                      </h3>
                      <p className="mt-4 max-w-[42ch] text-[1.0625rem] leading-[1.6] text-secondary">{svc.short}</p>
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                          href={`/book-a-repair?service=${svc.id}`}
                          className="inline-flex min-h-[52px] items-center rounded-md bg-accent px-6 text-base font-medium leading-[1.25] text-white hover:bg-hover focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                        >
                          Book a repair
                        </a>
                        <a
                          href={`/services/${svc.id}`}
                          className="inline-flex min-h-[48px] items-center text-base font-medium leading-[1.25] text-accent underline underline-offset-4 hover:decoration-2 focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                        >
                          View service
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Single control pair for the whole rail */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous appliance"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-outline text-outline transition-colors duration-200 hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-50"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === services.length - 1}
            aria-label="Next appliance"
            className="flex h-12 w-12 items-center justify-center rounded-md border border-outline text-outline transition-colors duration-200 hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-50"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <p className="ml-3 font-mono text-[0.8125rem] text-secondary" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
