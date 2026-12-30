import Image from "next/image";
import { Layers3, Mic } from "lucide-react";
import type { Project } from "@/app/data/projects";

const marks = { layout: Layers3, speech: Mic };

export default function ProjectMark({ project, size }: { project: Project; size: number }) {
  if (project.mark) {
    const Icon = marks[project.mark];
    return <Icon size={size} strokeWidth={1.35} aria-hidden />;
  }
  return <Image src={project.icon} alt="" width={size} height={size} />;
}
