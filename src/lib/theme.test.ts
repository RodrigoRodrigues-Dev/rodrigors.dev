import { beforeEach, describe, expect, it } from "vitest";

import { readStoredTheme, resolveTheme, THEME_STORAGE_KEY } from "@/lib/theme";

describe("resolveTheme", () => {
  it("defaults to Dante when no preference exists", () => {
    expect(resolveTheme(null)).toBe("dante");
    expect(resolveTheme(undefined)).toBe("dante");
    expect(resolveTheme("")).toBe("dante");
  });

  it("accepts Vergil", () => {
    expect(resolveTheme("vergil")).toBe("vergil");
  });

  it("falls back when the stored value is invalid", () => {
    expect(resolveTheme("crimson")).toBe("dante");
    expect(resolveTheme("VERGIL")).toBe("dante");
    expect(resolveTheme("dante ")).toBe("dante");
  });
});

describe("readStoredTheme", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("drops an invalid preference", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "crimson");

    expect(readStoredTheme()).toBe("dante");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});
