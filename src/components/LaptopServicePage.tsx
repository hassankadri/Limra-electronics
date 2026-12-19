"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, BatteryLow, ChevronRight, Fan, Gauge, Keyboard, Monitor, Power } from "lucide-react";
import { laptopFaults, type LaptopFault } from "@/data/laptopFaults";
import RouteLink from "./RouteLink";
import LaptopStage from "./LaptopStage";
import LaptopInside from "./LaptopInside";
import ServiceQuestions from "./ServiceQuestions";
import styles from "./Laptop.module.css";

const icons = { power: Power, battery: BatteryLow, heat: Fan, display: Monitor, input: Keyboard, speed: Gauge };

const questions = [
  ["Should I bring the charger?", "If you can, bring the charger and cable you normally use. They’re especially helpful when the laptop won’t start or the battery won’t charge."],
  ["Will I lose my files?", "That depends on the fault and the work involved. If you can access your files, make a backup first. Tell us before the repair if there’s anything you can’t replace."],
  ["Do you need my password?", "Leave passwords out of your enquiry. Describe how far the laptop gets when it starts and whether you can reach the sign-in screen."],
  ["What if the problem comes and goes?", "Note what was open, whether you were using the charger and how long the laptop had been running. A photo of any error message can help too."],
  ["Does an enquiry book a repair?", "No. You can call or send a message to discuss the repair and agree on the next step."],
] as const;

export default function LaptopServicePage() {
  const [selected, setSelected] = useState<LaptopFault>();
  const fault = selected ?? laptopFaults[0];
  const booking = "/book-a-repair?service=laptop" + (selected ? "&symptom=" + selected.id : "");

  function navigateFaults(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const columns = matchMedia("(max-width: 699px)").matches ? 3 : 6;
    const next: Record<string, number> = {
      ArrowLeft: index - 1, ArrowRight: index + 1, ArrowUp: index - columns, ArrowDown: index + columns,
      Home: 0, End: laptopFaults.length - 1,
    };
    const target = next[event.key];
    if (target === undefined) return;
    event.preventDefault();
    if (!laptopFaults[target]) return;
    setSelected(laptopFaults[target]);
    event.currentTarget.parentElement?.querySelectorAll("button")[target].focus();
  }

  return (
    <main className={styles.page} id="main" tabIndex={-1} data-path="/services/laptop">
      <div data-tone="dark" data-ground="#000000" data-studio="" className={styles.studio}>
        <LaptopStage fault={fault} />
        <section className={styles.hero} aria-labelledby="laptop-title">
          <div className={styles.intro}>
            <div className={styles.crumb}><RouteLink href="/services">Services</RouteLink><ChevronRight size={15} />Laptop repair</div>
            <h1 id="laptop-title">Get back to <em>what matters.</em></h1>
            <div className={styles.actions}>
              <RouteLink href={booking} className={styles.action}>Book a repair <ArrowUpRight /></RouteLink>
              <a href="#laptop-faults">Explore faults <ArrowDown /></a>
            </div>
          </div>
          <div data-start="" className={styles.start}>
            <Image src="/laptop/closed.webp" alt="" width={1440} height={1159} unoptimized preload />
          </div>
        </section>
        <section id="laptop-faults" className={styles.explorer} aria-labelledby="laptop-question">
          <h2 id="laptop-question">What’s going wrong?</h2>
          <div data-end="" className={styles.end}>
            <Image src={`/laptop/${fault.id}.webp`} alt="" width={1100} height={885} unoptimized />
          </div>
          <div className={styles.selector} role="group" aria-label="Choose a laptop symptom"
            onFocus={event => {
              const section = event.currentTarget.closest("section");
              if (event.target.matches(":focus-visible") && section && section.offsetHeight <= innerHeight && section.getBoundingClientRect().top > 1) {
                section.scrollIntoView({ behavior: "instant" });
              }
            }}>
            {laptopFaults.map((item, index) => {
              const Icon = icons[item.id];
              return <button type="button" key={item.id} aria-pressed={item === fault} aria-controls="laptop-example"
                onClick={() => setSelected(item)} onKeyDown={event => navigateFaults(event, index)}>
                <Icon strokeWidth={1.6} />{item.label}
              </button>;
            })}
          </div>
          <div className={styles.caption} id="laptop-example">
            <div role="status" aria-atomic="true">
              <div key={fault.id}>
                <h3>{fault.title}</h3>
                <p>{fault.detail}</p>
              </div>
            </div>
            <RouteLink href={"/book-a-repair?service=laptop&symptom=" + fault.id} className={styles.action}>Book this repair <ArrowUpRight /></RouteLink>
          </div>
          <small>Illustrative symptoms. An inspection confirms the cause.</small>
        </section>
      </div>
      <LaptopInside />
      <section className={styles.process} data-tone="dark" data-ground="#000000" aria-labelledby="repair-title">
        <Image src="/laptop/port.webp" width={1672} height={941} alt="" unoptimized />
        <div>
          <h2 id="repair-title">It only charges<br /> <em>at an angle.</em></h2>
          <p>That detail changes what we test. We start with the cable and adapter, then check the port and the charging circuit.</p>
          <p>Once we’ve traced the fault, we can explain what needs attention. After a repair, we check that the connection holds and the battery takes a charge.</p>
        </div>
      </section>
      <section className={styles.faq} data-tone="dark" data-ground="#000000" aria-labelledby="questions-title">
        <h2 id="questions-title">Before you<br /> bring it in.</h2>
        <div><ServiceQuestions group="laptop-questions" questions={questions} /></div>
      </section>
      <section className={styles.close} data-tone="dark" data-ground="#000000" aria-labelledby="closing-title">
        <div>
          <h2 id="closing-title">Where did you <em>leave off?</em></h2>
          <p>{selected ? <>Your enquiry starts with “{selected.title}”. Add what happened just before it.</> :
            "Tell us what you were doing when the problem started."}</p>
          <RouteLink href={booking} className={styles.action}>Start a repair enquiry <ArrowUpRight /></RouteLink>
          <small>Review your message in WhatsApp or email before sending.</small>
        </div>
        <Image src="/laptop/open.webp" width={1360} height={1095} unoptimized alt="" />
      </section>
    </main>
  );
}

