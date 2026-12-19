"use client";

import { useEffect, useRef } from "react";
import s from "./faq.module.css";

export default function Conversation({ small = false }: { small?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let model: ReturnType<typeof import("./glass").createGlass> | undefined;
    let disposed = false, visible = false, loading = false, failed = false;
    let frame = 0, time = 0, last = 0, x = 0, y = 0, tx = 0, ty = 0;
    let reduced = motion.matches;
    const active = () => !disposed && !failed && visible && !reduced && !document.hidden;

    function draw(now: number) {
      frame = 0;
      if (!active() || !model) return;
      frame = requestAnimationFrame(draw);
      if (now - last < 31) return;
      const dt = Math.min(.05,(now - last) / 1000);
      last = now;
      time += dt;
      x += (tx - x) * dt * 7;
      y += (ty - y) * dt * 7;
      const scroll = small ? 0 : Math.min(1, Math.max(0, window.scrollY / canvas.clientHeight));
      model.draw(time,x,y,scroll);
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    }

    function resize() { model?.resize(canvas.clientWidth); }
    function fallback() {
      failed = true;
      delete canvas.dataset.ready;
      model?.dispose();
      model = undefined;
    }
    async function sync() {
      if (!active() || loading || frame) return;
      if (!model) {
        loading = true;
        try {
          const { createGlass } = await import("./glass");
          if (!active()) return;
          if (!canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })) {
            fallback();
            return;
          }
          model = createGlass(canvas, small);
          resize();
        } catch {
          fallback();
          return;
        } finally {
          loading = false;
        }
      }
      frame = requestAnimationFrame(draw);
    }
    function changeMotion(event: MediaQueryListEvent) {
      reduced = event.matches;
      if (reduced) {
        cancelAnimationFrame(frame);
        frame = 0;
        delete canvas.dataset.ready;
      } else sync();
    }
    function pointer(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      tx = (e.clientX - rect.left) / rect.width * 2 - 1;
      ty = (e.clientY - rect.top) / rect.height * 2 - 1;
    }
    function reset() { tx = ty = 0; }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const size = new ResizeObserver(resize);
    observer.observe(canvas);
    size.observe(canvas);
    motion.addEventListener("change", changeMotion);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", fallback);
    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      motion.removeEventListener("change", changeMotion);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", fallback);
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", reset);
      model?.dispose();
    };
  }, [small]);

  return <div className={small ? s.small : s.glass} aria-hidden="true">
    {!small && <div className={s.orbit} />}
    <canvas ref={ref} data-scene={small ? "dots" : "dialogue"} />
  </div>;
}
