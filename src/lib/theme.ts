export const THEME_STORAGE_KEY = "theme";

export const themes = ["dante", "vergil"] as const;

export type Theme = (typeof themes)[number];

export const DEFAULT_THEME: Theme = "dante";

export function resolveTheme(value: string | null | undefined): Theme {
  if (value === "dante" || value === "vergil") {
    return value;
  }

  return DEFAULT_THEME;
}

export function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    const theme = resolveTheme(stored);

    if (stored !== null && stored !== theme) {
      localStorage.removeItem(THEME_STORAGE_KEY);
    }

    return theme;
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}
