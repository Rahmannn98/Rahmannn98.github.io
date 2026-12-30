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

// Keep these photos in the Journey carousels only.
const academyPhotos = [...academyPartOne, ...academyPartTwo].filter(({ src }) =>
  src !== "/images/album/academy-1-2.webp" &&
  src !== "/images/album/academy-2-4.webp" &&
  src !== "/images/album/academy-2-5.webp"
);

const captions: Record<string, string> = {
  [photos.lounge.src]: "Celebrating our graduation from the Apple Developer Academy.",
  [photos.arrival.src]: "My first day at Apple Developer Academy @UC Jakarta.",
  [photos.workshopTwo.src]: "With Paul Hudson after completing his “From Zero to App Store” workshop.",
  [photos.workshopThree.src]: "Meeting my SwiftUI teacher, Paul Hudson.",
  [photos.certificate.src]: "Everything.",
  "/images/album/academy-1-1.webp": "My design post on Instagram.",
  "/images/album/academy-1-3.webp": "First day of onboarding, meeting the other learners in my mentor group.",
  "/images/album/academy-1-4.webp": "Sketching our Hack of Thamrin Nine project on paper.",
  "/images/album/academy-1-5.webp": "With Team FAHAM.",
  "/images/album/academy-1-6.webp": "Reflecting on Challenge 1 with my team.",
  "/images/album/academy-1-7.webp": "With my Challenge 1 team and mentor.",
  "/images/album/academy-1-9.webp": "My first showcase.",
  "/images/album/academy-2-2.webp": "With Team Ucakin Ajah.",
  "/images/album/academy-2-3.webp": "Jakarta from the 52nd floor.",
  "/images/album/academy-2-6.webp": "With Team A in Argon Abyssinianss.",
  "/images/album/academy-2-8.webp": "After Retro, we wrote our team name on the wall. Argon Abyssinians, CJKT-1.",
  "/images/album/academy-2-9.webp": "With Jess and Ria",
  "/images/album/academy-2-10.webp": "Public Showcase.",
  "/images/album/academy-2-11.webp": "A moment for the camera.",
};

function albumPhoto(image: ProjectImage) {
  const caption = captions[image.src] ?? image.alt.replace(/^Rahman with his /, "Me with my ").replace(/^Rahman\b/, "Me");
  return { ...image, caption };
}

export default function AlbumFilter({ projects }: { projects: ProjectImage[] }) {
  const images = [...Object.values(photos), ...projects, ...academyPhotos];
  const unique = Array.from(new Map(images.map(image => [image.src, image])).values());
  const labels = Array.from(new Set(unique.map(image => albumYear(image.src)))).sort().reverse();
  const [active, setActive] = useState(labels[0]);
  const filtered = unique.filter(image => albumYear(image.src) === active).map(albumPhoto);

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
