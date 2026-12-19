import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Static, parser-blocking script. Values are constants, never request data.
 * It repeats the allowlist in `resolveTheme` because the script cannot import modules.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);if(t!=="dante"&&t!=="vergil"){if(t!==null){localStorage.removeItem(k);}t=${JSON.stringify(DEFAULT_THEME)};}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

/** Runs after the selector exists, before React hydration. */
export const themeChoiceScript = `(function(){try{var theme=document.documentElement.getAttribute("data-theme");var buttons=document.querySelectorAll("[data-theme-choice]");for(var i=0;i<buttons.length;i++){buttons[i].setAttribute("aria-pressed",buttons[i].getAttribute("data-theme-choice")===theme?"true":"false");}}catch(e){}})();`;
