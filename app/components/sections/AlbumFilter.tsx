"use client";

import { useState } from "react";
import { academyPartOne, academyPartTwo, albumYear, photos } from "@/app/data/album";
import type { ProjectImage } from "@/app/data/projects";
import DetailGallery from "@/app/projects/[slug]/DetailGallery";
import Button from "@/app/components/ui/Button";
import styles from "./Album.module.css";

const notes: Record<string, string> = {
  "2026": "From our first day in Jakarta to showing our apps to the world.",
  "2025": "A studio portrait with the people who made campus feel like home.",
  "2024": "From the student board to my first steps in SwiftUI.",
  "2023": "A year of campus events and learning UI/UX design.",
  "2022": "A moment on the steps at Udayana University.",
};

// Keep the monochrome entrance shot in the Journey carousel only.
const albumPartOne = academyPartOne.filter(image => image.src !== "/images/album/academy-1-2.webp");
const albumPartTwo = academyPartTwo.map(image =>
  image.src === "/images/album/academy-2-9.webp"
    ? { ...image, alt: "With Jess and Ria" }
    : image
);

export default function AlbumFilter({ projects }: { projects: ProjectImage[] }) {
  const images = [...Object.values(photos), ...projects, ...albumPartOne, ...albumPartTwo];
  const unique = Array.from(new Map(images.map(image => [image.src, image])).values());
  const labels = Array.from(new Set(unique.map(image => albumYear(image.src)))).sort().reverse();
  const [active, setActive] = useState(labels[0]);
  const filtered = unique.filter(image => albumYear(image.src) === active);

  return (
    <>
      <div id="album-filters" className={styles.filters} role="group" aria-label="Filter photos by year">
        {labels.map((label) => (
          <Button key={label} variant="selectable" aria-pressed={active === label} onClick={(event) => {
            setActive(label);
            event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
          }}>
            {label}
          </Button>
        ))}
      </div>
      <DetailGallery key={active} layout="album" images={filtered} caption={active} note={notes[active]} yearFor={albumYear} />
    </>
  );
}
