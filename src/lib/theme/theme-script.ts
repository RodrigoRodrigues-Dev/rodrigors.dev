import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme/theme";

const faviconHref = `(t==="vergil"?"/favicon-vergil.svg":"/favicon-dante.svg")`;

/** Inline favicon sync shared by the blocking scripts (no module imports). */
function faviconScriptBody() {
  return `var href=${faviconHref};var icons=document.querySelectorAll('link[rel="icon"]');var icon=icons[0];if(!icon){icon=document.createElement("link");icon.rel="icon";icon.type="image/svg+xml";document.head.prepend(icon);}if(icon.getAttribute("href")!==href)icon.setAttribute("href",href);for(var i=1;i<icons.length;i++)icons[i].remove();`;
}

/**
 * Static, parser-blocking script. Values are constants, never request data.
 * It repeats the allowlist in `resolveTheme` because the script cannot import modules.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);if(t!=="dante"&&t!=="vergil"){if(t!==null){localStorage.removeItem(k);}t=${JSON.stringify(DEFAULT_THEME)};}document.documentElement.setAttribute("data-theme",t);${faviconScriptBody()}}catch(e){}})();`;

/**
 * Runs after the selector exists. Re-applies the favicon after hydration can
 * reinsert the default Dante link from metadata/layout.
 */
export const themeChoiceScript = `(function(){try{var theme=document.documentElement.getAttribute("data-theme");var buttons=document.querySelectorAll("[data-theme-choice]");for(var i=0;i<buttons.length;i++){buttons[i].setAttribute("aria-pressed",buttons[i].getAttribute("data-theme-choice")===theme?"true":"false");}var t=theme==="vergil"?"vergil":"dante";${faviconScriptBody()}requestAnimationFrame(function(){${faviconScriptBody()}setTimeout(function(){${faviconScriptBody()}},0);});}catch(e){}})();`;
