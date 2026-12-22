"use client";

import { useEffect, useSyncExternalStore } from "react";

import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  watchFavicon,
  type Theme,
} from "@/lib/theme/theme";

import emblemDante from "@/assets/images/themes/emblem-dante.webp";
import emblemVergil from "@/assets/images/themes/emblem-vergil.webp";
import { Emblem, ThemeButton, ThemeGroup } from "./ThemeSelector.styles";

const options = [
  { theme: "dante", label: "DANTE", emblem: emblemDante },
  { theme: "vergil", label: "VERGIL", emblem: emblemVergil },
] as const;

export function ThemeSelector() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  // Next/runtime can reinsert a default icon after the blocking script.
  useEffect(() => watchFavicon(theme), [theme]);

  function selectTheme(next: Theme) {
    if (next !== getThemeSnapshot()) applyTheme(next);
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
