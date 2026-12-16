"use client";

import { useEffect, useState } from "react";

import {
  applyTheme,
  DEFAULT_THEME,
  readStoredTheme,
  type Theme,
} from "@/lib/theme";

import { ThemeButton, ThemeGroup } from "./ThemeToggle.styles";

function themeFromDocument(): Theme {
  const stored = readStoredTheme();
  const attribute = document.documentElement.getAttribute("data-theme");

  if (attribute === "dante" || attribute === "vergil") {
    return attribute;
  }

  return stored;
}

export function ThemeToggle() {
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
    <ThemeGroup role="group" aria-label="Tema">
      <ThemeButton
        type="button"
        aria-pressed={theme === "dante"}
        onClick={() => selectTheme("dante")}
      >
        Dante
      </ThemeButton>
      <ThemeButton
        type="button"
        aria-pressed={theme === "vergil"}
        onClick={() => selectTheme("vergil")}
      >
        Vergil
      </ThemeButton>
    </ThemeGroup>
  );
}
