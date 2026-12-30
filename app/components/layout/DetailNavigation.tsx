"use client";

import ArrowLink from "../ui/ArrowLink";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "@/app/projects/[slug]/page.module.css";

type Section = { anchor: string; label: string };

type Props = {
  sections: Section[];
  backSection: "projects" | "journey";
  navigationLabel: string;
};

export default function DetailNavigation({ sections, backSection, navigationLabel }: Props) {
  const [active, setActive] = useState("overview");
  const [open, setOpen] = useState(false);
  const listId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const targets = sections.map(({ anchor }) => document.getElementById(anchor));
    let frame = 0;

    function update() {
      frame = 0;
      const end = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(104, Math.min(180, window.innerHeight * .22));
      // Short chapters can share the same final scroll position on tall screens.
      const requested = end && targets.find((target) =>
        target && target.id === location.hash.slice(1) && target.getBoundingClientRect().top >= 0
      );
      const current = requested || targets.findLast((target) => target && (end || target.getBoundingClientRect().top <= threshold));
      setActive(current?.id ?? "overview");
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !trigger.current?.contains(event.target) && !list.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    }
    const desktop = window.matchMedia("(min-width: 1025px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => {
    const menu = list.current;
    const link = menu?.querySelector<HTMLElement>("[aria-current]");
    if (!menu || !link) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }, [active, open]);

  return (
    <nav className={styles.caseNav} aria-label={navigationLabel}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <ArrowLink className={styles.returnLink} backSection={backSection} />
      <strong>On this page</strong>
      <button type="button" ref={trigger} className={styles.sectionPicker}
        data-button="secondary" data-accent="mint" aria-expanded={open}
        aria-controls={listId} onClick={() => setOpen(!open)}>
        <span>{sections.find(({ anchor }) => anchor === active)?.label ?? "Overview"}</span>
        <ChevronDown size={16} aria-hidden />
      </button>
      <ol ref={list} id={listId} data-open={open}>
        {sections.map(({ anchor, label }) => (
          <li key={anchor}>
            <a href={`#${anchor}`} aria-current={anchor === active ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
              {anchor === active && <Check size={16} aria-hidden />}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
