/**
 * Shared viewport conditions for styled-components.
 * Global CSS keeps the same pixel thresholds as static queries.
 * Range syntax closes the fractional gap that max-width: N-1 left open.
 */
export const media = {
  below320: "@media (width < 320px)",
  from360: "@media (min-width: 360px)",
  below390: "@media (width < 390px)",
  from390: "@media (min-width: 390px)",
  from430: "@media (min-width: 430px)",
  from431To767: "@media (min-width: 431px) and (width < 768px)",
  below768: "@media (width < 768px)",
  from390To767: "@media (min-width: 390px) and (width < 768px)",
  from768: "@media (min-width: 768px)",
  tabletNav: "@media (min-width: 768px) and (width < 1280px)",
  from1024: "@media (min-width: 1024px)",
  from1194: "@media (min-width: 1194px)",
  below1280: "@media (width < 1280px)",
  from1280: "@media (min-width: 1280px)",
  from1440: "@media (min-width: 1440px)",
  from1920: "@media (min-width: 1920px)",
} as const;
