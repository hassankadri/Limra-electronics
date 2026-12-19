"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import RouteLink from "../RouteLink";
import { Signature, Book, destinations } from "./StudioBrand";
import s from "./studio.module.css";

export function StudioNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const links = (
    <>
      <a href="#main" aria-current="page" onClick={close}>Home</a>
      {destinations.map(([name, path]) => (
        <RouteLink key={path} href={path} onClick={close}>{name}</RouteLink>
      ))}
    </>
  );

  return (
    <header className={s.header} data-view-transition-name="mast">
      <Signature />
      <nav aria-label="Main">{links}</nav>
      <Book compact />
      <button type="button" aria-haspopup="dialog" aria-label="Open menu"
        onClick={() => dialog.current?.showModal()}>
        <Menu aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-label="Site menu"
        onClick={(event) => { if (event.target === dialog.current) close(); }}>
        <div>
          <button type="button" aria-label="Close menu" onClick={close}><X aria-hidden="true" /></button>
          <nav aria-label="Mobile">{links}
            <RouteLink href="/book-a-repair" onClick={close}>Book a repair</RouteLink>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
