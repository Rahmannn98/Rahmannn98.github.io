import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../data/projects";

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
    description: project.description,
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

  const idx = projects.findIndex((p) => p.slug === project!.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="project-detail">
      <div className="project-detail__wrap">
        <Link className="project-detail__back" href="/#projects">
          <span aria-hidden="true">&larr;</span> Back to projects
        </Link>

        <header className="project-detail__hero">
          <Image
            src={project!.icon}
            alt=""
            width={152}
            height={152}
            className="project-detail__icon"
          />
          <h1 className="project-detail__title">{project!.name}</h1>
          <span className="project-detail__platform">{project!.platform}</span>
          <p className="project-detail__intro">{project!.overview}</p>
        </header>

        <div className="project-detail__gallery">
          {project!.gallery.map((img) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 1023px) 100vw, 520px"
            />
          ))}
        </div>

        {project!.phases.map((phase, i) => (
          <section key={phase.title} className="project-detail__phase" aria-labelledby={`phase-${phase.title.toLowerCase()}`}>
            <div>
              <p className="project-detail__step">Phase 0{i + 1}</p>
              <h2 id={`phase-${phase.title.toLowerCase()}`} className="project-detail__phase-title">
                {phase.title}
              </h2>
            </div>
            <div className="project-detail__phase-body">
              <p>{phase.summary}</p>
              <ul>
                {phase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <div className="project-detail__next">
          <Link className="project-detail__next-link" href={`/projects/${next.slug}/`}>
            Next project: {next.name} <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="project-detail__next-link" href="/#about">
            About me
          </Link>
        </div>
      </div>
    </main>
  );
}
