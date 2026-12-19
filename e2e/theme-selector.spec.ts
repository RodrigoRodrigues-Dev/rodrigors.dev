import { expect, test, type Page } from "@playwright/test";

type ThemeShot = {
  phase: string;
  theme: string | undefined;
  stored: string | null;
  buttons: Array<{
    label: string;
    pressed: string | null;
    selected: boolean;
  }>;
};

declare global {
  interface Window {
    __themeShots?: ThemeShot[];
  }
}

function traceScript(
  preference: "absent" | "dante" | "vergil" | "invalid" | "blocked",
) {
  return `(() => {
    try {
      if (${JSON.stringify(preference)} === "blocked") {
        Object.defineProperty(window, "localStorage", {
          configurable: true,
          get() {
            throw new Error("blocked");
          },
        });
      } else if (${JSON.stringify(preference)} === "absent") {
        localStorage.removeItem("theme");
      } else if (${JSON.stringify(preference)} === "invalid") {
        localStorage.setItem("theme", "crimson");
      } else {
        localStorage.setItem("theme", ${JSON.stringify(preference)});
      }
    } catch (error) {
      void error;
    }
    window.__themeShots = [];
    const shot = (phase) => {
      const buttons = [...document.querySelectorAll("button")].filter((node) =>
        /DANTE|VERGIL/.test(node.textContent || ""),
      );
      if (buttons.length < 2) return;
      let stored = null;
      try {
        stored = localStorage.getItem("theme");
      } catch (error) {
        stored = "unavailable";
      }
      window.__themeShots.push({
        phase,
        theme: document.documentElement.dataset.theme,
        stored,
        buttons: buttons.map((node) => ({
          label: (node.textContent || "").replace(/\\s+/g, " ").trim(),
          pressed: node.getAttribute("aria-pressed"),
          selected: getComputedStyle(node).backgroundColor !== "rgba(0, 0, 0, 0)",
        })),
      });
    };
    document.addEventListener("readystatechange", () => shot(document.readyState));
    document.addEventListener("DOMContentLoaded", () => shot("domcontentloaded"));
  })();`;
}

async function openWith(
  page: Page,
  preference: "absent" | "dante" | "vergil" | "invalid" | "blocked",
) {
  await page.addInitScript({ content: traceScript(preference) });
  await page.goto("/");
  return page.evaluate(() => window.__themeShots ?? []);
}

function selectedLabel(shot: ThemeShot) {
  return shot.buttons
    .filter((button) => button.selected)
    .map((button) => button.label);
}

function pressedLabel(shot: ThemeShot) {
  return shot.buttons
    .filter((button) => button.pressed === "true")
    .map((button) => button.label);
}

test.describe("theme selector consistency", () => {
  test("first visit without a preference uses Dante", async ({ page }) => {
    const shots = await openWith(page, "absent");
    const early = shots.at(-1);
    expect(early?.theme).toBe("dante");
    expect(selectedLabel(early!)).toEqual(["DANTE"]);
    await expect
      .poll(async () =>
        page
          .locator("button", { hasText: "DANTE" })
          .getAttribute("aria-pressed"),
      )
      .toBe("true");
  });

  test("stored Vergil is the selected control before and after hydration", async ({
    page,
  }) => {
    const shots = await openWith(page, "vergil");
    const early =
      shots.find((shot) => shot.phase === "domcontentloaded") ?? shots.at(-1);
    expect(early?.theme).toBe("vergil");
    expect(early?.stored).toBe("vergil");
    expect(selectedLabel(early!)).toEqual(["VERGIL"]);
    expect(pressedLabel(early!)).toEqual(["VERGIL"]);
    await expect
      .poll(async () =>
        page
          .locator("button", { hasText: "VERGIL" })
          .getAttribute("aria-pressed"),
      )
      .toBe("true");
    const after = await page.evaluate(() => {
      const button = [...document.querySelectorAll("button")].find((node) =>
        (node.textContent || "").includes("VERGIL"),
      );
      return {
        theme: document.documentElement.dataset.theme,
        pressed: button?.getAttribute("aria-pressed"),
        selected: button
          ? getComputedStyle(button).backgroundColor !== "rgba(0, 0, 0, 0)"
          : false,
      };
    });
    expect(after).toEqual({ theme: "vergil", pressed: "true", selected: true });
  });

  test("stored Dante stays Dante", async ({ page }) => {
    const shots = await openWith(page, "dante");
    const early = shots.at(-1);
    expect(early?.theme).toBe("dante");
    expect(selectedLabel(early!)).toEqual(["DANTE"]);
  });

  test("reloading keeps the stored theme and the pressed button together", async ({
    page,
  }) => {
    await openWith(page, "vergil");
    await page.reload();
    await expect
      .poll(async () =>
        page
          .locator("button", { hasText: "VERGIL" })
          .getAttribute("aria-pressed"),
      )
      .toBe("true");
    expect(
      await page.evaluate(() => document.documentElement.dataset.theme),
    ).toBe("vergil");
  });

  test("a manual change updates the document, storage, and pressed button", async ({
    page,
  }) => {
    await openWith(page, "dante");
    await page.locator("button", { hasText: "VERGIL" }).click();
    await expect
      .poll(async () =>
        page.evaluate(() => ({
          theme: document.documentElement.dataset.theme,
          stored: localStorage.getItem("theme"),
          pressed: document
            .querySelector("button[aria-pressed='true']")
            ?.textContent?.includes("VERGIL"),
        })),
      )
      .toEqual({ theme: "vergil", stored: "vergil", pressed: true });
  });

  test("rapid changes keep a single selected theme", async ({ page }) => {
    await openWith(page, "dante");
    const vergil = page.locator("button", { hasText: "VERGIL" });
    const dante = page.locator("button", { hasText: "DANTE" });
    await vergil.click();
    await dante.click();
    await vergil.click();
    const pressed = await page
      .locator("button[aria-pressed='true']")
      .allTextContents();
    expect(pressed).toHaveLength(1);
    expect(pressed[0]).toContain("VERGIL");
    expect(
      await page.evaluate(() => document.documentElement.dataset.theme),
    ).toBe("vergil");
  });

  test("navigation keeps the stored theme", async ({ page }) => {
    await openWith(page, "vergil");
    await page.goto("/dev/foundation");
    await expect
      .poll(async () =>
        page
          .locator("button", { hasText: "VERGIL" })
          .first()
          .getAttribute("aria-pressed"),
      )
      .toBe("true");
    expect(
      await page.evaluate(() => document.documentElement.dataset.theme),
    ).toBe("vergil");
  });

  test("an invalid preference falls back to Dante", async ({ page }) => {
    const shots = await openWith(page, "invalid");
    expect(shots.at(-1)?.theme).toBe("dante");
    expect(shots.at(-1)?.stored).toBeNull();
    expect(selectedLabel(shots.at(-1)!)).toEqual(["DANTE"]);
  });

  test("unavailable storage stays on the static Dante document", async ({
    page,
  }) => {
    const shots = await openWith(page, "blocked");
    expect(shots.at(-1)?.theme).toBe("dante");
    expect(pressedLabel(shots.at(-1)!).join(" ")).toContain("DANTE");
  });

  test("a slow main thread still paints the stored theme on the selected button", async ({
    page,
  }) => {
    const client = await page.context().newCDPSession(page);
    await client.send("Emulation.setCPUThrottlingRate", { rate: 6 });
    const shots = await openWith(page, "vergil");
    const early =
      shots.find((shot) => shot.phase === "domcontentloaded") ?? shots.at(-1);
    expect(selectedLabel(early!)).toEqual(["VERGIL"]);
    await expect
      .poll(async () =>
        page
          .locator("button", { hasText: "VERGIL" })
          .getAttribute("aria-pressed"),
      )
      .toBe("true");
  });

  test("repeated loads with a stored theme do not leave Dante selected", async ({
    page,
  }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "vergil"));
    for (let attempt = 0; attempt < 6; attempt += 1) {
      await page.goto("/");
      const early = await page.evaluate(() => {
        const buttons = [...document.querySelectorAll("button")].filter(
          (node) => /DANTE|VERGIL/.test(node.textContent || ""),
        );
        return buttons
          .filter(
            (node) =>
              getComputedStyle(node).backgroundColor !== "rgba(0, 0, 0, 0)",
          )
          .map((node) => node.textContent?.replace(/\s+/g, " ").trim());
      });
      expect(early, `attempt ${attempt}`).toEqual(["VERGIL"]);
    }
  });
});
