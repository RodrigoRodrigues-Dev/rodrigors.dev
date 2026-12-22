const enabled = process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true";
const mobile = process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";

/**
 * Parser-blocking hint so eligible 3D visits never paint the WebP sword.
 * Flags are compile-time constants. Viewport and WebGL are read in the browser
 * before the first paint; a missing API leaves the static artwork visible.
 */
export const hero3dInitScript = enabled
  ? `(function(){try{if(!window.matchMedia||!("IntersectionObserver"in window))return;if(!${mobile ? "true" : "false"}&&!matchMedia("(min-width: 768px)").matches)return;var c=document.createElement("canvas");var g=c.getContext("webgl2")||c.getContext("webgl");if(!g)return;var x=g.getExtension("WEBGL_lose_context");if(x)x.loseContext();document.documentElement.setAttribute("data-hero-3d","loading");}catch(e){}})();`
  : "";
