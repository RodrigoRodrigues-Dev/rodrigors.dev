import { describe, expect, it } from "vitest";

import type { Project } from "@/types/content";

import {
  projectAction,
  projectIndexLabel,
  projectTechnologyLine,
} from "./project-action";

const base: Project = {
  id: "1",
  title: "Cooks Delight",
  routeName: "Cooks Delight",
  sortOrder: 1,
  year: 2025,
  category: "Web / Receitas",
  description: "Receitas.",
  highlights: [],
  technologies: [
    { name: "React", icon: null },
    { name: "TypeScript", icon: null },
  ],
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
};

describe("projectAction", () => {
  it("prefers the historical case study route when the study exists", () => {
    expect(
      projectAction({
        ...base,
        demoUrl: "https://example.com/cooks",
        caseStudy: {
          context: "Contexto",
          contribution: "Contribuição",
          decisions: [],
          screens: [],
          evidence: [],
        },
      }),
    ).toEqual({
      href: "/Projects/Cooks%20Delight",
      label: "Ver estudo de caso",
      external: false,
    });
  });

  it("opens the public demo when there is no case study", () => {
    expect(
      projectAction({
        ...base,
        demoUrl: "https://example.com/cooks",
      }),
    ).toEqual({
      href: "https://example.com/cooks",
      label: "Abrir aplicação",
      external: true,
    });
  });

  it("omits the action when there is no public destination", () => {
    expect(projectAction(base)).toBeNull();
  });
});

describe("projectTechnologyLine", () => {
  it("joins technology names and skips an empty list", () => {
    expect(projectTechnologyLine(base)).toBe("React · TypeScript");
    expect(projectTechnologyLine({ ...base, technologies: [] })).toBeNull();
  });
});

describe("projectIndexLabel", () => {
  it("pads the visible order", () => {
    expect(projectIndexLabel(0)).toBe("01");
    expect(projectIndexLabel(2)).toBe("03");
  });
});
