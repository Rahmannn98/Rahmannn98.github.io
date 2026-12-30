import BlueprintDrawing from "../animations/BlueprintDrawing";
import { Images } from "lucide-react";
import { stories } from "@/app/data/stories";
import AlbumFilter from "./AlbumFilter";
import SectionGlow from "../animations/SectionGlow";
import styles from "./Album.module.css";

const photos = [stories.floratory, stories.geowise]
  .flatMap(({ sections }) => sections)
  .flatMap(({ gallery }) => gallery?.layout === "showcase" ? gallery.images : [])
  .filter(({ src }) => !src.endsWith("/jakarta-group.webp") && !src.endsWith("/brin-team.webp"));

export default function Album() {
  return (
    <section id="album" aria-labelledby="album-title" className={styles.album}>
      <SectionGlow intensity="medium" />
      <header className={styles.header}>
        <BlueprintDrawing name="album" className={styles.blueprint} />
        <span className={styles.icon}><Images size={24} strokeWidth={1.5} aria-hidden /></span>
        <h2 id="album-title">Photo Album</h2>
        <p>From campus life to the Academy and beyond</p>
      </header>
      <AlbumFilter projects={photos} />
    </section>
  );
}
