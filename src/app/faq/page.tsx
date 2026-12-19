import { ArrowRight, Layers, MessageCircle, Zap } from "lucide-react";
import RouteLink from "@/components/RouteLink";
import home from "@/components/porcelain/home.module.css";
import Conversation from "./Conversation";
import Questions from "./Questions";
import RepairStages from "./RepairStages";
import s from "./faq.module.css";

export const metadata = {
  title: "Frequently asked questions",
  description: "Ask about appliance repairs, costs, parts, service arrangements and aftercare with Limra Electronics.",
};

export default function FaqPage() {
  return (
    <main id="main" tabIndex={-1} data-path="/faq" className={`${home.home} ${s.page}`}>
      <section className={s.hero} aria-labelledby="intro">
        <div className={s.heroRow}>
        <div className={s.intro}>
          <span>Let’s clear things up</span>
          <h1 id="intro">
            <span><span>You’ve got</span></span>{" "}
            <span><span>questions.</span></span>{" "}
            <span><span>We’ve got answers.</span></span>
          </h1>
          <p>From the first call to the cost of a repair, here’s what to expect.</p>
        </div>
        <Conversation />
        </div>
        <ul className={s.strip}>
          <li>
            <MessageCircle aria-hidden="true" />
            <div>
              <strong className={s.stripTitle}>Direct communication</strong>
              <p>Speak directly with your repair specialist.</p>
            </div>
          </li>
          <li>
            <Layers aria-hidden="true" />
            <div>
              <strong className={s.stripTitle}>Clear expectations</strong>
              <p>Discuss costs, repair options and arrangements.</p>
            </div>
          </li>
          <li>
            <Zap aria-hidden="true" />
            <div>
              <strong className={s.stripTitle}>Your decision</strong>
              <p>Understand your options before proceeding.</p>
            </div>
          </li>
        </ul>
      </section>
      <RepairStages />
      <Questions />
      <section className={s.end} aria-labelledby="ask">
        <Conversation small />
        <div>
          <h2 id="ask">Still unsure?</h2>
          <p>Let’s have a conversation.</p>
          <RouteLink href="/book-a-repair" className={home.button}>Book a repair <ArrowRight aria-hidden="true" /></RouteLink>
        </div>
      </section>
    </main>
  );
}
