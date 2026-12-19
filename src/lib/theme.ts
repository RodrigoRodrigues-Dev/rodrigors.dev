export const THEME_STORAGE_KEY = "theme";

export const themes = ["dante", "vergil"] as const;

export type Theme = (typeof themes)[number];

export const DEFAULT_THEME: Theme = "dante";

const listeners = new Set<() => void>();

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
      try {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // The invalid value can stay unread; the session still falls back.
      }
    }

    return theme;
  } catch {
    return DEFAULT_THEME;
  }
}

function themeFromDocument(): Theme {
  const attribute = document.documentElement.getAttribute("data-theme");

  if (attribute === "dante" || attribute === "vergil") {
    return attribute;
  }

  return readStoredTheme();
}

export function getThemeSnapshot(): Theme {
  return themeFromDocument();
}

export function getServerThemeSnapshot(): Theme {
  return DEFAULT_THEME;
}

export function subscribeTheme(listener: () => void): () => void {
  readStoredTheme();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The session theme still changes when persistence is unavailable.
  }

  for (const listener of listeners) {
    listener();
  }
}
