import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { contrastRatio, MIN_NON_TEXT_CONTRAST } from "@/lib/contrast";

const css = readFileSync(
  path.join(process.cwd(), "src/styles/tokens.css"),
  "utf8",
);

type ThemeName = "dante" | "vergil";

function blocks(source: string) {
  return [...source.matchAll(/([^{]+)\{([^}]+)\}/g)].map((match) => ({
    selector: match[1],
    body: match[2],
  }));
}

function declarations(body: string) {
  const values = new Map<string, string>();

  for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    values.set(match[1], match[2].trim());
  }

  return values;
}

function applies(selector: string, theme: ThemeName) {
  return selector.split(",").some((part) => {
    const normalized = part.trim();
    return normalized === ":root" || normalized === `[data-theme="${theme}"]`;
  });
}

function themeValues(theme: ThemeName) {
  const values = new Map<string, string>();

  for (const block of blocks(css)) {
    if (!applies(block.selector, theme)) {
      continue;
    }

    for (const [name, value] of declarations(block.body)) {
      values.set(name, value);
    }
  }

  return values;
}

function resolve(name: string, values: Map<string, string>): string {
  const seen = new Set<string>();
  let current = name;

  while (seen.size < 8) {
    const raw = values.get(current);

    if (!raw) {
      throw new Error(`Missing token ${current}`);
    }

    const reference = /^var\((--[\w-]+)\)$/.exec(raw);

    if (!reference) {
      return raw;
    }

    seen.add(current);
    current = reference[1];
  }

  throw new Error(`Could not resolve ${name}`);
}

describe("focus tokens", () => {
  it.each(["dante", "vergil"] as const)(
    "keeps %s focus indicators at 3:1 on light and dark surfaces",
    (theme) => {
      const values = themeValues(theme);
      const onLight = resolve("--color-focus-on-light", values);
      const onDark = resolve("--color-focus-on-dark", values);
      const background = resolve("--color-background", values);
      const surface = resolve("--color-surface", values);
      const raised = resolve("--color-surface-raised", values);

      expect(contrastRatio(onLight, background)).toBeGreaterThanOrEqual(
        MIN_NON_TEXT_CONTRAST,
      );
      expect(contrastRatio(onDark, surface)).toBeGreaterThanOrEqual(
        MIN_NON_TEXT_CONTRAST,
      );
      expect(contrastRatio(onDark, raised)).toBeGreaterThanOrEqual(
        MIN_NON_TEXT_CONTRAST,
      );
    },
  );
});
