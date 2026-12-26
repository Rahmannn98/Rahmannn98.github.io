"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScroll } from "framer-motion";
import { projects } from "../data/projects";
import StackingProjectCard from "./StackingProjectCard";

export default function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects__head">
        <h2 id="projects-title" className="projects__title">
          Selected <span className="projects__title-accent">Projects</span>
        </h2>
        <p className="projects__subtitle">A showcase of projects I&apos;m proud of.</p>
      </div>

      <div ref={listRef} className="projects__list">
        {projects.map((project, index) => (
          <StackingProjectCard
            key={project.slug}
            index={index}
            total={projects.length}
            progress={scrollYProgress}
          >
            <article className="project-card">
            <div className="project-card__info">
              <h3 className="project-card__name">
                <Image
                  src={project.icon}
                  alt=""
                  width={64}
                  height={64}
                  className="project-card__icon"
                />
                <span>{project.name}</span>
              </h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__foot">
                <p className="project-card__tools">
                  <span className="project-card__tools-label">Tools :</span>
                  <span className="project-card__tools-icons">
                    {project.tools.slice(0, 5).map((tool) => (
                      <Image
                        key={tool.name}
                        src={tool.icon}
                        alt={tool.name}
                        width={80}
                        height={80}
                        className="project-card__tool-icon"
                      />
                    ))}
                  </span>
                </p>
                <Link className="project-card__cta" href={`/projects/${project.slug}/`}>
                  <span className="project-card__cta-label">View Project</span>
                  <span className="project-card__cta-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                  </span>
                </Link>
              </div>
            </div>

            <div className={`project-card__media project-card__media--${project.slug}`}>
              <span className="project-card__ghost" aria-hidden="true">{project.name}</span>
              <div className="project-card__images">
                {project.cardImages.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="project-card__img"
                    loading={index === 0 ? "eager" : undefined}
                  />
                ))}
              </div>
            </div>
            </article>
          </StackingProjectCard>
        ))}
      </div>
    </section>
  );
}
