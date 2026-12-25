import type { Project } from "@/types/content";

export type ProjectAction = {
  href: string;
  label: string;
  external: boolean;
};

export function projectAction(project: Project): ProjectAction | null {
  if (project.caseStudy) {
    return {
      href: `/Projects/${encodeURIComponent(project.routeName)}`,
      label: "Ver estudo de caso",
      external: false,
    };
  }

  if (project.demoUrl) {
    return {
      href: project.demoUrl,
      label: "Abrir aplicação",
      external: true,
    };
  }

  return null;
}

export function projectTechnologyLine(project: Project): string | null {
  const names = project.technologies
    .map((technology) => technology.name.trim())
    .filter((name) => name.length > 0);

  if (names.length === 0) {
    return null;
  }

  return names.join(" · ");
}

export function projectIndexLabel(index: number): string {
  return String(index + 1).padStart(2, "0");
}
