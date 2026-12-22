import type { Theme } from "@/lib/theme/theme";

// Coordinates are relative to the section, not the viewport or the rotated img.
export function measureMotion(hero: HTMLElement, theme: Theme) {
  const section = hero.getBoundingClientRect();
  function box(selector: string) {
    const rect = hero.querySelector(selector)!.getBoundingClientRect();
    return {
      x: rect.left - section.left,
      y: rect.top - section.top,
      w: rect.width,
      h: rect.height,
    };
  }

  const sword = box(`[data-sword="${theme}"]`);
  const slash = box("[data-mark-name] [aria-hidden]");
  // The compact palette wave remains anchored to the wordmark even with optional art.
  const mobile = !sword.h || window.matchMedia("(width < 768px)").matches;
  const art = mobile ? slash : sword;
  const emblem = box("[data-emblem]");
  const mark = box("[data-size=hero]");
  const summary = hero.querySelector("[data-summary]")?.getBoundingClientRect();
  const name = box("h1");
  const cold = theme === "vergil";
  const scale = mobile ? art.h / 140 : art.h / (cold ? 356 : 367);
  const slashScale = slash.h / 140;

  // Insets follow the transparent margins of each WebP and the slash glyph.
  const tipX = art.x + art.w * (mobile ? 0.19 : cold ? 0.04 : 0.02);
  const tipY = art.y + art.h * (mobile ? 0.84 : cold ? 0.96 : 0.986);
  const gripX = art.x + art.w * (mobile ? 0.76 : cold ? 0.855 : 0.97);
  const gripY = art.y + art.h * (mobile ? 0.25 : 0.013);
  const x = (tipX + gripX) / 2;
  const y = (tipY + gripY) / 2;
  const slope = (gripX - tipX) / (tipY - gripY);
  const angle = Math.atan2(tipY - gripY, tipX - gripX);

  // Slash axis (same insets as the compact wave) — also used on desktop bar glow.
  const slashTipX = slash.x + slash.w * 0.19;
  const slashTipY = slash.y + slash.h * 0.84;
  const slashGripX = slash.x + slash.w * 0.76;
  const slashGripY = slash.y + slash.h * 0.25;
  const slashX = (slashTipX + slashGripX) / 2;
  const slashY = (slashTipY + slashGripY) / 2;
  const slashAngle = Math.atan2(slashTipY - slashGripY, slashTipX - slashGripX);

  const swordLeft = art.x - (emblem.w ? 153 : cold ? 29 : 86) * scale;
  const left = mobile ? 0 : Math.max(0, Math.min(slash.x - slash.w, swordLeft));
  const right = mobile
    ? section.width
    : Math.min(
        section.width,
        emblem.w ? emblem.x + emblem.w * 1.82 : art.x + art.w + 260 * scale,
      );
  const top = mobile
    ? art.y - art.h * 0.41
    : Math.max(0, Math.min(slash.y - slash.h * 0.41, art.y - 66 * scale));
  const bottom = mobile
    ? name.y + 8
    : Math.min(
        summary ? summary.top - section.top : section.height,
        emblem.w ? emblem.y + emblem.h : tipY + 145 * scale,
      );
  return {
    mobile,
    cold,
    scale,
    slashScale,
    art,
    slash,
    emblem,
    mark,
    section,
    tipX,
    tipY,
    gripX,
    gripY,
    x,
    y,
    slope,
    angle,
    slashX,
    slashY,
    slashAngle,
    left,
    top,
    right,
    bottom,
    streakY: mark.y + mark.h + (name.y - mark.y - mark.h) / 3,
  };
}

export type MotionGeometry = ReturnType<typeof measureMotion>;
