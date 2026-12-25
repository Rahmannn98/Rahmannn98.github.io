"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * ShutterText — port of the 21st.dev "@daiwiikharihar17147"
 * Hero Shutter Text reference.
 *
 * Each character is drawn three times, clipped into horizontal
 * bands (0-35%, 35-65%, 65-100%). The bands sweep across the glyph
 * in alternating directions while the base character un-blurs
 * behind them, staggered 0.04s per character.
 */
export default function ShutterText({
  text,
  interval = 5000,
}: {
  text: string;
  /** Ulangi animasi shutter tiap berapa ms (default 5 detik). */
  interval?: number;
}) {
  const chars = Array.from(text);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!interval || interval <= 0) return;
    const id = setInterval(() => setCycle((c) => c + 1), interval);
    return () => clearInterval(id);
  }, [interval]);

  return (
    <span className="shutter-text" aria-label={text}>
      <span aria-hidden="true" key={cycle}>
        {chars.map((char, i) => (
          <span key={i} className="shutter-text__char">
            <motion.span
              className="shutter-text__base"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: i * 0.04 + 0.3, duration: 0.8 }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
            <motion.span
              className="shutter-text__band shutter-text__band--top"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "100%", opacity: [0, 1, 0] }}
              transition={{ duration: 0.7, delay: i * 0.04, ease: "easeInOut" }}
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 35%, 0 35%)" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
            <motion.span
              className="shutter-text__band shutter-text__band--mid"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: "-100%", opacity: [0, 1, 0] }}
              transition={{ duration: 0.7, delay: i * 0.04 + 0.1, ease: "easeInOut" }}
              style={{ clipPath: "polygon(0 35%, 100% 35%, 100% 65%, 0 65%)" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
            <motion.span
              className="shutter-text__band shutter-text__band--bot"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "100%", opacity: [0, 1, 0] }}
              transition={{ duration: 0.7, delay: i * 0.04 + 0.2, ease: "easeInOut" }}
              style={{ clipPath: "polygon(0 65%, 100% 65%, 100% 100%, 0 100%)" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}
