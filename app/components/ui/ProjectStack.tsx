"use client";

import { Children, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import styles from "./ProjectStack.module.css";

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
function StackingProjectCard({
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
      className={styles.item}
      style={{ top: `calc(108px + ${index * 24}px)` }}
    >
      <motion.div
        className={styles.motion}
        style={{ scale, transformOrigin: "top center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function ProjectStack({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });
  const total = Children.count(children);

  return (
    <div ref={listRef} className={styles.list}>
      {Children.map(children, (child, index) => (
        <StackingProjectCard index={index} total={total} progress={scrollYProgress}>
          {child}
        </StackingProjectCard>
      ))}
    </div>
  );
}
