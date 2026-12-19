"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

const STEPS = [
  {
    index: "01",
    title: "Tell us what went wrong",
    body: "Pick the appliance in the booking preview and describe the fault in your own words — what it does, and what it stopped doing.",
    points: ["Which appliance, and what changed", "Any error code, new noise or flashing light"],
  },
  {
    index: "02",
    title: "Tell us what still works",
    body: "Sound with no picture. A washer that fills and drains but will not spin. What still works narrows the fault quickly.",
    points: ["What still works, as well as what does not", "The last stage that worked normally"],
  },
  {
    index: "03",
    title: "Add anything you remember",
    body: "When it started, what the appliance was doing just before, and how often it happens. That is enough to get started.",
    points: ["When you first noticed it", "Whether the problem comes and goes"],
  },
] as const;

function ExampleCallout() {
  return (
    <div className="rounded-md border border-l-[3px] border-line border-l-accent bg-neutral p-6">
      <p className="text-base font-medium text-primary">For example</p>
      <h3 className="mt-3 text-balance text-2xl font-medium leading-[1.18] tracking-[-0.022em] text-primary">
        The washer fills, but the drum won&rsquo;t turn.
      </h3>
      <p className="mt-3 leading-relaxed text-secondary">
        A sentence like that is enough to get started. You don&rsquo;t need to know which part is faulty.
      </p>
    </div>
  );
}

function StepList({ refs }: { refs?: (el: HTMLElement | null, i: number) => void }) {
  return (
    <div>
      {STEPS.map((step, i) => (
        <article
          key={step.index}
          ref={refs ? (el) => refs(el, i) : undefined}
          className="flex flex-col justify-start border-t border-line py-10 transition-[opacity,transform] duration-500 first:border-t-0 first:pt-0"
        >
          <p className="font-mono text-sm text-accent">{step.index}</p>
          <h3 className="mt-3 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary xl:text-[2.75rem]">
            {step.title}
          </h3>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-secondary">{step.body}</p>
          <ul className="mt-7 space-y-3">
            {step.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-secondary">
                <span aria-hidden="true" className="mt-[0.65rem] h-px w-5 shrink-0 bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export default function HomeProcess() {
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);

  const setStepRef = useCallback((el: HTMLElement | null, i: number) => {
    stepRefs.current[i] = el;
  }, []);

  const update = useCallback(() => {
    const section = sectionRef.current;
    if (!section || window.innerWidth < 1024) return;
    const sectionRect = section.getBoundingClientRect();
    // One shared trigger line (40% viewport): a step activates when its top
    // crosses it, and counter + rail + emphasis all derive from that step.
    const trigger = window.innerHeight * 0.4;
    let next = 0;
    stepRefs.current.forEach((el, i) => {
      if (!el) return;
      if (el.getBoundingClientRect().top <= trigger) next = i;
    });
    setActive((prev) => (prev === next ? prev : next));
    stepRefs.current.forEach((el, i) => {
      if (!el) return;
      const on = i === next;
      el.style.opacity = on ? "1" : "0.45";
      el.style.transform = on ? "translateY(0)" : "translateY(10px)";
    });
    if (lineRef.current && sectionRect.height > 0) {
      const travelled = Math.min(1, Math.max(0, (trigger - sectionRect.top) / sectionRect.height));
      lineRef.current.style.transform = `scaleY(${travelled})`;
    }
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion, update]);

  return (
    <section
      ref={sectionRef}
      data-tone="light"
      data-ground="#FFFFFF"
      className="scroll-mt-24 bg-surface py-20 md:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto w-full px-5 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
        <div className="grid gap-14 lg:grid-cols-12 xl:gap-20">
          <div className="lg:col-span-5">
            <div className="relative lg:sticky lg:top-32">
              <div className="absolute inset-y-0 left-0 hidden w-[3px] overflow-hidden rounded-full bg-line lg:block" aria-hidden="true">
                <div className="h-full w-full origin-top bg-accent" ref={lineRef} style={{ transform: "scaleY(0)" }} />
              </div>
              <div className="lg:pl-8">
                <h2
                  id="process-heading"
                  className="text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary md:text-5xl"
                >
                  How to describe a fault
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary">
                  You do not need the name of the broken part. What you noticed is the useful part.
                </p>
                <p className="mt-6 font-mono text-sm text-secondary" aria-hidden="true">
                  {STEPS[active].index} / {String(STEPS.length).padStart(2, "0")}
                </p>
              </div>
              <div className="mt-10 lg:pl-8">
                <ExampleCallout />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {reduceMotion ? <StepList /> : <StepList refs={setStepRef} />}
          </div>
        </div>
      </div>
    </section>
  );
}
