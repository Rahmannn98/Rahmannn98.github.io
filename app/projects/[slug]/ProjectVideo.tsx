import type { StoryVideo } from "@/app/data/stories";
import styles from "./gallery.module.css";

export default function ProjectVideo({ src, poster, label, portrait }: StoryVideo) {
  return (
    <video
      className={styles.video}
      aria-label={label}
      width={portrait ? 720 : 1920}
      height={portrait ? 1280 : 1080}
      controls
      playsInline
      preload="none"
      poster={poster}
    >
      <source src={src} type="video/mp4" />
      <a href={src}>{label}</a>
    </video>
  );
}
