import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { sampleProjects } from "@/services/content/samples";
import { resolveHomeProjects } from "@/services/content/select-home-projects";

import { Projects } from "./Projects";

describe("Projects", () => {
  it("renders the selected sample projects without inventing media", () => {
    render(
      <Projects
        view={resolveHomeProjects({ status: "ready", items: sampleProjects })}
        githubUrl="https://github.com/RodrigoRodrigues-Dev"
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Projetos selecionados" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 3, name: "Cooks Delight" })
        .length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("heading", { level: 3, name: "CoinPulse" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("heading", { level: 3, name: "Nike Vibe Shop" })
        .length,
    ).toBeGreaterThan(0);
    expect(screen.queryByRole("img")).toBeNull();
    expect(
      screen.queryByRole("link", {
        name: /Ver estudo de caso|Abrir aplicação/,
      }),
    ).toBeNull();
    expect(
      screen.getByRole("link", { name: /Explorar repositórios/ }),
    ).toHaveAttribute("href", "https://github.com/RodrigoRodrigues-Dev");
  });

  it("hides the section when the visible list is empty", () => {
    const { container } = render(
      <Projects view={{ kind: "hidden" }} githubUrl={null} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("keeps the chapter and offers a reload when the catalog is unavailable", () => {
    render(<Projects view={{ kind: "unavailable" }} githubUrl={null} />);

    expect(screen.getByText("Projetos indisponíveis")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Recarregar projetos ↻" }),
    ).toHaveAttribute("href", "/#projetos");
  });

  it("opens the public demo when a featured project has no case study", () => {
    const [cooks] = sampleProjects;

    render(
      <Projects
        view={resolveHomeProjects({
          status: "ready",
          items: [{ ...cooks, demoUrl: "https://example.com/cooks" }],
        })}
        githubUrl={null}
      />,
    );

    expect(
      screen.getByRole("link", { name: /Abrir aplicação/ }),
    ).toHaveAttribute("href", "https://example.com/cooks");
  });

  it("omits the GitHub link when the profile has no public destination", () => {
    render(
      <Projects
        view={resolveHomeProjects({ status: "ready", items: sampleProjects })}
        githubUrl={null}
      />,
    );

    expect(
      screen.queryByRole("link", { name: /Explorar repositórios/ }),
    ).toBeNull();
  });
});
