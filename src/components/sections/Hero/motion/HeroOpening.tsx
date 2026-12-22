"use client";

import { useEffect } from "react";

import { subscribeTheme } from "@/lib/theme/theme";

import {
  OPENING_GROUP_SELECTORS,
  openingGroupDelay,
  openingGroupDuration,
} from "./openingSequence";

declare global {
  interface Window {
    startOpening?: () => boolean;
    stopOpening?: () => void;
    impact15?: (progress: number, vergil: boolean) => void;
  }
}

export function HeroOpening() {
  useEffect(() => {
    const html = document.documentElement;
    const hero = document.getElementById("inicio");
    if (!hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animations: Animation[] = [];
    let revealed = false;

    const themeChoices = document.querySelectorAll("[data-theme-choice]");

    const crest = hero.querySelector<HTMLElement>("[data-hero-crest]");

    function stopOpening() {
      crest?.setAttribute("data-crest-active", "exit");
    }

    function revealCopyNow() {
      html.dataset.copyVisible = "";
    }

    function enter(syncStrike: boolean, danteLead: boolean) {
      if (revealed) return;
      revealed = true;
      animations.splice(0).forEach((animation) => animation.cancel());
      animations.length = 0;
      // The stylesheet hides copy only until this flag exists. Without it,
      // fill:backwards lets the groups snap back to opacity 0 when the
      // timeline ends.
      revealCopyNow();
      if (reduced.matches || !html.hasAttribute("data-opening")) return;

      const duration = openingGroupDuration(syncStrike);
      OPENING_GROUP_SELECTORS.forEach((selector, index) => {
        hero!.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          animations.push(
            element.animate(
              [
                { opacity: 0, transform: "translateY(7px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration,
                delay: openingGroupDelay(index, syncStrike, danteLead),
                fill: "both",
                easing: "cubic-bezier(.19,.8,.25,1)",
              },
            ),
          );
        });
      });
    }

    function revealCopyEarly() {
      if (reduced.matches || !html.hasAttribute("data-opening")) {
        revealCopyNow();
        revealed = true;
        return;
      }
      enter(html.dataset.theme === "vergil", false);
    }

    const crestLimit = window.setTimeout(revealCopyEarly, 260);
    const safetyLimit = window.setTimeout(revealCopyEarly, 2200);

    const previousImpact = window.impact15;
    window.startOpening = () => {
      window.clearTimeout(crestLimit);
      crest?.setAttribute("data-crest-active", "exit");
      if (
        !html.hasAttribute("data-opening") ||
        reduced.matches ||
        window.scrollY > 1 ||
        document.hidden
      ) {
        revealCopyEarly();
        return false;
      }
      window.stopOpening?.();
      revealCopyEarly();
      return true;
    };
    window.stopOpening = stopOpening;

    // The sword strike used to seek this timeline. Seeking it again on the
    // Dante hit replayed the hero copy, so the strike no longer touches it.
    window.impact15 = (progress, vergil) => {
      previousImpact?.(progress, vergil);
    };

    function onThemeChoice() {
      window.stopOpening?.();
      revealed = true;
      revealCopyNow();
      animations.splice(0).forEach((animation) => animation.cancel());
    }

    themeChoices.forEach((button) =>
      button.addEventListener("click", onThemeChoice),
    );
    const unsubscribe = subscribeTheme(onThemeChoice);

    if (reduced.matches) {
      html.dataset.copyVisible = "";
      crest?.removeAttribute("data-crest-active");
    } else if (!html.hasAttribute("data-opening")) {
      html.dataset.copyVisible = "";
    }

    return () => {
      window.clearTimeout(crestLimit);
      window.clearTimeout(safetyLimit);
      unsubscribe();
      themeChoices.forEach((button) =>
        button.removeEventListener("click", onThemeChoice),
      );
      delete window.startOpening;
      delete window.stopOpening;
      if (previousImpact) window.impact15 = previousImpact;
      else delete window.impact15;
      animations.splice(0).forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
