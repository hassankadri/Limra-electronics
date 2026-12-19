"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { faqGroups } from "@/data/faq";
import s from "./faq.module.css";

export default function Questions() {
  const [category, setCategory] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const narrow = matchMedia("(max-width: 760px)");
    const update = () => setHorizontal(narrow.matches);
    update();
    narrow.addEventListener("change", update);
    return () => narrow.removeEventListener("change", update);
  }, []);

  function select(index: number, button: HTMLButtonElement) {
    if (index !== category) {
      setCategory(index);
      setOpen(null);
    }
    const row = button.parentElement!;
    if (horizontal) row.scrollLeft = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, tabs = false) {
    const sideways = tabs && horizontal;
    const previous = sideways ? "ArrowLeft" : "ArrowUp";
    const next = sideways ? "ArrowRight" : "ArrowDown";
    if (![next, previous, "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const scope = event.currentTarget.closest(tabs ? '[role="tablist"]' : '[role="tabpanel"]')!;
    const buttons = Array.from(scope.querySelectorAll("button"));
    const i = buttons.indexOf(event.currentTarget);
    const dest = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
      : (i + (event.key === next ? 1 : -1) + buttons.length) % buttons.length;
    buttons[dest].focus();
    if (tabs) select(dest, buttons[dest]);
  }

  return (
    <section id="questions" className={s.questions} aria-labelledby="faq-heading">
      <h2 id="faq-heading" className={s.faqHeading}>Frequently asked questions</h2>
      <div className={s.categories} role="tablist" aria-label="Question categories"
        aria-orientation={horizontal ? "horizontal" : "vertical"}>
        {faqGroups.map(({ title }, i) => (
          <button key={title} role="tab" id={`tab-${i}`} aria-controls={`group-${i}`}
            aria-selected={i === category} tabIndex={i === category ? 0 : -1}
            onKeyDown={event => move(event, true)} onClick={event => select(i, event.currentTarget)}>
            {title}
          </button>
        ))}
      </div>
      {faqGroups.map(({ title, items }, i) => (
        <div key={title} role="tabpanel" id={`group-${i}`} aria-labelledby={`tab-${i}`} hidden={i !== category}
          className={s.panel}>
          <h3>{title === "General" ? "General questions" : title}</h3>
          {items.map(({ question, answer }, j) => {
            const id = `answer-${i}-${j}`;
            const expanded = category === i && open === j;
            return <div key={id} className={s.item}>
              <h4>
                <button aria-expanded={expanded} aria-controls={id}
                  onClick={() => setOpen(expanded ? null : j)} onKeyDown={event => move(event)}>
                  {question}<span aria-hidden="true" />
                </button>
              </h4>
              <div id={id} className={s.answer} aria-hidden={!expanded}>
                <div><p>{answer}</p></div>
              </div>
            </div>;
          })}
        </div>
      ))}
    </section>
  );
}
