"use client";

import type { ReactNode } from "react";

/** Tracks the pointer inside the portrait card and exposes it as
 *  --spot-x / --spot-y CSS variables for the spotlight hover glow. */
export default function PortraitSpotlight({ children }: { children: ReactNode }) {
  return (
    <div
      className="about__portrait"
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", ((e.clientX - r.left) / r.width) * 100 + "%");
        el.style.setProperty("--spot-y", ((e.clientY - r.top) / r.height) * 100 + "%");
      }}
    >
      {children}
    </div>
  );
}
