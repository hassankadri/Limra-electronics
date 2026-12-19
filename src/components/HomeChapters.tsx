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

type Chapter = {
  service: Service;
  title: string;
  body: string;
};

// Refined revival of the legacy ScrollShowcase sticky-chapter pattern:
// overlapping crossfades with clip reveals, so no scroll position is blank.
const chapterCopy: Record<string, { title: string; body: string }> = {
  laptop: {
    title: "A laptop that won't start",
    body: "A laptop that stays dark could be the screen, the battery or the board. Tell us what happens when you press power — and whether the fan starts.",
  },
  refrigerator: {
    title: "Cold and steady again",
    body: "A warm fridge or ice where it should not be — tell us which compartment changed, and we take it from there.",
  },
  "washing-machine": {
    title: "Cycles that finish",
    body: "A wash that stops halfway matters. Tell us the last stage that worked — filling, turning or draining.",
  },
  projector: {
    title: "Bright again",
    body: "A faint or uneven picture interrupts the room. Note whether it changed cold, or after the projector warmed up.",
  },
};

const chapters: Chapter[] = (["laptop", "refrigerator", "washing-machine", "projector"] as const)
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
  const fadeInEnd = start + seg * 0.22;
  const exitEnd = Math.min(1, end + seg * 0.32);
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

function visualRanges(index: number, total: number) {
  // Controlled choreography: outgoing visual fully exits before the
  // incoming one reveals — no ghosted double-image between chapters.
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;
  if (index === 0) {
    return { input: [0, end - seg * 0.15, end, 1], output: [1, 1, 0, 0] };
  }
  if (index === total - 1) {
    return { input: [start, start + seg * 0.12, 1], output: [0, 1, 1] };
  }
  return {
    input: [start, start + seg * 0.12, end - seg * 0.15, end, 1],
    output: [0, 1, 1, 0, 0],
  };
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
  const { start, end, fadeInEnd } = chapterRanges(index, total);
  const { input, output } = visualRanges(index, total);
  const opacity = useTransform(progress, input, output);
  const scale = useTransform(progress, [start, end], [1.1, 1.0]);
  const x = useTransform(progress, [start, end], [36, -36]);
  const y = useTransform(progress, [start, end], [26, -26]);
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
      style={{ opacity, scale, x, y, clipPath, zIndex: index }}
    >
      <Image
        src={chapter.service.image}
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 55vw"
        className="scale-[1.3] object-contain p-0 drop-shadow-[0_24px_32px_rgba(11,29,51,0.18)]"
        priority={index === 0}
      />
    </motion.div>
  );
}

function textRanges(index: number, total: number) {
  // Hard sequential text exchange: outgoing finishes exiting before the
  // incoming passage starts, so glyphs never overlap (visuals may still
  // crossfade underneath via clip/scale).
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;
  const fade = seg * 0.18;
  if (index === 0) {
    return {
      input: [0, end - fade, end, 1],
      output: [1, 1, 0, 0],
      yInput: [0, end - fade, end],
      yOutput: [0, 0, -12],
    };
  }
  if (index === total - 1) {
    return {
      input: [start, start + fade, 1],
      output: [0, 1, 1],
      yInput: [start, start + fade, 1],
      yOutput: [18, 0, 0],
    };
  }
  return {
    input: [start, start + fade, end - fade, end, 1],
    output: [0, 1, 1, 0, 0],
    yInput: [start, start + fade, end],
    yOutput: [18, 0, -12],
  };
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
  const { input, output, yInput, yOutput } = textRanges(index, total);
  const opacity = useTransform(progress, input, output);
  const y = useTransform(progress, yInput, yOutput);

  return (
    <motion.div className="absolute inset-0" style={{ opacity, y }} aria-hidden={!active}>
      <p className="font-mono text-sm text-accent">
        {chapter.service.index} — {chapter.service.tab}
      </p>
      <h3 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary xl:text-5xl">
        {chapter.title}
      </h3>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary">{chapter.body}</p>
      <p className="mt-7 max-w-md text-base leading-relaxed text-secondary">
        {chapter.service.faults.join("  ·  ")}
      </p>
    </motion.div>
  );
}

function StackedChapters() {
  return (
    <div>
      {chapters.map((chapter) => (
        <article key={chapter.service.id} className="border-t border-line py-10 first:border-t-0 first:pt-2">
          <div className="relative overflow-hidden rounded-md border border-line bg-neutral">
            <Image
              src={chapter.service.image}
              alt={chapter.service.imageAlt}
              width={1200}
              height={900}
              sizes="100vw"
              className="aspect-[3/2] w-full scale-[1.18] object-contain p-6"
            />
          </div>
          <p className="mt-6 font-mono text-sm text-accent">
            {chapter.service.index} — {chapter.service.tab}
          </p>
          <h3 className="mt-3 text-3xl font-medium tracking-[-0.022em] text-primary">{chapter.title}</h3>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-secondary">{chapter.body}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-secondary">{chapter.service.faults.join("  ·  ")}</p>
        </article>
      ))}
    </div>
  );
}

export default function HomeChapters() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMountedReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(chapters.length - 1, Math.max(0, Math.round(value * (chapters.length - 1))));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section id="chapters" data-tone="light" data-ground="#FFFFFF" className="scroll-mt-20 bg-surface text-primary" aria-labelledby="chapters-heading">
      <div className="mx-auto w-full px-5 pt-20 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))] lg:pt-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="chapters-heading"
            tabIndex={-1}
            className="scroll-mt-24 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.032em] text-primary md:text-5xl lg:col-span-7"
          >
            Broken, then working again.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-secondary lg:col-span-5 lg:justify-self-end">
            Four familiar faults, up close. Each one starts with what you notice — not a part number.
          </p>
        </div>
      </div>

      {reduceMotion ? (
        <div className="mx-auto w-full px-5 pb-24 pt-10 md:px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
          <StackedChapters />
        </div>
      ) : (
        <>
          <div
            ref={trackRef}
            className="relative hidden lg:block"
            style={{ height: `${chapters.length * 52}vh` }}
          >
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
              <div className="mx-auto grid w-full items-center gap-12 px-8 xl:grid-cols-12 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
                <div className="relative min-h-[300px] xl:col-span-5">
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
                <div className="relative h-[80vh] xl:col-span-7">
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

              <div className="absolute inset-x-0 bottom-10 mx-auto flex w-full items-center gap-5 px-8 lg:px-[max(48px,calc((100vw_-_1320px)/2))]">
                <span className="font-mono text-sm text-secondary" aria-hidden="true">
                  {String(active + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                </span>
                <span className="relative h-px flex-1 overflow-hidden bg-line" aria-hidden="true">
                  <motion.span className="absolute inset-0 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
                </span>
                <span className="hidden font-mono text-sm text-secondary xl:block" aria-hidden="true">
                  {chapters[active].service.name}
                </span>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full px-5 pb-24 pt-10 md:px-8 lg:hidden">
            <StackedChapters />
          </div>
        </>
      )}
    </section>
  );
}
