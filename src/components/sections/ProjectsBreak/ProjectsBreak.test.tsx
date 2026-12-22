import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectsBreak } from "./ProjectsBreak";

describe("ProjectsBreak", () => {
  it("renders the themed divider landmark before projects", () => {
    const { container } = render(<ProjectsBreak />);
    expect(container.querySelector("#break16")).toBeTruthy();
    expect(container.querySelector('img[data-orb="dante"]')).toBeTruthy();
    expect(container.querySelector('img[data-orb="vergil"]')).toBeTruthy();
  });
});
