import Image from "next/image";
import Reveal from "./Reveal";

const reasons = [
  {
    index: "01",
    title: "Every appliance, one place to start",
    body: "Televisions to home theatre — all seven categories begin with the same short preview below. No hunting for the right department.",
  },
  {
    index: "02",
    title: "Diagnosis before decisions",
    body: "Faults are traced and explained in plain language first, so you know what failed and what fixing it involves before you commit.",
  },
  {
    index: "03",
    title: "Tested before it comes back",
    body: "Repaired appliances go through a proper working test — cycles, controls and settings — before they are handed back to you.",
  },
  {
    index: "04",
    title: "Plain-spoken, step by step",
    body: "Tell us the symptom, hear the diagnosis, approve the work, get it back tested. The same three steps, every time, without the jargon.",
  },
];

export default function WhyLimra() {
  return (
    <section id="why" className="scroll-mt-[72px] py-24 md:py-32" aria-labelledby="why-heading">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                Why Limra Electronics
              </p>
              <h2 id="why-heading" className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Repaired properly,{" "}
                <span className="font-serif italic font-normal text-accent">explained clearly.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-secondary">
                No mystery charges in the fine print and no fault left in
                technical shorthand. You hear what is wrong, what it takes to
                fix, and you approve it before work begins.
              </p>
              <div className="relative mt-10 overflow-hidden rounded-lg">
                <Image
                  src="/images/cinema.jpg"
                  alt="Empty cinema auditorium with rows of red seats"
                  width={900}
                  height={640}
                  sizes="(max-width: 1023px) 100vw, 33vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-x-12 sm:grid-cols-2">
              {reasons.map((reason, index) => (
                <Reveal key={reason.index} delay={index * 0.08}>
                  <div className="border-t-2 border-primary py-8">
                    <p className="font-mono text-sm tracking-[0.2em] text-accent">{reason.index}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">{reason.title}</h3>
                    <p className="mt-3 leading-relaxed text-secondary">{reason.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
