"use client";

import { useEffect, useRef, useState } from "react";
import s from "./faq.module.css";

const stages = [
  ["Connect", "Tell me which appliance you have and what you’ve noticed. A photo or a short video can help."],
  ["Understand", "We’ll talk through the problem and work out how to arrange an inspection."],
  ["Decide", "I’ll explain the options, any parts needed and the estimated cost so you can decide."],
  ["Repair", "If you’d like to go ahead, we’ll agree on when and where to carry out the repair."],
];

export default function RepairStages() {
  const [stage, setStage] = useState(0);
  const section = useRef<HTMLElement>(null);
  const choose = useRef<(n: number) => void>(() => {});

  useEffect(() => {
    const root = section.current!;
    const canvas = root.querySelector("canvas")!;
    const heading = root.querySelector("#expect")!;
    const repair = root.querySelector("[data-step]")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let model: ReturnType<Awaited<ReturnType<typeof import("./repair").loadRepair>>> | undefined;
    let visible = false, failed = false, disposed = false, loading = false;
    let current = 0, target = 0, frame = 0, last = 0, selected = 0;
    let manual: { at: number; value: number } | undefined;

    function draw(now: number) {
      frame = 0;
      if (!visible || disposed || document.hidden) return;
      const elapsed = Math.min(64, now - last);
      last = now;
      const delta = target - current;
      current = reduced || Math.abs(delta) < .002 ? target : current + delta * (1 - Math.exp(-elapsed / 95));
      root.style.setProperty("--progress", String(current / 3));
      const next = manual ? Math.round(target) : Math.round(current);
      if (selected !== next) {
        selected = next;
        setStage(next);
      }
      if (model && !reduced && (delta !== 0 || !canvas.dataset.ready)) {
        model.draw(current);
        if (!canvas.dataset.ready) canvas.dataset.ready = "true";
      }
      if (current !== target) request();
    }
    function request() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function sample() {
      if (!visible) return;
      const headingTop = heading.getBoundingClientRect().top + scrollY;
      const repairTop = repair.getBoundingClientRect().top + scrollY;
      const start = repairTop - innerHeight * .58;
      const span = Math.max(240, headingTop - innerHeight * .07 - start);
      const progress = (scrollY - start) / span;
      target = Math.max(0, Math.min(3, progress * 3));
      // Remap the remaining distance in either direction from the picked
      // stage. A tiny scroll after a click must not snap to a different pose.
      if (manual) {
        const distance = scrollY - manual.at;
        const end = distance > 0 ? start + span : start;
        const remaining = Math.max(96, Math.abs(end - manual.at));
        const fraction = Math.min(1, Math.abs(distance) / remaining);
        target = manual.value + ((distance > 0 ? 3 : 0) - manual.value) * fraction;
        if (fraction === 1 && (progress <= 0 || progress >= 1)) manual = undefined;
      }
      request();
    }
    choose.current = value => {
      manual = { at: scrollY, value };
      target = value;
      last = performance.now();
      selected = value;
      setStage(value);
      request();
    };
    function resize() {
      model?.resize(canvas.clientWidth);
      delete canvas.dataset.ready;
      sample();
    }
    function fallback() {
      failed = true;
      delete canvas.dataset.ready;
      model?.dispose();
      model = undefined;
    }
    async function sync() {
      if (!visible) return;
      sample();
      if (reduced || model || loading || failed) return;
      loading = true;
      try {
        const create = await (await import("./repair")).loadRepair();
        if (disposed || reduced) return;
        if (!canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })) {
          fallback();
          return;
        }
        model = create(canvas);
        resize();
      } catch {
        fallback();
      } finally {
        loading = false;
      }
    }
    function changeMotion(event: MediaQueryListEvent) {
      reduced = event.matches;
      if (reduced) delete canvas.dataset.ready;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: "120px" });
    const size = new ResizeObserver(resize);
    observer.observe(root);
    size.observe(canvas);
    window.addEventListener("scroll", sample, { passive: true });
    motion.addEventListener("change", changeMotion);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", fallback);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      window.removeEventListener("scroll", sample);
      motion.removeEventListener("change", changeMotion);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", fallback);
      model?.dispose();
    };
  }, []);

  return (
    <section className={s.expect} ref={section} aria-labelledby="expect">
      <div className={s.context}>
        <h2 id="expect">What to expect.</h2>
        <div aria-live="polite" aria-atomic="true">
          {stages.map(([label, copy], i) => (
            <p key={label} aria-hidden={stage !== i}>{copy}</p>
          ))}
        </div>
      </div>
      <div className={s.repair} aria-hidden="true" data-step={stage}>
        <canvas data-scene="repair" />
      </div>
      <div className={s.rail} role="group" aria-label="Repair stages">
        {stages.map(([label], i) => (
          <button key={label} onClick={() => choose.current(i)} aria-current={stage === i ? "step" : undefined}>
            <span aria-hidden="true">0{i + 1}</span> {label}
          </button>
        ))}
      </div>
    </section>
  );
}
