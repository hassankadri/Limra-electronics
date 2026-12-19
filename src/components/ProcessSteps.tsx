"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";
import Reveal from "./Reveal";

const steps = [
  {
    index: "01",
    title: "Tell us what stopped working",
    body: "Pick the appliance in the booking preview and describe the fault in your own words. The more precise the symptom, the faster the diagnosis.",
    points: ["Which appliance, and what it does or does not do", "Any sounds, smells, flashing lights or error codes", "Make and model, if you can see them"],
    image: "/images/kitchen.jpg",
    imageAlt: "Bright modern kitchen where everyday appliances live",
  },
  {
    index: "02",
    title: "Diagnosis first, then repair",
    body: "The fault is traced and explained in plain language before repair work goes ahead — what failed, what fixing it involves, and what it will cost.",
    points: ["Fault traced to the failed component", "Plain-English explanation, no jargon wall", "Price confirmed with you before work starts"],
    image: "/images/washing-machine.jpg",
    imageAlt: "Washing machine ready for a full test cycle",
  },
  {
    index: "03",
    title: "Tested, then back to life",
    body: "Repaired appliances are run through a proper test — full cycles, all controls, usual settings — and handed back working as they should.",
    points: ["Full working test after repair", "Controls and settings checked", "Handed back cleaned and ready to use"],
    image: "/images/home-theatre.jpg",
    imageAlt: "Speaker close-up, sound restored",
  },
];

function StackedSteps() {
  return (
    <div className="space-y-14">
      {steps.map((step) => (
        <Reveal key={step.index}>
          <article>
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src={step.image}
                alt={step.imageAlt}
                width={1000}
                height={640}
                sizes="100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-6 font-mono text-sm tracking-[0.2em] text-accent">{step.index}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-secondary">{step.body}</p>
            <ul className="mt-5 space-y-2.5">
              {step.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function ProcessSteps() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="scroll-mt-[72px] border-y border-line bg-surface py-24 md:py-32"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            How it works
          </p>
          <h2 id="process-heading" className="mt-6 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            Three steps <span className="font-serif italic font-normal text-accent">back to life.</span>
          </h2>
        </Reveal>

        {reduceMotion ? (
          <div className="mt-14">
            <StackedSteps />
          </div>
        ) : (
          <>
            <div className="mt-16 hidden gap-14 lg:grid lg:grid-cols-12 xl:gap-20">
              <div className="lg:col-span-5">
                <div className="sticky top-28">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={steps[active].index}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Image
                          src={steps[active].image}
                          alt={steps[active].imageAlt}
                          fill
                          sizes="40vw"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <span className="absolute bottom-4 left-4 rounded-full bg-primary-deep/70 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                      Step {steps[active].index} — {steps[active].title.split(" ").slice(0, 3).join(" ")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {steps.map((step, index) => (
                  <article
                    key={step.index}
                    className={`flex min-h-[80vh] flex-col justify-center border-t border-line py-14 transition-opacity duration-500 ${
                      index === active ? "opacity-100" : "opacity-40"
                    }`}
                    aria-hidden={index !== active}
                  >
                    <p className="font-mono text-sm tracking-[0.2em] text-accent">{step.index}</p>
                    <h3 className="mt-3 text-4xl font-semibold tracking-tight xl:text-[2.75rem]">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-lg leading-relaxed text-secondary">{step.body}</p>
                    <ul className="mt-7 space-y-3">
                      {step.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14 lg:hidden">
              <StackedSteps />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
