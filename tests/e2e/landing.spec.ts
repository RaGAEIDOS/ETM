import { test, expect } from "@playwright/test";
import { seedMaryamDone, waitHydrated } from "./helpers/ui";

const FCC_CREDIT =
  "Content by freeCodeCamp.org on YouTube. This platform is not affiliated with freeCodeCamp.org.";

test.beforeEach(async ({ page }) => {
  seedMaryamDone(page);
});

test.describe("Editorial landing sections", () => {
  test("renders the tracks, dense course index, features and final CTA", async ({
    page,
  }) => {
    await page.goto("/landing", { waitUntil: "domcontentloaded" });
    await waitHydrated(page);

    await expect(
      page.getByRole("heading", { name: "أربعة مستويات. مسار واحد واضح." })
    ).toBeVisible();
    await expect(page.getByTestId("track-card")).toHaveCount(4);

    await expect(
      page.getByRole("heading", { name: "كل كورس، في مكانه." })
    ).toBeVisible();
    expect(await page.getByTestId("course-card").count()).toBeGreaterThanOrEqual(10);

    await expect(
      page.getByRole("heading", { name: "منصة كاملة، مش فيديوهات فقط." })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "جاهز تكتب أول سطر؟" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /ابدأ الدرس الأول/ })
    ).toHaveAttribute("href", "/curriculum");
    await expect(
      page.getByRole("link", { name: /جرّب المحرك/ })
    ).toHaveAttribute("href", "/playground");
  });

  test("FAQ items expand", async ({ page }) => {
    await page.goto("/landing", { waitUntil: "domcontentloaded" });
    await waitHydrated(page);

    await page
      .getByText("ليس لدي أي خبرة في البرمجة. هل هذا مناسب لي؟", { exact: true })
      .click();
    await expect(page.getByText(/المنهج يبدأ من الصفر المطلق/)).toBeVisible();
  });

  test("lists every source and keeps the exact freeCodeCamp credit", async ({
    page,
  }) => {
    await page.goto("/landing", { waitUntil: "domcontentloaded" });
    await waitHydrated(page);

    expect(await page.getByTestId("credit-card").count()).toBeGreaterThanOrEqual(11);
    await expect(page.getByText(FCC_CREDIT, { exact: true })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "freeCodeCamp.org" }).first()
    ).toHaveAttribute("href", "https://www.youtube.com/@freecodecamp");
  });

  test("English landing is localized and keeps the exact credit", async ({
    page,
  }) => {
    await page.goto("/en/landing", { waitUntil: "domcontentloaded" });
    await waitHydrated(page);

    await expect(
      page.getByRole("heading", { name: "Four levels. One clear path." })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Religious courses" })
    ).toBeVisible();
    await expect(page.getByText(FCC_CREDIT, { exact: true })).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Start the first lesson/ })
    ).toHaveAttribute("href", "/en/curriculum");
  });
});
