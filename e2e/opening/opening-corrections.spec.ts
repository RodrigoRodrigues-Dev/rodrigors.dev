import { expect, test, type Page } from "@playwright/test";

import { contrastRatio, MIN_NON_TEXT_CONTRAST } from "../../src/lib/contrast";

type FocusSample = {
  name: string;
  outline: string;
  outlineWidth: number;
  surrounding: string;
  fill: string | null;
  clipped: boolean;
  visible: boolean;
};

async function sampleFocus(page: Page): Promise<FocusSample> {
  return page.evaluate(() => {
    const node = document.activeElement;

    if (!(node instanceof HTMLElement)) {
      return {
        name: "none",
        outline: "",
        outlineWidth: 0,
        surrounding: "",
        fill: null,
        clipped: true,
        visible: false,
      };
    }

    const style = getComputedStyle(node);
    const box = node.getBoundingClientRect();
    const outlineWidth = Number.parseFloat(style.outlineWidth) || 0;
    const offset = Number.parseFloat(style.outlineOffset) || 0;
    const reach = Math.max(0, outlineWidth + offset);
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const sampleX = Math.min(
      viewportWidth - 1,
      Math.max(0, box.left + box.width / 2),
    );
    const sampleY = Math.min(
      viewportHeight - 1,
      Math.max(0, box.top - Math.max(1, offset)),
    );
    const behind = document.elementFromPoint(sampleX, sampleY);
    const painted = (start: Element | null) => {
      let current = start;

      while (current) {
        const color = getComputedStyle(current).backgroundColor;
        const parts = color.match(/[\d.]+/g)?.map(Number) ?? [];
        const alpha = parts.length >= 4 ? parts[3] : 1;

        if (alpha > 0.99) {
          return color;
        }

        current = current.parentElement;
      }

      return getComputedStyle(document.body).backgroundColor;
    };
    const fillParts = style.backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [];
    const fillAlpha = fillParts.length >= 4 ? fillParts[3] : 1;
    const center = document.elementFromPoint(
      Math.min(viewportWidth - 1, Math.max(0, box.left + box.width / 2)),
      Math.min(viewportHeight - 1, Math.max(0, box.top + box.height / 2)),
    );

    return {
      name: (node.innerText || node.getAttribute("aria-label") || node.tagName)
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 48),
      outline: style.outlineColor,
      outlineWidth,
      surrounding: painted(behind),
      fill: fillAlpha > 0.99 ? style.backgroundColor : null,
      clipped:
        box.left - reach < -0.5 ||
        box.top - reach < -0.5 ||
        box.right + reach > viewportWidth + 0.5 ||
        box.bottom + reach > viewportHeight + 0.5,
      visible: center === node || node.contains(center),
    };
  });
}

async function expectFocusedControl(page: Page, label: string) {
  const sample = await sampleFocus(page);

  expect(sample.outlineWidth, `${label} outline`).toBeGreaterThanOrEqual(2);
  expect(sample.visible, `${label} covered`).toBe(true);
  expect(sample.clipped, `${label} clipped`).toBe(false);
  expect(
    contrastRatio(sample.outline, sample.surrounding),
    `${label} against ${sample.surrounding}`,
  ).toBeGreaterThanOrEqual(MIN_NON_TEXT_CONTRAST);

  if (sample.fill) {
    expect(
      contrastRatio(sample.outline, sample.fill),
      `${label} against fill ${sample.fill}`,
    ).toBeGreaterThanOrEqual(MIN_NON_TEXT_CONTRAST);
  }
}

async function tabTo(page: Page, match: (name: string) => boolean) {
  for (let step = 0; step < 16; step += 1) {
    await page.keyboard.press("Tab");
    const name = await page.evaluate(() =>
      (
        document.activeElement?.textContent ||
        document.activeElement?.getAttribute("aria-label") ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim(),
    );

    if (match(name.toLocaleUpperCase("pt-BR"))) {
      return name;
    }
  }

  throw new Error("control not reached by keyboard");
}

test.describe("home focus", () => {
  for (const theme of ["dante", "vergil"] as const) {
    test(`${theme} keyboard focus meets contrast on the opening`, async ({
      page,
    }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");

      await tabTo(page, (name) => name.includes("PULAR PARA O CONTEÚDO"));
      await expectFocusedControl(page, `${theme} skip`);

      await tabTo(page, (name) => name.includes("INÍCIO"));
      await expectFocusedControl(page, `${theme} chapters`);

      await tabTo(page, (name) => name.includes("DANTE"));
      await expectFocusedControl(page, `${theme} dante`);

      await tabTo(page, (name) => name.includes("VERGIL"));
      await expectFocusedControl(page, `${theme} vergil`);

      await tabTo(page, (name) => name.includes("VER PROJETOS"));
      await expectFocusedControl(page, `${theme} projects`);

      await tabTo(page, (name) => name.includes("ENTRE EM CONTATO"));
      await expectFocusedControl(page, `${theme} contact`);
    });

    test(`${theme} desktop keyboard reaches header and rail`, async ({
      page,
    }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");

      await tabTo(page, (name) => name.includes("PULAR PARA O CONTEÚDO"));
      await expectFocusedControl(page, `${theme} skip desktop`);

      await tabTo(page, (name) => name.includes("VAMOS CONVERSAR"));
      await expectFocusedControl(page, `${theme} header contact`);

      await tabTo(page, (name) => name.includes("VER PROJETOS"));
      await expectFocusedControl(page, `${theme} projects desktop`);

      await tabTo(page, (name) => name.includes("INÍCIO"));
      await expectFocusedControl(page, `${theme} rail`);
    });
  }

  test("light surface focus stays on the light token", async ({ page }) => {
    await page.goto("/dev/foundation");
    const button = page.getByRole("link", { name: "Ver projetos ↓" }).first();

    for (let step = 0; step < 12; step += 1) {
      if (
        await button.evaluate((element) => element === document.activeElement)
      ) {
        break;
      }

      await page.keyboard.press("Tab");
    }

    await expect(button).toBeFocused();
    const colors = await button.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        outline: style.outlineColor,
        surface: getComputedStyle(document.body).backgroundColor,
      };
    });

    expect(
      contrastRatio(colors.outline, colors.surface),
    ).toBeGreaterThanOrEqual(MIN_NON_TEXT_CONTRAST);
  });
});

test.describe("reflow below 320", () => {
  for (const theme of ["dante", "vergil"] as const) {
    for (const width of [160, 213, 256]) {
      test(`${theme} fits ${width}px without horizontal overflow`, async ({
        page,
      }) => {
        await page.addInitScript(
          (value) => localStorage.setItem("theme", value),
          theme,
        );
        await page.setViewportSize({ width, height: 800 });
        await page.goto("/");
        await page.evaluate(() => document.fonts.ready);

        const measured = await page.evaluate(() => {
          const mark = document.querySelector('p[data-size="hero"]');
          const suffix = mark?.querySelector("span:last-of-type");
          const buttons = [...document.querySelectorAll("[data-action]")].map(
            (node) => ({
              overflow: node.scrollWidth - node.clientWidth,
              height: node.getBoundingClientRect().height,
            }),
          );
          const selector = document.querySelector('[aria-label="Tema"]');

          return {
            overflow:
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
            markOverflow: mark ? mark.scrollWidth - mark.clientWidth : 99,
            suffixRight: suffix ? suffix.getBoundingClientRect().right : 999,
            selectorOverflow: selector
              ? selector.scrollWidth - selector.clientWidth
              : 99,
            buttons,
            viewport: document.documentElement.clientWidth,
          };
        });

        expect(measured.overflow, `${theme} ${width} page`).toBeLessThanOrEqual(
          1,
        );
        expect(measured.markOverflow).toBeLessThanOrEqual(1);
        expect(measured.suffixRight).toBeLessThanOrEqual(measured.viewport + 1);
        expect(measured.selectorOverflow).toBeLessThanOrEqual(1);
        for (const button of measured.buttons) {
          expect(button.overflow).toBeLessThanOrEqual(1);
          expect(button.height).toBeGreaterThanOrEqual(48);
        }
      });
    }
  }

  test("320 keeps the approved opening", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const measured = await page.evaluate(() => {
      const mark = document.querySelector('p[data-size="hero"]');
      const tools = document.querySelector("[data-tools]");
      const buttons = [...document.querySelectorAll("[data-action]")].map(
        (node) => Math.round(node.getBoundingClientRect().height),
      );

      return {
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
        markHeight: mark ? Math.round(mark.getBoundingClientRect().height) : 0,
        markSize: mark ? getComputedStyle(mark).fontSize : "",
        toolsHeight: tools
          ? Math.round(tools.getBoundingClientRect().height)
          : 0,
        tools: tools?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        buttons,
      };
    });

    expect(measured.overflow).toBeLessThanOrEqual(1);
    expect(measured.markSize).toBe("42px");
    expect(measured.markHeight).toBeLessThan(56);
    expect(measured.toolsHeight).toBeLessThanOrEqual(22);
    expect(measured.tools).toContain("React Native");
    expect(measured.buttons).toEqual([48, 48]);
  });
});

test("summary stays two by two until 1194", async ({ page }) => {
  await page.goto("/");

  for (const width of [1023, 1024, 1193, 1194]) {
    await page.setViewportSize({ width, height: 900 });
    const grid = await page.evaluate(() => {
      const summary = document.querySelector("[data-summary]");
      const columns = [...(summary?.children ?? [])].filter(
        (node) => node.tagName === "DIV",
      );
      const tops = new Set(
        columns.map((node) => Math.round(node.getBoundingClientRect().top)),
      );
      const lefts = new Set(
        columns.map((node) => Math.round(node.getBoundingClientRect().left)),
      );

      return { columns: lefts.size, rows: tops.size, items: columns.length };
    });

    expect(grid.items, `${width} items`).toBe(4);

    if (width < 1194) {
      expect(grid, `${width}`).toEqual({ columns: 2, rows: 2, items: 4 });
    } else {
      expect(grid).toEqual({ columns: 4, rows: 1, items: 4 });
    }
  }
});
