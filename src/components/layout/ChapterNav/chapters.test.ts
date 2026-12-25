import { describe, expect, it } from "vitest";

import { visibleChapters } from "./chapters";

describe("visibleChapters", () => {
  it("keeps the projects chapter when the home list is present", () => {
    expect(visibleChapters(true).map((chapter) => chapter.id)).toEqual([
      "inicio",
      "projetos",
      "experiencia",
      "skills",
      "contato",
    ]);
  });

  it("removes the projects chapter when the home list is omitted", () => {
    expect(visibleChapters(false).map((chapter) => chapter.id)).toEqual([
      "inicio",
      "experiencia",
      "skills",
      "contato",
    ]);
  });
});
