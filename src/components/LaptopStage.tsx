"use client";

import { useEffect, useRef } from "react";
import type { LaptopFault } from "@/data/laptopFaults";
import { createFilm, hasHardwareRenderer } from "@/lib/laptopFilm";
import styles from "./Laptop.module.css";

type Scene = ReturnType<typeof import("@/lib/laptopScene").createLaptop>;

export default function LaptopStage({ fault }: { fault: LaptopFault }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const redraw = useRef<(id: LaptopFault["id"]) => void>(() => { });

  useEffect(() => {
    const element = canvas.current;
    const track = element?.closest<HTMLElement>("[data-studio]");
    const start = track?.querySelector<HTMLElement>("[data-start]");
    const end = track?.querySelector<HTMLElement>("[data-end]");
    const explorer = track?.querySelector<HTMLElement>("#laptop-faults");
    if (!element || !track || !start || !end || !explorer) return;
    const motion = matchMedia("(prefers-reduced-motion:no-preference) and (min-height:600px)");
    let model: Scene | undefined;
    let frame = 0;
    let disposed = false;
    let pointer = 0;
    let lastProgress = -1;
    let lastWidth = 0;
    let lastSelection = "";
    let hardware: boolean | undefined;
    let loading = false;
    let selected: LaptopFault["id"] = "power";
    const stop = () => {
      track.removeAttribute("data-live");
      model?.dispose();
      model = undefined;
      lastProgress = -1;
    };
    const paint = () => {
      frame = 0;
      if (!model || !motion.matches) return;
      const bounds = track.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      // Measure the actual bookends so the last frame lands in the reserved
      // slot even when the symptom description wraps or the viewport resizes.
      const from = start.getBoundingClientRect();
      const to = end.getBoundingClientRect();
      const distance = explorer.getBoundingClientRect().top - bounds.top;
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      const opening = Math.min(1, progress / .55);
      const docking = Math.max(0, (progress - .55) / .45);
      const ease = docking * docking * (3 - 2 * docking);
      const mid = Math.min(innerWidth * 1.01, innerHeight * 1.04);
      const initial = from.width + (mid - from.width) * opening;
      const width = initial + (to.width - initial) * ease;
      const y0 = from.top - bounds.top + from.height / 2;
      const y1 = to.top - bounds.top - distance + to.height / 2;
      const centre = y0 + (innerHeight * .53 - y0) * opening + (y1 - innerHeight * .53) * ease;
      const offset = Math.min(0, bounds.top + distance) - Math.min(0, bounds.bottom - element.parentElement!.clientHeight);
      const baseWidth = element.clientWidth;
      if (!baseWidth) return;
      if (progress !== lastProgress || lastSelection !== selected || baseWidth !== lastWidth) {
        model.resize(baseWidth);
        model.draw(progress, selected, pointer);
        lastProgress = progress;
        lastWidth = baseWidth;
        lastSelection = selected;
      }
      element.style.transform = `translate(-50%, -50%) translateY(${centre + offset}px) scale(${width / baseWidth})`;
      track.style.setProperty("--lift", String(Math.min(1, progress * 3)));
      track.style.setProperty("--question", String(Math.min(1, Math.max(0, (progress - .84) / .13))));
      track.style.setProperty("--arrival", -Math.max(0, bounds.top + distance) + "px");
      if (!track.dataset.live) {
        // Keep deep links and quick jumps in place if loading finishes late.
        track.toggleAttribute("data-compact", bounds.top < -from.height);
        track.dataset.live = hardware ? "webgl" : "film";
      }
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !hardware || !model || window.scrollY > innerHeight) return;
      pointer = event.clientX / innerWidth - .5;
      lastProgress = -1;
      schedule();
    }
    async function activate() {
      if (!motion.matches) return stop();
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (connection?.saveData) return;
      if (loading || model) return;
      loading = true;
      try {
        hardware ??= hasHardwareRenderer();
        if (hardware) {
          const wallpaper = new Image();
          wallpaper.src = "/laptop/aurora.webp";
          const [module] = await Promise.all([import("@/lib/laptopScene"), wallpaper.decode()]);
          if (disposed || !motion.matches) return;
          model = module.createLaptop(element!, wallpaper);
        } else {
          const film = await createFilm(element!);
          if (disposed || !motion.matches) return film.dispose();
          model = film;
        }
        schedule();
      } catch {
        stop();
      } finally {
        loading = false;
      }
    }
    const lost = (event: Event) => { event.preventDefault(); stop(); };
    redraw.current = id => { selected = id; schedule(); };
    const resize = new ResizeObserver(schedule);
    resize.observe(start);
    resize.observe(end);
    resize.observe(track);
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", activate);
    motion.addEventListener("change", activate);
    window.addEventListener("scroll", schedule, { passive: true });
    track.addEventListener("pointermove", move);
    // React development remounts effects. Start only the surviving instance.
    queueMicrotask(() => { if (!disposed) void activate(); });
    return () => {
      disposed = true;
      resize.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", activate);
      motion.removeEventListener("change", activate);
      window.removeEventListener("scroll", schedule);
      track.removeEventListener("pointermove", move);
      stop();
    };
  }, []);

  useEffect(() => redraw.current(fault.id), [fault]);
  return <div className={styles.track} aria-hidden="true"><div className={styles.pin}><canvas ref={canvas} /></div></div>;
}

