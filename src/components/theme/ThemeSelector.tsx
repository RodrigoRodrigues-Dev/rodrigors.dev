"use client";

import { useEffect, useLayoutEffect, useState } from "react";

import {
  applyTheme,
  DEFAULT_THEME,
  readStoredTheme,
  type Theme,
} from "@/lib/theme";

import emblemDante from "./emblem-dante.png";
import emblemVergil from "./emblem-vergil.png";
import { Emblem, ThemeButton, ThemeGroup } from "./ThemeSelector.styles";

const useClientLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const options = [
  { theme: "dante", label: "DANTE", emblem: emblemDante },
  { theme: "vergil", label: "VERGIL", emblem: emblemVergil },
] as const;

function themeFromDocument(): Theme {
  const stored = readStoredTheme();
  const attribute = document.documentElement.getAttribute("data-theme");

  if (attribute === "dante" || attribute === "vergil") {
    return attribute;
  }

  return stored;
}

export function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  useClientLayoutEffect(() => {
    // The server HTML always starts on Dante. The blocking script may already
    // have switched data-theme, and the painted selection follows that attribute.
    // Align the accessible state before the browser paints this update.
    setTheme(themeFromDocument());
  }, []);

  function selectTheme(next: Theme) {
    applyTheme(next);
    setTheme(next);
  }

  return (
    <ThemeGroup role="group" aria-label="Tema" data-surface="dark">
      {options.map((option) => (
        <ThemeButton
          key={option.theme}
          type="button"
          data-theme-choice={option.theme}
          aria-pressed={theme === option.theme}
          onClick={() => selectTheme(option.theme)}
        >
          <Emblem src={option.emblem.src} alt="" width={28} height={28} />
          {option.label}
        </ThemeButton>
      ))}
    </ThemeGroup>
  );
}
