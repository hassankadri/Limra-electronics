import { ArrowRight, ChevronRight } from "lucide-react";
import RouteLink from "@/components/RouteLink";
import Image from "next/image";
import Restoration from "@/components/porcelain/Restoration";
import HowItWorks from "@/components/porcelain/HowItWorks";
import { DirectLinks } from "@/components/porcelain/DirectLinks";
import s from "@/components/porcelain/home.module.css";

export const metadata = {
  title: "Electronics and home appliance repair",
  description: "Independent repair for TVs, laptops, refrigerators, washing machines, air conditioners, microwave ovens, projectors and home theatre systems.",
};

const repairs = [
  ["tv", "Television"], ["laptop", "Laptop"], ["refrigerator", "Refrigerator"],
  ["washing-machine", "Washing machine"], ["air-conditioner", "Air conditioner"],
  ["microwave", "Microwave oven"], ["projector", "Projector"], ["home-theatre", "Home theatre"],
];

function Actions() {
  return <div className={s.actions}>
    <RouteLink href="/book-a-repair" className={s.button}>Book a repair</RouteLink>
    <RouteLink href="/book-a-repair#contact" className={s.link}>Contact me <ChevronRight aria-hidden="true" /></RouteLink>
  </div>;
}

export default function HomePage() {
  return (
    <main id="main" data-path="/" tabIndex={-1} className={s.home}>
      <section className={s.opening} aria-labelledby="intro">
        <picture>
          <source media="(max-width: 650px), (max-aspect-ratio: 4/5)" srcSet="/porcelain/mobile.webp" width={1024} height={1024} />
          {/* Art-directed compositions have different aspect ratios and are already compressed. */}
          <img src="/porcelain/ensemble.webp" width={2056} height={765} fetchPriority="high"
            alt="Silver washing machine, widescreen television and open laptop" />
        </picture>
        <h1 id="intro">Expert repairs.</h1>
        <p>For the electronics and home appliances you rely on.</p>
        <Actions />
      </section>
      <Restoration />
      <section className={s.gallery} aria-labelledby="repairs">
        <h2 id="repairs">What needs repairing?</h2>
        <p>Choose your appliance to start a repair enquiry.</p>
        <ul>
          {repairs.map(([id, label]) => (
            <li key={id}>
              <RouteLink href={`/book-a-repair?service=${id}`}>
                <Image src={`/porcelain/${id}.webp`} width={450} height={450} alt="" unoptimized />
                <span>{label}<span className="sr-only"> repair</span><ChevronRight aria-hidden="true" /></span>
              </RouteLink>
            </li>
          ))}
        </ul>
        <p className={s.more}>Something else at home? <RouteLink className={s.link} href="/book-a-repair?service=other">Ask about other electrical repairs <ChevronRight aria-hidden="true" /></RouteLink></p>
      </section>
      <HowItWorks />
      <aside className={s.invitation} aria-labelledby="faq-heading">
        <div>
          <h2 id="faq-heading">Questions before booking?</h2>
          <p>Understand the repair process, common concerns and what to expect before getting started.</p>
        </div>
        <RouteLink className={s.link} href="/faq">Explore our FAQs <ArrowRight aria-hidden="true" /></RouteLink>
      </aside>
      <section className={s.closing} aria-labelledby="specialist">
        <h2 id="specialist">
          <span>Talk to the person</span>{" "}
          <span>who’ll <strong>fix it.</strong></span>
        </h2>
        <p>Tell me what’s stopped working. I’ll help you figure out the next step.</p>
        <div className={s.actions}>
          <RouteLink href="/book-a-repair" className={s.button}>Book a repair <ChevronRight aria-hidden="true" /></RouteLink>
          <div className={s.direct}><DirectLinks /></div>
        </div>
        <small>Review your message in WhatsApp or email before sending.</small>
      </section>
    </main>
  );
}
