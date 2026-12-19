"use client";

import { useEffect, useRef } from "react";
import { hasHardwareRenderer } from "@/lib/laptopFilm";
import styles from "./process.module.css";

const steps = [
  ["Get in touch", "Send a WhatsApp message, call or make a repair enquiry. Start with the appliance and what’s gone wrong."],
  ["Discuss the issue", "You’ll speak directly with me. I’ll ask a few questions about what you’ve noticed and check the appliance."],
  ["Arrange the repair", "We’ll go through the options, cost and arrangements together. You decide whether to go ahead."],
  ["Back to normal", "Once I’ve repaired and tested your appliance, you can get back to using it every day."],
];

async function load(name: string) {
  const image = new window.Image();
  image.src = "/laptop/" + name + ".webp";
  await image.decode();
  return image;
}

function connect(section: HTMLElement, canvas: HTMLCanvasElement) {
  const frame = section.firstElementChild as HTMLElement;
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 640px)");
  const chapters = Array.from(section.querySelectorAll("li"));
  const jumps = Array.from(section.querySelectorAll("button"));
  let model: ReturnType<typeof import("@/lib/repairJourney").createJourney> | undefined;
  let disposed = false;
  let ticket = 0;
  let previous = -1;
  let active = -1;

  function paint() {
    ticket = 0;
    if (!motion.matches || disposed) return;
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom < -200 || bounds.top > innerHeight + 200) return;
    const travel = bounds.height - frame.offsetHeight;
    if (travel <= 0) return;
    const time = Math.min(3, Math.max(0, -bounds.top / travel * 3));
    if (time === previous) return;
    previous = time;
    const current = Math.round(time);
    if (current !== active) {
      section.style.setProperty("--direction", current < active ? "-1" : "1");
      active = current;
      jumps.forEach((control, index) => {
        chapters[index].toggleAttribute("data-current", index === current);
        if (index === current) control.setAttribute("aria-current", "step");
        else control.removeAttribute("aria-current");
      });
      section.dataset.step = String(current);
    }
    section.style.setProperty("--played", String(time));
    if (model) {
      model.draw(time);
      section.dataset.live = "true";
    }
  }

  function request() {
    if (!ticket && motion.matches) ticket = requestAnimationFrame(paint);
  }
  function resize() {
    previous = -1;
    if (motion.matches) model?.resize(canvas.clientWidth);
    request();
  }
  function release() {
    delete section.dataset.live;
    model?.dispose();
    model = undefined;
  }
  async function start() {
    try {
      if (!hasHardwareRenderer()) return;
      const [scene, wallpaper, board, photo] = await Promise.all([
        import("@/lib/repairJourney"), load("aurora"), load("inside"), load("power"),
      ]);
      if (disposed || !motion.matches) return;
      await document.fonts.ready;
      if (disposed || !motion.matches) return;
      model = scene.createJourney(canvas, wallpaper, board, photo);
      resize();
    } catch {
      release();
    }
  }
  const nearby = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting) && motion.matches) {
      nearby.disconnect();
      void start();
    }
  }, { rootMargin: "700px" });

  function adapt() {
    section.toggleAttribute("data-motion", motion.matches);
    if (motion.matches && !model) nearby.observe(section);
    resize();
  }
  function jump(event: Event) {
    const index = jumps.indexOf(event.currentTarget as HTMLButtonElement);
    const bounds = section.getBoundingClientRect();
    const top = scrollY + bounds.top + index / 3 * (bounds.height - frame.offsetHeight);
    window.scrollTo({ top, behavior: "smooth" });
  }

  const observer = new ResizeObserver(resize);
  observer.observe(frame);
  observer.observe(canvas);
  jumps.forEach(button => button.addEventListener("click", jump));
  canvas.addEventListener("webglcontextlost", release);
  motion.addEventListener("change", adapt);
  window.addEventListener("scroll", request, { passive: true });
  adapt();
  return () => {
    disposed = true;
    nearby.disconnect();
    observer.disconnect();
    jumps.forEach(button => button.removeEventListener("click", jump));
    canvas.removeEventListener("webglcontextlost", release);
    motion.removeEventListener("change", adapt);
    window.removeEventListener("scroll", request);
    cancelAnimationFrame(ticket);
    release();
  };
}

export default function HowItWorks() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => connect(section.current!, canvas.current!), []);

  return (
    <section className={styles.process} ref={section} aria-labelledby="how-it-works">
      <div className={styles.frame}>
        <div className={styles.intro}>
          <h2 id="how-it-works">From broken to working.</h2>
          <p>Four simple steps.</p>
        </div>
        <div className={styles.stage}>
          <div className={styles.objects} aria-hidden="true">
            <canvas ref={canvas} />
          </div>
          <div className={styles.script}>
            <div className={styles.selector} role="group" aria-label="Jump to a repair step">
              {steps.map(([title], i) => (
                <button key={title} type="button" aria-label={`Step ${i + 1}. ${title}`}>0{i + 1}</button>
              ))}
            </div>
            <ol>
              {steps.map(([title, description], index) => (
                <li key={title}>
                  <h3><span aria-hidden="true">0{index + 1} </span>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
