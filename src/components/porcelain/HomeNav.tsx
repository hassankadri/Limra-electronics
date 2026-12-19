"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp, Clock, MapPin, Menu, X } from "lucide-react";
import RouteLink from "../RouteLink";
import { siteConfig } from "@/lib/site";
import { DirectLinks } from "./DirectLinks";
import s from "./home.module.css";

function Wordmark() {
  const home = usePathname() === "/";
  const mark = <>
    <svg viewBox="0 0 38 34" fill="none" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" aria-hidden="true">
      <path d="M3 21 9 9m1 17L21 4m-3 26L29 8m-1 17 7-14" />
    </svg>
    Limra Electronics
  </>;
  return home ? <a href="#main" className={s.mark}>{mark}</a>
    : <RouteLink href="/" className={s.mark}>{mark}</RouteLink>;
}

const pages = [["Home", "/"], ["Services", "/services"], ["FAQ", "/faq"]];

function PageLinks({ close }: { close?: () => void }) {
  const path = usePathname();
  return pages.map(([name, url]) => url === path
    ? <a key={url} href="#main" aria-current="page" onClick={close}>{name}</a>
    : <RouteLink key={url} href={url} onClick={close}
        aria-current={url === "/services" && path.startsWith("/services/") ? "location" : undefined}>
        {name}
      </RouteLink>);
}

function BookingLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return usePathname() === "/book-a-repair"
    ? <a href="#enquiry" aria-current="page" className={className} onClick={onClick}>Book a repair</a>
    : <RouteLink href="/book-a-repair" className={className} onClick={onClick}>Book a repair</RouteLink>;
}

export function HomeNav() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const links = <PageLinks close={close} />;

  return <header data-view-transition-name="mast" className={s.bar}>
    <div>
      <Wordmark />
      <nav aria-label="Primary">{links}</nav>
      <BookingLink className={s.button} />
      <button type="button" aria-haspopup="dialog" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
        <Menu aria-hidden="true" />
      </button>
    </div>
    <dialog ref={menu} aria-label="Navigation" onClick={e => { if (e.target === menu.current) close(); }}>
      <div>
        <button type="button" aria-label="Close menu" onClick={close}><X aria-hidden="true" /></button>
        <nav aria-label="Mobile">{links}
          <BookingLink onClick={close} />
        </nav>
      </div>
    </dialog>
  </header>;
}

export function HomeFooter() {
  return <footer className={s.foot}>
    <div className={s.footerBody}>
      <div>
        <Wordmark />
        <p>Independent electronics and home appliance repair.</p>
        {(siteConfig.serviceArea || siteConfig.hours) && (
          <p className={s.footMeta}>
            {siteConfig.serviceArea && <span><MapPin aria-hidden="true" />{siteConfig.serviceArea}</span>}
            {siteConfig.hours && <span><Clock aria-hidden="true" />{siteConfig.hours}</span>}
          </p>
        )}
      </div>
      <div className={s.footerLinks}>
        <nav aria-label="Footer">
          <PageLinks />
          <BookingLink />
        </nav>
        <address><DirectLinks footer /></address>
      </div>
    </div>
    <div className={s.colophon}>
      <small>© 2000 Limra Electronics</small>
      <a href="#main">Back to top <ChevronUp size={18} aria-hidden="true" /></a>
    </div>
  </footer>;
}
