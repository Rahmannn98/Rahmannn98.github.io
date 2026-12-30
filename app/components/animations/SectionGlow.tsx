"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./SectionGlow.module.css";

type Intensity = "soft" | "medium" | "strong";

export default function SectionGlow({ intensity }: { intensity: Intensity }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <div ref={ref} className={styles.glow} aria-hidden="true"
      data-intensity={intensity} data-visible={visible} />
  );
}
