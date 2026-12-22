import { expect, test } from "@playwright/test";
test.skip(process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true", "3D build");
for (const width of [1440, 390]) {
  if (width === 390 && process.env.NEXT_PUBLIC_HERO_3D_MOBILE !== "true")
    continue;
  test(
    "3D handoff with delayed model and reversals at " + width,
    async ({ page }) => {
      // Compact + delayed GLB + reversals needs the same budget as desktop under
      // shared software/ANGLE workers; coverage of the handoff is unchanged.
      test.setTimeout(60_000);
      const gate = Promise.withResolvers<void>();
      let requests = 0;
      await page.route(
        "**/models/yamato-polycrafted-web.glb",
        async (route) => {
          requests++;
          await gate.promise;
          await route.continue();
        },
      );
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const loaded = (theme: string) =>
        page.locator(
          "[data-sword=" +
            theme +
            "][data-model-ready] canvas[data-sword-model]:not([data-flight])",
        );
      const change = (theme: string) =>
        page.locator("[data-theme-choice=" + theme + "]").click();
      await expect(loaded("dante")).toBeVisible({ timeout: 20000 });
      await page.evaluate(() => {
        const hero = document.querySelector<HTMLElement>("#inicio")!;
        const original = hero.querySelector("canvas[data-sword-model]");
        const observe = () => {
          const canvas = hero.querySelector<HTMLElement>(
            "canvas[data-sword-model]",
          );
          if (
            canvas !== original ||
            hero.querySelectorAll("canvas[data-sword-model]").length !== 1
          )
            hero.dataset.wrongCanvas = "yes";
          if (canvas?.dataset.flight)
            hero.dataset["saw" + canvas.dataset.flight] = "yes";
          for (const img of hero.querySelectorAll("[data-sword] img")) {
            if (
              img.getBoundingClientRect().width &&
              getComputedStyle(img).visibility === "visible" &&
              Number(getComputedStyle(img).opacity) > 0
            )
              hero.dataset.flash = "yes";
          }
          requestAnimationFrame(observe);
        };
        observe();
      });
      await change("vergil");
      await expect(page.locator("[data-model-wait]")).toHaveCount(1);
      await expect(loaded("dante")).toBeVisible();
      await expect(page.locator("#inicio[data-theme-motion]")).toHaveCount(0);
      gate.resolve();
      await expect(loaded("vergil")).toBeVisible({ timeout: 20000 });
      const hero = page.locator("#inicio");
      await expect(hero).toHaveAttribute("data-sawout", "yes");
      await expect(hero).toHaveAttribute("data-sawin", "yes");
      await change("dante");
      await expect(loaded("dante")).toBeVisible();
      await page.evaluate(() => {
        for (const k of ["vergil", "dante", "vergil"])
          document
            .querySelector<HTMLButtonElement>("[data-theme-choice=" + k + "]")!
            .click();
      });
      await expect(loaded("vergil")).toBeVisible();
      await expect(hero).not.toHaveAttribute("data-flash", "yes");
      await expect(hero).not.toHaveAttribute("data-wrong-canvas", "yes");
      expect(requests).toBe(1);
    },
  );
}
