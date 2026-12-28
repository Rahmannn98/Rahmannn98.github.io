"use client";

import { motion } from "framer-motion";
import styles from "./LampTransition.module.css";

type LampTransitionProps = {
  color?: string;
  overlay?: boolean;
};

/**
 * Pure glowing emerald lamp transition centered cleanly without
 * conflicting CSS translateX transforms (so framer-motion scale
 * animations always expand symmetrically from the center).
 */
export default function LampTransition({
  color = "#00f2a3",
  overlay = false,
}: LampTransitionProps) {
  return (
    <div
      className={overlay ? `${styles.lampDivider} ${styles.lampDividerAbout}` : styles.lampDivider}
      style={{ "--lamp-color": color } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.anchor}>
        <motion.div
          initial={{ opacity: 0.25, scaleX: 0.35 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className={styles.bar}
        />
      </div>
      <div className={`${styles.anchor} ${styles.anchorGlow}`}>
        <motion.div
          initial={{ opacity: 0.15, scale: 0.65 }}
          whileInView={{ opacity: 0.78, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className={styles.glowCore}
        />
      </div>
      <div className={styles.anchor}>
        <motion.div
          initial={{ opacity: 0.1, scaleY: 0.55 }}
          whileInView={{ opacity: 0.6, scaleY: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className={styles.cone}
        />
      </div>
    </div>
  );
}
