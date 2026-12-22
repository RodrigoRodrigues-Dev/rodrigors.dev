import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeSelector } from "@/components/theme/ThemeSelector/ThemeSelector";
import { THEME_STORAGE_KEY } from "@/lib/theme/theme";

describe("ThemeSelector", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "dante");
  });

  afterEach(() => {
    vi.restoreAllMocks();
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

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(screen.getByRole("button", { name: "DANTE" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("keeps the session theme when storage cannot be written", async () => {
    const user = userEvent.setup();
    const write = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    render(<ThemeSelector />);

    await user.click(screen.getByRole("button", { name: "VERGIL" }));

    expect(document.documentElement.getAttribute("data-theme")).toBe("vergil");
    expect(screen.getByRole("button", { name: "VERGIL" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    write.mockRestore();
  });

  it("keeps two mounted selectors on the same pressed option", async () => {
    const user = userEvent.setup();
    render(
      <>
        <ThemeSelector />
        <ThemeSelector />
      </>,
    );

    const vergilButtons = screen.getAllByRole("button", { name: "VERGIL" });
    await user.click(vergilButtons[1]);

    for (const button of screen.getAllByRole("button", { name: "VERGIL" })) {
      expect(button).toHaveAttribute("aria-pressed", "true");
    }
    for (const button of screen.getAllByRole("button", { name: "DANTE" })) {
      expect(button).toHaveAttribute("aria-pressed", "false");
    }
  });
});
