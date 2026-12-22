import { expect, test, type Page } from "@playwright/test";

test.skip(
  process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true",
  "Requires the opt-in 3D build",
);

const desktop = [
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

async function ready(page: Page, theme: string) {
  await expect(
    page.locator(
      `[data-sword=${theme}][data-model-ready] canvas[data-sword-model]:not([data-flight])`,
    ),
  ).toBeVisible({ timeout: 20_000 });
}

async function hiltMargin(page: Page) {
  const headerBottom = await page
    .locator("header")
    .evaluate((header) => header.getBoundingClientRect().bottom);
  const viewport = page.viewportSize()!;
  const clip = {
    x: Math.floor(viewport.width * 0.45),
    y: 0,
    width: Math.ceil(viewport.width * 0.55),
    height: Math.ceil(headerBottom + 220),
  };
  const shown = await page.screenshot({ type: "png", clip });
  await page.locator("canvas[data-sword-model]").evaluate((canvas) => {
    canvas.style.visibility = "hidden";
  });
  const hidden = await page.screenshot({ type: "png", clip });
  await page.locator("canvas[data-sword-model]").evaluate((canvas) => {
    canvas.style.visibility = "";
  });
  return page.evaluate(
    async ({ shown, hidden, headerBottom, clipY }) => {
      const load = async (b64: string) => {
        const image = new Image();
        image.src = "data:image/png;base64," + b64;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d")!;
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, canvas.width, canvas.height);
      };
      const visible = await load(shown);
      const bare = await load(hidden);
      let top = Infinity;
      for (let y = 0; y < visible.height; y++) {
        for (let x = 0; x < visible.width; x++) {
          const index = (y * visible.width + x) * 4;
          const distance = Math.hypot(
            visible.data[index] - bare.data[index],
            visible.data[index + 1] - bare.data[index + 1],
            visible.data[index + 2] - bare.data[index + 2],
          );
          if (distance >= 18) {
            top = Math.min(top, y + clipY);
            break;
          }
        }
        if (Number.isFinite(top)) break;
      }
      return {
        margin: Number.isFinite(top) ? top - headerBottom : null,
        entry: document
          .querySelector("canvas[data-sword-model]")
          ?.getAttribute("data-entry"),
      };
    },
    {
      shown: shown.toString("base64"),
      hidden: hidden.toString("base64"),
      headerBottom,
      clipY: clip.y,
    },
  );
}

for (const viewport of desktop) {
  test(
    "Dante plunge keeps the hilt below the header at " + viewport.width,
    async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize(viewport);
      await page.goto("/");
      await ready(page, "dante");
      await page.locator("[data-theme-choice=vergil]").click();
      await ready(page, "vergil");
      await page.evaluate(() => {
        const pause =
          document.querySelector<HTMLButtonElement>("[data-sword-pause]");
        const tick = () => {
          const canvas = document.querySelector("canvas[data-sword-model]");
          const entry = Number(canvas?.getAttribute("data-entry"));
          if (
            document.documentElement.dataset.theme === "dante" &&
            canvas?.getAttribute("data-flight") === "in" &&
            entry >= 0.14
          ) {
            pause?.click();
            return;
          }
          requestAnimationFrame(tick);
        };
        tick();
      });
      await page.locator("[data-theme-choice=dante]").click();
      await expect(page.locator("[data-sword-pause]")).toHaveAttribute(
        "data-paused",
        "",
        { timeout: 20_000 },
      );
      const frame = await hiltMargin(page);
      expect(frame.entry).toBeTruthy();
      expect(Number(frame.entry)).toBeGreaterThanOrEqual(0.14);
      expect(Number(frame.entry)).toBeLessThan(0.3);
      expect(frame.margin).not.toBeNull();
      expect(frame.margin!).toBeGreaterThanOrEqual(16);
      await page.locator("[data-sword-pause]").click();
      await ready(page, "dante");
    },
  );
}
