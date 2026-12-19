"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { getService, type Service } from "@/data/services";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";
import Reveal from "./Reveal";

type Chapter = {
  service: Service;
  title: string;
  body: string;
};

const chapterCopy: Record<string, { title: string; body: string }> = {
  tv: {
    title: "Picture first, questions after.",
    body: "A blank screen or silent set is rarely the whole story. We trace power, panel and board faults until the picture is back.",
  },
  refrigerator: {
    title: "Cold, steady, quiet again.",
    body: "Warm corners, ice build-up and the hum that turned into a rattle — cooling faults diagnosed before food is at risk.",
  },
  "washing-machine": {
    title: "Cycles that finish.",
    body: "Drums that stop mid-wash, pumps that will not drain and cycles that never end. Back to a full, finished wash.",
  },
  projector: {
    title: "The big screen, bright again.",
    body: "Dim lamps, soft focus and colour drift put right, so the projector throws a sharp picture worth gathering for.",
  },
};

const chapters: Chapter[] = (["tv", "refrigerator", "washing-machine", "projector"] as const)
  .map((id) => {
    const service = getService(id);
    const copy = chapterCopy[id];
    return service && copy ? { service, title: copy.title, body: copy.body } : null;
  })
  .filter((chapter): chapter is Chapter => chapter !== null);

function chapterRanges(index: number, total: number) {
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;
  const fadeInEnd = start + seg * 0.32;
  const exitEnd = Math.min(1, end + seg * 0.32);
  // Overlapping crossfades: a chapter fades out over the same window the
  // next chapter fades in, so no scroll position renders a blank frame.
  let input: number[];
  let output: number[];
  if (index === 0) {
    input = [0, end, exitEnd, 1];
    output = [1, 1, 0, 0];
  } else if (index === total - 1) {
    input = [start, fadeInEnd, 1];
    output = [0, 1, 1];
  } else {
    input = [start, fadeInEnd, end, exitEnd, 1];
    output = [0, 1, 1, 0, 0];
  }
  return { start, end, fadeInEnd, input, output };
}

function ChapterVisual({
  progress,
  index,
  total,
  chapter,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  chapter: Chapter;
}) {
  const { start, end, fadeInEnd, input, output } = chapterRanges(index, total);
  const opacity = useTransform(progress, input, output);
  const scale = useTransform(progress, [start, end], [1.12, 1.04]);
  const clipPath = useTransform(
    progress,
    index === 0 ? [0, 0.001] : [start, fadeInEnd],
    index === 0
      ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
      : ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ opacity, scale, clipPath, zIndex: index }}
    >
      <Image
        src={chapter.service.image}
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 55vw"
        className="object-cover"
        priority={index === 0}
      />
    </motion.div>
  );
}

function ChapterText({
  progress,
  index,
  total,
  chapter,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  chapter: Chapter;
  active: boolean;
}) {
  const { start, end, input, output } = chapterRanges(index, total);
  const opacity = useTransform(progress, input, output);
  const y = useTransform(progress, [start, end], [28, -28]);
  const Icon = chapter.service.icon;

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, y }}
      aria-hidden={!active}
    >
      <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9DB9FF]">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {chapter.service.index} — {chapter.service.name}
      </p>
      <h3 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight xl:text-5xl">
        {chapter.title}
      </h3>
      <p className="mt-5 max-w-md text-base leading-relaxed text-secondary-on-dark">
        {chapter.body}
      </p>
      <ul className="mt-7 flex flex-wrap gap-2" aria-label={`Common ${chapter.service.name.toLowerCase()} faults`}>
        {chapter.service.faults.map((fault) => (
          <li
            key={fault}
            className="rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs text-white/85"
          >
            {fault}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function StackedChapters({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {chapters.map((chapter) => {
        const Icon = chapter.service.icon;
        return (
          <Reveal key={chapter.service.id}>
            <article className="border-t border-white/10 py-10 first:border-t-0 first:pt-2">
              <div className="relative overflow-hidden rounded-lg">
                <Image
                  src={chapter.service.image}
                  alt={chapter.service.imageAlt}
                  width={1200}
                  height={900}
                  sizes="100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9DB9FF]">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {chapter.service.index} — {chapter.service.name}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{chapter.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-secondary-on-dark">{chapter.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Common ${chapter.service.name.toLowerCase()} faults`}>
                {chapter.service.faults.map((fault) => (
                  <li
                    key={fault}
                    className="rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs text-white/85"
                  >
                    {fault}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function ScrollShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length + 0.16)));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section className="border-t border-white/10 bg-primary text-white" aria-labelledby="showcase-heading">
      <div className="mx-auto w-full max-w-7xl px-5 pt-24 md:px-8 lg:pt-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-secondary-on-dark">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Scroll — four restorations
            </p>
            <h2 id="showcase-heading" className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
              Everyday machines,{" "}
              <span className="font-serif italic font-normal text-[#9DB9FF]">back to life.</span>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-secondary-on-dark lg:col-span-5 lg:justify-self-end">
            Keep scrolling. Each appliance returns in turn — screen lit,
            cooling steady, drum turning, picture sharp again.
          </p>
        </div>
      </div>

      <>
          <div
            ref={trackRef}
            className={reduceMotion ? "hidden" : "relative hidden lg:block"}
            style={{ height: `${chapters.length * 85}vh` }}
          >
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
              <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-8 xl:grid-cols-12">
                <div className="relative min-h-[380px] xl:col-span-5">
                  {chapters.map((chapter, index) => (
                    <ChapterText
                      key={chapter.service.id}
                      progress={scrollYProgress}
                      index={index}
                      total={chapters.length}
                      chapter={chapter}
                      active={index === active}
                    />
                  ))}
                </div>
                <div className="relative h-[64vh] overflow-hidden rounded-lg border border-white/10 xl:col-span-7">
                  {chapters.map((chapter, index) => (
                    <ChapterVisual
                      key={chapter.service.id}
                      progress={scrollYProgress}
                      index={index}
                      total={chapters.length}
                      chapter={chapter}
                    />
                  ))}
                </div>
              </div>

              <div className="absolute inset-x-8 bottom-10 mx-auto flex w-full max-w-7xl items-center gap-5">
                <span className="font-mono text-xs tracking-[0.18em] text-secondary-on-dark">
                  {String(active + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                </span>
                <span className="relative h-px flex-1 overflow-hidden bg-white/15">
                  <motion.span
                    className="absolute inset-0 origin-left bg-accent"
                    style={{ scaleX: scrollYProgress }}
                  />
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-on-dark xl:block">
                  {chapters[active].service.name}
                </span>
              </div>
            </div>
          </div>

          <div className={`mx-auto w-full max-w-7xl px-5 pb-24 pt-10 md:px-8 ${reduceMotion ? "" : "lg:hidden"}`}>
            <StackedChapters />
          </div>
      </>
    </section>
  );
}
