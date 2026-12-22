import { expect, test, type Page } from "@playwright/test";

const sssCanvas = "[data-emblem] canvas[data-sss]";
const swordCanvas = "#inicio canvas[data-sword-model]";
const emblemImage = "[data-emblem] img";

async function watchEmblem(page: Page) {
  await page.addInitScript(() => {
    const seen = {
      webp: false,
      canvasFlash: false,
      samples: 0,
      readyOpacity: -1,
    };
    const sample = () => {
      const slot = document.querySelector("[data-emblem]");
      const img = slot?.querySelector("img");
      if (!slot || !img || getComputedStyle(slot).display === "none") return;
      seen.samples += 1;
      const style = getComputedStyle(img);
      if (style.visibility === "visible" && Number(style.opacity) > 0.01)
        seen.webp = true;
      const canvas = slot.querySelector("canvas[data-sss]");
      if (
        canvas &&
        !slot.hasAttribute("data-sss-ready") &&
        Number(getComputedStyle(canvas).opacity) > 0.01
      )
        seen.canvasFlash = true;
      if (
        slot.hasAttribute("data-sss-ready") &&
        seen.readyOpacity < 0 &&
        canvas
      )
        seen.readyOpacity = Number(getComputedStyle(canvas).opacity);
    };
    const loop = () => {
      sample();
      requestAnimationFrame(loop);
    };
    const watchReady = () => {
      const slot = document.querySelector("[data-emblem]");
      if (!slot) return;
      const observer = new MutationObserver(() => {
        const canvas = slot.querySelector("canvas[data-sss]");
        if (
          slot.hasAttribute("data-sss-ready") &&
          seen.readyOpacity < 0 &&
          canvas
        )
          seen.readyOpacity = Number(getComputedStyle(canvas).opacity);
      });
      observer.observe(slot, {
        attributes: true,
        attributeFilter: ["data-sss-ready"],
      });
    };
    sample();
    requestAnimationFrame(loop);
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", watchReady);
    else watchReady();
    (window as Window & { __heroEmblem?: typeof seen }).__heroEmblem = seen;
  });
}

async function emblemState(page: Page) {
  return page.evaluate(() => {
    const seen = (
      window as Window & {
        __heroEmblem?: {
          webp: boolean;
          canvasFlash: boolean;
          samples: number;
          readyOpacity: number;
        };
      }
    ).__heroEmblem;
    return (
      seen ?? { webp: true, canvasFlash: true, samples: 0, readyOpacity: 1 }
    );
  });
}

async function waitForSSSEntered(page: Page) {
  await expect(page.locator("[data-emblem]")).toHaveAttribute(
    "data-sss-entered",
    "",
    { timeout: 20_000 },
  );
}

async function sssPixels(page: import("@playwright/test").Page) {
  return page.locator(sssCanvas).evaluate((node) => {
    const canvas = node as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx || !canvas.width) return "";
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let hash = 2166136261;
    for (let i = 0; i < data.length; i += 16) {
      hash ^=
        data[i]! + data[i + 1]! * 3 + data[i + 2]! * 7 + data[i + 3]! * 11;
      hash = Math.imul(hash, 16777619);
    }
    return String(hash >>> 0);
  });
}

test("SSS route follows the same local 3D gate as the swords", async ({
  request,
}) => {
  const response = await request.get("/models/SSS-v2.glb");
  if (process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true") {
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("model/gltf-binary");
  } else {
    expect(response.status()).toBe(404);
  }
});

test("static emblem stays visible when 3D is off", async ({ page }) => {
  test.skip(
    process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true",
    "Requires the 3D flags off",
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-emblem]")).toBeVisible();
  await expect(page.locator(emblemImage)).toHaveCSS("opacity", "1");
  await expect(page.locator(sssCanvas)).toHaveCount(0);
});

test.describe("SSS emblem", () => {
  test.skip(
    process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true",
    "Requires the opt-in 3D build",
  );

  for (const theme of ["dante", "vergil"] as const) {
    test(`first paint keeps the ${theme} emblem WebP hidden until SSS paints`, async ({
      page,
    }) => {
      await watchEmblem(page);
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
      await expect(page.locator("[data-emblem]")).toBeVisible();
      await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
      await expect(page.locator("[data-emblem]")).toHaveAttribute(
        "data-sss-ready",
        "",
        { timeout: 20_000 },
      );
      await waitForSSSEntered(page);
      await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
      const seen = await emblemState(page);
      expect(seen.samples).toBeGreaterThan(0);
      expect(seen.webp).toBe(false);
      expect(seen.canvasFlash).toBe(false);
      expect(seen.readyOpacity).toBe(0);
    });
  }

  test("reload and cached reload keep the emblem WebP hidden from first paint", async ({
    page,
  }) => {
    await watchEmblem(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await waitForSSSEntered(page);
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    const session = await page.context().newCDPSession(page);
    await session.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute(
      "data-hero-3d",
      /loading|ready|entering|active/,
    );
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await waitForSSSEntered(page);
    const seen = await emblemState(page);
    expect(seen.webp).toBe(false);
    expect(seen.canvasFlash).toBe(false);
  });

  test("delayed SSS GLB keeps the reserved slot transparent", async ({
    page,
  }) => {
    const gate = Promise.withResolvers<void>();
    await page.route("**/models/SSS-v2.glb", async (route) => {
      await gate.promise;
      await route.continue();
    });
    await watchEmblem(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-emblem]")).toBeVisible();
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await expect(page.locator(sssCanvas)).toHaveCount(0);
    const box = await page.locator("[data-emblem]").boundingBox();
    expect(box?.width).toBeGreaterThan(80);
    expect(box?.height).toBeGreaterThan(80);
    gate.resolve();
    await waitForSSSEntered(page);
    const seen = await emblemState(page);
    expect(seen.webp).toBe(false);
    expect(seen.canvasFlash).toBe(false);
  });

  test("delayed hydration keeps the emblem WebP hidden", async ({ page }) => {
    await page.route("**/_next/static/**/*.js", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 700));
      await route.continue();
    });
    await watchEmblem(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute(
      "data-hero-3d",
      "loading",
    );
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await waitForSSSEntered(page);
    const seen = await emblemState(page);
    expect(seen.webp).toBe(false);
    expect(seen.canvasFlash).toBe(false);
  });

  test("SSS entrance starts after the first hidden frame and does not restart", async ({
    page,
  }) => {
    await watchEmblem(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-ready",
      "",
      { timeout: 20_000 },
    );
    const seenAtReady = await emblemState(page);
    expect(seenAtReady.readyOpacity).toBe(0);
    expect(seenAtReady.canvasFlash).toBe(false);
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
    await expect(page.locator(sssCanvas)).toHaveCSS("transform", "none");
    await page.locator("[data-theme-choice=vergil]").click();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-entered",
      "",
    );
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
    await page.evaluate(() => {
      document.body.style.minHeight = "300vh";
      window.scrollTo(0, 1800);
    });
    await expect(page.locator("html")).toHaveAttribute(
      "data-hero-3d",
      "suspended",
    );
    await page.locator("#inicio").scrollIntoViewIfNeeded();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-entered",
      "",
    );
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
    const seen = await emblemState(page);
    expect(seen.webp).toBe(false);
    expect(seen.canvasFlash).toBe(false);
    expect(seen.readyOpacity).toBe(0);
  });

  test("manual pause freezes the SSS entrance and resume completes it", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-ready",
      "",
      { timeout: 20_000 },
    );
    await page
      .getByRole("button", { name: "Pausar animações do Hero" })
      .click();
    const paused = await page.locator(sssCanvas).evaluate((node) => {
      const style = getComputedStyle(node);
      return { opacity: style.opacity, transform: style.transform };
    });
    await page.waitForTimeout(280);
    expect(
      await page.locator(sssCanvas).evaluate((node) => {
        const style = getComputedStyle(node);
        return { opacity: style.opacity, transform: style.transform };
      }),
    ).toEqual(paused);
    await page
      .getByRole("button", { name: "Retomar animações do Hero" })
      .click();
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
  });

  test("reduced motion presents the SSS without the entrance travel", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-ready",
      "",
      { timeout: 20_000 },
    );
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-entered",
      "",
    );
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
    await expect(page.locator(sssCanvas)).toHaveCSS("transform", "none");
  });

  test("loads only after the sword is presented and the slot is visible", async ({
    page,
  }) => {
    const models: string[] = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".glb"))
        models.push(request.url().split("/").pop()!);
    });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-emblem]")).toBeHidden();
    expect(models).toEqual(["devil-sword-dante-web.glb"]);
    await expect(page.locator(sssCanvas)).toHaveCount(0);

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator("[data-emblem]")).toBeVisible();
    await expect(page.locator(sssCanvas)).toBeVisible({ timeout: 20_000 });
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveJSProperty("width", 192);
    await expect(page.locator(sssCanvas)).toHaveJSProperty("height", 192);
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await expect(page.locator(swordCanvas)).toHaveCount(1);
    await expect(page.locator(sssCanvas)).toHaveCount(1);
    expect(models.filter((name) => name === "SSS-v2.glb")).toHaveLength(1);

    await page.locator("[data-theme-choice=vergil]").click();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator(sssCanvas)).toBeVisible();
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    await page.locator("[data-theme-choice=dante]").click();
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "0");
    expect(models.filter((name) => name === "SSS-v2.glb")).toHaveLength(1);
    expect(models.filter((name) => name !== "SSS-v2.glb")).toEqual([
      "devil-sword-dante-web.glb",
      "yamato-polycrafted-web.glb",
    ]);
  });

  test("emblem failure keeps the WebP and the sword canvas", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    let attempts = 0;
    await page.route("**/models/SSS-v2.glb", (route) => {
      attempts++;
      return attempts === 1 ? route.fulfill({ status: 503 }) : route.continue();
    });
    await page.goto("/");
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator(swordCanvas)).toHaveCount(1);
    await expect(page.locator(sssCanvas)).toHaveCount(0);
    await expect(page.locator("[data-emblem]")).not.toHaveAttribute(
      "data-sss-ready",
    );
    await expect(page.locator("[data-sss-fallback]")).toHaveCount(1, {
      timeout: 20000,
    });
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "1");
    await page.locator("[data-theme-choice=vergil]").click();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.locator(swordCanvas)).toHaveCount(1);
    await expect(page.locator(emblemImage)).toHaveCSS("opacity", "1");
    await expect(page.locator(swordCanvas)).not.toHaveAttribute(
      "data-flight",
      /.+/,
    );
    expect(attempts).toBe(1);
    await page.evaluate(() => window.dispatchEvent(new Event("online")));
    await expect(page.locator("[data-sss-ready]")).toHaveCount(1, {
      timeout: 20000,
    });
    expect(attempts).toBe(2);
  });

  test("compact opening never requests the SSS model", async ({ page }) => {
    const models: string[] = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".glb"))
        models.push(request.url().split("/").pop()!);
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    if (process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true") {
      await expect(
        page.locator("[data-sword=dante][data-model-ready]"),
      ).toBeVisible({ timeout: 20_000 });
    }
    await expect(page.locator("[data-emblem]")).toBeHidden();
    expect(models.includes("SSS-v2.glb")).toBe(false);
    await expect(page.locator(sssCanvas)).toHaveCount(0);
  });

  test("idle pixels change, pause holds the pose and resume continues", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveJSProperty("width", 192);
    const first = await sssPixels(page);
    await expect
      .poll(() => sssPixels(page), { intervals: [250] })
      .not.toBe(first);
    await page
      .getByRole("button", { name: "Pausar animações do Hero" })
      .click();
    await page.waitForTimeout(120);
    const paused = await sssPixels(page);
    await page.waitForTimeout(280);
    expect(await sssPixels(page)).toBe(paused);
    await page
      .getByRole("button", { name: "Retomar animações do Hero" })
      .click();
    await expect
      .poll(() => sssPixels(page), { intervals: [250] })
      .not.toBe(paused);
    await expect(page.locator(swordCanvas)).toHaveCount(1);
  });

  test("reduced motion keeps a still tilted SSS pose", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1920, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveJSProperty("width", 192);
    const first = await sssPixels(page);
    await page.waitForTimeout(280);
    expect(await sssPixels(page)).toBe(first);
    await page.locator("[data-theme-choice=vergil]").click();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect
      .poll(() => sssPixels(page), { intervals: [250] })
      .not.toBe(first);
    const cold = await sssPixels(page);
    await page.waitForTimeout(280);
    expect(await sssPixels(page)).toBe(cold);
  });

  test("theme flight recolors SSS without freezing or restarting entrance", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    await page.evaluate(() => {
      const canvas = document.querySelector(
        "[data-emblem] canvas[data-sss]",
      ) as HTMLCanvasElement;
      const ctx = canvas.getContext("2d")!;
      const hash = () => {
        const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let value = 2166136261;
        for (let i = 0; i < data.length; i += 16) {
          value ^=
            data[i]! + data[i + 1]! * 3 + data[i + 2]! * 7 + data[i + 3]! * 11;
          value = Math.imul(value, 16777619);
        }
        return String(value >>> 0);
      };
      const before = hash();
      const state = window as Window & { __sssFlightRecolor?: boolean };
      state.__sssFlightRecolor = false;
      const loop = () => {
        if (
          document.documentElement.getAttribute("data-hero-3d") ===
            "transitioning" &&
          hash() !== before
        )
          state.__sssFlightRecolor = true;
        if (!state.__sssFlightRecolor) requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    await page.locator("[data-theme-choice=vergil]").click();
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            (window as Window & { __sssFlightRecolor?: boolean })
              .__sssFlightRecolor,
        ),
      )
      .toBe(true);
    await expect(page.locator("[data-emblem]")).toHaveAttribute(
      "data-sss-entered",
      "",
    );
    await expect(page.locator(sssCanvas)).toHaveCSS("opacity", "1");
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
  });

  test("paused theme changes redraw SSS without a new download", async ({
    page,
  }) => {
    const models: string[] = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".glb"))
        models.push(request.url().split("/").pop()!);
    });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    const warm = await sssPixels(page);
    await page
      .getByRole("button", { name: "Pausar animações do Hero" })
      .click();
    await page.locator("[data-theme-choice=vergil]").click();
    await expect(
      page.locator("[data-sword=vergil][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await expect
      .poll(() => sssPixels(page), { intervals: [250] })
      .not.toBe(warm);
    await page.locator("[data-theme-choice=dante]").click();
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    expect(models.filter((name) => name === "SSS-v2.glb")).toHaveLength(1);
    await expect(page.locator(swordCanvas)).toHaveCount(1);
    await expect(page.locator(sssCanvas)).toHaveCount(1);
  });

  test("leaving and returning to the viewport restores the idle emblem", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    await page.evaluate(() => {
      document.body.style.minHeight = "300vh";
      window.scrollTo(0, 1800);
    });
    await expect(page.locator("html")).toHaveAttribute(
      "data-hero-3d",
      "suspended",
    );
    await page.locator("#inicio").scrollIntoViewIfNeeded();
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await waitForSSSEntered(page);
    const first = await sssPixels(page);
    await expect
      .poll(() => sssPixels(page), { intervals: [250] })
      .not.toBe(first);
    await expect(page.locator(swordCanvas)).toHaveCount(1);
  });

  test("context restore recreates SSS on the same sword renderer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await waitForSSSEntered(page);
    await page.locator(swordCanvas).evaluate((node) => {
      const canvas = node as HTMLCanvasElement;
      const gl = canvas.getContext("webgl2");
      const ext = gl?.getExtension("WEBGL_lose_context");
      if (!ext) throw new Error("WEBGL_lose_context unavailable");
      (window as Window & { __lose?: WEBGL_lose_context }).__lose = ext;
      ext.loseContext();
    });
    await page.evaluate(() => {
      (
        window as Window & { __lose?: WEBGL_lose_context }
      ).__lose?.restoreContext();
    });
    await expect(
      page.locator("[data-sword=dante][data-model-ready]"),
    ).toBeVisible({ timeout: 20_000 });
    await waitForSSSEntered(page);
    await expect(page.locator(sssCanvas)).toHaveJSProperty("width", 192);
    await expect(page.locator(swordCanvas)).toHaveCount(1);
    await expect(page.locator(sssCanvas)).toHaveCount(1);
    expect(
      await page.locator(sssCanvas).evaluate((node) => {
        const canvas = node as HTMLCanvasElement;
        return !!canvas.getContext("2d");
      }),
    ).toBe(true);
  });
});
