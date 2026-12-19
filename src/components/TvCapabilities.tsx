"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./TvService.module.css";

const parts = [
  { name: "Backlight", title: "Light behind the picture.", x: 50, y: 17,
    body: "An LCD screen needs light from behind. When the sound carries on but the picture fades, we check the lights and the circuit that powers them." },
  { name: "Power", title: "When the TV restarts.", x: 19, y: 46,
    body: "A TV can start up, show its logo and switch off again. We check whether the power supply stays steady as the screen comes on." },
  { name: "Speakers", title: "Sound on both sides.", x: 80, y: 89,
    body: "When voices crackle or one side falls silent, we check both speakers and the audio signal reaching them." },
  { name: "Main board", title: "Apps and inputs.", x: 73, y: 49,
    body: "The main board handles your remote, connected devices and apps. We check whether a slowdown affects one input or the whole TV." },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function TvCapabilities() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    const scene = stage.current;
    if (!root || !scene) return;
    const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 640px) and (min-width: 800px)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!media.matches) return;
      const rect = root.getBoundingClientRect();
      if (rect.top > innerHeight || rect.bottom < 0) return;
      const progress = clamp(-rect.top / Math.max(1, rect.height - scene.offsetHeight));
      const step = progress * (parts.length - 1);
      const a = Math.floor(step);
      const b = Math.min(a + 1, parts.length - 1);
      // Ease out to show how the components connect between inspection points.
      const t = clamp((step - a - .12) / .76);
      const ease = t * t * (3 - 2 * t);
      const travel = Math.sin(ease * Math.PI);
      const x = parts[a].x + (parts[b].x - parts[a].x) * ease;
      const y = parts[a].y + (parts[b].y - parts[a].y) * ease;
      scene.style.setProperty("--x", x + "%");
      scene.style.setProperty("--y", y + "%");
      scene.style.setProperty("--zoom", String(1 - .27 * travel));
      scene.style.setProperty("--point", String(1 - travel));
      scene.style.setProperty("--step", String(a + ease));
      setActive(Math.round(step));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    observer.observe(scene);
    schedule();
    media.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  function visit(index: number) {
    const root = section.current;
    const scene = stage.current;
    if (!root || !scene) return;
    const top = root.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + (root.offsetHeight - scene.offsetHeight) * index / (parts.length - 1), behavior: "smooth" });
  }

  return (
    <section data-tone="dark" data-ground="#000000" ref={section}
      className={styles.parts} aria-labelledby="tv-capabilities-heading">
      <div className={styles.inspection} ref={stage}>
        <h2 id="tv-capabilities-heading">Inside your TV.</h2>
        <div className={styles.hardware} aria-hidden="true">
          <Image src="/tv/inside.webp" unoptimized width={1672} height={941} alt="" />
          <span />
        </div>
        <div className={styles.explanations}>
          {parts.map((item, i) => (
            <article key={item.name} data-active={i === active} id={`tv-part-${i}`}>
              <div className={styles.crop}>
                <Image src="/tv/inside.webp" width={1672} height={941} unoptimized alt=""
                  style={{ transform: `translate(-${Math.max(21,item.x)}%, -${Math.min(83,item.y)}%)` }} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className={styles.tour} role="group" aria-label="Explore television parts">
          {parts.map(({ name }, i) => (
            <button key={name} type="button" aria-controls={`tv-part-${i}`}
              aria-pressed={i === active} onClick={() => visit(i)}>
              <span aria-hidden="true">0{i + 1}</span>{name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
