"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import RouteLink from "@/components/RouteLink";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

/**
 * Transparent composite artwork in the right-hand column, grounded with a
 * CSS studio glow and contact shadow so it sits in the page rather than
 * on it. Scroll transform is
 * position-derived (translate + settle scale), so playback reverses
 * naturally; reduced motion renders it static.
 */
export default function ServicesHero() {
  const reduceMotion = useMountedReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  const update = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const progress = Math.max(
      -0.5,
      Math.min(0.5, (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight),
    );
    if (collageRef.current) {
      collageRef.current.style.transform = `translateY(${(-progress * 36).toFixed(1)}px) scale(${(1.09 + progress * 0.04).toFixed(3)})`;
    }
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      if (collageRef.current) collageRef.current.style.transform = "";
      return;
    }
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        update();
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion, update]);

  return (
    <section
      ref={sectionRef}
      data-tone="light"
      data-ground="#F7F5F0"
      className="relative flex flex-col overflow-hidden bg-neutral lg:min-h-svh lg:justify-center"
      aria-labelledby="services-title"
    >
      <div className="relative mx-auto grid w-full flex-1 items-center gap-10 px-5 pb-16 pt-32 md:px-8 lg:grid-cols-12 lg:gap-6 lg:px-[max(48px,calc((100vw_-_1320px)/2))] lg:pb-20 lg:pt-32">
        <div className="lg:col-span-5">
          <h1
            id="services-title"
            className="max-w-[14ch] text-balance text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-primary"
          >
            Repairs for everyday machines.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-secondary md:text-xl">
            We repair televisions, laptops and home appliances — from dark screens and warm fridges to
            washers that stop mid-cycle.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <RouteLink
              href="/book-a-repair"
              className="group inline-flex min-h-[52px] items-center rounded-md bg-accent px-6 text-base font-medium leading-[1.25] text-white transition-colors duration-200 hover:bg-hover active:translate-y-px focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
            >
              Book a repair
            </RouteLink>
            <a
              href="#catalogue"
              className="inline-flex min-h-[48px] items-center text-base font-medium text-accent underline underline-offset-4 hover:decoration-2 focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
            >
              Browse the catalogue
            </a>
          </div>
        </div>
        {/* Transparent composite artwork, grounded with CSS light/shadow */}
        <div
          ref={collageRef}
          className="relative h-[300px] will-change-transform sm:h-[380px] lg:col-span-7 lg:h-[68svh] lg:max-h-[640px]"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(36,86,230,0.10),transparent)]" />
          <div className="pointer-events-none absolute bottom-[3%] left-[10%] right-[8%] h-10 rounded-[100%] bg-primary/15 blur-2xl" />
          <Image
            src="/products/services-hero.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 55vw"
            priority
            className="object-contain drop-shadow-[0_28px_36px_rgba(11,29,51,0.18)]"
          />
        </div>
      </div>
    </section>
  );
}
