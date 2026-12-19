import { expect, test, type ConsoleMessage, type Page } from "@playwright/test";

import { contrastRatio, MIN_NON_TEXT_CONTRAST } from "../src/lib/contrast";

const widths = [320, 390, 768, 1280, 1440, 1920, 2560];

function contentWidth(viewport: number) {
  if (viewport < 1280) {
    return null;
  }

  const stage = viewport - 120;

  if (stage <= 1320) {
    return 1048 + (stage - 1160) * 0.8;
  }

  if (stage <= 1800) {
    return 1176 + (stage - 1320) * (304 / 480);
  }

  return Math.min(1680, 1480 + (stage - 1800) * (200 / 640));
}

function watchConsole(page: Page) {
  const errors: string[] = [];

  page.on("console", (message: ConsoleMessage) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  return errors;
}

test("Dante is the default and styles are present in the initial HTML", async ({
  page,
  request,
}) => {
  const errors = watchConsole(page);
  const response = await request.get("/dev/foundation");
  const html = await response.text();

  expect(response.ok()).toBe(true);
  expect(html).toContain('data-theme="dante"');
  expect(html).toContain("localStorage.getItem");
  expect(html).toContain("Fundação visual");

  await page.goto("/dev/foundation");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dante");
  await expect(page.getByTestId("styled-proof")).toBeVisible();

  const surface = await page.getByTestId("styled-proof").evaluate((element) => {
    return getComputedStyle(element).backgroundColor;
  });
  expect(surface).toBe("rgb(33, 31, 33)");
  expect(errors.join("\n")).not.toMatch(/hydration/i);
  expect(errors).toEqual([]);
});

test("theme preference survives reload and navigation", async ({ page }) => {
  const errors = watchConsole(page);
  await page.goto("/dev/foundation");
  await page.getByRole("button", { name: "VERGIL" }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
  await expect(
    page.getByRole("button", { name: "VERGIL" }).first(),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
    "vergil",
  );
  await expect(
    page.getByRole("heading", { name: "Rodrigo Rodrigues" }),
  ).toBeVisible();

  const surface = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor,
  );
  expect(surface).toBe("rgb(241, 241, 241)");
  expect(errors.join("\n")).not.toMatch(/hydration/i);
  expect(errors).toEqual([]);
});

test("an invalid preference falls back to Dante", async ({ page }) => {
  await page.goto("/dev/foundation");
  await page.evaluate(() => localStorage.setItem("theme", "crimson"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dante");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBeNull();
});

test("essential content remains available without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto("/dev/foundation");
  await expect(
    page.getByRole("heading", { name: "Fundação visual" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Barlow Medium — Rodrigo Rodrigues, desenvolvedor front-end.",
    ),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dante");

  const response = await page.request.get("/dev/foundation");
  const html = await response.text();
  expect(html).toContain("data-styled");
  const surface = await page
    .getByTestId("styled-proof")
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(surface).toBe("rgb(33, 31, 33)");

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Rodrigo Rodrigues" }),
  ).toBeVisible();
  await expect(page.getByText("Desenvolvedor Front-end")).toBeVisible();
  await expect(page.getByText("Front-end Júnior na eCatálogos")).toBeVisible();

  await context.close();
});

test("reduced motion removes the theme transition", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/dev/foundation");

  const durations = await page.evaluate(() => ({
    root: getComputedStyle(document.documentElement).transitionDuration,
    button: getComputedStyle(document.querySelector("button")!)
      .transitionDuration,
  }));
  expect(durations.root).toBe("0s");
  expect(durations.button).toBe("0s");

  await context.close();
});

test("keyboard focus stays visible and meets non-text contrast", async ({
  page,
}) => {
  await page.goto("/dev/foundation");
  const dante = page.getByRole("button", { name: "DANTE" }).first();

  for (let step = 0; step < 8; step += 1) {
    if (await dante.evaluate((element) => element === document.activeElement)) {
      break;
    }

    await page.keyboard.press("Tab");
  }

  await expect(dante).toBeFocused();
  expect(await focusContrast(dante)).toBeGreaterThanOrEqual(
    MIN_NON_TEXT_CONTRAST,
  );

  const darkLink = page.getByRole("link", {
    name: "Foco na superfície escura",
  });

  for (let step = 0; step < 20; step += 1) {
    if (
      await darkLink.evaluate((element) => element === document.activeElement)
    ) {
      break;
    }

    await page.keyboard.press("Tab");
  }

  await expect(darkLink).toBeFocused();
  expect(await focusContrast(darkLink)).toBeGreaterThanOrEqual(
    MIN_NON_TEXT_CONTRAST,
  );
});

test("this deployment is not indexable", async ({ request }) => {
  const home = await request.get("/");
  const foundation = await request.get("/dev/foundation");
  const robots = await request.get("/robots.txt");
  const homeHtml = await home.text();
  const foundationHtml = await foundation.text();

  expect(home.headers()["x-robots-tag"]).toContain("noindex");
  expect(foundation.headers()["x-robots-tag"]).toContain("noindex");
  expect(homeHtml).toContain("noindex");
  expect(foundationHtml).toContain("noindex");
  expect(await robots.text()).toContain("Disallow: /");
});

async function focusContrast(locator: {
  evaluate: (
    fn: (element: Element) => { outline: string; surface: string } | null,
  ) => Promise<{ outline: string; surface: string } | null>;
}) {
  const colors = await locator.evaluate((element) => {
    const computed = getComputedStyle(element);
    const width = Number.parseFloat(computed.outlineWidth);

    if (computed.outlineStyle === "none" || width < 2) {
      return null;
    }

    const opaqueBackground = (start: Element | null) => {
      let current = start;

      while (current) {
        const color = getComputedStyle(current).backgroundColor;
        const parts = color.match(/[\d.]+/g)?.map(Number) ?? [];
        const alpha = parts.length >= 4 ? parts[3] : 1;

        if (alpha > 0) {
          return color;
        }

        current = current.parentElement;
      }

      return getComputedStyle(document.body).backgroundColor;
    };

    return {
      outline: computed.outlineColor,
      surface: opaqueBackground(element.parentElement),
    };
  });

  if (!colors) {
    return 0;
  }

  return contrastRatio(colors.outline, colors.surface);
}

test("both themes fit the reference widths", async ({ page }) => {
  await page.goto("/dev/foundation");

  for (const theme of ["DANTE", "VERGIL"] as const) {
    await page.getByRole("button", { name: theme }).first().click();

    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      const overflows = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
            document.documentElement.clientWidth >
          1,
      );
      expect(overflows, `${theme} at ${width}px`).toBe(false);
    }
  }

  await page.goto("/");

  for (const theme of ["DANTE", "VERGIL"] as const) {
    await page.getByRole("button", { name: theme }).click();

    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      const overflows = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
            document.documentElement.clientWidth >
          1,
      );
      expect(overflows, `home ${theme} at ${width}px`).toBe(false);
    }
  }
});

test("the home column follows the wide desktop anchors", async ({ page }) => {
  await page.goto("/");

  for (const width of [1280, 1440, 1912, 1920, 2560, 3440]) {
    await page.setViewportSize({ width, height: 900 });
    const measured = await page.evaluate(() => {
      const frame = document.querySelector("#inicio [data-content-frame]");
      return frame ? frame.getBoundingClientRect().width : 0;
    });
    const expected = contentWidth(width);

    expect(expected, `missing expectation at ${width}`).not.toBeNull();
    expect(
      Math.abs(measured - (expected ?? 0)),
      `${width}px column`,
    ).toBeLessThanOrEqual(2);
  }
});
