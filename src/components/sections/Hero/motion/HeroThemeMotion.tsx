"use client";

import { useEffect } from "react";

import {
  getThemeSnapshot,
  subscribeTheme,
  type Theme,
} from "@/lib/theme/theme";

import { measureMotion, type MotionGeometry } from "./motionGeometry";
import { createLight } from "./themeLight";

const duration = {
  dante: { mobile: 620, wide: 760 },
  vergil: { mobile: 500, wide: 600 },
};
const easeOut = "cubic-bezier(.333333,1,.666667,1)";
const smooth = "cubic-bezier(.333333,0,.666667,1)";
const leaveEnd = 0.22;
const enterStart = 0.13;

function reveal(geometry: MotionGeometry, bounds: DOMRect, progress: number) {
  const { slope, section, cold } = geometry;
  const x = geometry.x + section.left - bounds.left;
  const y = geometry.y + section.top - bounds.top;
  if (!cold)
    return `circle(${section.width * 1.5 * progress}px at ${x}px ${y}px)`;
  const top = x + slope * y;
  const bottom = top - slope * bounds.height;
  const spread = section.width * 1.6 * progress;
  return `polygon(${top - spread}px 0, ${top + spread}px 0, ${bottom + spread}px 100%, ${bottom - spread}px 100%)`;
}

function bladeFrame(node: HTMLElement) {
  const style = getComputedStyle(node);
  return {
    transform: style.transform,
    opacity: style.visibility === "hidden" ? 0 : Number(style.opacity),
  };
}

function play(
  hero: HTMLElement,
  from: Theme,
  to: Theme,
  active?: AbortController,
) {
  const leaving = hero.querySelector<HTMLElement>(`[data-sword="${from}"]`)!;
  const entering = hero.querySelector<HTMLElement>(`[data-sword="${to}"]`)!;
  // A reversal during the overlap must not resurrect a fully opaque blade.
  const interrupted = active && !active.signal.aborted;
  const exitFrame = interrupted ? bladeFrame(leaving) : undefined;
  const returnFrame = interrupted ? bladeFrame(entering) : undefined;
  active?.abort();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !hero.animate) return;

  const image = entering.querySelector("img")!;
  const controller = new AbortController();
  const { signal } = controller;
  const animations: Animation[] = [];
  const canvas = document.createElement("canvas");
  const previous = document.createElement("div");
  const current = document.createElement("div");
  previous.dataset.theme = from;
  previous.dataset.palette = current.dataset.palette = "";
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.themeFx = "";
  hero.dataset.themeMotion = to;
  hero.append(previous, current, canvas);

  const geometry = measureMotion(hero, to);
  const { mobile, cold, scale } = geometry;
  const hero3d = document.documentElement.getAttribute("data-hero-3d");
  const meshTakesOver =
    process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true" &&
    !!hero3d &&
    hero3d !== "error" &&
    hero3d !== "disabled";
  const paint = createLight(canvas, geometry, !meshTakesOver);
  const ms = duration[to][mobile ? "mobile" : "wide"];
  const start = Number(document.timeline.currentTime);
  let frame = 0;
  let ready = mobile;
  let simplified = false;
  let handoff: (() => void) | undefined;

  signal.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame);
      for (const animation of animations) animation.cancel();
      previous.remove();
      current.remove();
      canvas.remove();
      delete leaving.dataset.leaving;
      delete hero.dataset.themeMotion;
      entering.style.removeProperty("visibility");
    },
    { once: true },
  );
  const finish = () => controller.abort();

  function animate(
    node: HTMLElement,
    frames: Keyframe[],
    begin: number,
    end: number,
    easing: string,
  ) {
    const animation = node.animate(frames, {
      delay: begin * ms,
      duration: (end - begin) * ms,
      easing,
      fill: "both",
    });
    animation.startTime = start;
    animations.push(animation);
    return animation;
  }

  animate(previous, [{ opacity: 1 }, { opacity: 0.35 }], 0.04, 0.58, easeOut);
  // The same wave crosses the gradient and CTA without clipping text or focus.
  function revealPalette(layer: HTMLElement, bounds: DOMRect) {
    animate(
      layer,
      [0, 1].map((progress) => ({
        clipPath: reveal(geometry, bounds, progress),
      })),
      0.085,
      0.635,
      easeOut,
    );
  }
  revealPalette(current, geometry.section);

  // V9 renders the sword trajectory inside WebGL. Keep the palette, light and CTA
  // on their original clock even when the destination GLB takes longer.
  const useMesh = process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true";
  if (!mobile && !useMesh) {
    const pose = (distance: number, radians: number) =>
      `translate(${distance * scale * 0.45}px, ${-distance * scale}px) rotate(${radians}rad)`;
    if (
      exitFrame?.opacity !== 0 &&
      leaving.querySelector("img")!.naturalWidth
    ) {
      leaving.dataset.leaving = "";
      animate(
        leaving,
        [
          exitFrame ?? { transform: "none" },
          { transform: pose(40, 0.06), opacity: 0 },
        ],
        0,
        leaveEnd,
        smooth,
      );
    }
    const returning =
      returnFrame?.opacity && image.naturalWidth ? returnFrame : null;
    const begin = returning ? 0 : enterStart;
    if (!returning) entering.style.visibility = "hidden";
    const movement = animate(
      entering,
      [
        {
          transform:
            returning?.transform ?? pose(cold ? 94 : -76, cold ? 0.035 : -0.22),
        },
        { transform: "none" },
      ],
      begin,
      0.69,
      easeOut,
    );
    const fade = animate(
      entering,
      [{ opacity: returning?.opacity ?? 0 }, {}],
      begin,
      0.27,
      smooth,
    );

    // The existing lazy image selects its own srcset candidate. Never delay the
    // theme or restart the timeline when the network misses the handoff.
    async function decode() {
      try {
        await image.decode();
        if (signal.aborted || simplified) return;
        ready = true;
        entering.style.removeProperty("visibility");
      } catch {
        // A failed or superseded candidate falls back to the static artwork.
      }
    }
    if (returning) ready = true;
    else if (image.complete) void decode();
    else image.addEventListener("load", decode, { once: true, signal });

    handoff = () => {
      delete leaving.dataset.leaving;
      if (!ready) {
        simplified = true;
        movement.cancel();
        fade.cancel();
        entering.style.removeProperty("visibility");
        animate(
          canvas,
          [{ opacity: 1 }, { opacity: 0 }],
          leaveEnd,
          0.38,
          smooth,
        );
      }
    };
  }

  function tick(now: number) {
    const t = (now - start) / ms;
    if (t >= leaveEnd && handoff) {
      handoff();
      handoff = undefined;
    }
    if (t >= 1 || (simplified && t >= 0.38)) {
      finish();
      return;
    }
    paint?.(Math.max(0, t));
    frame = requestAnimationFrame(tick);
  }
  window.addEventListener("resize", finish, { signal });
  reduced.addEventListener("change", finish, { signal });
  document.addEventListener("visibilitychange", finish, { signal });
  frame = requestAnimationFrame(tick);
  return controller;
}

export function HeroThemeMotion() {
  useEffect(() => {
    const hero = document.getElementById("inicio")!;
    let current = getThemeSnapshot();
    let active: AbortController | undefined;
    const images = hero.querySelectorAll<HTMLImageElement>("[data-sword] img");
    const controller = new AbortController();
    for (const image of images) {
      const update = () =>
        image.toggleAttribute(
          "data-failed",
          image.complete && !image.naturalWidth,
        );
      update();
      image.addEventListener("load", update, { signal: controller.signal });
      image.addEventListener("error", update, { signal: controller.signal });
    }
    const unsubscribe = subscribeTheme(() => {
      const next = getThemeSnapshot();
      if (next === current) return;
      active = play(hero, current, next, active);
      current = next;
    });
    return () => {
      unsubscribe();
      controller.abort();
      active?.abort();
    };
  }, []);
  return null;
}
