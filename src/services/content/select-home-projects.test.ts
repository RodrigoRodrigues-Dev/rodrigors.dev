import { describe, expect, it } from "vitest";

import type { Project } from "@/types/content";

import {
  resolveHomeProjects,
  selectHomeProjects,
  showsProjectsChapter,
} from "./select-home-projects";

function project(
  overrides: Partial<Project> & Pick<Project, "id" | "sortOrder">,
): Project {
  return {
    title: overrides.title ?? overrides.id,
    routeName: overrides.routeName ?? overrides.id,
    year: 2024,
    category: "Web",
    description: "Amostra.",
    highlights: [],
    technologies: [],
    media: {
      imageUrl: null,
      imageAlt: null,
      pageImageUrl: null,
      pageImageWidth: null,
      pageImageHeight: null,
      logoUrl: null,
      videoUrl: null,
    },
    featured: true,
    archived: false,
    demoUrl: null,
    repositoryUrl: null,
    caseStudy: null,
    ...overrides,
  };
}

describe("selectHomeProjects", () => {
  it("keeps featured projects that are not archived and orders them by sortOrder", () => {
    const selected = selectHomeProjects([
      project({ id: "nike", sortOrder: 3, title: "Nike Vibe Shop" }),
      project({ id: "weather", sortOrder: 2, archived: true }),
      project({
        id: "side",
        sortOrder: 4,
        featured: false,
        title: "Side Project",
      }),
      project({ id: "cooks", sortOrder: 1, title: "Cooks Delight" }),
    ]);

    expect(selected.map((item) => item.id)).toEqual(["cooks", "nike"]);
  });
});

describe("resolveHomeProjects", () => {
  it("hides the home list when the catalog is empty or has no featured project", () => {
    expect(resolveHomeProjects({ status: "empty" })).toEqual({
      kind: "hidden",
    });
    expect(
      resolveHomeProjects({
        status: "ready",
        items: [project({ id: "weather", sortOrder: 1, archived: true })],
      }),
    ).toEqual({ kind: "hidden" });
    expect(
      resolveHomeProjects({
        status: "ready",
        items: [project({ id: "side", sortOrder: 1, featured: false })],
      }),
    ).toEqual({ kind: "hidden" });
    expect(showsProjectsChapter({ kind: "hidden" })).toBe(false);
  });

  it("keeps the chapter when the read fails", () => {
    expect(resolveHomeProjects({ status: "unavailable" })).toEqual({
      kind: "unavailable",
    });
    expect(showsProjectsChapter({ kind: "unavailable" })).toBe(true);
  });
});
