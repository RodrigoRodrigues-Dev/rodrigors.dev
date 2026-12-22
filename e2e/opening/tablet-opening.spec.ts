import { expect, test, type Page } from "@playwright/test";

type Opening = {
  margin: number;
  width: number;
  summaryWidth: number;
  columns: number;
  rows: number;
  opening: number;
  mark: number;
  name: number;
  description: number;
  sword: number;
  menu: boolean;
};

async function readOpening(page: Page): Promise<Opening> {
  await page.evaluate(() => document.fonts.ready);

  return page.evaluate(() => {
    const frame = document
      .querySelector("#inicio [data-content-frame]")
      ?.getBoundingClientRect();
    const hero = document.querySelector("#inicio")?.getBoundingClientRect();
    const summary = document.querySelector("[data-summary]");
    const summaryBox = summary?.getBoundingClientRect();
    const items = summary
      ? [...summary.children].filter(
          (item) => item.getBoundingClientRect().height > 40,
        )
      : [];
    const rows = new Map<number, number>();

    for (const item of items) {
      const top = Math.round(item.getBoundingClientRect().top);
      const key =
        [...rows.keys()].find((value) => Math.abs(value - top) <= 8) ?? top;
      rows.set(key, (rows.get(key) ?? 0) + 1);
    }

    const word = document.querySelector(
      'p[data-size="hero"] span:nth-child(2)',
    );
    const sword = [...document.querySelectorAll("[data-sword]")].find(
      (node) => getComputedStyle(node).display !== "none",
    );
    const menu = document.querySelector("details summary");
    const menuBox = menu?.getBoundingClientRect();

    return {
      margin: frame ? frame.x : 0,
      width: frame ? frame.width : 0,
      summaryWidth: summaryBox ? summaryBox.width : 0,
      columns: rows.size ? Math.max(...rows.values()) : 0,
      rows: rows.size,
      opening: hero ? hero.bottom : 0,
      mark: word ? Number.parseFloat(getComputedStyle(word).fontSize) : 0,
      name: Number.parseFloat(
        getComputedStyle(document.querySelector("#inicio h1")!).fontSize,
      ),
      description: Number.parseFloat(
        getComputedStyle(document.querySelector("#inicio [data-description]")!)
          .fontSize,
      ),
      sword: sword ? sword.getBoundingClientRect().height : 0,
      menu: Boolean(menuBox && menuBox.height > 0 && menuBox.width > 0),
    };
  });
}

function near(actual: number, expected: number, tolerance: number) {
  expect(
    Math.abs(actual - expected),
    `${actual} vs ${expected}`,
  ).toBeLessThanOrEqual(tolerance);
}

test.describe("tablet opening", () => {
  for (const theme of ["dante", "vergil"] as const) {
    test(`${theme} follows the 768 frame`, async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.goto("/");
      const box = await readOpening(page);

      near(box.margin, 40, 2);
      near(box.width, 688, 2);
      near(box.summaryWidth, box.width, 2);
      expect(box.columns).toBe(2);
      expect(box.rows).toBe(2);
      near(box.opening, 858, 5);
    });

    test(`${theme} follows the 1024 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.goto("/");
      const box = await readOpening(page);

      near(box.margin, 48, 2);
      near(box.width, 928, 2);
      near(box.mark, 78, 2);
      near(box.name, 32, 2);
      near(box.description, 18, 2);
      near(box.sword, 290, 2);
      near(box.summaryWidth, 928, 2);
      expect(box.columns).toBe(2);
      expect(box.rows).toBe(2);
      near(box.opening, 768, 5);
    });

    test(`${theme} follows the 1194 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 1194, height: 834 });
      await page.goto("/");
      const box = await readOpening(page);

      near(box.margin, 56, 2);
      near(box.width, 1082, 2);
      near(box.mark, 84, 2);
      near(box.name, 34, 2);
      near(box.description, 19, 2);
      near(box.sword, 320, 2);
      near(box.summaryWidth, 1082, 2);
      expect(box.columns).toBe(4);
      expect(box.rows).toBe(1);
      near(box.opening, 690, 5);
    });
  }

  test("1279 keeps the compact navigation and four summary columns", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1279, height: 800 });
    await page.goto("/");
    const box = await readOpening(page);
    const overlap = await page.evaluate(() => {
      const sword = [...document.querySelectorAll("[data-sword]")].find(
        (node) => getComputedStyle(node).display !== "none",
      );
      if (!sword) return false;
      const swordBox = sword.getBoundingClientRect();
      const targets = [
        ...document.querySelectorAll("[data-action], [data-summary] > *"),
      ];
      return targets.some((node) => {
        const box = node.getBoundingClientRect();
        return (
          swordBox.left < box.right - 1 &&
          box.left < swordBox.right - 1 &&
          swordBox.top < box.bottom - 1 &&
          box.top < swordBox.bottom - 1
        );
      });
    });

    expect(box.menu).toBe(true);
    expect(box.columns).toBe(4);
    expect(box.rows).toBe(1);
    expect(box.width).toBeGreaterThan(1082);
    expect(overlap).toBe(false);
  });
});
