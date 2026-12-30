"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/app/components/ui/Button";
import SectionGlow from "../animations/SectionGlow";
import styles from "./HowIWork.module.css";

const steps = [
  {
    label: "Discover",
    title: "Start with a question",
    text: "I ask people how they make decisions today. For GeoWise, I wanted to know why two nearby plots of land might need very different plans after mining.",
    drawing: [
      "M66 44H210V196H66ZM78 57H198V183H78ZM94 77H168M94 89H144M94 105H129M94 117H125M94 156H124",
      "M130 36V27H104V36H88V52H146V36ZM115 34H119",
      "M209 131a39 39 0 1 1-78 0 39 39 0 1 1 78 0M201 155l47 40-11 12-44-44M202 131a32 32 0 1 1-64 0 32 32 0 1 1 64 0",
      "M151 138q14-8 19-21t17 0M155 148q16-6 21-17t13-1M163 153l23-12",
    ],
  },
  {
    label: "Define",
    title: "Name the decision",
    text: "I turn what I hear into one task the design has to support. Here, someone reviewing a land use recommendation needed to see which of six factors explained it.",
    drawing: [
      "M47 45H255V184H47ZM54 52H248V177H54ZM120 184V194H182V184M104 194H198",
      "M70 67h44v32H70ZM70 119h44v32H70ZM78 78H99M78 87H90M78 130H103M78 139H97",
      "M124 83H145V135H124M145 109H172M164 102l8 7-8 7",
      "M182 83H230V125L218 137H182ZM218 137V125H230M193 108l8 8 17-19",
    ],
  },
  {
    label: "Ideate",
    title: "Sketch the alternatives",
    text: "I try different layouts before committing to one. In my first GeoWise sketch, checking the distance to a road meant looking across the entire map, from one panel to the other.",
    drawing: [
      "M47 51L141 63L151 194L57 182ZM141 63L236 44L246 175L151 194M51 61L40 60L51 190L152 202L253 181L243 53L237 55",
      "M62 75L127 83L131 137L66 129ZM77 77L81 131M112 82L116 135M65 143L114 149M66 154L100 158",
      "M157 82L221 69L225 124L161 137ZM201 73L205 128M206 84L217 82M207 94L218 92M162 148L202 140",
      "M187 175L189 153L242 31L256 37L202 159ZM189 153L202 159M238 40L252 46M196 155L245 44",
    ],
  },
  {
    label: "Design & Build",
    title: "Make the idea tangible",
    text: "I use prototypes to check how the pieces work together. I moved the summary and all six factors into one panel so opening a chart kept the recommendation in view.",
    drawing: [
      "M47 176V54Q47 44 57 44H243Q253 44 253 54V176M30 176H270L258 189H42ZM132 176V180H168V176",
      "M58 56H242V164H58ZM58 71H242M67 64h1m6 0h1m6 0h1M179 71V164",
      "M70 137L87 104L107 95L112 81L154 86L161 110L140 136L114 150L97 132ZM87 104L123 115L140 136M123 115L154 86",
      "M190 85H230M190 94H219M190 104H230M190 147H230M195 142V126H201V142M208 142V114H214V142M221 142V133H227V142",
    ],
  },
  {
    label: "Test & Iterate",
    title: "Notice where people pause",
    text: "In testing, a participant uploaded the files and waited. They missed a required checkbox. My next test would put it beside the upload status and see if people could continue unaided.",
    drawing: [
      "M50 49H245V173H50ZM50 69H245M61 59h1m7 0h1m7 0h1M70 88H136V122H70ZM75 113l15-14 9 7 12-12 18 19",
      "M70 136H84V150H70ZM95 143H136M153 91H218M153 102H198",
      "M196 144a31 31 0 1 1-62 0 31 31 0 1 1 62 0M149 144L160 155L181 132",
      "M192 162L235 180L217 185L231 204L221 211L209 191L197 205ZM36 114Q13 60 69 30M55 27L69 30L64 44",
    ],
  },
];

function Illustration({ drawing }: { drawing: string[] }) {
  const art = useRef<SVGSVGElement>(null);
  const visible = useInView(art, { amount: 0.2 });

  return (
    <svg ref={art} data-visible={visible} viewBox="0 0 300 230" className={styles.art} fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g opacity=".45" strokeWidth=".85">
        <path strokeDasharray="3 5" d="M15 45H285M15 184H285M47 8V222M253 8V222M150 8V222M15 115H285" />
        <path d="M47 18H253M55 15L47 18L55 21M245 15L253 18L245 21M24 45V184M21 53L24 45L27 53M21 176L24 184L27 176M259 199H289M274 184V214M260 30H288M274 16V44" />
        <circle cx="274" cy="199" r="7" /><circle cx="274" cy="30" r="7" />
      </g>
      {drawing.flatMap((group, layer) => {
        // Each absolute move starts a new stroke with its own dash length.
        const strokes = group.split(/(?=M)/);
        return strokes.map((d, i) => (
          <path key={d} d={d} pathLength={1} strokeWidth="1.7"
            style={{ animationDelay: `${layer * 360 + i * 300 / strokes.length}ms` }} />
        ));
      })}
    </svg>
  );
}

export default function HowIWork() {
  const section = useRef<HTMLElement>(null);
  const [{ active, backwards }, setStep] = useState({ active: 0, backwards: false });
  const last = steps.length - 1;
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", progress => {
    const next = Math.round(progress * last);
    if (next !== active) setStep({ active: next, backwards: next < active });
  });

  function goTo(index: number) {
    const el = section.current;
    if (!el) return;
    const start = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({
      top: start + (el.offsetHeight - window.innerHeight) * index / last,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const position = active / last * 100;
  return (
    <section id="work" ref={section} className={styles.work} aria-labelledby="work-title">
      <SectionGlow intensity="soft" />
      <div className={styles.stage}>
        <header className={styles.heading}>
          <h2 id="work-title">How I <span>Work</span></h2>
          <p>Five steps in my design process, illustrated through GeoWise.</p>
        </header>
        <div className={styles.ruler} role="group" aria-label="Design process">
          <span className={styles.pill} aria-hidden data-backwards={backwards}
            style={{ left: `calc(${position}% - 22px)`, right: `calc(${100 - position}% - 22px)` }} />
          {steps.map(({ label }, index) => (
            <Button key={label} variant="selectable" aria-current={active === index ? "step" : undefined}
              onClick={() => goTo(index)}>
              <span>0{index + 1}</span>
              <strong>{label}</strong>
            </Button>
          ))}
        </div>
        <ol className={styles.panels} aria-live="polite">
          {steps.map(({ label, title, text, drawing }, index) => (
            <li key={label} className={styles.panel} data-active={active === index}>
              <Illustration drawing={drawing} />
              <div>
                <span className={styles.index}>0{index + 1} / {label}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                {index === last && <Link data-button="secondary" href="/projects/geowise/">Explore GeoWise <ArrowUpRight size={17} aria-hidden /></Link>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
