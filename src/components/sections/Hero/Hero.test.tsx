import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  experienceFixture,
  sampleOpeningHighlights,
  sampleOpeningTechnologies,
  sampleProfile,
} from "@/services/content/samples";

import { Hero } from "./Hero";

const today = "2026-12-16";
const currentSelection = {
  experience: experienceFixture({ id: "current" }),
  showHeroLine: true,
};

function renderHero(overrides: Partial<Parameters<typeof Hero>[0]> = {}) {
  return render(
    <Hero
      profile={sampleProfile}
      selection={currentSelection}
      today={today}
      technologies={sampleOpeningTechnologies}
      highlights={sampleOpeningHighlights}
      {...overrides}
    />,
  );
}

describe("Hero content", () => {
  it("renders the professional name received from the profile", () => {
    renderHero({
      profile: { ...sampleProfile, displayName: "Nome Variável" },
    });

    expect(
      screen.getByRole("heading", { name: "Nome Variável" }),
    ).toBeInTheDocument();
  });

  it("renders compact and regular technologies from one ordered list", () => {
    const { container } = renderHero();
    const compact = container.querySelector(
      '[data-tools] [data-variant="compact"]',
    );
    const regular = container.querySelector(
      '[data-tools] [data-variant="regular"]',
    );

    expect(compact?.textContent).toBe("React · Next.js · React Native");
    expect(regular?.textContent).toBe(
      "React · Next.js · React Native · TypeScript",
    );
    expect(compact?.querySelectorAll("[data-sep]")).toHaveLength(2);
    expect(regular?.querySelectorAll("[data-sep]")).toHaveLength(3);
    expect(compact?.textContent?.startsWith("·")).toBe(false);
    expect(regular?.textContent?.endsWith("·")).toBe(false);
  });

  it("omits separators when the technology list has one item or is empty", () => {
    const { container, rerender } = renderHero({
      technologies: [{ id: "react", name: "React", showInCompact: true }],
    });

    expect(container.querySelector("[data-tools]")?.textContent).toContain(
      "React",
    );
    expect(container.querySelectorAll("[data-sep]")).toHaveLength(0);

    rerender(
      <Hero
        profile={sampleProfile}
        selection={currentSelection}
        today={today}
        technologies={[]}
        highlights={sampleOpeningHighlights}
      />,
    );

    expect(container.querySelector("[data-tools]")).toBeNull();
  });

  it("renders opening highlights received from content", () => {
    renderHero({
      highlights: [
        {
          id: "custom",
          label: "Área variável",
          title: "Ferramenta longa de demonstração",
          detail: "Detalhe editorial variável",
        },
      ],
    });

    expect(screen.getByText("Área variável")).toBeInTheDocument();
    expect(
      screen.getByText("Ferramenta longa de demonstração"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Web B2B")).not.toBeInTheDocument();
  });

  it("labels a closed experience as the last role, not as current work", () => {
    renderHero({
      selection: {
        experience: experienceFixture({
          id: "closed",
          endDate: "2025-11-30",
        }),
        showHeroLine: false,
      },
    });

    expect(screen.getByText("Última experiência")).toBeInTheDocument();
    expect(screen.queryByText("Em produção")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Front-end Júnior na eCatálogos"),
    ).not.toBeInTheDocument();
  });

  it("keeps the current-work label for an active role", () => {
    renderHero();

    expect(screen.getByText("Em produção")).toBeInTheDocument();
    expect(screen.getByText("eCatálogos")).toBeInTheDocument();
  });

  it("omits the experience column when no role is selected", () => {
    renderHero({
      selection: { experience: null, showHeroLine: false },
    });

    expect(screen.queryByText("Em produção")).not.toBeInTheDocument();
    expect(screen.queryByText("Última experiência")).not.toBeInTheDocument();
    expect(screen.getByText("Web B2B")).toBeInTheDocument();
  });

  it("shows selective availability independently from employment", () => {
    renderHero({
      profile: { ...sampleProfile, availability: "selective" },
    });

    expect(
      screen.getByText("Aberto a propostas específicas"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Front-end Júnior na eCatálogos"),
    ).toBeInTheDocument();
  });

  it("hides availability when the status is closed or missing", () => {
    const { rerender } = renderHero({
      profile: { ...sampleProfile, availability: "closed" },
    });

    expect(
      screen.queryByText("Aberto a novas oportunidades"),
    ).not.toBeInTheDocument();

    rerender(
      <Hero
        profile={{ ...sampleProfile, availability: null }}
        selection={currentSelection}
        today={today}
        technologies={sampleOpeningTechnologies}
        highlights={sampleOpeningHighlights}
      />,
    );

    expect(
      screen.queryByText("Aberto a novas oportunidades"),
    ).not.toBeInTheDocument();
  });

  it("renders a longer professional name and title without dropping them", () => {
    renderHero({
      profile: {
        ...sampleProfile,
        displayName: "Rodrigo Rodrigues da Silva Oliveira",
        professionalTitle: "Desenvolvedor Front-end e de aplicativos móveis",
      },
    });

    expect(
      screen.getByRole("heading", {
        name: "Rodrigo Rodrigues da Silva Oliveira",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Desenvolvedor Front-end e de aplicativos móveis"),
    ).toBeInTheDocument();
  });

  it("hides the projects action when the home list is omitted", () => {
    renderHero({ showProjectsLink: false });

    expect(
      screen.queryByRole("link", { name: "Ver projetos" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Entre em contato/ }),
    ).toBeInTheDocument();
  });
});
