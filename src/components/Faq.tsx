"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";
import Reveal from "./Reveal";

const faqs = [
  {
    question: "How much will the repair cost?",
    answer:
      "Costs depend on the fault and any parts needed, so we confirm the price with you after diagnosis and before repair work goes ahead. The preview below is free and sends nothing yet.",
  },
  {
    question: "How long does a repair take?",
    answer:
      "It depends on the fault and whether parts are needed. When your visit is confirmed we will give you a realistic timescale for the work, including any parts wait.",
  },
  {
    question: "Which brands do you repair?",
    answer:
      "We cover the eight appliance types listed on this page across major brands. Add the make and model to your booking preview if you can see them — it helps us diagnose accurately and prepare correctly.",
  },
  {
    question: "What should I include in the booking?",
    answer:
      "The appliance type, what it does or does not do, and anything unusual you have noticed — sounds, smells, flashing lights, leaks or error codes. The make and model help too, but are not essential.",
  },
  {
    question: "What happens after I complete the preview?",
    answer:
      "Right now the preview only summarises your details on this page; nothing is sent or stored. When live booking launches, this same form will send your request and you will receive confirmation of your visit.",
  },
];

function FaqContent({ open, answer, panelId, buttonId }: { open: boolean; answer: string; panelId: string; buttonId: string }) {
  const reduceMotion = useMountedReducedMotion();

  if (reduceMotion) {
    return open ? (
      <div id={panelId} role="region" aria-labelledby={buttonId} className="px-1 pb-6">
        <p className="max-w-2xl leading-relaxed text-secondary">{answer}</p>
      </div>
    ) : null;
  }

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          key="content"
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-2xl px-1 pb-6 leading-relaxed text-secondary">{answer}</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-tone="light"
      data-ground="#F7F5F0"
      className="scroll-mt-20 border-t border-line bg-neutral py-16 md:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto w-full px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="flex items-center gap-3 text-base font-medium text-accent">
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                Before you book
              </p>
              <h2 id="faq-heading" className="mt-6 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary md:text-5xl">
                Questions, answered plainly.
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-secondary">
                Anything else on your mind can go in the fault description —
                unusual symptoms are useful clues, not silly questions.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="border-t border-line">
                {faqs.map((faq, index) => {
                  const open = openIndex === index;
                  const buttonId = `faq-button-${index}`;
                  const panelId = `faq-panel-${index}`;
                  return (
                    <div key={faq.question} className="border-b border-line">
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(open ? null : index)}
                          className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-sm py-4 text-left text-lg font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-surface hover:text-accent ${
                            open ? "text-accent" : "text-primary"
                          }`}
                        >
                          {faq.question}
                          <Plus
                            className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <FaqContent open={open} answer={faq.answer} panelId={panelId} buttonId={buttonId} />
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
