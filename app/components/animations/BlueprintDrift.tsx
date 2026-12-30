"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { strokes } from "./blueprintStrokes";
import styles from "./BlueprintDrift.module.css";

function Guides() {
  return (
    <g strokeWidth="1" opacity=".65">
      <path strokeDasharray="4 5" d="M44 14V262M316 16V262M14 42H346M14 236H346" />
      {strokes("M44 25H316M52 22L44 25L52 28M308 22L316 25L308 28M26 42V236M23 50L26 42L29 50M23 228L26 236L29 228", 80, 620)}
      {strokes("M301 236H331M316 221V251M324 236a8 8 0 1 1-16 0a8 8 0 1 1 16 0", 1410, 580)}
    </g>
  );
}

export default function BlueprintDrift() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <div ref={ref} className={styles.backdrop} data-visible={visible} aria-hidden="true">
      <svg className={styles.pen} viewBox="0 0 360 280">
        <Guides />
        <g transform="translate(154 191) rotate(32)">
          {strokes("M0 0L-43-75Q-25-91-25-112H25Q25-91 43-75ZM-30-112V-128H30V-112ZM-24-128L-20-159H20L24-128", 180, 1160, 210)}
          {strokes("M0 0V-54M0-54a8 8 0 1 1 0-16a8 8 0 1 1 0 16M-30-123H30M-17-131L-14-155M-34-75Q-22-88-20-103", 680, 790)}
          <path opacity=".5" strokeDasharray="4 5" d="M0-185V26M-65-75H65" />
        </g>
        {strokes("M45 122C80 126 95 216 154 191S246 80 317 147", 640, 1480)}
        <g strokeWidth="1.2">
          {strokes("M95 216L246 152M149 186h10v10h-10ZM40 117h10v10H40ZM312 142h10v10h-10ZM99 216a4 4 0 1 1-8 0a4 4 0 1 1 8 0M250 152a4 4 0 1 1-8 0a4 4 0 1 1 8 0", 1180, 700)}
        </g>
      </svg>
      <svg className={styles.phone} viewBox="0 0 360 280">
        <Guides />
        <g transform="matrix(.88 .31 -.55 .66 196 36)">
          {strokes("M20 0H114Q134 0 134 20V240Q134 260 114 260H20Q0 260 0 240V20Q0 0 20 0ZM134 222V251Q134 271 114 271H20Q0 271 0 251V240M7 20Q7 7 20 7H114Q127 7 127 20V240Q127 253 114 253H20Q7 253 7 240Z", 220, 1270, 190)}
          {strokes("M54 15H80A4 4 0 0 1 80 23H54A4 4 0 0 1 54 15ZM18 37H62M18 44H49M18 56H116V130H18ZM18 130L58 87L78 107L94 92L116 116M98 74a7 7 0 1 1-14 0a7 7 0 1 1 14 0", 760, 820)}
          {strokes("M18 146H90M18 156H116M18 166H98M18 176H78M28 199H106a11 11 0 0 1 0 22H28a11 11 0 0 1 0-22ZM45 245H89", 1240, 720)}
        </g>
        {strokes("M232 164L289 186L265 193L281 221L267 228L252 200L237 218ZM240 155L246 143M223 159L211 150M223 174L210 178", 1360, 930)}
      </svg>
    </div>
  );
}
