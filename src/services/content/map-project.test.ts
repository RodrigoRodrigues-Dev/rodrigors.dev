import { describe, expect, it } from "vitest";

import { mapProject } from "./map-project";

const document = {
  id: 3,
  title: "Nike Vibe Shop",
  routeName: "Nike",
  sortOrder: 2,
  year: 2024,
  category: "Web",
  description: "Estudo de vitrine.",
  highlights: [{ title: "Fluxo", description: "Compra em etapas." }],
  technologies: [{ name: "Next.js", icon: "simple-icons:nextdotjs" }],
  imageUrl: "https://res.cloudinary.com/demo/image/upload/nike.jpg",
  imagePageUrl: "http://insecure.example/nike.jpg",
  imagePageWidth: 1200,
  imagePageHeight: 800,
  logoUrl: null,
  link: "https://example.com/nike",
  vercelUrl: "https://nike.vercel.app",
  githubUrl: "https://user:secret@github.com/private/nike",
};

describe("mapProject", () => {
  it("keeps the historical route and drops private URLs", () => {
    const project = mapProject(document);

    expect(project?.routeName).toBe("Nike");
    expect(project?.title).toBe("Nike Vibe Shop");
    expect(project?.demoUrl).toBe("https://example.com/nike");
    expect(project?.repositoryUrl).toBeNull();
    expect(project?.media.pageImageUrl).toBeNull();
    expect(project?.featured).toBe(false);
    expect(project?.archived).toBe(false);
    expect(project?.caseStudy).toBeNull();
  });

  it("rejects a document without the fields the current schema requires", () => {
    expect(mapProject({ title: "Sem rota" })).toBeNull();
  });
});
