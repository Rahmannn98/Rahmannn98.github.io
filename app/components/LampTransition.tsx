"use client";

import { motion } from "framer-motion";

type LampTransitionProps = {
  color?: string;
  className?: string;
};

/**
 * Pure glowing emerald lamp transition centered cleanly without
 * conflicting CSS translateX transforms (so framer-motion scale
 * animations always expand symmetrically from the center).
 */
export default function LampTransition({
  color = "#00f2a3",
  className,
}: LampTransitionProps) {
  return (
    <div
      className={"lamp-divider" + (className ? " " + className : "")}
      style={{ "--lamp-color": color } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="lamp-divider__anchor">
        <motion.div
          initial={{ opacity: 0.25, scaleX: 0.35 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lamp-divider__bar"
        />
      </div>
      <div className="lamp-divider__anchor lamp-divider__anchor--glow">
        <motion.div
          initial={{ opacity: 0.15, scale: 0.65 }}
          whileInView={{ opacity: 0.78, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="lamp-divider__glow-core"
        />
      </div>
      <div className="lamp-divider__anchor">
        <motion.div
          initial={{ opacity: 0.1, scaleY: 0.55 }}
          whileInView={{ opacity: 0.6, scaleY: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="lamp-divider__cone"
        />
      </div>
    </div>
  );
}
