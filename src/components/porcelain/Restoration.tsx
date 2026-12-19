"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { samplePose } from "@/lib/tvPose";
import { hasHardwareRenderer } from "@/lib/laptopFilm";
import s from "./home.module.css";

const unit = (p: number) => Math.max(0, Math.min(1, p));
function ease(p: number) {
  const t = unit(p);
  return t * t * (3 - 2 * t);
}

async function texture(url: string) {
  const image = new window.Image();
  image.src = url;
  await image.decode();
  return image;
}

function mountFilm(track: HTMLElement, tv: HTMLCanvasElement, laptop: HTMLCanvasElement) {
  const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 580px)");
  const frame = track.firstElementChild as HTMLElement;
  let display: typeof import("@/lib/tvScene") | undefined;
  let notebook: ReturnType<typeof import("@/lib/laptopScene").createLaptop> | undefined;
  let alive = true;
  let ready = false;
  let raf = 0;
  let lastTV = -1;
  let lastLaptop = -1;

  function paint() {
    raf = 0;
    if (!alive || !media.matches || !notebook || !display || !ready) return;
    const rect = track.getBoundingClientRect();
    const h = frame.offsetHeight;
    if (rect.bottom < 0 || rect.top > innerHeight + 300) return;
    const p = unit(-rect.top / (rect.height - h));
    const turn = ease((p - .415) / .285);
    const a = unit((p + .045) / .46);
    const b = unit((p - .59) / .41);
    const overlap = .25 * Math.sin(turn * Math.PI);
    track.style.setProperty("--leave", (-turn * h * (1 - overlap)).toFixed(2) + "px");
    track.style.setProperty("--enter-shot", ((1 - turn) * h * (1 - overlap)).toFixed(2) + "px");
    track.style.setProperty("--first", (100 * ease((a - .13) / .33)).toFixed(2) + "%");
    track.style.setProperty("--second", (100 * ease((b - .06) / .6)).toFixed(2) + "%");
    if (lastTV !== a) {
      const pose = samplePose(a * 100);
      // The leading trim travels towards the lens. Pull back as the set opens.
      pose.scale *= 1.29 - .25 * pose.e;
      pose.root[1] += .036 * pose.e;
      pose.img = ease((a - .695) / .275);
      display.draw(pose);
      lastTV = a;
    }
    if (lastLaptop !== b) {
      track.style.setProperty("--floor", (24 - 18 * ease(b / .75)).toFixed(2) + "%");
      // Remain in the healthy portion of the original laptop timeline.
      notebook.draw(b * .795, "display", .62 * Math.sin(b * Math.PI));
      lastLaptop = b;
    }
    if (track.dataset.render !== "webgl") track.dataset.render = "webgl";
  }

  function schedule() {
    if (!raf && ready) raf = requestAnimationFrame(paint);
  }
  function resize() {
    if (!ready) return;
    display?.resize(tv.clientWidth, tv.clientHeight);
    notebook?.resize(laptop.clientWidth);
    lastTV = lastLaptop = -1;
    schedule();
  }
  function release() {
    ready = false;
    cancelAnimationFrame(raf);
    raf = 0;
    track.dataset.render = "still";
    if (display?.getDomElement() === tv) display.dispose();
    notebook?.dispose();
    display = notebook = undefined;
  }
  async function prepare() {
    try {
      if (!hasHardwareRenderer()) return;
      const [screen, computer, picture, wallpaper] = await Promise.all([
        import("@/lib/tvScene"), import("@/lib/laptopScene"),
        texture("/porcelain/wave.webp"), texture("/laptop/aurora.webp"),
      ]);
      if (!alive) return;
      display = screen;
      await display.init(tv, picture);
      if (!alive || display.getDomElement() !== tv) return;
      notebook = computer.createLaptop(laptop, wallpaper, true);
      ready = true;
      resize();
    } catch {
      release();
    }
  }

  const near = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting) && media.matches && alive) {
      near.disconnect();
      void prepare();
    }
  }, { rootMargin: "600px" });
  function adapt() {
    if (!media.matches) track.dataset.render = "still";
    else if (ready) resize();
    else near.observe(track);
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(frame);
  window.addEventListener("scroll", schedule, { passive: true });
  tv.addEventListener("webglcontextlost", release);
  laptop.addEventListener("webglcontextlost", release);
  media.addEventListener("change", adapt);
  adapt();
  return () => {
    alive = false;
    sizes.disconnect();
    near.disconnect();
    window.removeEventListener("scroll", schedule);
    media.removeEventListener("change", adapt);
    tv.removeEventListener("webglcontextlost", release);
    laptop.removeEventListener("webglcontextlost", release);
    release();
  };
}

export default function Restoration() {
  const track = useRef<HTMLElement>(null);
  const tv = useRef<HTMLCanvasElement>(null);
  const laptop = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountFilm(track.current!, tv.current!, laptop.current!), []);

  return <section ref={track} className={s.track} data-render="still" aria-label="How I approach a repair">
    <div className={s.frame}>
      <div className={s.shots}>
        <div className={s.shot}>
          <div className={s.story}>
            <h2>Bring back<br /><span>the picture.</span></h2>
            <p>Still hear the programme on a dark screen? That’s a useful clue. You don’t need to know which part has failed.</p>
          </div>
          <div className={s.model}>
            <Image src="/porcelain/tv.webp" width={450} height={450} alt="" unoptimized />
            <canvas ref={tv} aria-hidden="true" />
          </div>
        </div>
        <div className={s.shot}>
          <div className={s.story}>
            <h2>Ready for<br /><span>work.</span></h2>
            <p>If your laptop won’t start, tell me what happens when you press the power button. I’ll take it from there.</p>
          </div>
          <div className={s.model}>
            <Image src="/porcelain/laptop.webp" width={450} height={450} alt="" unoptimized />
            <canvas ref={laptop} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  </section>;
}
