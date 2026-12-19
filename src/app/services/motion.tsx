"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { catalogue } from "@/data/catalogue";
import s from "./catalogue.module.css";

export function ApplianceIndex() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current!;
    const links = Array.from(nav.querySelectorAll("a"));
    const sections = links.map(link => document.getElementById(link.hash.slice(1))!);
    let ticket = 0;
    let active = -1;
    function sample() {
      ticket = 0;
      const guide = Math.min(320, Math.max(145, innerHeight * .42));
      const next = sections.findIndex(el => {
        const { top, bottom } = el.getBoundingClientRect();
        return top <= guide && bottom > guide;
      });
      if (active === next) return;
      links[active]?.removeAttribute("aria-current");
      links[next]?.setAttribute("aria-current", "location");
      active = next;
    }
    function update() {
      if (!ticket) ticket = requestAnimationFrame(sample);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(ticket);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <nav aria-label="Appliances" id="appliances" ref={ref} className={s.index}>
    {catalogue.map(item => (
      <a href={"#" + item.id} key={item.id} aria-label={item.id === "laptop" ? "Computers, Laptop & Desktop" : item.name}>
        <Image src={`/porcelain/${item.id}.webp`} width={450} height={450} unoptimized loading="eager" alt="" />
        <span>{item.short}</span>
      </a>
    ))}
  </nav>;
}

export function LiveProduct({ id }: { id: "tv" | "laptop" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.Worker || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;
    const host = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let worker: Worker | undefined;
    let ticket = 0;
    let nearby = false;
    let ready = false;
    let failed = false;
    let previous = -1;
    let width = 0;

    function release() {
      cancelAnimationFrame(ticket);
      ticket = width = 0;
      ready = false;
      previous = -1;
      delete host.dataset.live;
      worker?.terminate();
      worker = undefined;
      host.querySelector("canvas")?.remove();
    }
    function fallback() {
      failed = true;
      release();
    }
    function paint() {
      ticket = 0;
      if (!worker || !ready) return;
      const box = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - box.top) / (box.height + innerHeight) * 1.85));
      const next = Math.round(host.clientWidth * Math.min(devicePixelRatio, 1.5));
      if (!next || (width === next && previous === p)) return;
      width = next;
      previous = p;
      ready = false;
      worker.postMessage({ width, height: Math.round(width / 1.55), progress: p * p * (3 - 2 * p) });
    }
    function request() {
      if (ready && !ticket) ticket = requestAnimationFrame(paint);
    }
    function update() {
      if (!nearby || !motion.matches || failed) return release();
      if (worker) return;
      try {
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        host.append(canvas);
        const surface = canvas.transferControlToOffscreen();
        const task = new Worker(new URL("./product.worker.ts", import.meta.url), { type: "module" });
        worker = task;
        task.onerror = fallback;
        task.onmessage = ({ data }) => {
          if (worker !== task) return;
          if (data === "fallback") return fallback();
          if (data === "drawn") host.dataset.live = "true";
          // Coalesce quick scrolls while the renderer is busy. Never queue old poses.
          ready = true;
          request();
        };
        task.postMessage({ canvas: surface, id }, [surface]);
      } catch {
        fallback();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      update();
    }, { rootMargin: "850px 0px" });
    const resize = new ResizeObserver(request);
    observer.observe(host);
    resize.observe(host);
    motion.addEventListener("change", update);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", update);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      release();
    };
  }, [id]);

  return <div ref={ref} className={s.model}>
    <Image src={`/catalogue/${id}.webp`} alt="" fill unoptimized />
  </div>;
}
