import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Static, parser-blocking script. Values are constants, never request data.
 * It repeats the allowlist in `resolveTheme` because the script cannot import modules.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);if(t!=="dante"&&t!=="vergil"){if(t!==null){localStorage.removeItem(k);}t=${JSON.stringify(DEFAULT_THEME)};}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;
