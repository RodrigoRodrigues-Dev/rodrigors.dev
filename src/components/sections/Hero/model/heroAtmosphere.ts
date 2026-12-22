import type { Theme } from "@/lib/theme/theme";

import { heroAirNoiseCssValue } from "./heroAirNoise";

export function impactOpacity(theme: Theme, progress: number) {
  const blue = theme === "vergil";
  const u = blue ? (progress - 0.25) / 0.75 : (progress - 0.425) / 0.575;
  if (!Number.isFinite(u) || u <= 0 || u >= 1) return 0;
  return (
    (blue ? 0.55 : 1) * Math.min(1, u / (blue ? 0.1 : 0.08)) * (1 - u) ** 1.55
  );
}

function ensureLayer(hero: HTMLElement) {
  let layer = hero.querySelector<HTMLElement>("[data-hero-air]");
  let owned = false;
  if (!layer) {
    owned = true;
    layer = document.createElement("div");
    layer.dataset.heroAir = "";
    layer.setAttribute("aria-hidden", "true");
    const base = document.createElement("div");
    const pulse = document.createElement("div");
    base.dataset.ambient = "";
    pulse.dataset.impact = "";
    layer.append(base, pulse);
    hero.prepend(layer);
  }
  let pulse = layer.querySelector<HTMLElement>("[data-impact]");
  let base = layer.querySelector<HTMLElement>("[data-ambient]");
  if (!base) {
    base = document.createElement("div");
    base.dataset.ambient = "";
    layer.prepend(base);
  }
  if (!pulse) {
    pulse = document.createElement("div");
    pulse.dataset.impact = "";
    layer.append(pulse);
  }
  if (!layer.style.getPropertyValue("--air-noise")) {
    layer.style.setProperty("--air-noise", heroAirNoiseCssValue());
  }
  return { layer, pulse, owned };
}

// One instance per mounted Hero. No additional animation clock.
// Prefers the SSR [data-hero-air] shell so grain is not generated on the Three.js path.
export function createHeroAtmosphere(hero: HTMLElement) {
  const { layer, pulse, owned } = ensureLayer(hero);
  let slot: HTMLElement | undefined;
  let tone: Theme | undefined;
  const place = () => {
    if (!slot) return;
    const box = slot.getBoundingClientRect();
    const frame = hero.getBoundingClientRect();
    if (!box.height) return;
    layer.style.setProperty(
      "--air-x",
      `${box.left - frame.left + box.width / 2}px`,
    );
    layer.style.setProperty(
      "--air-y",
      `${box.top - frame.top + box.height / 2}px`,
    );
    layer.style.setProperty(
      "--air-size",
      `${box.height * (window.innerWidth < 768 ? 1.55 : 1.75)}px`,
    );
  };
  const observer = new ResizeObserver(place);
  function reset() {
    pulse.style.opacity = "0";
  }
  function detach() {
    reset();
    observer.disconnect();
    window.removeEventListener("resize", place);
    layer.style.removeProperty("--air-x");
    layer.style.removeProperty("--air-y");
    layer.style.removeProperty("--air-size");
    delete layer.dataset.tone;
    if (owned) layer.remove();
    slot = undefined;
    tone = undefined;
  }
  return {
    mount(target: HTMLElement, theme: Theme) {
      reset();
      observer.disconnect();
      slot = target;
      tone = theme;
      layer.dataset.tone = theme;
      if (!layer.isConnected) hero.prepend(layer);
      layer.style.setProperty("--air-noise", heroAirNoiseCssValue());
      window.addEventListener("resize", place);
      place();
      observer.observe(hero);
      observer.observe(target);
    },
    sample(progress: number) {
      if (tone) pulse.style.opacity = String(impactOpacity(tone, progress));
    },
    reset,
    detach,
  };
}
