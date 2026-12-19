"use client";

import { createContext, useContext, useEffect, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

// Home 0, Services 10, archived details 11–18, FAQ 20, Book a repair 30.
const SERVICE_IDS = [
  "tv",
  "laptop",
  "refrigerator",
  "microwave",
  "washing-machine",
  "air-conditioner",
  "projector",
  "home-theatre",
];

const RANK: Record<string, number> = {
  "/": 0,
  "/services": 10,
  "/faq": 20,
  "/book-a-repair": 30,
};

function cleanPathname(href: string): string {
  try {
    const url = new URL(href, window.location.origin);
    let path = url.pathname;
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return path || "/";
  } catch {
    return "/";
  }
}

function rankPath(href: string): number {
  const cleanPath = cleanPathname(href);
  if (RANK[cleanPath] !== undefined) return RANK[cleanPath];
  if (cleanPath.startsWith("/services/")) {
    const id = cleanPath.split("/")[2];
    const idx = SERVICE_IDS.indexOf(id);
    if (idx !== -1) return 11 + idx;
  }
  return 50;
}

interface CommitJob {
  path: string;
  id: number;
  resolve: () => void;
}

interface RouteCoordinatorContextValue {
  navigate: (href: string) => void;
}

const RouteCoordinatorContext = createContext<RouteCoordinatorContextValue | null>(null);

export function useRouteCoordinator() {
  const ctx = useContext(RouteCoordinatorContext);
  if (!ctx) {
    throw new Error("useRouteCoordinator must be used within RouteCoordinatorProvider");
  }
  return ctx;
}

export default function RouteCoordinatorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const currentId = useRef(0);
  const wait = useRef<CommitJob | null>(null);
  const transitionRef = useRef<ViewTransition | null>(null);

  const settle = useCallback((id: number) => {
    if (id !== currentId.current) return;
    // Release the snapshot but keep a late route eligible for scroll and focus.
    wait.current?.resolve();
    transitionRef.current = null;
    delete document.documentElement.dataset.traveling;
  }, []);

  // Back/Forward wins: cancel pending visual work, let Next restore the
  // history entry and scroll without a second push or synthetic click.
  useEffect(() => {
    const onPopState = () => {
      currentId.current += 1;
      const job = wait.current;
      wait.current = null;
      job?.resolve();
      try {
        transitionRef.current?.skipTransition?.();
      } catch {
        // already settled
      }
      transitionRef.current = null;
      delete document.documentElement.dataset.traveling;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const destPath = cleanPathname(href);
      const current = rankPath(pathname);
      const destination = rankPath(href);
      const d = Math.sign(destination - current);

      // Same rank, unknown paths, and non-ranked targets use normal navigation.
      if (d === 0 || current === 50 || destination === 50) {
        router.push(href, { scroll: false });
        return;
      }

      const id = ++currentId.current;
      const reduceMotion =
        typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

      const html = document.documentElement;
      const isForward = d === 1;
      html.style.setProperty("--enter", isForward ? "100%" : "-100%");
      html.style.setProperty("--exit", isForward ? "-100%" : "100%");
      html.setAttribute("data-dir", isForward ? "forward" : "reverse");

      // Settle any previous outstanding job so its capture can never hang.
      if (wait.current) {
        const prev = wait.current;
        wait.current = null;
        prev.resolve();
      }

      let timeoutId: ReturnType<typeof setTimeout> | null = null;
      const armTimeout = () => {
        timeoutId = setTimeout(() => {
          if (id !== currentId.current || wait.current?.id !== id) return;
          // 700ms without commit: release the gate, keep the push alive;
          // scroll/focus finish on the matching mount (effect below).
          try {
            transitionRef.current?.skipTransition?.();
          } catch {
            // already settled
          }
          settle(id);
        }, 700);
      };

      const hasVTAPI = typeof document !== "undefined" && "startViewTransition" in document;

      if (hasVTAPI && !reduceMotion) {
        html.dataset.traveling = "true";
        const transition = document.startViewTransition(() => {
          if (id !== currentId.current) return;
          // Create the commit-gate promise before push (MOTION.md fragment).
          const promise = new Promise<void>((resolve) => {
            wait.current = { path: destPath, id, resolve };
          });
          armTimeout();
          router.push(href, { scroll: false });
          return promise;
        });
        transitionRef.current = transition;
        // Skipping a snapshot rejects ready even when finished resolves normally.
        transition.ready.catch(error => {
          if (error?.name !== "AbortError") console.error(error);
        });
        transition.finished
          .then(() => {
            if (timeoutId) clearTimeout(timeoutId);
            settle(id);
          })
          .catch(() => {
            if (timeoutId) clearTimeout(timeoutId);
            settle(id);
          });
      } else {
        // No snapshot API or reduced motion: still register the gate so the
        // commit effect resets scroll and focuses main.
        const promise = new Promise<void>((resolve) => {
          wait.current = { path: destPath, id, resolve };
        });
        void promise;
        armTimeout();
        router.push(href, { scroll: false });
        window.setTimeout(() => settle(id), 900);
      }
    },
    [router, pathname, settle],
  );

  // Commit effect keyed on usePathname: resolve when the destination main
  // with matching data-path exists inside the actual page.
  useEffect(() => {
    const job = wait.current;
    if (
      job &&
      job.id === currentId.current &&
      pathname === job.path &&
      document.getElementById("main")?.dataset.path === pathname
    ) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      wait.current = null;
      job.resolve();
      document.getElementById("main")?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <RouteCoordinatorContext.Provider value={{ navigate }}>{children}</RouteCoordinatorContext.Provider>
  );
}

export { RouteCoordinatorProvider };
