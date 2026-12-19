"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { tvFaults, type TvFault } from "@/data/tvFaults";
import TvHero from "./TvHero";
import FaultExplorer from "./FaultExplorer";
import TvCapabilities from "./TvCapabilities";
import TvProcess from "./TvProcess";
import TvFaq from "./TvFaq";
import RouteLink from "./RouteLink";
import styles from "./TvService.module.css";

export default function TvServicePage({ name }: { name: string }) {
  // The demonstration has a default. General booking links only use an explicit choice.
  const [selected, setSelected] = useState<TvFault | null>(null);
  const booking = "/book-a-repair?service=tv" + (selected ? `&symptom=${selected.id}` : "");

  return (
    <main id="main" tabIndex={-1} data-path="/services/tv" className={styles.page}>
      <TvHero name={name} booking={booking} fault={selected ?? tvFaults[0]}>
        <FaultExplorer fault={selected ?? tvFaults[0]} onSelect={setSelected} />
      </TvHero>
      <TvCapabilities />
      <TvProcess />
      <TvFaq />
      <section data-tone="dark" data-ground="#000000" className={styles.closing} aria-labelledby="tv-booking-heading">
        <div className={styles.finish}>
          <h2 id="tv-booking-heading">What changed<span>?</span></h2>
          <p>{selected ? <>We’ve filled in <strong>“{selected.title}”</strong>. You can add when it happens.</> :
            "Tell us what you see or hear and when it happens."}</p>
          <RouteLink href={booking} className={styles.action}>
            Start a repair enquiry <ArrowUpRight aria-hidden="true" />
          </RouteLink>
          <small>Review your message in WhatsApp or email before sending.</small>
        </div>
      </section>
    </main>
  );
}
