"use client";

import { useRouteCoordinator } from "./RouteCoordinator";

interface RouteLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function RouteLink({
  href,
  children,
  className,
  "aria-current": ariaCurrent,
  onClick: propOnClick,
}: RouteLinkProps) {
  const { navigate } = useRouteCoordinator();

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    propOnClick?.(event);
    if (event.defaultPrevented) return;

    // Modified clicks, anchors, downloads, external URLs: normal navigation.
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    // Only handle trusted internal hrefs.
    try {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
    } catch {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      aria-current={ariaCurrent}
      // Preserve built-in route announcer behavior: Next handles focus/announce
      // on router.push; we call router.push via the coordinator so titles/announcers work.
    >
      {children}
    </a>
  );
}
