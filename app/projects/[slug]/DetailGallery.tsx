"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { StoryGallery } from "@/app/data/stories";
import ProjectVideo from "./ProjectVideo";
import styles from "./gallery.module.css";

export default function DetailGallery({ images, caption, layout, videos }: StoryGallery) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = images[index];

  function move(delta: number) {
    setIndex((i) => (i + delta + images.length) % images.length);
  }

  return (
    <figure className={styles.figure}>
      <div className={styles[layout ?? (images.length > 2 ? "cards" : "pair")]}>
        {videos?.map((video) => <ProjectVideo key={video.src} {...video} />)}
        {images.map((image, i) => (
          <button
            type="button"
            key={image.src}
            className={image.height > image.width ? styles.portrait : undefined}
            aria-label={`Enlarge ${image.alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image {...image} alt={image.alt} />
            <Maximize2 size={24} aria-hidden="true" />
          </button>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Project images"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.toolbar}>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button>
              <span aria-live="polite">{index + 1} / {images.length}</span>
              <button type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button>
            </>
          )}
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <a href={current.src} target="_blank" rel="noreferrer" aria-label="Open full size image in a new tab">
          <Image {...current} alt={current.alt} />
        </a>
        <p>{current.alt}</p>
      </dialog>
    </figure>
  );
}
