"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import RouteLink from "../RouteLink";
import s from "./studio.module.css";

type Entry = { id: string; label: string; index: string };

export default function RepairIndex({ items }: { items: Entry[] }) {
  const [preview, setPreview] = useState({ current: items[0].id, previous: "" });

  function show(id: string) {
    setPreview((frame) => frame.current === id ? frame : { current: id, previous: frame.current });
  }

  return (
    <ol className={s.index}>
      {items.map(({ id, label, index }) => (
        <li key={id} data-active={preview.current === id} data-previous={preview.previous === id}
          onFocus={() => show(id)} onPointerEnter={() => show(id)}>
          <RouteLink href={`/book-a-repair?service=${id}`}>
            <span className={s.number} aria-hidden="true">{index}</span>
            <span className={s.preview}>
              <Image src={`/studio/${id}.webp`} width={615} height={615} alt="" unoptimized />
            </span>
            <span className={s.label}><span className="sr-only">Book a repair for </span>{label}</span>
            <ArrowUpRight aria-hidden="true" />
          </RouteLink>
        </li>
      ))}
    </ol>
  );
}
