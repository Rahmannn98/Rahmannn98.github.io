import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  section: "projects" | "journey" | "about";
};

// Native navigation resolves a single fragment even if the router cached /#projects.
export default function HomeSectionLink({ section, ...props }: Props) {
  return <a {...props} href={`/#${section}`} />;
}
