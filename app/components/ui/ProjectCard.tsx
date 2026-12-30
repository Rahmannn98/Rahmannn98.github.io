import { jakarta } from "@/app/fonts/jakarta";
import Image from "next/image";
import ProjectMark from "./ProjectMark";
import ArrowLink from "./ArrowLink";
import type { Project } from "@/app/data/projects";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`${styles.projectCard} ${jakarta.className}`}>
      <svg className={styles.border} aria-hidden="true">
        <rect width="100%" height="100%" rx="12" />
      </svg>
      <div className={styles.media}>
        {project.mark ? (
          <div className={styles.cover} data-mark={project.mark} aria-hidden>
            <ProjectMark project={project} size={88} />
          </div>
        ) : (
          <Image
            src={`/images/projects/${project.slug}/card.webp`}
            alt={project.cardAlt}
            width={1188}
            height={918}
            className={styles.preview}
          />
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.heading}>
          <h3 className={styles.name}>{project.name}</h3>
          {project.role && <p className={styles.role}>{project.role}</p>}
        </div>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.foot}>
          {project.tools.length > 0 && (
            <p className={styles.tools}>
              <span>Tools :</span>
              <span className={styles.toolsIcons}>
                {project.tools.slice(0, 5).map((tool) => (
                  <Image
                    key={tool.name}
                    src={tool.icon}
                    alt={tool.name}
                    title={tool.name}
                    width={80}
                    height={80}
                    className={styles.toolIcon}
                  />
                ))}
              </span>
            </p>
          )}
          <ArrowLink className={styles.projectLink} href={`/projects/${project.slug}/`}>
            View Project
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
