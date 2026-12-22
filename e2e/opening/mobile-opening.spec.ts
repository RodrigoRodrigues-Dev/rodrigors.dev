const mobileArt =
  process.env.NEXT_PUBLIC_ENABLE_HERO_3D === "true" &&
  process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";
import { expect, test, type Page } from "@playwright/test";

const compactDescription =
  "Crio sistemas de vendas e apps com sincronização offline.";
const regularDescription =
  "Crio interfaces para vendas na web e em apps com sincronização offline.";
const compactTools = "React · Next.js · React Native";
const regularTools = "React · Next.js · React Native · TypeScript";
/** Header no longer stacks the brand above Aparência on mobile. */
const headerCompactDelta = 52;

type MobileBox = {
  margin: number;
  opening: number;
  mark: number;
  description: string;
  tools: string;
  buttons: Array<{ x: number; y: number; w: number; h: number }>;
  gap: number;
  stacked: boolean;
  resume: boolean;
  overflow: number;
};

async function readMobile(page: Page): Promise<MobileBox> {
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => {
    const frame = document
      .querySelector("#inicio [data-content-frame]")!
      .getBoundingClientRect();
    const hero = document.querySelector("#inicio")!.getBoundingClientRect();
    const mark = document.querySelector(
      'p[data-size="hero"] span:nth-child(2)',
    )!;
    const buttons = [...document.querySelectorAll("[data-action]")].map(
      (node) => {
        const box = node.getBoundingClientRect();
        return { x: box.x, y: box.y, w: box.width, h: box.height };
      },
    );
    const stacked = Math.abs(buttons[0].y - buttons[1].y) > 8;
    const gap = stacked
      ? buttons[1].y - (buttons[0].y + buttons[0].h)
      : buttons[1].x - (buttons[0].x + buttons[0].w);
    return {
      margin: frame.x,
      opening: hero.bottom,
      mark: Number.parseFloat(getComputedStyle(mark).fontSize),
      description:
        (
          document.querySelector("[data-description]") as HTMLElement | null
        )?.innerText
          .replace(/\s+/g, " ")
          .trim() ?? "",
      tools:
        (
          document.querySelector("[data-tools]") as HTMLElement | null
        )?.innerText
          .replace(/\s+/g, " ")
          .trim() ?? "",
      buttons,
      gap,
      stacked,
      resume: Boolean(document.querySelector('[data-kind="resume"]')),
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    };
  });
}

function near(actual: number, expected: number, tolerance: number) {
  expect(
    Math.abs(actual - expected),
    `${actual} vs ${expected}`,
  ).toBeLessThanOrEqual(tolerance);
}

test.describe("mobile opening", () => {
  for (const theme of ["dante", "vergil"] as const) {
    test(`${theme} matches the 320 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 320, height: 568 });
      await page.goto("/");
      const box = await readMobile(page);
      near(box.margin, 16, 2);
      near(box.mark, 42, 2);
      near(box.buttons[0].w, 288, 2);
      near(box.buttons[0].h, 48, 2);
      near(box.buttons[1].w, 288, 2);
      near(box.gap, 10, 2);
      expect(box.stacked).toBe(true);
      expect(box.description).toBe(compactDescription);
      expect(box.tools).toBe(compactTools);
      expect(box.resume).toBe(false);
      expect(box.overflow).toBeLessThanOrEqual(1);
      near(
        box.opening,
        640 -
          headerCompactDelta +
          (mobileArt ? 20 + Math.max(190, 320 * 0.58) : 0),
        5,
      );
    });

    test(`${theme} matches the 360 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto("/");
      const box = await readMobile(page);
      near(box.margin, 16, 2);
      near(box.mark, 46, 2);
      near(box.buttons[0].w, 328, 2);
      near(box.gap, 10, 2);
      expect(box.stacked).toBe(true);
      expect(box.description).toBe(compactDescription);
      expect(box.tools).toBe(compactTools);
      near(
        box.opening,
        620 -
          headerCompactDelta +
          (mobileArt ? 20 + Math.max(190, 360 * 0.58) : 0),
        5,
      );
    });

    test(`${theme} matches the 390 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");
      const box = await readMobile(page);
      near(box.margin, 24, 2);
      near(box.mark, 47, 2);
      near(box.buttons[0].w, 165, 2);
      near(box.buttons[1].w, 165, 2);
      near(box.gap, 12, 2);
      expect(box.stacked).toBe(false);
      expect(box.description).toBe(regularDescription);
      expect(box.tools).toBe(regularTools);
      near(
        box.opening,
        565 -
          headerCompactDelta +
          (mobileArt ? 20 + Math.max(190, 390 * 0.58) : 0),
        5,
      );
    });

    test(`${theme} matches the 430 frame`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 430, height: 932 });
      await page.goto("/");
      const box = await readMobile(page);
      near(box.margin, 24, 2);
      near(box.mark, 52, 2);
      near(box.buttons[0].w, 185, 2);
      near(box.buttons[1].w, 185, 2);
      near(box.gap, 12, 2);
      expect(box.stacked).toBe(false);
      expect(box.description).toBe(regularDescription);
      expect(box.tools).toBe(regularTools);
      near(
        box.opening,
        565 -
          headerCompactDelta +
          (mobileArt ? 20 + Math.max(190, 430 * 0.58) : 0),
        5,
      );
    });
  }

  test("between 431 and 767 the buttons stay at the 430 size", async ({
    page,
  }) => {
    for (const width of [600, 767]) {
      await page.setViewportSize({ width, height: 960 });
      await page.goto("/");
      const box = await readMobile(page);
      near(box.buttons[0].w, 185, 2);
      near(box.buttons[1].w, 185, 2);
      expect(box.stacked).toBe(false);
      expect(box.description).toBe(regularDescription);
      expect(box.overflow).toBeLessThanOrEqual(1);
    }
  });

  test("768 still uses the tablet opening", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    const frame = await page.evaluate(() => {
      const box = document
        .querySelector("#inicio [data-content-frame]")!
        .getBoundingClientRect();
      const tools = document.querySelector("[data-tools]");
      return {
        margin: box.x,
        width: box.width,
        toolsHidden: !tools || getComputedStyle(tools).display === "none",
      };
    });
    near(frame.margin, 40, 2);
    near(frame.width, 688, 2);
    expect(frame.toolsHidden).toBe(true);
  });
});
