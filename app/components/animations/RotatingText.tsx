"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./RotatingText.module.css";

export type RotatingTextProps = {
  words: string[];
  interval?: number;
  className?: string;
  charClassName?: string;
};

/**
 * Text Morph — port of the 21st.dev "@amanshakya307" component.
 * Rotates through words every interval ms. Container slides y 5->0 / 0->-5,
 * each character un-blurs blur(5px)->blur(0px) over 0.3s with 0.03s stagger.
 */
export default function RotatingText({
  words,
  interval = 2500,
  className,
  charClassName,
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval,
    );
    return () => clearInterval(id);
  }, [words.length, interval]);

  if (!words.length) return null;

  const word = words[index] ?? words[0];
  const chars = Array.from(word);
  const rootClass = className ? `${styles.textMorph} ${className}` : styles.textMorph;

  return (
    <span className={rootClass}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          className="flex gap-[0.5px] overflow-hidden"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.4 }}
          aria-hidden="true"
        >
          {chars.map((char, i) => (
            <motion.span
              key={i}
              className={charClassName}
              initial={{ opacity: 0, y: 5, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -5, filter: "blur(5px)" }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
