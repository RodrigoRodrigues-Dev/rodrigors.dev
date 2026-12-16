import { expect, test, type ConsoleMessage, type Page } from "@playwright/test";

const widths = [320, 390, 768, 1280, 1440];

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
  await page.getByRole("button", { name: "Vergil" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
  await expect(page.getByRole("button", { name: "Vergil" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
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

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Rodrigo Rodrigues" }),
  ).toBeVisible();
  await expect(page.getByText(/ainda não é a Home definitiva/)).toBeVisible();

  await context.close();
});

test("reduced motion removes the theme transition", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/dev/foundation");

  const duration = await page.evaluate(
    () => getComputedStyle(document.documentElement).transitionDuration,
  );
  expect(duration).toBe("0s");

  await context.close();
});

test("both themes fit the reference widths", async ({ page }) => {
  await page.goto("/dev/foundation");

  for (const theme of ["Dante", "Vergil"] as const) {
    await page.getByRole("button", { name: theme }).click();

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
});
