"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./Contact.module.css";

export default function ContactMotion({ children, className }: { children: ReactNode; className: string }) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const curtain = useTransform(scrollYProgress, [0, 1], ["-38svh", "0svh"]);

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title"
      className={`${styles.contact} ${className}`} data-playing={inView}>
      <motion.div className={styles.stage} style={{ y: reducedMotion ? 0 : curtain }}>
        {children}
      </motion.div>
    </section>
  );
}
