import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/app/data/projects";
import { stories } from "@/app/data/stories";
import { jakarta } from "@/app/fonts/jakarta";
import { ArrowUpRight } from "lucide-react";
import HomeSectionLink from "@/app/components/layout/HomeSectionLink";
import ProjectMark from "@/app/components/ui/ProjectMark";
import DetailNavigation from "@/app/components/layout/DetailNavigation";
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
  const sections = [
    { anchor: "overview", label: "Overview" },
    ...story.sections.map(({ anchor, navLabel }) => ({ anchor, label: navLabel })),
  ];
  const others = projects.filter(({ slug }) => slug !== project.slug);

  return (
    <main className={`${styles.projectDetail} ${jakarta.className}`}>
      <div className={styles.caseLayout}>
        <DetailNavigation
          key={slug}
          sections={sections}
          backSection="projects"
          navigationLabel="Case study sections"
        />
        <div className={styles.caseBody}>
          <article id="overview">
            <header className={styles.hero}>
              <div className={styles.label}>
                <ProjectMark project={project} size={44} />
                {project.name} · {project.platform}
              </div>
              <h1>{story.headline}</h1>
              <p>{story.intro}</p>
              <span>By Saifulloh Rahman{"role" in project && ` · ${project.role}`}</span>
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
                        <a data-button="secondary" href={website.url} target="_blank" rel="noopener noreferrer">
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

          <nav aria-labelledby="more-projects" className={styles.more}>
            <h2 id="more-projects">More <span>projects</span></h2>
            <div className={styles.recommendations}>
              {others.map((item) => (
                <Link key={item.slug} href={`/projects/${item.slug}/`} className={styles.recommendation}>
                  <div className={styles.gallery} aria-hidden="true">
                    {item.gallery.map((image) => <Image key={image.src} {...image} alt="" />)}
                  </div>
                  <div className={styles.cardLabel}>
                    <ProjectMark project={item} size={36} />
                    <div><strong>{item.name}</strong><small>{item.platform}</small></div>
                    <ArrowUpRight size={18} aria-hidden />
                  </div>
                </Link>
              ))}
            </div>
            <HomeSectionLink data-button="secondary" className={styles.nextLink} section="about">About me →</HomeSectionLink>
          </nav>
        </div>
      </div>
    </main>
  );
}
