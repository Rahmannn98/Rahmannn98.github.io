"use client";

import ArrowLink from "../ui/ArrowLink";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/projects/[slug]/page.module.css";

type Section = { anchor: string; label: string };

type Props = {
  sections: Section[];
  backSection: "projects" | "journey";
  navigationLabel: string;
};

export default function DetailNavigation({ sections, backSection, navigationLabel }: Props) {
  const [active, setActive] = useState("overview");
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
    const menu = list.current;
    const link = menu?.querySelector<HTMLElement>("[aria-current]");
    if (!menu || !link) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }, [active]);

  return (
    <nav className={styles.caseNav} aria-label={navigationLabel}>
      <ArrowLink className={styles.returnLink} backSection={backSection} />
      <strong>On this page</strong>
      <ol ref={list}>
        {sections.map(({ anchor, label }) => (
          <li key={anchor}>
            <a href={`#${anchor}`} aria-current={anchor === active ? "location" : undefined}>{label}</a>
          </li>
        ))}
      </ol>
      <div className={styles.sectionPicker}>
        <select aria-label="Jump to section" value={active} onChange={(event) => {
          const id = event.currentTarget.value;
          if (location.hash === "#" + id) document.getElementById(id)?.scrollIntoView();
          else location.hash = id;
        }}>
          {sections.map(({ anchor, label }) => <option key={anchor} value={anchor}>{label}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden />
      </div>
    </nav>
  );
}
