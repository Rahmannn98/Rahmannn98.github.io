"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, PanelsTopLeft, Route } from "lucide-react";
import { chapters } from "@/app/data/chapters";
import SectionGlow from "../animations/SectionGlow";
import styles from "./Journey.module.css";

function Preview({ current }: { current: number }) {
  const { caption, year } = chapters[current];
  return (
    <figure className={styles.preview}>
      <div className={styles.frame}>
        {chapters.map(({ slug, photo }, index) => (
          <div
            key={slug}
            className={styles.layer}
            data-revealed={index <= current}
            aria-hidden={index !== current}
          >
            {photo ? (
              <Image src={photo.thumbnail} width={photo.width} height={photo.height} alt={photo.alt} />
            ) : (
              <div className={styles.sketch} aria-hidden><PanelsTopLeft strokeWidth={0.6} /></div>
            )}
          </div>
        ))}
      </div>
      <figcaption><span>{year}</span>{caption}</figcaption>
    </figure>
  );
}

export default function Journey() {
  const timeline = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 50%", "end 50%"] });
  // The rail connects the centres of equal-height rows.
  const inset = 0.5 / chapters.length;
  const fill = useTransform(scrollYProgress, [inset, 1 - inset], [0, 1]);
  const nearest = useTransform(fill, (value) => Math.round(value * (chapters.length - 1)));
  useMotionValueEvent(nearest, "change", setActive);
  const current = preview ?? active;

  return (
    <section id="journey" aria-labelledby="journey-title" className={styles.journey}>
      <SectionGlow intensity="soft" />
      <div className={styles.layout}>
        <header className={styles.intro}>
          <div className={styles.label}><Route size={18} aria-hidden /> Field notes / 2022–2026</div>
          <h2 id="journey-title">How I <span>Got Here</span></h2>
          <p>Five years of learning to design, lead teams and build apps. Pick a chapter to read the story.</p>
          <Preview current={current} />
        </header>
        <div className={styles.timeline}>
          <div className={styles.rail} style={{ insetBlock: `${inset * 100}%` }} aria-hidden>
            <motion.div className={styles.fill} style={{ scaleY: fill }} />
          </div>
          <ol ref={timeline} className={styles.list}>
            {chapters.map((chapter, index) => (
              <li key={chapter.slug} className={styles.row} data-active={current === index}>
                <Link
                  className={styles.card}
                  href={`/journey/${chapter.slug}/`}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(index); }}
                  onPointerLeave={() => setPreview(null)}
                  onFocus={(event) => { if (event.target.matches(":focus-visible")) setPreview(index); }}
                  onBlur={() => setPreview(null)}
                >
                  <span className={styles.watermark} aria-hidden>{chapter.year.slice(-4)}</span>
                  <span className={styles.label}><strong>{chapter.year}</strong> / {chapter.topic}</span>
                  <ArrowUpRight className={styles.arrow} size={20} aria-hidden />
                  <span className={styles.title}>{chapter.title}</span>
                  <span className={styles.summary}>{chapter.summary}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
