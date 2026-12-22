const mobileArt =
  process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true" &&
  process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";
import { expect, test, type Page } from "@playwright/test";

const motion = "#inicio[data-theme-motion]";
const layers = "#inicio canvas[data-theme-fx], [data-palette], [data-leaving]";
const vergilImage = (url: URL) =>
  decodeURIComponent(url.href).includes("sword-vergil");

async function settled(page: Page, target: "dante" | "vergil") {
  await expect(page.locator("html")).toHaveAttribute("data-theme", target);
  await expect(page.locator(`[data-theme-choice=${target}]`)).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(motion)).toHaveCount(0);
  await expect(page.locator(layers)).toHaveCount(0);
  await expect
    .poll(async () =>
      page.locator("#inicio").evaluate((hero) => {
        return hero
          .getAnimations({ subtree: true })
          .filter((a) => !(a instanceof CSSTransition))
          .filter((a) => a.playState === "running").length;
      }),
    )
    .toBe(0);
}

test("both directions animate the real swords, preserve focus and settle", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page
    .locator("[data-sword=dante] img")
    .evaluate((img: HTMLImageElement) => img.decode());
  await settled(page, "dante");
  for (const target of ["vergil", "dante"] as const) {
    const option = page.locator(`[data-theme-choice=${target}]`);
    // Sample the transient layer in the browser. With software WebGL it can
    // already be gone by the time separate Playwright assertions arrive.
    const start = await page.locator("#inicio").evaluateHandle((hero) => {
      const frame: { theme?: string; pointerEvents?: string } = {};
      const observer = new MutationObserver(() => {
        const canvas = hero.querySelector("canvas[data-theme-fx]");
        if (!canvas) return;
        frame.theme = hero.dataset.themeMotion;
        frame.pointerEvents = getComputedStyle(canvas).pointerEvents;
        observer.disconnect();
      });
      observer.observe(hero, { attributeFilter: ["data-theme-motion"] });
      return frame;
    });
    await option.press("Enter");
    await expect
      .poll(() => start.jsonValue())
      .toEqual({
        theme: target,
        pointerEvents: "none",
      });
    await start.dispose();
    await expect(option).toBeFocused();
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await settled(page, target);
    const sword = page.locator(`[data-sword=${target}]`);
    await expect(sword).toHaveCSS("transform", "none");
    await expect(sword).toHaveCSS("opacity", "0.92");
    await expect(sword.locator("img")).toBeVisible();
    expect(await page.evaluate(() => localStorage.theme)).toBe(target);
  }
  expect(errors).toEqual([]);
});

test("persisted theme, reload and active choice never start motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.theme = "vergil";
    new MutationObserver(
      () => (document.documentElement.dataset.sawMotion = "yes"),
    ).observe(document, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-theme-motion"],
    });
  });
  await page.goto("/");
  await settled(page, "vergil");
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-saw-motion",
    "yes",
  );
  await page.reload();
  await settled(page, "vergil");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-saw-motion",
    "yes",
  );
});

test("mobile uses only the slash, including rapid changes with storage blocked", async ({
  page,
}) => {
  const swords: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("sword-")) swords.push(request.url());
  });
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    }),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator(motion)).toHaveAttribute(
    "data-theme-motion",
    "vergil",
  );
  const state = await page.evaluate(() => {
    const choose = (theme: string) =>
      document
        .querySelector<HTMLButtonElement>(`[data-theme-choice=${theme}]`)!
        .click();
    choose("dante");
    const first = document.querySelector("#inicio canvas[data-theme-fx]");
    choose("dante");
    const same =
      first === document.querySelector("#inicio canvas[data-theme-fx]");
    choose("vergil");
    choose("dante");
    const canvas = document.querySelector("#inicio canvas[data-theme-fx]")!;
    const slash = document
      .querySelector("[data-mark-name]")!
      .getBoundingClientRect();
    const box = canvas.getBoundingClientRect();
    return {
      same,
      removed: !first?.isConnected,
      count: document.querySelectorAll("#inicio canvas[data-theme-fx]").length,
      local:
        box.top < slash.top &&
        box.bottom > slash.bottom &&
        box.height < innerHeight / 3,
    };
  });
  expect(state).toEqual({ same: true, removed: true, count: 1, local: true });
  await settled(page, "dante");
  if (mobileArt) await expect(page.locator("[data-sword=dante]")).toBeVisible();
  else expect(swords).toEqual([]);
});

test("resize and reduced motion interrupt the effect without replay", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator(motion)).toHaveCount(1);
  await page.setViewportSize({ width: 390, height: 844 });
  await settled(page, "vergil");
  await expect(page.locator("[data-sword]:visible")).toHaveCount(
    mobileArt ? 1 : 0,
  );
  await page.locator("[data-theme-choice=dante]").click();
  await expect(page.locator(motion)).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await settled(page, "dante");
  // Reduced motion must skip HeroThemeMotion.play (no theme-fx layer / motion
  // attribute). A blanket getAnimations()===0 is too broad: CSS transitions
  // still register at 0.01ms under the global reduced-motion rule when 3D is
  // off and WebP swords remain visible.
  expect(
    await page.evaluate(() => {
      document
        .querySelector<HTMLButtonElement>("[data-theme-choice=vergil]")!
        .click();
      const hero = document.querySelector("#inicio");
      return (
        document.querySelector("#inicio canvas[data-theme-fx]") === null &&
        !hero?.hasAttribute("data-theme-motion") &&
        document
          .getAnimations()
          .filter(
            (animation) =>
              animation.effect instanceof KeyframeEffect &&
              animation.effect.target instanceof HTMLElement &&
              (animation.effect.target.matches("canvas[data-theme-fx]") ||
                animation.effect.target.hasAttribute("data-palette") ||
                animation.effect.target.hasAttribute("data-leaving") ||
                animation.effect.target
                  .closest("[data-sword]")
                  ?.querySelector("img") === animation.effect.target),
          )
          .filter((animation) => {
            const timing = animation.effect?.getTiming();
            const ms =
              typeof timing?.duration === "number" ? timing.duration : 0;
            return ms > 1;
          }).length === 0
      );
    }),
  ).toBe(true);
  await settled(page, "vergil");
});

for (const obsolete of [false, true]) {
  test(`late sword response ${obsolete ? "cannot replace a newer choice" : "settles without replay"}`, async ({
    page,
  }) => {
    const gate = Promise.withResolvers<void>();
    await page.route(vergilImage, async (route) => {
      await gate.promise;
      await route.continue();
    });
    await page.goto("/");
    const requested = page.waitForRequest((request) =>
      vergilImage(new URL(request.url())),
    );
    await page.locator("[data-theme-choice=vergil]").click();
    await requested;
    await expect(page.locator("[data-theme-choice=vergil]")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    if (obsolete) await page.locator("[data-theme-choice=dante]").click();
    const target = obsolete ? "dante" : "vergil";
    await settled(page, target);
    const late = page.locator("[data-sword=vergil] img");
    expect(
      await late.evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBe(0);
    gate.resolve();
    await late.evaluate((img: HTMLImageElement) => img.decode());
    await settled(page, target);
    await expect(page.locator(`[data-sword=${target}] img`)).toBeVisible();
    await expect(page.locator("[data-sword]:visible")).toHaveCount(1);
  });
}

test("a failed image stays hidden without blocking the next choice", async ({
  page,
}) => {
  const hero3d = process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true";
  await page.route(vergilImage, (route) => route.abort());
  await page.goto("/");
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("[data-sword=vergil] img")).toHaveCSS(
    "visibility",
    "hidden",
  );
  await settled(page, "vergil");
  await expect(page.locator("[data-sword=vergil] img")).toBeHidden();
  await page.locator("[data-theme-choice=dante]").click();
  await settled(page, "dante");
  // With 3D on, the approved sword is the canvas; WebP stays contingency-only.
  if (hero3d) {
    await expect(
      page.locator(
        "[data-sword=dante][data-model-ready] canvas[data-sword-model]",
      ),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-sword=dante] img")).toHaveCSS(
      "opacity",
      "0",
    );
  } else {
    await expect(page.locator("[data-sword=dante] img")).toBeVisible();
  }
});
