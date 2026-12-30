"use client";

import { useId, useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./BlueprintDrawing.module.css";

// These paths reveal the original artwork through a mask, so no lines shift at the end.
const drawings = {
  about: [
    "M19 71V192M68 41H185M646 31H739M772 76V186",
    "M147 196Q147 203 138 204L69 212Q61 213 59 204L34 79Q32 70 41 70L106 65Q115 65 116 74L147 196Q150 202 158 201L226 190Q234 188 231 178L196 66Q193 56 184 58L124 64Q114 65 116 74",
    "M628 76Q628 71 636 68L680 44Q691 38 704 44L750 67Q762 75 750 82L704 105Q691 111 678 105L634 82Q628 79 628 76Z",
    "M57 83Q56 79 61 79L91 77Q95 76 96 81L108 134Q109 139 104 139L76 142Q70 142 69 136Z",
    "M669 114L636 130Q627 135 637 141L680 161Q691 166 703 161L746 139Q756 134 746 129L713 113M666 162L638 177Q629 182 639 188L681 208Q691 213 703 208L745 187Q753 182 745 178L715 162",
    "M63 89L94 86L98 105L67 108ZM133 75L155 73L165 114L144 116ZM170 72L192 70L202 110L181 112ZM221 94L225 97L199 190L194 201L194 188Z",
    "M689 99Q689 85 676 84Q662 83 657 67Q683 65 689 84Q690 57 724 57Q720 78 703 81Q688 84 689 99ZM680 127L663 136L680 146M697 122L684 149M704 126L720 135L704 145",
  ],
  projects: [
    "M16 86V188M104 66H159M633 48H754M786 120V184",
    "M22 201L29 90L87 76L144 90L200 77L204 182L144 199L87 184Z",
    "M610 148L619 61L755 63Q762 63 760 69L754 108M610 148L556 179Q553 182 558 184L683 203Q690 204 694 200L722 172",
    "M88 77V184M144 90V199M26 196L32 93L85 80M147 94L197 81L200 179",
    "M615 144L623 65L755 67L749 107M610 148L725 160M585 166L610 151L719 163L700 179ZM597 183L615 171L666 178L646 192Z",
    "M721 194L733 115Q734 106 743 107L771 109Q780 110 778 119L766 198Q765 207 756 206L727 203Q719 203 721 194Z",
    "M48 170C79 176 66 132 110 147S111 109 151 125Q172 128 181 102M163 164L178 148L194 164L178 179Z",
    "M620 134Q641 92 673 102T720 88T745 77M629 142Q647 107 674 110T725 97M748 161Q738 148 748 146Q758 147 748 161Z",
  ],
  album: [
    "M12 69V222M48 248L177 225M569 184L582 73M603 42H644",
    "M30 212L28 96Q28 89 42 87L207 49Q225 47 227 57L231 179Q231 186 218 190L54 224Q31 226 30 212Z",
    "M601 79C606 61 680 74 675 96L652 191C648 212 580 196 584 179ZM601 79C598 98 669 113 675 96",
    "M28 119Q31 131 57 127L106 118M119 114L228 90M48 103L50 222M28 96Q31 107 51 103L229 64",
    "M668 100Q752 117 783 157Q790 168 778 174L759 222Q700 186 652 190M662 134Q734 149 748 190L741 230L684 214",
    "M221 158A55 57 0 1 1 111 158A55 57 0 1 1 221 158ZM212 161A43 47 0 1 1 126 161A43 47 0 1 1 212 161Z",
    "M624 83L627 67C627 60 660 65 658 74L655 88Q646 94 624 83ZM605 89L586 182M668 103L646 195",
    "M208 164A28 36 0 1 1 152 164A28 36 0 1 1 208 164ZM140 81L159 77V95L140 98ZM184 70L220 63V90L184 98Z",
  ],
};

export default function BlueprintDrawing({ name, className }: {
  name: keyof typeof drawings;
  className: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const id = useId();
  return (
    <span className={`${className} ${styles.drawing}`} aria-hidden data-artwork={name} data-visible={visible}>
      <span className={styles.trigger} ref={ref} />
      <svg viewBox="0 0 800 266.667">
        <defs>
          <linearGradient id={`${id}-fade`} x2="0" y2="1">
            <stop offset="70%" stopColor="white" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="267">
            <g fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              {drawings[name].map((group, index) => {
                const parts = group.split(/(?=M)/);
                return parts.map((d, part) => (
                  <path key={d} d={d} pathLength={1}
                    style={{ animationDelay: `${index * 165 + part * 150 / parts.length}ms` }} />
                ));
              })}
            </g>
            {/* A feathered edge fills in the small marks between the main strokes. */}
            <rect width="800" height="390" fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <image href={`/images/${name}-blueprint.svg`} width="800" height="266.667" mask={`url(#${id})`} />
      </svg>
    </span>
  );
}
