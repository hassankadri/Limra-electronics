"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

/**
 * Interactive catalogue: large typographic entries on the right drive a
 * sticky product stage on the left (desktop). Activation derives from one
 * scroll handler (last entry to cross a 42% viewport trigger) plus
 * hover/focus; reduced motion swaps instantly with no emphasis dimming.
 */
export default function ServicesCatalogue() {
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState(0);
  const entryRefs = useRef<(HTMLElement | null)[]>([]);
  const stageInnerRef = useRef<HTMLDivElement>(null);

  const setEntryRef = useCallback((el: HTMLElement | null, i: number) => {
    entryRefs.current[i] = el;
  }, []);

  const update = useCallback(() => {
    if (window.innerWidth < 1024) return;
    const trigger = window.innerHeight * 0.42;
    let next = 0;
    entryRefs.current.forEach((el, i) => {
      if (!el) return;
      if (el.getBoundingClientRect().top <= trigger) next = i;
    });
    setActive((prev) => (prev === next ? prev : next));
    // Appliance-specific drift: direction alternates per entry so each
    // product arrives from its own side while scrolling.
    const stage = stageInnerRef.current;
    const activeEl = entryRefs.current[next];
    if (!reduceMotion && stage && activeEl) {
      const rect = activeEl.getBoundingClientRect();
      const local = Math.min(1, Math.max(0, (trigger - rect.top) / Math.max(1, rect.height)));
      const dir = next % 2 === 0 ? 1 : -1;
      stage.style.transform = `rotateY(${dir * (-5 + local * 10)}deg) translateX(${dir * (-18 + local * 36)}px) translateY(${(-12 + local * 24).toFixed(1)}px)`;
    }
  }, [reduceMotion]);

  useEffect(() => {
    // Keep selection in sync even when the stage itself must stay still.
    if (reduceMotion) stageInnerRef.current?.style.removeProperty("transform");
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion, update]);

  const activate = (index: number) => () => {
    setActive(index);
  };

  // Per-appliance framing scale (compensates each render's internal padding).
  const STAGE_SCALES = [1.52, 1.64, 1.44, 1.58, 1.48, 1.54, 1.46, 1.52];

  return (
    <section
      id="catalogue"
      data-tone="light"
      data-ground="#FFFFFF"
      className="scroll-mt-20 bg-surface py-20 md:py-28"
      aria-labelledby="catalogue-heading"
    >
      <div className="mx-auto w-full px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
        <h2 id="catalogue-heading" className="sr-only">
          Choose your appliance
        </h2>

        <div className="grid gap-14 lg:grid-cols-12 xl:gap-20">
          {/* Sticky product stage (desktop): borderless, perspective drift */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24">
              <div className="relative h-[72vh]" style={{ perspective: "1200px" }}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgba(36,86,230,0.07),transparent)]"
                />
                <div ref={stageInnerRef} className="pointer-events-none absolute inset-0 will-change-transform">
                  {services.map((svc, index) => (
                    <Image
                      key={svc.id}
                      src={svc.image}
                      alt=""
                      width={1200}
                      height={800}
                      sizes="45vw"
                      priority={index === 0}
                      aria-hidden={active !== index}
                      style={{ transform: `scale(${active === index ? STAGE_SCALES[index] : STAGE_SCALES[index] * 1.04})` }}
                      className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_28px_36px_rgba(11,29,51,0.16)] ${
                        reduceMotion ? "transition-none" : "transition-transform duration-500"
                      } ${active === index ? "opacity-100" : "opacity-0"}`}
                    />
                  ))}
                </div>
                <p className="absolute left-2 top-2 font-mono text-sm text-secondary" aria-hidden="true">
                  {services[active].index} / {String(services.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>

          {/* Entries */}
          <div className="lg:col-span-6">
            {services.map((svc, index) => (
              <article
                key={svc.id}
                ref={(el) => setEntryRef(el, index)}
                onMouseEnter={activate(index)}
                onFocus={activate(index)}
                className={`border-l-[3px] border-t border-line py-8 pl-5 transition-colors duration-300 first:border-t-0 sm:pl-6 lg:flex lg:min-h-[36vh] lg:flex-col lg:justify-center lg:py-6 ${
                  active === index ? "border-l-accent" : "border-l-transparent"
                }`}
              >
                <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-md border border-line bg-neutral lg:hidden">
                  <Image
                    src={svc.image}
                    alt={svc.imageAlt}
                    width={900}
                    height={600}
                    sizes="100vw"
                    className="h-full w-full scale-[1.18] object-contain p-4"
                  />
                </div>
                <p
                  className={`font-mono text-sm transition-colors duration-300 ${
                    active === index ? "text-accent" : "text-secondary"
                  }`}
                >
                  {svc.index} — {svc.tab}
                </p>
                <h3
                  className={`mt-3 text-balance text-3xl font-medium leading-[1.1] tracking-[-0.032em] transition-colors duration-300 md:text-4xl ${
                    active === index ? "text-accent" : "text-primary"
                  }`}
                >
                  {svc.name}
                </h3>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-secondary">{svc.short}</p>
                <p className="mt-5 max-w-[46ch] leading-relaxed text-secondary">{svc.faults.join("  ·  ")}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`/book-a-repair?service=${svc.id}`}
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent px-5 text-base font-medium text-white transition-colors duration-200 hover:bg-hover active:translate-y-px focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                  >
                    Book this repair
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={`/services/${svc.id}`}
                    className="group inline-flex min-h-[48px] items-center gap-2 text-base font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                  >
                    Explore service
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
