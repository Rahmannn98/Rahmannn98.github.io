"use client";

import type { ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

type StackingProjectCardProps = {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: ReactNode;
};

/**
 * Port of the scroll-driven stacking behavior from
 * 21st.dev "@nikhiljainsam/components/stacking-cards".
 *
 * Each card pins near the top of the viewport with a small staggered
 * offset and smoothly scales down as subsequent cards scroll over it.
 */
export default function StackingProjectCard({
  index,
  total,
  progress,
  children,
}: StackingProjectCardProps) {
  const targetScale = 1 - (total - index - 1) * 0.045;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className="project-stack__item"
      style={{ top: `calc(108px + ${index * 24}px)` }}
    >
      <motion.div
        className="project-stack__motion"
        style={{ scale, transformOrigin: "top center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
