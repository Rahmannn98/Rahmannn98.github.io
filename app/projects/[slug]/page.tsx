import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/app/data/projects";
import { stories } from "@/app/data/stories";
import { jakarta } from "@/app/fonts/jakarta";
import ProjectVideo from "./ProjectVideo";
import DetailGallery from "./DetailGallery";
import styles from "./page.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found | Saifulloh Rahman" };
  return {
    title: `${project.name} | Saifulloh Rahman`,
    description: stories[project.slug].intro,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const story = stories[project.slug];
  const contents = story.sections.filter((section) => section.anchor);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className={`${styles.projectDetail} ${jakarta.className}`}>
      <div className={styles.wrap}>
        <Link className={styles.back} href="/#projects">
          <span aria-hidden="true">&larr;</span> Back to projects
        </Link>

        <article>
          <header className={styles.hero}>
            <div className={styles.label}>
              <Image src={project.icon} alt="" width={44} height={44} />
              {project.name} · {project.platform}
            </div>
            <h1>{story.headline}</h1>
            <p>{story.intro}</p>
            <span>By Saifulloh Rahman</span>
          </header>

          <figure>
            {story.demo ? (
              <ProjectVideo {...story.demo} />
            ) : (
              <div className={styles.gallery}>
                {project.gallery.map((img) => (
                  <Image key={img.src} {...img} alt={img.alt} />
                ))}
              </div>
            )}
            <figcaption className={styles.caption}>{story.caption}</figcaption>
          </figure>

          <div className={styles.prose}>
            <p>{story.opening}</p>
            {contents.length > 0 && (
              <nav className={styles.contents} aria-label="On this page">
                <strong>On this page</strong>
                <ol>
                  {contents.map(({ anchor, title }) => (
                    <li key={anchor}><a href={`#${anchor}`}>{title}</a></li>
                  ))}
                </ol>
              </nav>
            )}
            {story.sections.map(({ title, anchor, paragraphs, steps, gallery, website }) => (
              <section key={title} id={anchor}>
                <h2>{title}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {steps && (
                  <ol>
                    {steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                )}
                {website && (
                  <figure className={styles.website}>
                    <figcaption>
                      <span>Scroll to explore the design</span>
                      <a href={website.url} target="_blank" rel="noopener noreferrer">
                        Visit {new URL(website.url).hostname} ↗
                      </a>
                    </figcaption>
                    <div role="region" aria-label="Landing page preview" tabIndex={0}>
                      <Image {...website.preview} alt={website.preview.alt} />
                    </div>
                  </figure>
                )}
                {gallery && <DetailGallery {...gallery} />}
              </section>
            ))}
          </div>
        </article>

        <nav aria-label="More from the portfolio" className={styles.next}>
          <Link className={styles.nextLink} href={`/projects/${next.slug}/`}>
            Next project: {next.name} <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link className={styles.nextLink} href="/#about">
            About me
          </Link>
        </nav>
      </div>
    </main>
  );
}
