export const THEME_STORAGE_KEY = "theme";

export const themes = ["dante", "vergil"] as const;

export type Theme = (typeof themes)[number];

export const DEFAULT_THEME: Theme = "dante";

export const themeFavicons: Record<Theme, string> = {
  dante: "/favicon-dante.svg",
  vergil: "/favicon-vergil.svg",
};

let applyingFavicon = false;

export function applyFavicon(theme: Theme): void {
  if (applyingFavicon) return;
  applyingFavicon = true;
  try {
    const href = themeFavicons[theme];
    const icons = [
      ...document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'),
    ];
    const link = icons[0] ?? document.createElement("link");
    if (!icons[0]) {
      link.rel = "icon";
      link.type = "image/svg+xml";
      document.head.prepend(link);
    }
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
    for (const extra of icons.slice(1)) extra.remove();
  } finally {
    applyingFavicon = false;
  }
}

/** Keeps a single themed icon if the runtime reinserts a default link. */
export function watchFavicon(theme: Theme): () => void {
  applyFavicon(theme);
  const observer = new MutationObserver(() => applyFavicon(theme));
  observer.observe(document.head, { childList: true, subtree: true });
  return () => observer.disconnect();
}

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
  applyFavicon(theme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The session theme still changes when persistence is unavailable.
  }

  for (const listener of listeners) {
    listener();
  }
}
