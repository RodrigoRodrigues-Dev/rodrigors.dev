import { expect, test, type Page } from "@playwright/test";

test.skip(
  process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true",
  "Requires the opt-in 3D build",
);

const mobileEnabled = process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";

async function watchSword(page: Page) {
  await page.addInitScript(() => {
    const seen = { webp: false, duplicate: false, samples: 0 };
    const sample = () => {
      seen.samples += 1;
      const canvases = document.querySelectorAll("canvas[data-sword-model]");
      if (canvases.length > 1) seen.duplicate = true;
      for (const img of document.querySelectorAll("[data-sword] img")) {
        const parent = img.parentElement;
        if (!parent || getComputedStyle(parent).display === "none") continue;
        const style = getComputedStyle(img);
        if (style.visibility === "visible" && Number(style.opacity) > 0.01)
          seen.webp = true;
      }
    };
    const loop = () => {
      sample();
      requestAnimationFrame(loop);
    };
    sample();
    requestAnimationFrame(loop);
    (window as Window & { __heroSword?: typeof seen }).__heroSword = seen;
  });
}

async function swordState(page: Page) {
  return page.evaluate(() => {
    const seen = (
      window as Window & {
        __heroSword?: { webp: boolean; duplicate: boolean; samples: number };
      }
    ).__heroSword;
    return seen ?? { webp: true, duplicate: false, samples: 0 };
  });
}

for (const theme of ["dante", "vergil"] as const) {
  test(`first paint keeps the ${theme} sword slot empty until the mesh`, async ({
    page,
  }) => {
    await watchSword(page);
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute(
      "data-hero-3d",
      /loading|ready|entering|active/,
    );
    await expect(page.locator(`[data-sword=${theme}] img`)).toHaveCSS(
      "opacity",
      "0",
    );
    await expect(
      page.locator(`[data-sword=${theme}][data-model-ready]`),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("canvas[data-sword-model]")).toHaveCount(1);
    const seen = await swordState(page);
    expect(seen.samples).toBeGreaterThan(0);
    expect(seen.webp).toBe(false);
    expect(seen.duplicate).toBe(false);
  });
}

test("delayed GLB keeps the slot empty and then enters with the mesh", async ({
  page,
}) => {
  const gate = Promise.withResolvers<void>();
  await page.route("**/models/devil-sword-dante-web.glb", async (route) => {
    await gate.promise;
    await route.continue();
  });
  await watchSword(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-hero-3d", "loading");
  await expect(page.locator("[data-sword=dante] img")).toHaveCSS(
    "opacity",
    "0",
  );
  await expect(page.locator("canvas[data-sword-model]")).toHaveCount(0);
  gate.resolve();
  await expect(
    page.locator("[data-sword=dante][data-model-ready]"),
  ).toBeVisible({
    timeout: 20_000,
  });
  const seen = await swordState(page);
  expect(seen.webp).toBe(false);
});

test("restored WebGL context brings the canvas back without reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(
    page.locator("[data-sword=dante][data-model-ready]"),
  ).toBeVisible({
    timeout: 20_000,
  });
  await page.locator("canvas[data-sword-model]").evaluate((node) => {
    const canvas = node as HTMLCanvasElement;
    const gl = canvas.getContext("webgl2");
    const ext = gl?.getExtension("WEBGL_lose_context");
    if (!ext) throw new Error("WEBGL_lose_context unavailable");
    (window as Window & { __lose?: WEBGL_lose_context }).__lose = ext;
    ext.loseContext();
  });
  await expect(page.locator("html")).toHaveAttribute(
    "data-hero-3d",
    /suspended|loading|entering|active|ready/,
  );
  await page.evaluate(() => {
    (
      window as Window & { __lose?: WEBGL_lose_context }
    ).__lose?.restoreContext();
  });
  await expect(
    page.locator("[data-sword=dante][data-model-ready]"),
  ).toBeVisible({
    timeout: 20_000,
  });
  await expect(page.locator("canvas[data-sword-model]")).toHaveCount(1);
});

test("disabled eligibility still shows the static artwork", async ({
  page,
}) => {
  test.skip(mobileEnabled, "Mobile 3D keeps the sword on compact screens");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("canvas[data-sword-model]")).toHaveCount(0);
  await expect(page.locator("[data-sword=dante]")).toBeHidden();
});
