"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { strokes } from "./blueprintStrokes";
import styles from "./ContactBlueprint.module.css";

function Measure({ transform }: { transform: string }) {
  return (
    <g transform={transform} strokeWidth="1">
      {strokes("M0 0H210", 850, 750)}
      {strokes("M9-3 0 0 9 3M201-3 210 0 201 3", 1470, 360)}
      <path d="M0-10V27M210-10V27" strokeDasharray="3 4" style={{ animationDelay: "1250ms" }} />
    </g>
  );
}

export default function ContactBlueprint({ className }: { className: string }) {
  const trigger = useRef<HTMLSpanElement>(null);
  const visible = useInView(trigger);
  return (
    <span className={className} aria-hidden data-artwork="contact" data-visible={visible}>
      <span className={styles.trigger} ref={trigger} />
      <svg className={styles.art} viewBox="0 0 1440 420" fill="none" stroke="#e4f3ee"
        strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(86 156) rotate(-12 112 78)">
          <Measure transform="translate(7 194) scale(1 -1)" />
          <g opacity=".55" strokeDasharray="4 6">
            {strokes("M-29 0H256M-29 156H256M0-50V178M224-50V178M-18-14 248 174M242-14-22 174", 0, 900, 130)}
          </g>
          <rect width="224" height="156" rx="9" strokeWidth="2" pathLength={1} />
          {strokes("M3 4 101 83Q112 92 123 83L221 4M3 152 87 72M221 152 137 72M4 12 98 89Q112 100 126 89L220 12", 380, 850, 160)}
          {strokes("M19 133H50M19 140H64M-18 0V156M-21 8-18 0-15 8M-21 148-18 156-15 148", 1160, 530, 115)}
          <circle cx="112" cy="78" r="29" strokeDasharray="2 5" style={{ animationDelay: "1130ms" }} />
        </g>
        <g strokeDasharray="6 7">
          {strokes("M82 186C6 128 114 64 169 104S138 159 156 106 273 25 373 106M315 258Q385 244 432 171", 940, 1050, 220)}
        </g>
        <g transform="translate(1244 208) rotate(16)">
          <circle r="110" strokeWidth="2" pathLength={1} />
          <circle r="120" strokeDasharray="2 7" style={{ animationDelay: "520ms" }} />
          <ellipse rx="49" ry="110" pathLength={1} style={{ animationDelay: "310ms" }} />
          <ellipse rx="88" ry="110" pathLength={1} style={{ animationDelay: "510ms" }} />
          {strokes("M-110 0H110M0-110V110M-97-52Q0-23 97-52M-97 52Q0 23 97 52M-71-84Q0-58 71-84M-71 84Q0 58 71 84", 480, 740, 140)}
          <path d="M0-152V152M-154 0H154" strokeDasharray="4 5" />
          <ellipse rx="157" ry="46" transform="rotate(-48)" strokeDasharray="7 6" style={{ animationDelay: "1170ms" }} />
          <circle cx="91" cy="-76" r="5" pathLength={1} style={{ animationDelay: "1620ms", animationDuration: "440ms" }} />
        </g>
        <g transform="translate(997 145) rotate(-11)" strokeWidth="2">
          {strokes("M0 32 133 0 93 91 62 58 38 74 40 44Z", 670, 1050)}
          {strokes("M40 44 133 0 52 51 38 74M52 51 62 58", 1080, 810)}
          <g strokeWidth="1">{strokes("M-17 36H10M-26 46H25M-8 56H17", 1440, 450)}</g>
        </g>
        <path d="M979 201C934 239 1018 341 1136 299" strokeDasharray="5 7" style={{ animationDelay: "1320ms" }} />
        <Measure transform="translate(1139 59)" />
        {["63 79", "1380 320"].map((position, i) => (
          <g key={position} transform={`translate(${position})`}>
            <circle r="10" pathLength={1} style={{ animationDelay: `${1320 + i * 120}ms`, animationDuration: "520ms" }} />
            {strokes("M-20 0H20M0-20V20", 1540 + i * 120, 450)}
          </g>
        ))}
        {["300 54", "1387 92", "72 337", "1087 340"].map((position, i) => (
          <g key={position} transform={`translate(${position})`}>
            {strokes("M0-15Q1-1 12 0Q1 1 0 15Q-1 1-12 0Q-1-1 0-15Z", 1580 + i * 120, 650)}
          </g>
        ))}
      </svg>
    </span>
  );
}
