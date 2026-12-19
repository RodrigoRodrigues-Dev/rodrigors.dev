import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the same professional name received from the profile", () => {
    render(<Footer displayName="Nome Variável" />);

    expect(screen.getByText("Nome Variável")).toBeInTheDocument();
    expect(screen.queryByText("Rodrigo Rodrigues")).not.toBeInTheDocument();
  });
});
