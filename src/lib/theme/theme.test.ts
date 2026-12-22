import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  applyTheme,
  readStoredTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
} from "@/lib/theme/theme";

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

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("drops an invalid preference", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "crimson");

    expect(readStoredTheme()).toBe("dante");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it("keeps Dante when removing an invalid preference fails", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "crimson");
    const remove = vi
      .spyOn(Storage.prototype, "removeItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });

    expect(readStoredTheme()).toBe("dante");
    remove.mockRestore();
  });
});

describe("applyTheme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "dante");
    document
      .querySelectorAll('link[rel="icon"]')
      .forEach((node) => node.remove());
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document
      .querySelectorAll('link[rel="icon"]')
      .forEach((node) => node.remove());
  });

  it("still changes the document when writing the preference throws", () => {
    const write = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new DOMException("quota", "QuotaExceededError");
      });

    expect(() => applyTheme("vergil")).not.toThrow();
    expect(document.documentElement.getAttribute("data-theme")).toBe("vergil");
    write.mockRestore();
  });

  it("points the favicon at the active theme", () => {
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = "/favicon-dante.svg";
    document.head.append(link);

    applyTheme("vergil");
    expect(link.getAttribute("href")).toBe("/favicon-vergil.svg");

    applyTheme("dante");
    expect(link.getAttribute("href")).toBe("/favicon-dante.svg");
    link.remove();
  });

  it("keeps a single favicon link when duplicates exist", () => {
    const first = document.createElement("link");
    first.rel = "icon";
    first.href = "/favicon-vergil.svg";
    const second = document.createElement("link");
    second.rel = "icon";
    second.href = "/favicon-dante.svg";
    document.head.append(first, second);

    applyTheme("vergil");

    const icons = document.querySelectorAll('link[rel="icon"]');
    expect(icons).toHaveLength(1);
    expect(icons[0]?.getAttribute("href")).toBe("/favicon-vergil.svg");
    first.remove();
  });
});
