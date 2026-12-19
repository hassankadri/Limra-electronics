"use client";

import { ArrowUpRight, LoaderCircle, Power, VolumeX } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";
import { tvFaults, type TvFault } from "@/data/tvFaults";
import RouteLink from "./RouteLink";
import TvSet from "./TvSet";
import styles from "./TvService.module.css";

const labels = ["No picture", "Dim screen", "Sound", "Power", "Lines", "Apps & Wi-Fi"];

export default function FaultExplorer({ fault, onSelect }: {
  fault: TvFault; onSelect: (fault: TvFault) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const compact = matchMedia("(max-width: 799px)").matches;
    const across = compact ? 1 : 3;
    const down = compact ? 3 : 1;
    const positions: Record<string, number> = {
      ArrowDown: index + down, ArrowUp: index - down, ArrowRight: index + across,
      ArrowLeft: index - across, Home: 0, End: tvFaults.length - 1,
    };
    const target = positions[event.key];
    if (target === undefined) return;
    event.preventDefault();
    if (!tvFaults[target]) return;
    onSelect(tvFaults[target]);
    buttons.current[target]?.focus();
  }

  return (
    <section id="fault-explorer" className={styles.explorer} aria-labelledby="faults-heading">
      <div className={styles.question}>
        <h2 id="faults-heading">What’s your TV doing?</h2>
        <p>Choose a symptom to see an example.</p>
      </div>
      <div className={styles.console} role="group" aria-label="Television symptoms"
        onFocus={event => {
          if (!event.target.matches(":focus-visible")) return;
          const section = event.currentTarget.closest("section");
          if (section && section.getBoundingClientRect().top > 1 && section.offsetHeight <= innerHeight) {
            section.scrollIntoView({ behavior: "instant" });
          }
        }}>
        <div className={styles.landing} data-landing=""><TvSet fault={fault} /></div>
        {tvFaults.map((item, i) => (
          <button key={item.id} type="button" ref={el => { buttons.current[i] = el; }}
            aria-pressed={item === fault} aria-describedby={item.title === labels[i] ? undefined : `symptom-${item.id}`}
            aria-controls="tv-demonstration"
            onClick={() => onSelect(item)} onKeyDown={event => move(event, i)}>
            <span aria-hidden="true" data-preview={item.id} className={styles.thumb}>
              {item.id === "audio" && <VolumeX />}
              {item.id === "power" && <Power />}
              {item.id === "smart" && <LoaderCircle />}
            </span>
            {labels[i]}
            {item.title !== labels[i] && <span hidden id={`symptom-${item.id}`}>{item.title}</span>}
          </button>
        ))}
      </div>
      <div id="tv-demonstration" className={styles.caption}>
        <div role="status" aria-atomic="true">
          <div key={fault.id} className={styles.detail}>
            <h3>{fault.title}</h3>
            <p>{fault.detail}</p>
          </div>
        </div>
        <RouteLink href={`/book-a-repair?service=tv&symptom=${fault.id}`} className={styles.action}>
          Book this repair <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> for {fault.title}</span>
        </RouteLink>
      </div>
      <small>These are examples. An inspection confirms the cause.</small>
    </section>
  );
}
