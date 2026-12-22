import { expect, test } from "@playwright/test";

test.skip(
  process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true",
  "Requires the opt-in 3D build",
);

const mobileEnabled = process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";
const modelCanvas = "#inicio canvas[data-sword-model]";
const modelRoute = "**/models/*.glb";

test("loads the active model and preserves a single canvas on theme change", async ({
  page,
}) => {
  const models: string[] = [];
  const errors: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".glb")) models.push(request.url());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-sword=dante]")).toHaveAttribute(
    "data-model-ready",
    "",
    { timeout: 20_000 },
  );
  expect(
    models
      .map((url) => url.split("/").pop())
      .filter((name) => name !== "SSS-v2.glb"),
  ).toEqual(["devil-sword-dante-web.glb"]);
  await expect(page.locator(modelCanvas)).toHaveCount(1);
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("[data-sword=vergil]")).toHaveAttribute(
    "data-model-ready",
    "",
    { timeout: 20_000 },
  );
  expect(
    models
      .map((url) => url.split("/").pop())
      .filter((name) => name !== "SSS-v2.glb"),
  ).toEqual(["devil-sword-dante-web.glb", "yamato-polycrafted-web.glb"]);
  expect(
    models.filter((url) => url.endsWith("SSS-v2.glb")).length,
  ).toBeLessThan(2);
  await expect(page.locator(modelCanvas)).toHaveCount(1);
  await expect(page.locator("[data-sword=dante]")).not.toHaveAttribute(
    "data-model-ready",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(modelCanvas)).toHaveCount(mobileEnabled ? 1 : 0);
  expect(errors).toEqual([]);
});

for (const mode of ["mobile", "reduced"] as const) {
  if (mode === "mobile" && mobileEnabled) {
    test("mobile opt-in shows an animated sword after the actions", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");
      await expect(
        page.locator(
          "[data-sword=dante][data-model-ready] canvas[data-sword-model]:not([data-flight])",
        ),
      ).toBeVisible({ timeout: 20000 });
      const tools = await page.locator("[data-tools]").boundingBox();
      expect(
        (await page.locator(modelCanvas).boundingBox())!.y,
      ).toBeGreaterThan(tools!.y + tools!.height);
      await page
        .getByRole("button", { name: "Pausar animações do Hero" })
        .click();
      await page
        .getByRole("button", { name: "Retomar animações do Hero" })
        .click();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(
        page.locator("[data-sword=dante][data-model-ready]"),
      ).toBeVisible({ timeout: 20000 });
      await expect(page.locator(modelCanvas)).toHaveCount(1);
      await expect(page.locator("[data-sword=dante] img")).toHaveCSS(
        "opacity",
        "0",
      );
    });
    continue;
  }
  test(`${mode} ${mode === "reduced" ? "keeps a still model" : "never requests GLB files"}`, async ({
    page,
  }) => {
    const models: string[] = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".glb")) models.push(request.url());
    });
    await page.setViewportSize(
      mode === "mobile"
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
    );
    if (mode === "reduced")
      await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    if (mode === "reduced") {
      await expect(
        page.locator("[data-sword=dante][data-model-ready]"),
      ).toBeVisible({ timeout: 20000 });
    }
    await page.locator("[data-theme-choice=vergil]").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
    await expect(page.locator("#inicio[data-theme-motion]")).toHaveCount(0);
    if (mode === "reduced") {
      await expect(
        page.locator("[data-sword=vergil][data-model-ready]"),
      ).toBeVisible({ timeout: 20000 });
      await expect(page.locator(modelCanvas)).toHaveCount(1);
      expect(
        models
          .map((url) => url.split("/").pop())
          .filter((name) => name !== "SSS-v2.glb"),
      ).toEqual(["devil-sword-dante-web.glb", "yamato-polycrafted-web.glb"]);
      expect(
        models.filter((url) => url.endsWith("SSS-v2.glb")).length,
      ).toBeLessThan(2);
    } else {
      await expect(page.locator(modelCanvas)).toHaveCount(0);
      expect(models).toEqual([]);
    }
  });
}

test("failed model leaves WebP available and the other theme loads", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.route("**/models/devil-sword-dante-web.glb", (route) =>
    route.fulfill({ status: 503 }),
  );
  const failed = page.waitForResponse(
    (response) =>
      response.url().endsWith("devil-sword-dante-web.glb") &&
      response.status() === 503,
  );
  await page.goto("/");
  await failed;
  await expect(page.locator("[data-sword=dante] img")).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(page.locator(modelCanvas)).toHaveCount(0);
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("[data-sword=vergil]")).toHaveAttribute(
    "data-model-ready",
    "",
    { timeout: 20_000 },
  );
});

test("unavailable WebGL retains the existing artwork without fetching GLB", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  let requests = 0;
  await page.route(modelRoute, (route) => {
    requests++;
    return route.abort();
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      options?: unknown,
    ) {
      if (type.startsWith("webgl")) return null;
      return Reflect.apply(original, this, [type, options]);
    } as typeof original;
  });
  await page.goto("/");
  await expect(page.locator("[data-sword=dante] img")).toBeVisible();
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("#inicio[data-theme-motion]")).toHaveCount(0);
  await expect(page.locator("[data-sword=vergil] img")).toHaveCSS(
    "opacity",
    "1",
  );
  expect(requests).toBe(0);
  await expect(page.locator(modelCanvas)).toHaveCount(0);
});

test("theme thrash does not re-download swords after both are cached", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const swordRequests: string[] = [];
  const swordTransferBytes: number[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (/\.glb(\?|$)/i.test(url) && !url.includes("SSS-v2"))
      swordRequests.push(url);
  });
  page.on("response", async (response) => {
    const url = response.url();
    if (!/\.glb(\?|$)/i.test(url) || url.includes("SSS-v2")) return;
    const buf = await response.body().catch(() => Buffer.alloc(0));
    swordTransferBytes.push(buf.byteLength);
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-sword=dante]")).toHaveAttribute(
    "data-model-ready",
    "",
    { timeout: 20_000 },
  );
  await page.locator("[data-theme-choice=vergil]").click();
  await expect(page.locator("[data-sword=vergil]")).toHaveAttribute(
    "data-model-ready",
    "",
    { timeout: 20_000 },
  );

  // Both swords must have been fetched exactly once before thrash.
  expect(swordRequests.map((url) => url.split("/").pop()).sort()).toEqual([
    "devil-sword-dante-web.glb",
    "yamato-polycrafted-web.glb",
  ]);
  expect(swordTransferBytes.filter((n) => n > 0)).toHaveLength(2);
  const requestsBeforeThrash = swordRequests.length;
  const bytesBeforeThrash = swordTransferBytes.reduce((sum, n) => sum + n, 0);

  for (let i = 0; i < 30; i++) {
    const theme = i % 2 === 0 ? "dante" : "vergil";
    await page.locator(`[data-theme-choice=${theme}]`).click({ force: true });
  }

  const finalTheme = (await page.locator("html").getAttribute("data-theme")) as
    "dante" | "vergil";
  await expect(
    page.locator(`[data-sword=${finalTheme}][data-model-ready]`),
  ).toHaveCount(1, { timeout: 60_000 });
  await expect(page.locator("[data-model-ready]")).toHaveCount(1);
  await expect(page.locator(modelCanvas)).toHaveCount(1);
  await expect(page.locator(`#inicio canvas[data-sword-model]`)).toBeVisible();

  // No additional sword requests or positive-byte transfers during thrash.
  expect(swordRequests.length).toBe(requestsBeforeThrash);
  expect(swordRequests.length).toBe(2);
  expect(swordTransferBytes.reduce((sum, n) => sum + n, 0)).toBe(
    bytesBeforeThrash,
  );
  expect(swordTransferBytes.filter((n) => n > 0)).toHaveLength(2);
});

test("a malformed HTTP 200 is evicted before revisiting Dante", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  let attempts = 0;
  await page.route("**/models/devil-sword-dante-web.glb", (route) => {
    attempts++;
    return attempts === 1
      ? route.fulfill({ status: 200, body: "<html>invalid</html>" })
      : route.continue();
  });
  await page.goto("/");
  await expect(page.locator("#inicio[data-hero-3d=error]")).toHaveCount(1, {
    timeout: 20000,
  });
  for (const theme of ["vergil", "dante"]) {
    await page.locator(`[data-theme-choice=${theme}]`).click();
    await expect(
      page.locator(`[data-sword=${theme}][data-model-ready]`),
    ).toHaveCount(1, { timeout: 20000 });
  }
  expect(attempts).toBe(2);
});

test("switching back while Yamato is downloading shares its first request", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let requests = 0;
  await page.route("**/models/yamato-polycrafted-web.glb", async (route) => {
    requests++;
    await gate;
    await route.continue();
  });
  await page.goto("/");
  await expect(
    page.locator("[data-sword=dante][data-model-ready]"),
  ).toHaveCount(1, { timeout: 20000 });
  try {
    await page.locator("[data-theme-choice=vergil]").click();
    await expect.poll(() => requests).toBe(1);
    for (const theme of ["dante", "vergil", "dante", "vergil"]) {
      await page.locator(`[data-theme-choice=${theme}]`).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    }
  } finally {
    release();
  }
  await expect(
    page.locator("[data-sword=vergil][data-model-ready]"),
  ).toHaveCount(1, { timeout: 20000 });
  await expect(page.locator(modelCanvas)).toHaveCount(1);
  expect(requests).toBe(1);
});
