"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { samplePose } from "@/lib/tvPose";

export interface TVStageHandle {
  draw: (percent: number) => void;
}

type SceneModule = typeof import("@/lib/tvScene");

const TVStage = forwardRef<TVStageHandle, { className?: string }>(function TVStage({ className }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneModule | null>(null);
  const lastPercentRef = useRef(0);
  const [failed, setFailed] = useState(false);

  useImperativeHandle(ref, () => ({
    draw(percent: number) {
      lastPercentRef.current = percent;
      sceneRef.current?.draw(samplePose(percent));
    },
  }));

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    const slot = slotRef.current;
    if (!canvas || !slot) return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        sceneRef.current?.resize(Math.round(width * dpr), Math.round(height * dpr));
        sceneRef.current?.draw(samplePose(lastPercentRef.current));
      }
    });
    ro.observe(slot);

    // Context loss: show the poster during the outage, then rebuild the
    // scene if the browser restores the context instead of giving up.
    const onLost = (event: Event) => {
      event.preventDefault();
      if (!cancelled) setFailed(true);
    };
    const onRestored = () => {
      if (cancelled) return;
      void (async () => {
        const mod = sceneRef.current;
        if (!mod) return;
        try {
          mod.dispose();
          await mod.init(canvas);
          if (cancelled) {
            mod.dispose();
            return;
          }
          const { width, height } = slot.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          mod.resize(Math.round(width * dpr), Math.round(height * dpr));
          mod.draw(samplePose(lastPercentRef.current));
          requestAnimationFrame(() => {
            if (!cancelled) mod.draw(samplePose(lastPercentRef.current));
          });
          setFailed(false);
        } catch {
          if (!cancelled) setFailed(true);
        }
      })();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    (async () => {
      try {
        const mod = await import("@/lib/tvScene");
        if (cancelled) {
          mod.dispose();
          return;
        }
        sceneRef.current = mod;
        await mod.init(canvas);
        if (cancelled) {
          mod.dispose();
          return;
        }
        const { width, height } = slot.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        mod.resize(Math.round(width * dpr), Math.round(height * dpr));
        mod.draw(samplePose(lastPercentRef.current));
        // Second draw on the next frame guarantees a presented frame even
        // when mount races a view transition or scroll restoration.
        requestAnimationFrame(() => {
          if (!cancelled) mod.draw(samplePose(lastPercentRef.current));
        });
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <div ref={slotRef} className={`relative h-full w-full ${className || ""}`}>
      {/* Canvas stays mounted across fallback swaps so context-restore
          re-initialisation always targets the live DOM node. */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 block h-full w-full ${failed ? "opacity-0" : ""}`}
        aria-hidden="true"
      />
      {failed ? (
        // Closed-set poster still if WebGL is unavailable (IMPLEMENTATION.md fallback ladder).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/film/closed.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      ) : null}
    </div>
  );
});

export default TVStage;
