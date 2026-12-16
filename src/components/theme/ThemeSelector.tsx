"use client";

import { useEffect, useState } from "react";

import {
  applyTheme,
  DEFAULT_THEME,
  readStoredTheme,
  type Theme,
} from "@/lib/theme";

import emblemDante from "./emblem-dante.png";
import emblemVergil from "./emblem-vergil.png";
import { Emblem, ThemeButton, ThemeGroup } from "./ThemeSelector.styles";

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

  useEffect(() => {
    // localStorage and the pre-paint script are not available to the server render.
    // Reading them during render would make aria-pressed diverge from the HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync the control after hydration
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
