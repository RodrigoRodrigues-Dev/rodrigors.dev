import { expect, test } from "@playwright/test";

async function imageRequests(page: import("@playwright/test").Page) {
  const urls: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "image") {
      urls.push(decodeURIComponent(request.url()));
    }
  });
  return urls;
}

test("Dante loads its sword and both theme emblems", async ({ page }) => {
  const urls = await imageRequests(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator('[data-sword="dante"] img')).toBeVisible();
  await page
    .locator('[data-sword="dante"] img')
    .evaluate((img: HTMLImageElement) => img.decode());

  expect(urls.some((url) => url.includes("emblem-dante"))).toBe(true);
  expect(urls.some((url) => url.includes("emblem-vergil"))).toBe(true);
  expect(urls.some((url) => url.includes("sword-dante"))).toBe(true);
  expect(urls.some((url) => url.includes("sword-vergil"))).toBe(false);
});

test("stored Vergil loads its sword without the Dante sword", async ({
  page,
}) => {
  const urls = await imageRequests(page);
  await page.addInitScript(() => localStorage.setItem("theme", "vergil"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "vergil");
  await expect(page.locator('[data-sword="vergil"] img')).toBeVisible();
  await page
    .locator('[data-sword="vergil"] img')
    .evaluate((img: HTMLImageElement) => img.decode());

  expect(urls.some((url) => url.includes("sword-vergil"))).toBe(true);
  expect(urls.some((url) => url.includes("sword-dante"))).toBe(false);
});
