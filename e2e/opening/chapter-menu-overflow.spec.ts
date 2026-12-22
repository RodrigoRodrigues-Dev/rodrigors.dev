import { expect, test } from "@playwright/test";

test("short viewport keeps the chapter panel scrollable inside the screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 740, height: 320 });
  await page.goto("/");

  const summary = page.locator("summary");
  await summary.click();
  await expect(page.locator("details")).toHaveAttribute("open", "");

  const metrics = await page.evaluate(() => {
    const details = document.querySelector("details")!;
    const panel = details.querySelector("div")!;
    const summaryBox = details
      .querySelector("summary")!
      .getBoundingClientRect();
    const panelBox = panel.getBoundingClientRect();
    const style = getComputedStyle(panel);
    return {
      detailsHeight: details.getBoundingClientRect().height,
      summaryHeight: summaryBox.height,
      panelMaxHeight: style.maxHeight,
      panelOverflowY: style.overflowY,
      panelFits:
        panelBox.bottom <=
        window.innerHeight + 1 + (parseFloat(style.paddingBottom) || 0),
      canScroll: panel.scrollHeight > panel.clientHeight + 1,
      chapters: details.querySelectorAll('a[href^="#"]').length,
      heroShift: document.getElementById("inicio")!.getBoundingClientRect().top,
    };
  });

  expect(metrics.summaryHeight).toBe(48);
  expect(metrics.panelOverflowY).toMatch(/auto|scroll/);
  expect(metrics.detailsHeight).toBeLessThanOrEqual(320);
  expect(metrics.panelFits).toBe(true);
  expect(metrics.canScroll).toBe(true);
  expect(metrics.chapters).toBe(5);
  expect(metrics.heroShift).toBeGreaterThan(48);

  await page.locator('details a[href="#contato"]').click();
  await expect(page.locator("details")).not.toHaveAttribute("open", "");

  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details")).toHaveAttribute("open", "");
  await page.keyboard.press("Escape");
  await expect(page.locator("details")).not.toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});
