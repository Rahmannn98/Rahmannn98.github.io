"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { StoryGallery } from "@/app/data/stories";
import Button from "@/app/components/ui/Button";
import styles from "./gallery.module.css";

type Props = Pick<StoryGallery, "images" | "caption"> & { onOpen: (index: number) => void };

export default function PhotoCarousel({ images, caption, onOpen }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);

  function goTo(index: number) {
    const el = track.current;
    if (el) el.scrollTo({ left: index * el.clientWidth });
  }

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={caption}
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        goTo(slide + (event.key === "ArrowRight" ? 1 : -1));
      }}>
      <div className={styles.frame}>
        <div className={styles.slides} ref={track} onScroll={({ currentTarget }) => {
          const position = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
          setSlide(Math.max(0, Math.min(images.length - 1, position)));
        }}>
          {images.map((image, i) => (
            <button key={image.src} type="button" aria-label={`Enlarge ${image.alt}`}
              tabIndex={i === slide ? 0 : -1} aria-haspopup="dialog" onClick={() => onOpen(i)}>
              <Image src={image.thumbnail ?? image.src} alt={image.alt} width={image.width} height={image.height} draggable={false} />
            </button>
          ))}
        </div>
        <span className={styles.count} aria-live="polite">{slide + 1} / {images.length}</span>
        <Button variant="icon" className={styles.prev} aria-label="Previous slide" disabled={slide === 0}
          onClick={() => goTo(slide - 1)}><ChevronLeft size={20} /></Button>
        <Button variant="icon" className={styles.next} aria-label="Next slide" disabled={slide === images.length - 1}
          onClick={() => goTo(slide + 1)}><ChevronRight size={20} /></Button>
      </div>
      <div className={styles.dots}>
        {images.map((image, i) => (
          <button type="button" key={image.src} aria-label={`Go to slide ${i + 1}`}
            aria-current={slide === i ? "true" : undefined} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
