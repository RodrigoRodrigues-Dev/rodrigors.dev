import airNoise from "@/assets/images/hero/air-noise.png";

/** Precomputed grain (same seed/size/curve as the former canvas.toDataURL path). */
export const heroAirNoiseUrl =
  typeof airNoise === "string" ? airNoise : airNoise.src;

export function heroAirNoiseCssValue() {
  return `url(${heroAirNoiseUrl})`;
}
