"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import SectionGlow from "../animations/SectionGlow";
import styles from "./Contact.module.css";

export function ContactWordmark() {
  const wordmark = useRef<HTMLSpanElement>(null);
  const visible = useInView(wordmark);

  return (
    <span ref={wordmark} className={styles.wordmark} data-visible={visible} aria-hidden="true">
      RAHMAN
    </span>
  );
}

export default function ContactMotion({ children, className }: { children: ReactNode; className: string }) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const curtain = useTransform(scrollYProgress, [0, 1], ["-38svh", "0svh"]);

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title"
      className={`${styles.contact} ${className}`} data-playing={inView}>
      <SectionGlow intensity="strong" />
      <motion.div className={styles.stage} style={{ y: curtain }}>
        {children}
      </motion.div>
    </section>
  );
}
