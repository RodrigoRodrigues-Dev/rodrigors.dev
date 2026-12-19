import { readFileSync } from "node:fs";
import path from "node:path";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { contrastRatio } from "@/lib/contrast";

import { Button } from "./Button";

const styles = readFileSync(
  path.join(process.cwd(), "src/components/ui/Button/Button.styles.ts"),
  "utf8",
);

describe("Button", () => {
  it("renders a primary link and a secondary button", () => {
    render(
      <>
        <Button href="/#projetos">Ver projetos</Button>
        <Button variant="secondary">Entre em contato</Button>
      </>,
    );

    expect(screen.getByRole("link", { name: "Ver projetos" })).toHaveAttribute(
      "href",
      "/#projetos",
    );
    expect(
      screen.getByRole("button", { name: "Entre em contato" }),
    ).toHaveAttribute("data-variant", "secondary");
  });

  it("keeps the approved primary fills above 4.5:1", () => {
    expect(styles).toContain("#962c3c");
    expect(styles).toContain("#822634");
    expect(styles).toContain("#2c6396");
    expect(styles).toContain("#265682");

    expect(contrastRatio("#f3f0eb", "#a73143")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#f3f0eb", "#962c3c")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#f3f0eb", "#822634")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#f1f1f1", "#316ea7")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#f1f1f1", "#2c6396")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#f1f1f1", "#265682")).toBeGreaterThanOrEqual(4.5);
  });
});
