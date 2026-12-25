import { describe, expect, it, vi } from "vitest";

vi.mock("./read-projects", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./read-projects")>();
  return {
    ...actual,
    readProjects: vi.fn(actual.readProjects),
  };
});

describe("loadHomeContent", () => {
  it("does not read projects; the home page loads that catalog separately", async () => {
    const { loadHomeContent } = await import("./load-home");
    const { readProjects } = await import("./read-projects");

    const content = await loadHomeContent();

    expect(readProjects).not.toHaveBeenCalled();
    expect(content.profile.displayName).toBe("Rodrigo Rodrigues");
    expect(content.profile.resumeUrl).toBeNull();
    expect(content.openingTechnologies.map((item) => item.name)).toEqual([
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
    ]);
  });
});
