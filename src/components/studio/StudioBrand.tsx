import { ArrowUp, ArrowUpRight } from "lucide-react";
import RouteLink from "../RouteLink";
import s from "./studio.module.css";

export const destinations = [
  ["Services", "/services"],
  ["FAQ", "/faq"],
];

export function Signature() {
  return (
    <a className={s.brand} href="#main" aria-label="Limra Electronics home">
      <svg viewBox="0 0 46 40" aria-hidden="true" fill="currentColor">
        <path d="M12 1h9L10 31h34l-3 8H0zM25 1h9l-7 19h16l-3 8H15z" />
      </svg>
      <span>Limra<small>Electronics</small></span>
    </a>
  );
}

export function Book({ compact = false }: { compact?: boolean }) {
  return (
    <RouteLink className={compact ? s.compact : s.action} href="/book-a-repair">
      Book a repair <ArrowUpRight aria-hidden="true" />
    </RouteLink>
  );
}

export function StudioFooter() {
  return (
    <footer className={s.footer}>
      <Signature />
      <nav aria-label="Footer">
        {destinations.map(([name, path]) => <RouteLink key={path} href={path}>{name}</RouteLink>)}
      </nav>
      <a href="#main">Back to top <ArrowUp aria-hidden="true" /></a>
    </footer>
  );
}
