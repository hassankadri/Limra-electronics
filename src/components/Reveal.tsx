"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useMountedReducedMotion } from "@/hooks/useMountedReducedMotion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** Restrained fade-and-rise entrance. Static final state under reduced motion. */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useMountedReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
