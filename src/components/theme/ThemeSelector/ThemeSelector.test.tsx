import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { ThemeSelector } from "@/components/theme/ThemeSelector/ThemeSelector";
import { THEME_STORAGE_KEY } from "@/lib/theme";

describe("ThemeSelector", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "dante");
  });

  it("starts on Dante and switches to Vergil", async () => {
    const user = userEvent.setup();
    render(<ThemeSelector />);

    await user.click(screen.getByRole("button", { name: "VERGIL" }));

    expect(document.documentElement.getAttribute("data-theme")).toBe("vergil");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("vergil");
    expect(screen.getByRole("button", { name: "VERGIL" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("removes an invalid stored value and keeps Dante", async () => {
    localStorage.setItem(THEME_STORAGE_KEY, "crimson");
    render(<ThemeSelector />);

    await waitFor(() => {
      expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    });
    expect(screen.getByRole("button", { name: "DANTE" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
