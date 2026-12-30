import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Route } from "lucide-react";
import { chapters } from "@/app/data/chapters";
import { yearStories } from "@/app/data/yearStories";
import { jakarta } from "@/app/fonts/jakarta";
import HomeSectionLink from "@/app/components/layout/HomeSectionLink";
import DetailNavigation from "@/app/components/layout/DetailNavigation";
import AcademySeries from "@/app/components/sections/AcademySeries";
import DetailGallery from "@/app/projects/[slug]/DetailGallery";
import styles from "@/app/projects/[slug]/page.module.css";
import journal from "./journal.module.css";

type Props = { params: Promise<{ year: string }> };

export function generateStaticParams() {
  return chapters.map(({ slug }) => ({ year: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const chapter = chapters.find((entry) => entry.slug === year);
  if (!chapter) notFound();
  return { title: `${chapter.year} · ${chapter.title} | Saifulloh Rahman`, description: chapter.summary };
}

export default async function YearPage({ params }: Props) {
  const { year } = await params;
  const index = chapters.findIndex((entry) => entry.slug === year);
  const chapter = chapters[index];
  if (!chapter) notFound();
  const { opening, sections } = yearStories[chapter.slug];
  const older = chapters[index + 1];
  const newer = chapters[index - 1];

  return (
    <main className={`${styles.projectDetail} ${jakarta.className}`}>
      <div className={styles.caseLayout}>
        <DetailNavigation
          key={chapter.slug}
          navigationLabel="Journey sections"
          backSection="journey"
          sections={[
            { anchor: "overview", label: "Overview" },
            ...sections.map(({ anchor, title }) => ({ anchor, label: title })),
          ]}
        />
        <div className={styles.caseBody}>
          <article id="overview">
            <header className={styles.hero}>
              <div className={styles.label}><Route aria-hidden /> {chapter.year} · {chapter.topic}</div>
              <h1>{chapter.title}</h1>
              <p>{chapter.summary}</p>
              <span>By Saifulloh Rahman</span>
            </header>
            {chapter.photo ? (
              <DetailGallery layout="journal" images={[{ ...chapter.photo, thumbnail: chapter.photo.src }]} caption={chapter.caption} />
            ) : (
              <figure>
                <ol className={journal.process}>
                  {["Evaluate the site", "Redesign the flow", "Test with users"].map((step, i) => (
                    <li key={step}><span>0{i + 1}</span>{step}</li>
                  ))}
                </ol>
                <figcaption className={styles.caption}>{chapter.caption}</figcaption>
              </figure>
            )}
            <div className={styles.prose}>
              <p>{opening}</p>
              {sections.map(({ anchor, title, paragraphs, gallery, project }) => (
                <section key={anchor} id={anchor}>
                  <h2>{title}</h2>
                  {paragraphs.map((text) => <p key={text}>{text}</p>)}
                  {gallery && <DetailGallery layout="journal" {...gallery} />}
                  {anchor === "academy" && <AcademySeries />}
                  {project && (
                    <Link data-button="secondary" className={journal.project} href={`/projects/${project.toLowerCase()}/`}>
                      Read the {project} case study →
                    </Link>
                  )}
                </section>
              ))}
            </div>
          </article>
          <nav className={styles.next} aria-label="Explore other chapters">
            {older && <Link data-button="secondary" className={styles.nextLink} href={`/journey/${older.slug}/`}>← {older.slug === "leadership" ? older.topic : older.year}</Link>}
            <HomeSectionLink data-button="secondary" className={styles.nextLink} section="journey">All chapters</HomeSectionLink>
            {newer && <Link data-button="secondary" className={styles.nextLink} href={`/journey/${newer.slug}/`}>{newer.slug === "leadership" ? newer.topic : newer.year} →</Link>}
          </nav>
        </div>
      </div>
    </main>
  );
}
