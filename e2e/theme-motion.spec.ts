import { expect, test, type Page } from "@playwright/test";

const motion = "#inicio[data-theme-motion]";
const layers = "#inicio canvas, [data-palette], [data-leaving]";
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
  expect(
    await page
      .locator("#inicio")
      .evaluate(
        (hero) =>
          hero
            .getAnimations({ subtree: true })
            .filter((a) => !(a instanceof CSSTransition)).length,
      ),
  ).toBe(0);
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
    await option.press("Enter");
    await expect(page.locator(motion)).toHaveAttribute(
      "data-theme-motion",
      target,
    );
    await expect(option).toBeFocused();
    await expect(option).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#inicio canvas")).toHaveCSS(
      "pointer-events",
      "none",
    );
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
    const first = document.querySelector("#inicio canvas");
    choose("dante");
    const same = first === document.querySelector("#inicio canvas");
    choose("vergil");
    choose("dante");
    const canvas = document.querySelector("#inicio canvas")!;
    const slash = document
      .querySelector("[data-mark-name]")!
      .getBoundingClientRect();
    const box = canvas.getBoundingClientRect();
    return {
      same,
      removed: !first?.isConnected,
      count: document.querySelectorAll("#inicio canvas").length,
      local:
        box.top < slash.top &&
        box.bottom > slash.bottom &&
        box.height < innerHeight / 3,
    };
  });
  expect(state).toEqual({ same: true, removed: true, count: 1, local: true });
  await settled(page, "dante");
  expect(swords).toEqual([]);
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
  await expect(page.locator("[data-sword]:visible")).toHaveCount(0);
  await page.locator("[data-theme-choice=dante]").click();
  await expect(page.locator(motion)).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await settled(page, "dante");
  expect(
    await page.evaluate(() => {
      document
        .querySelector<HTMLButtonElement>("[data-theme-choice=vergil]")!
        .click();
      return (
        document.querySelector("#inicio canvas") === null &&
        document.getAnimations().length === 0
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
  await expect(page.locator("[data-sword=dante] img")).toBeVisible();
});
