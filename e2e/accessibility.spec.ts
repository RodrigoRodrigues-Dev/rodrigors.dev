import { expect, test } from "@playwright/test";

test("home exposes a single main and a single h1", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("main h1")).toHaveText("Rodrigo Rodrigues");
  await expect(page.locator("header")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(page.locator("main header")).toHaveCount(0);
  await expect(page.locator("main footer")).toHaveCount(0);
});

test("foundation keeps a single main", async ({ page }) => {
  await page.goto("/dev/foundation");

  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("main")).toHaveAttribute("id", "conteudo");
});

test("skip link moves focus to the main content on the home", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ver projetos" })).toBeFocused();
});

test("skip link moves focus to the main content on the foundation page", async ({
  page,
}) => {
  await page.goto("/dev/foundation");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator("main")).toBeFocused();
  const mainTop = await page.locator("main").evaluate((node) => {
    return node.getBoundingClientRect().top;
  });
  expect(mainTop).toBeGreaterThanOrEqual(0);
});

test("foundation theme selectors stay synchronized", async ({ page }) => {
  await page.goto("/dev/foundation");
  const groups = page.getByRole("group", { name: "Tema" });
  await expect(groups).toHaveCount(2);

  await groups.nth(1).getByRole("button", { name: "VERGIL" }).click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
  for (const group of [groups.nth(0), groups.nth(1)]) {
    await expect(group.getByRole("button", { name: "VERGIL" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(group.getByRole("button", { name: "DANTE" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  }
});

test("compact chapter menu opens and closes with the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const summary = page.locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details")).toHaveAttribute("open", "");

  await page.keyboard.press("Escape");
  await expect(page.locator("details")).not.toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});
