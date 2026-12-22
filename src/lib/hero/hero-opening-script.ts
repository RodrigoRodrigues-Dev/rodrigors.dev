/**
 * Parser-blocking flag for the Hero crest and staged copy on a cold load at the top.
 * Deep links and restored scroll positions must not hide content.
 */
export const heroOpeningInitScript = `(function(){try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(history.scrollRestoration)history.scrollRestoration="manual";var arm=function(){if(scrollY>1||document.hidden)return;document.documentElement.setAttribute("data-opening","")};arm();addEventListener("pageshow",function(e){if(e.persisted||scrollY<=1)arm()});}catch(e){}})();`;
