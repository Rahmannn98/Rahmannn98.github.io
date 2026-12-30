"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Maximize2, X } from "lucide-react";
import type { StoryGallery } from "@/app/data/stories";
import PhotoCarousel from "./PhotoCarousel";
import ProjectVideo from "./ProjectVideo";
import Button from "@/app/components/ui/Button";
import styles from "./gallery.module.css";

const albumBatchSize = 8;

type GalleryProps = Omit<StoryGallery, "images"> & {
  images: (StoryGallery["images"][number] & { caption?: string })[];
  note?: string;
  yearFor?: (src: string) => string;
};

export default function DetailGallery({ images, caption, layout, videos, note, yearFor }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = images[index];
  const [batches, setBatches] = useState(1);
  const remaining = images.length - batches * albumBatchSize;
  const album = useRef<HTMLDivElement>(null);

  function openImage(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function move(delta: number) {
    setIndex((i) => (i + delta + images.length) % images.length);
  }

  function renderImage(image: GalleryProps["images"][number], i: number) {
    return (
      <button
        type="button"
        key={image.src}
        className={image.height > image.width ? styles.portrait : undefined}
        aria-label={`Enlarge ${image.alt}`}
        aria-haspopup="dialog"
        onClick={() => openImage(i)}
      >
        {layout === "album" ? (
          <>
            <span className={styles.print}>
              <Image src={image.thumbnail ?? image.src} width={image.width} height={image.height} alt={image.alt} />
              <span className={styles.stamp}>{yearFor?.(image.src) ?? "—"}</span>
              <Maximize2 size={24} aria-hidden="true" />
            </span>
            <span className={styles.legend}>{image.caption || image.alt || "Untitled"}</span>
          </>
        ) : (
          <>
            <Image src={image.thumbnail ?? image.src} width={image.width} height={image.height} alt={image.alt} />
            <Maximize2 size={24} aria-hidden="true" />
          </>
        )}
      </button>
    );
  }

  function changeBatches(next: number) {
    setBatches(next);
    // Focus the first newly revealed photo, or the first photo after collapsing.
    requestAnimationFrame(() => {
      album.current?.querySelectorAll("button")[(next - 1) * albumBatchSize]?.focus();
    });
  }

  return (
    <figure className={styles.figure}>
      {layout === "carousel" ? (
        <PhotoCarousel images={images} caption={caption} onOpen={openImage} />
      ) : layout === "album" ? (
        <>
          <div ref={album}>
            {Array.from({ length: batches }, (_, batch) => {
              const start = batch * albumBatchSize;
              return (
                <div key={batch} className={styles.album}>
                  {batch === 0 && note && <aside className={styles.note}>{note}</aside>}
                  {images.slice(start, start + albumBatchSize).map((image, i) => renderImage(image, start + i))}
                </div>
              );
            })}
          </div>
          {images.length > albumBatchSize && (
            <div className={styles.albumControls}>
              {remaining > 0 && (
                <Button onClick={() => changeBatches(batches + 1)}>
                  Show more ({remaining} left) <ChevronDown size={17} aria-hidden />
                </Button>
              )}
              {batches > 1 && (
                <Button data-collapse onClick={() => changeBatches(1)}>
                  Show less <ChevronUp size={17} aria-hidden />
                </Button>
              )}
            </div>
          )}
        </>
      ) : (
        <div className={styles[layout ?? (images.length > 2 ? "cards" : "pair")]}>
          {videos?.map((video) => <ProjectVideo key={video.src} {...video} />)}
          {images.map(renderImage)}
        </div>
      )}
      <figcaption className={layout === "album" ? "sr-only" : undefined}>{caption}</figcaption>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={caption}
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
              <Button variant="icon" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></Button>
              <span aria-live="polite">{index + 1} / {images.length}</span>
              <Button variant="icon" aria-label="Next image" onClick={() => move(1)}><ArrowRight /></Button>
            </>
          )}
          <Button variant="icon" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></Button>
        </div>
        <a href={current.src} target="_blank" rel="noreferrer" aria-label="Open full size image in a new tab">
          <Image src={current.src} width={current.width} height={current.height} alt={current.alt} />
        </a>
        <p>{current.caption ?? current.alt}</p>
      </dialog>
    </figure>
  );
}
