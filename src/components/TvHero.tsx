"use client";

import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import type { TvFault } from "@/data/tvFaults";
import RouteLink from "./RouteLink";
import TvSet from "./TvSet";
import styles from "./TvService.module.css";

function smooth(value: number) {
  const p = Math.max(0, Math.min(1, value));
  return p * p * (3 - 2 * p);
}

export default function TvHero({ name, booking, fault, children }: {
  name: string; booking: string; fault: TvFault; children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = track.current;
    const from = start.current;
    const to = root?.querySelector<HTMLElement>("[data-landing]");
    const explorer = root?.querySelector<HTMLElement>("#fault-explorer");
    if (!root || !from || !to || !explorer) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 600px)");
    const fine = matchMedia("(pointer: fine)");
    let frame = 0;
    let light = .5;
    let previousProgress = -1;
    const draw = () => {
      frame = 0;
      if (!motion.matches) {
        root.removeAttribute("data-moving");
        root.style.removeProperty("--sheen");
        previousProgress = -1;
        return;
      }
      const bounds = root.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top > innerHeight) return;
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const distance = explorer.getBoundingClientRect().top - bounds.top;
      const p = Math.min(1, Math.max(0, -bounds.top / distance));
      if (p === 1 && previousProgress === 1) return;
      previousProgress = p;
      // Move between measured centres while the document itself scrolls.
      // Only the end plates remain in normal flow for short/reduced layouts.
      const t = smooth(p);
      const delta = b.top + b.height / 2 - a.top - a.height / 2;
      const push = Math.sin(Math.PI * p) ** 2;
      const scale = 1 + (b.width / a.width - 1) * t + push * (a.width > innerWidth ? .055 : .29);
      // Ease back into document velocity as the screen meets the controls.
      const settle = Math.max(0, (p - .8) / .2);
      const cameraY = distance * p + (delta - distance) * t - distance * .085 * push
        + distance * (1 - p) * settle ** 2;
      const turn = -10 * push + (light - .5) * 3 * (1 - t);
      root.dataset.moving = String(p < 1);
      root.style.setProperty("--camera-y", cameraY + "px");
      root.style.setProperty("--question-y", (distance * (p - 1) * (1 - settle ** 2)) + "px");
      root.style.setProperty("--camera-scale", String(scale));
      root.style.setProperty("--turn", turn + "deg");
      root.style.setProperty("--sheen", (turn * -5.5 + (light - .5) * 55 * (1 - t)) + "%");
      root.style.setProperty("--fault", String(smooth((p - .38) / .38)));
      root.style.setProperty("--intro", String(smooth(1 - p * 3)));
      root.style.setProperty("--reveal", String(smooth((p - .76) / .21)));
      // Wait for the turning bezel to clear the symptom thumbnails.
      root.style.setProperty("--controls", String(smooth((p - .70) / .16)));
      root.toggleAttribute("data-controls-hidden", p <= .70);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (!motion.matches || !fine.matches || e.pointerType !== "mouse" || previousProgress === 1) return;
      light = e.clientX / innerWidth;
      schedule();
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(from);
    observer.observe(to);
    observer.observe(root);
    motion.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    root.addEventListener("pointermove", move);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      root.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className={styles.theatre} ref={track} data-tone="dark" data-ground="#030407">
      <section className={styles.hero} aria-labelledby="tv-title">
        <div className={styles.heroCopy}>
          <div className={styles.breadcrumb}>
            <RouteLink href="/services">Services</RouteLink>
            <ChevronRight size={15} aria-hidden="true" />
            {name}
          </div>
          <h1 id="tv-title">Bring back the <span>picture.</span></h1>
          <div className={styles.actions}>
            <RouteLink href={booking} className={styles.action}>Book a repair <ArrowUpRight aria-hidden="true" /></RouteLink>
            <a className={styles.secondary} href="#fault-explorer">Explore faults <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.takeoff} ref={start}>
          <div className={styles.camera}><TvSet hero fault={fault} /></div>
        </div>
      </section>
      {children}
    </div>
  );
}
