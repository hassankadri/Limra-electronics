"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import styles from "./Laptop.module.css";

const parts = [
  { title: "Cooling system", text: "Fans draw heat away from the processor. When a laptop runs hot, we check airflow through the vents and how the fans respond." },
  { title: "Motherboard", text: "The motherboard connects the charging circuit, processor and ports. We trace where power reaches the board and where it stops." },
  { title: "Memory and storage", text: "RAM holds what you’re working on. The drive stores your files. We check both when apps freeze or the laptop struggles to start." },
  { title: "Battery", text: "A laptop that only works when plugged in gives us a starting point. We check the battery alongside the charger and its connection." },
  { title: "Keyboard and touchpad", text: "We test the keys and pointer separately, then check their connections to the board." },
  { title: "Display assembly", text: "The panel and its cable work together. A change in the picture as the lid moves helps us narrow down what to check." },
];

export default function LaptopInside() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current!;
    const view = stage.current!;
    const media = matchMedia("(min-width: 960px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!media.matches) {
        if (root.hasAttribute("data-pinned")) {
          root.removeAttribute("data-pinned");
          for (const property of ["--cover", "--angle", "--bank", "--travel"]) {
            view.style.removeProperty(property);
          }
        }
        return;
      }
      if (!root.hasAttribute("data-pinned")) root.dataset.pinned = "";
      const rect = root.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const distance = rect.height - view.offsetHeight;
      const step = Math.max(0, Math.min(1, -rect.top / distance)) * (parts.length - 1);
      const angle = 22 - step * 5;
      view.style.setProperty("--angle", angle + "deg");
      view.style.setProperty("--bank", (-8 + step * 3) + "deg");
      view.style.setProperty("--travel", String(Math.sin(step * Math.PI) ** 2));
      view.style.setProperty("--cover", String(Math.min(1, Math.max(0, step - 3))));
      setActive(Math.round(step));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);

  function choose(index: number) {
    const root = section.current!;
    if (!root.hasAttribute("data-pinned")) {
      setActive(index);
      return;
    }
    const span = root.offsetHeight - stage.current!.offsetHeight;
    window.scrollTo({ top: root.getBoundingClientRect().top + scrollY + span * index / (parts.length - 1), behavior: "smooth" });
  }

  return <section className={styles.inside} ref={section} data-tone="dark" data-ground="#03060b" aria-labelledby="inside-title">
    <div ref={stage} className={styles.bench} data-part={active}>
      <div className={styles.introduction}>
        <h2 id="inside-title">Under the <em>keys.</em></h2>
        <p>Explore an example layout. Parts vary by model.</p>
      </div>
      <div className={styles.assembly} aria-hidden="true">
        <div className={styles.board}>
          <Image src="/laptop/inside.webp" unoptimized width={1536} height={1024} alt="" />
          <div className={styles.cutaway}>
            <Image src="/laptop/inside.webp" unoptimized width={1536} height={1024} alt="" />
          </div>
        </div>
        <div className={styles.reassembled}>
          <Image src="/laptop/input.webp" unoptimized width={1100} height={885} alt="" />
          <Image src="/laptop/open.webp" unoptimized width={1360} height={1095} alt="" />
        </div>
      </div>
      <div className={styles.parts}>
        {parts.map((part, i) => <div key={part.title}>
          <button type="button" onClick={() => choose(i)} aria-expanded={i === active} aria-controls={`part-copy-${i}`}>
            {part.title}{active === i ? <Minus /> : <Plus />}
          </button>
          <p id={`part-copy-${i}`} hidden={i !== active}>{part.text}</p>
        </div>)}
      </div>
    </div>
  </section>;
}

