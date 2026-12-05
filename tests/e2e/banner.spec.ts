import { test, expect } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";

const THEMES = ["light", "dark", "terminal", "cozy"] as const;

test.describe("Editorial landing hero", () => {
  test.beforeEach(async ({ page }) => {
    seedMaryamDone(page);
  });

  test("shows the giant wordmark, headline, both taglines and the required CTAs", async ({
    page,
  }) => {
    await page.goto("/landing", { waitUntil: "domcontentloaded" });
    const hero = page.locator('section[role="banner"]');

    await expect(hero).toBeVisible();
    const heading = hero.getByRole("heading", { level: 1 });
    await expect(heading).toContainText("ETM");
    await expect(heading).toContainText("تعلّم البرمجة من الصفر");
    await expect(
      hero.getByText("منصتك لتعلّم البرمجة والذكاء الاصطناعي", { exact: true })
    ).toBeVisible();
    await expect(
      hero.getByText("Your platform for coding & AI", { exact: true })
    ).toBeVisible();
    await expect(
      hero.getByRole("link", { name: /ابدأ الآن|Start Now/i })
    ).toHaveAttribute("href", "/curriculum");
    await expect(
      hero.getByRole("link", { name: /تعرّف على مريم|Meet Maryam/i })
    ).toHaveAttribute("href", "/about");
    await expect(hero.getByText(/مريم تقول:|Maryam says:/)).toBeVisible();

    const wordmark = hero.getByTestId("hero-wordmark");
    await expect(wordmark).toBeVisible();
    expect(await wordmark.locator("img").first().getAttribute("src")).toContain(
      "/mascot/logo_full.png"
    );

    const avatar = hero.getByTestId("hero-quote-avatar");
    await expect(avatar).toBeVisible();
    expect(await avatar.getAttribute("src")).toContain("/mascot/maryam_icon.svg");
  });

  test("the accent label follows the theme accent token", async ({ page }) => {
    for (const theme of THEMES) {
      await page.goto("/landing", { waitUntil: "domcontentloaded" });
      await page.evaluate(
        (next) => window.localStorage.setItem("etm-theme-v2", next),
        theme
      );
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

      const colors = await page.evaluate(() => {
        const label = document.querySelector('[data-testid="hero-accent"]');
        const accent = getComputedStyle(document.documentElement)
          .getPropertyValue("--color-accent")
          .trim()
          .split(/\s+/)
          .join(", ");
        return {
          label: label ? getComputedStyle(label).color : "",
          accent: `rgb(${accent})`,
        };
      });

      expect(colors.label, theme).toBe(colors.accent);
    }
  });

  test("English hero is fully localized", async ({ page }) => {
    await page.goto("/en/landing", { waitUntil: "domcontentloaded" });
    const hero = page.locator('section[role="banner"]');

    await expect(hero.getByRole("heading", { level: 1 })).toContainText(
      "Learn programming from zero"
    );
    await expect(hero.getByRole("link", { name: /Start Now/i })).toHaveAttribute(
      "href",
      "/en/curriculum"
    );
    await expect(hero.getByRole("link", { name: /Meet Maryam/i })).toHaveAttribute(
      "href",
      "/en/about"
    );
    await expect(hero.getByText("Maryam says:", { exact: true })).toBeVisible();
  });

  test("fits a phone width without horizontal scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/landing", { waitUntil: "domcontentloaded" });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, "landing horizontal overflow").toBeLessThanOrEqual(1);
    await expect(page.getByTestId("hero-wordmark")).toBeVisible();
  });
});

test.describe("About Maryam", () => {
  test("introduces Maryam in Arabic and English and links to the curriculum", async ({
    page,
  }) => {
    seedMaryamDone(page);
    await page.goto("/about", { waitUntil: "domcontentloaded" });

    await expect(page.getByRole("heading", { level: 1 })).toContainText("مريم");
    await expect(page.getByAltText("مريم — رفيقة رحلتك")).toBeVisible();
    await expect(page.getByText("تلميحات سقراطية", { exact: true })).toBeVisible();
    await expect(page.getByText(/gives Socratic hints/)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /ابدأ التعلم مع مريم|Start learning with Maryam/ })
    ).toHaveAttribute("href", "/curriculum");
  });
});
