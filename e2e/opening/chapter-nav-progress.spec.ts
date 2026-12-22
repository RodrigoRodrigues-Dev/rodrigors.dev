import { expect, test, type Page } from "@playwright/test";

const chapterIds = [
  "inicio",
  "projetos",
  "experiencia",
  "skills",
  "contato",
] as const;

/** Temporary heights only inside the test page — never shipped in the app. */
async function mountChapterHeights(page: Page) {
  await page.evaluate((ids) => {
    const heights: Record<string, number> = {
      inicio: 900,
      projetos: 1100,
      experiencia: 950,
      skills: 800,
      contato: 700,
    };
    for (const id of ids) {
      const section = document.getElementById(id);
      if (!section) continue;
      section.style.minHeight = `${heights[id]}px`;
      section.style.boxSizing = "border-box";
    }
    window.dispatchEvent(new Event("resize"));
  }, chapterIds);
}

async function progress(page: Page) {
  return page.locator("summary").locator("span").last().innerText();
}

async function currentChapter(page: Page) {
  return page.evaluate(() => {
    const pressed = document.querySelector(
      'details a[aria-current="true"]',
    ) as HTMLAnchorElement | null;
    const rail = document.querySelector(
      'nav[aria-label="Capítulos"] a[aria-current="true"]',
    ) as HTMLAnchorElement | null;
    return {
      menu: pressed?.getAttribute("href") ?? null,
      rail: rail?.getAttribute("href") ?? null,
      label: document
        .querySelector("summary [data-index]")
        ?.nextElementSibling?.textContent?.trim(),
    };
  });
}

test.describe("chapter navigation with representative heights", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await mountChapterHeights(page);
  });

  test("progress moves from 0% toward 100% and chapters update while scrolling", async ({
    page,
  }) => {
    await expect.poll(() => progress(page)).toBe("000%");

    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    await expect.poll(() => progress(page)).toBe("100%");

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect
      .poll(async () => (await currentChapter(page)).label)
      .toBe("Início");

    for (const id of [
      "projetos",
      "experiencia",
      "skills",
      "contato",
    ] as const) {
      await page.evaluate((target) => {
        document.getElementById(target)?.scrollIntoView();
      }, id);
      await expect
        .poll(async () => (await currentChapter(page)).menu)
        .toBe(`#${id}`);
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect
      .poll(async () => (await currentChapter(page)).menu)
      .toBe("#inicio");
  });

  test("hash links, history and hero CTAs reach chapters under the fixed bar", async ({
    page,
  }) => {
    await page.locator('a[data-action="projects"]').click();
    await expect
      .poll(() => page.evaluate(() => location.hash))
      .toBe("#projetos");
    const projetosTop = await page.evaluate(
      () => document.getElementById("projetos")!.getBoundingClientRect().top,
    );
    expect(projetosTop).toBeGreaterThanOrEqual(40);
    expect(projetosTop).toBeLessThanOrEqual(60);

    await page.goto("/#contato");
    await mountChapterHeights(page);
    await expect
      .poll(() => page.evaluate(() => location.hash))
      .toBe("#contato");
    await expect
      .poll(async () => (await currentChapter(page)).menu)
      .toBe("#contato");

    await page.goBack();
    await expect
      .poll(() => page.evaluate(() => location.hash))
      .toBe("#projetos");

    await page.locator('a[data-action="contact"]').click();
    await expect
      .poll(() => page.evaluate(() => location.hash))
      .toBe("#contato");
  });

  test("resize refreshes progress and short pages stay at 0%", async ({
    page,
  }) => {
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight / 2),
    );
    const mid = await progress(page);
    expect(Number(mid.replace("%", ""))).toBeGreaterThan(0);

    await page.setViewportSize({ width: 1280, height: 720 });
    await expect.poll(() => progress(page)).not.toBe("");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("main > *")) {
        const node = el as HTMLElement;
        node.style.minHeight = "0px";
        node.style.height = "48px";
        node.style.overflow = "hidden";
      }
      window.dispatchEvent(new Event("resize"));
      window.scrollTo(0, 5000);
    });
    await expect.poll(() => progress(page)).toBe("000%");
  });
});

test("desktop rail tracks the active chapter with representative heights", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await mountChapterHeights(page);

  await page.locator('nav[aria-label="Capítulos"] a[href="#skills"]').click();
  await expect
    .poll(async () => (await currentChapter(page)).rail)
    .toBe("#skills");
  await expect
    .poll(async () => (await currentChapter(page)).label)
    .toBe("Skills");

  await page.locator('nav[aria-label="Capítulos"] a[href="#inicio"]').click();
  await expect
    .poll(async () => (await currentChapter(page)).rail)
    .toBe("#inicio");
});
