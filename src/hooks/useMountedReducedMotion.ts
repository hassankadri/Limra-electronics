import { useEffect, useState } from "react";

/**
 * Reduced-motion flag that is always `false` during SSR and the first
 * client render, then settles to the OS preference after mount.
 * Also reacts to preference changes after mount (Gate 4 finding).
 */
export function useMountedReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(mq.matches);
      setMounted(true);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return mounted && reduced;
}
