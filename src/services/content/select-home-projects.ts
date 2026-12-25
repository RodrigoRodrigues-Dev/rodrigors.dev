import type { Project } from "@/types/content";
import type { ReadResult } from "./read-projects";

export type HomeProjectsView =
  | { kind: "ready"; items: Project[] }
  | { kind: "hidden" }
  | { kind: "unavailable" };

export function selectHomeProjects(items: Project[]): Project[] {
  return items
    .filter((project) => project.featured && !project.archived)
    .slice()
    .sort((left, right) => {
      if (left.sortOrder !== right.sortOrder) {
        return left.sortOrder - right.sortOrder;
      }

      return left.id.localeCompare(right.id);
    });
}

export function resolveHomeProjects(
  result: ReadResult<Project>,
): HomeProjectsView {
  if (result.status === "unavailable") {
    return { kind: "unavailable" };
  }

  if (result.status === "empty") {
    return { kind: "hidden" };
  }

  const items = selectHomeProjects(result.items);

  if (items.length === 0) {
    return { kind: "hidden" };
  }

  return { kind: "ready", items };
}

export function showsProjectsChapter(view: HomeProjectsView): boolean {
  return view.kind !== "hidden";
}
