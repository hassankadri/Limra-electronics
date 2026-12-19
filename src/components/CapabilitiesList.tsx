"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { services } from "@/data/services";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

/**
 * Capabilities index with a cursor-following image preview (desktop):
 * the hovered appliance render trails the pointer with lerp + tilt,
 * crossfades between categories, and disappears outside the section.
 * Images preload on mount so previews never flash blank; the previous
 * image stays visible until the next one has loaded.
 * Touch devices never show it; reduced motion gets a static crossfade.
 */
const SHORT_DESCRIPTIONS: Record<string, string> = {
  tv: "Televisions that power on but show no picture.",
  laptop: "Laptops that stay dark, hot or unresponsive.",
  refrigerator: "Fridges and freezers that will not hold temperature.",
  microwave: "Microwaves that run but do not heat.",
  "washing-machine": "Washers that stop mid-cycle or will not spin.",
  "air-conditioner": "Split air conditioners that cannot cool the room.",
  projector: "Projectors with dim or interrupted pictures.",
  "home-theatre": "Home theatre systems with missing or uneven sound.",
};

export default function CapabilitiesList() {
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [finePointer, setFinePointer] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, rot: 0, scale: 0.92, lastX: 0 });
  const rafRef = useRef(0);
  const clearTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Preload every preview image up front so hover never shows a blank card.
  useEffect(() => {
    if (!finePointer) return;
    for (const svc of services) {
      const img = new window.Image();
      img.onload = () => setLoaded((prev) => new Set(prev).add(svc.id));
      img.src = svc.image;
    }
  }, [finePointer]);

  // Keep the previous image on screen until the active one has loaded.
  // (Updated from event handlers only — no state-setting effects.)
  const activeRef = useRef<number | null>(null);
  const markLoaded = (id: string, index: number) => {
    setLoaded((prev) => new Set(prev).add(id));
    if (activeRef.current === index) setShown(index);
  };

  useEffect(() => {
    if (active === null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      return;
    }
    const tick = () => {
      const el = previewRef.current;
      if (!el) return;
      const p = pos.current;
      if (reduceMotion) {
        p.x = p.tx;
        p.y = p.ty;
        p.rot = 0;
        p.scale = 1;
      } else {
        const vx = p.tx - p.x;
        p.x += vx * 0.16;
        p.y += (p.ty - p.y) * 0.16;
        const velocity = p.x - p.lastX;
        p.lastX = p.x;
        p.rot += (Math.max(-8, Math.min(8, velocity * 0.35)) - p.rot) * 0.12;
        p.scale += (1 - p.scale) * 0.14;
      }
      const cx = Math.max(210, Math.min(window.innerWidth - 210, p.x));
      const cy = Math.max(310, Math.min(window.innerHeight - 30, p.y));
      el.style.transform = `translate(-50%, -115%) translate(${cx}px, ${cy}px) rotate(${p.rot}deg) scale(${p.scale})`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [active, reduceMotion]);

  const showAt = (clientX: number, clientY: number) => {
    if (pos.current.x === 0 && pos.current.y === 0) {
      pos.current.x = clientX;
      pos.current.y = clientY;
      pos.current.lastX = clientX;
    }
    pos.current.tx = clientX;
    pos.current.ty = clientY;
  };

  const enterRow = (index: number) => (e: React.SyntheticEvent<HTMLElement>) => {
    window.clearTimeout(clearTimer.current);
    activeRef.current = index;
    setActive(index);
    if (loaded.has(services[index].id) || shown === null) setShown(index);
    const rect = e.currentTarget.getBoundingClientRect();
    showAt(rect.right - 190, rect.top + rect.height / 2);
  };

  const scheduleClear = () => {
    window.clearTimeout(clearTimer.current);
    clearTimer.current = window.setTimeout(() => {
      activeRef.current = null;
      setActive(null);
    }, 160);
  };

  const onRowPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    showAt(e.clientX, e.clientY);
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      data-tone="light"
      data-ground="#F7F5F0"
      className="scroll-mt-20 bg-neutral py-24 md:py-32"
      aria-labelledby="capabilities-heading"
      onMouseLeave={() => {
        activeRef.current = null;
        setActive(null);
      }}
    >
      <div className="mx-auto w-full px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="capabilities-heading"
            tabIndex={-1}
            className="text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary md:text-5xl lg:col-span-7"
          >
            One bench, eight kinds of repair.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-secondary lg:col-span-5 lg:justify-self-end">
            From the fridge in your kitchen to the projector in your living room. Each category has its own
            page, with common faults and what to include when you book.
          </p>
        </div>

        <ul className="mt-14">
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <li key={svc.id} className="border-t border-line last:border-b">
                <div
                  onMouseEnter={finePointer ? enterRow(index) : undefined}
                  onMouseLeave={scheduleClear}
                  onPointerMove={finePointer ? onRowPointerMove : undefined}
                  onFocus={enterRow(index)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) scheduleClear();
                  }}
                  className="group flex flex-wrap items-center gap-x-6 gap-y-2 py-5 transition-colors duration-200 hover:bg-surface lg:flex-nowrap"
                >
                  <span className="flex shrink-0 items-center gap-3 lg:w-36">
                    <Icon
                      className="h-8 w-8 text-secondary transition-colors duration-200 group-hover:text-accent"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-sm text-secondary transition-colors duration-200 group-hover:text-accent">
                      {svc.index}
                    </span>
                  </span>

                  <a
                    href={`/services/${svc.id}`}
                    className="min-w-[220px] flex-1 rounded-sm focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
                  >
                    <span className="block text-2xl font-medium tracking-[-0.022em] text-primary transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent md:text-[1.75rem]">
                      {svc.name}
                    </span>
                    <span className="mt-1 block max-w-[52ch] text-base leading-snug text-secondary lg:line-clamp-1">
                      {SHORT_DESCRIPTIONS[svc.id] ?? svc.short}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-secondary lg:hidden">
                      {svc.faults.join(" · ")}
                    </span>
                  </a>

                  <span className="hidden w-[250px] shrink-0 text-base leading-snug text-secondary lg:block">
                    {svc.faults.join(" · ")}
                  </span>

                  <a
                    href={`/book-a-repair?service=${svc.id}`}
                    className="group/cta relative z-10 ml-auto inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-sm text-base font-medium text-accent underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-accent focus-visible:outline-[3px] focus-visible:outline-offset-[3px] lg:ml-0"
                  >
                    Book this repair
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Portal to body: main's `contain: paint` would otherwise become the
          containing block for this fixed element. */}
      {finePointer
        ? createPortal(
            <div
              ref={previewRef}
              aria-hidden="true"
              className={`pointer-events-none fixed left-0 top-0 z-40 h-[260px] w-[400px] overflow-hidden rounded-md border border-line bg-neutral shadow-[0_24px_48px_rgba(11,29,51,0.25)] transition-opacity ${
                reduceMotion ? "duration-150" : "duration-200"
              } ${active === null ? "opacity-0" : "opacity-100"}`}
              style={{ willChange: "transform" }}
            >
              {services.map((service, index) => (
                <Image
                  key={service.id}
                  src={service.image}
                  alt=""
                  width={640}
                  height={420}
                  sizes="400px"
                  onLoad={() => markLoaded(service.id, index)}
                  className={`absolute inset-0 h-full w-full object-contain p-1 transition-opacity duration-300 ${
                    shown === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
