"use client";

import { useEffect, useState } from "react";
import styles from "./TypingText.module.css";

/**
 * TypingText — port of the 21st.dev "@erikvalencia1"
 * Morphing Text reference.
 *
 * The current word erases right-to-left, then the next word
 * types in left-to-right, with a blinking caret at the end.
 * Reference timings: morph 800ms (20 steps of 40ms),
 * switch word every `interval` ms (default 3000).
 */
export default function TypingText({
  words,
  interval = 3000,
}: {
  words: string[];
  /** Ganti kata tiap berapa ms (default 3 detik, sama seperti referensi). */
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(words[0] ?? "");

  const current = words[index % words.length];
  const next = words[(index + 1) % words.length];

  useEffect(() => {
    if (words.length < 2) return;
    let step = 0;
    const tick = setInterval(() => {
      step++;
      const progress = step / 20;
      if (progress < 0.5) {
        const length = Math.floor(current.length * (1 - progress * 2));
        setDisplay(current.slice(0, length));
      } else {
        const length = Math.floor(next.length * (progress - 0.5) * 2);
        setDisplay(next.slice(0, length));
      }
      if (step >= 20) {
        clearInterval(tick);
        setDisplay(next);
      }
    }, 800 / 20);
    const advance = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => {
      clearInterval(tick);
      clearTimeout(advance);
    };
  }, [index, current, next, interval, words.length]);

  return (
    <span className={styles.morphingText}>
      <span className={styles.sr}>{words.join(", ")}</span>
      <span aria-hidden="true">
        {display}
        <span className={styles.caret} />
      </span>
    </span>
  );
}
