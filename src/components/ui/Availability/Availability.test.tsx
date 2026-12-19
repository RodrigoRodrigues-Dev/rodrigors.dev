import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Availability } from "./Availability";

describe("Availability", () => {
  it("shows the label when the status is open or selective", () => {
    const { rerender } = render(
      <Availability status="open">Aberto a novas oportunidades</Availability>,
    );

    expect(
      screen.getByText("Aberto a novas oportunidades"),
    ).toBeInTheDocument();

    rerender(
      <Availability status="selective">
        Aberto a propostas específicas
      </Availability>,
    );

    expect(screen.getByText("Aberto a propostas específicas")).toBeVisible();
  });

  it("renders nothing when availability is closed or missing", () => {
    const { rerender, container } = render(
      <Availability status="closed">Aberto a novas oportunidades</Availability>,
    );

    expect(container).toBeEmptyDOMElement();

    rerender(
      <Availability status={null}>Aberto a novas oportunidades</Availability>,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
