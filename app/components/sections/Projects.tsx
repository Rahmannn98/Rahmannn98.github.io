import BlueprintDrawing from "../animations/BlueprintDrawing";
import { projects } from "@/app/data/projects";
import ProjectCard from "../ui/ProjectCard";
import ProjectStack from "../ui/ProjectStack";
import SectionGlow from "../animations/SectionGlow";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-title">
      <SectionGlow intensity="strong" />

      <div className={styles.head}>
        <BlueprintDrawing name="projects" className={styles.blueprint} />
        <h2 id="projects-title" className={styles.title}>
          Selected <span className={styles.titleAccent}>Projects</span>
        </h2>
        <p className={styles.subtitle}>A showcase of projects I&apos;m proud of.</p>
      </div>

      <ProjectStack>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ProjectStack>
    </section>
  );
}
