import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const titles = ["Cooks Delight", "CoinPulse", "Nike Vibe Shop"] as const;

test("home lists the selected sample projects", async ({ page }) => {
  await page.goto("/");

  const section = page.locator("#projetos");
  await expect(section).toBeVisible();
  await expect(
    section.getByRole("heading", { name: "Projetos selecionados" }),
  ).toBeVisible();

  for (const title of titles) {
    await expect(
      section.getByText(title, { exact: true }).locator("visible=true"),
    ).toHaveCount(1);
  }

  await expect(
    section.getByRole("link", { name: /Explorar repositórios/ }),
  ).toHaveAttribute("href", "https://github.com/RodrigoRodrigues-Dev");
});

test("projects hash lands under the fixed bar", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await page.locator('a[data-action="projects"]').click();
  await expect.poll(() => page.evaluate(() => location.hash)).toBe("#projetos");

  const top = await page.evaluate(
    () => document.getElementById("projetos")!.getBoundingClientRect().top,
  );
  expect(top).toBeGreaterThanOrEqual(80);
  expect(top).toBeLessThanOrEqual(88);
});

for (const theme of ["dante", "vergil"] as const) {
  test(`projects section stays readable in ${theme}`, async ({ page }) => {
    await page.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    await expect(page.locator("#projetos")).toBeVisible();
    await expect(
      page.locator("#projetos").getByRole("heading", {
        name: "Projetos selecionados",
      }),
    ).toBeVisible();
  });
}

for (const width of [320, 390, 768, 1440] as const) {
  test(`projects reflow without horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.locator("#projetos").scrollIntoViewIfNeeded();

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - window.innerWidth;
    });
    expect(overflow).toBeLessThanOrEqual(1);

    for (const title of titles) {
      await expect(
        page
          .locator("#projetos")
          .getByText(title, { exact: true })
          .locator("visible=true"),
      ).toHaveCount(1);
    }
  });
}

test("keyboard focus reaches the GitHub link in the projects footer", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const link = page.getByRole("link", { name: /Explorar repositórios/ });
  await link.focus();
  await expect(link).toBeFocused();
});

test("axe has no serious or critical issues on the projects section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.locator("#projetos").scrollIntoViewIfNeeded();

  const results = await new AxeBuilder({ page })
    .include("#projetos")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();

  const blocking = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? ""),
  );
  expect(
    blocking,
    blocking.map((item) => `${item.id}: ${item.help}`).join("\n"),
  ).toEqual([]);
});
