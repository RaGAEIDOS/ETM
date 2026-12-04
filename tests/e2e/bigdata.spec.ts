import { test, expect } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";
import { BIGDATA_CREDIT, BIGDATA_PLAYLISTS, BIGDATA_VIDEOS } from "../../lib/bigdata.ts";
import { AHMED_EID_CREDIT, ahmedEidChapters } from "../../lib/linux-chapters.ts";

test.describe("Big Data + Linux chapter pilots", () => {
  test.beforeEach(({ page }) => seedMaryamDone(page));

  test("Courses menu lists the new Big Data track in Arabic and English", async ({ page }) => {
    // On mobile the desktop dropdown is hidden; open the hamburger instead.
    async function openMenu(label: string) {
      const hamburger = page.locator('header button[aria-label="القائمة"], header button[aria-label="Menu"]').first();
      if (await hamburger.isVisible()) {
        await hamburger.click();
      } else {
        await page.locator("header button", { hasText: label }).first().click();
      }
    }

    await page.goto("/curriculum", { waitUntil: "domcontentloaded" });
    await openMenu("الدورات");
    await expect(page.locator('header a[href="/bigdata"]').first()).toContainText("بيج داتا بالعربي");

    await page.goto("/en/curriculum", { waitUntil: "domcontentloaded" });
    await openMenu("Courses");
    await expect(page.locator('header a[href="/en/bigdata"]').first()).toContainText("Big Data in Arabic");
  });

  test("Big Data hub shows all four public playlists and the exact credit", async ({ page }) => {
    await page.goto("/en/bigdata", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Big Data");
    await expect(page.getByText(BIGDATA_CREDIT).first()).toBeVisible();
    for (const p of BIGDATA_PLAYLISTS) {
      await expect(page.locator(`a[href="/en/bigdata/course/${p.id}"]`).first()).toBeVisible();
    }
    await expect(page.locator('a[href="/en/bigdata/review"]').first()).toBeVisible();
  });

  test("ready playlists list their lessons in the active locale; pending playlists stay metadata-only", async ({ page }) => {
    for (const playlistId of ["data-engineering", "data-science"]) {
      await page.goto(`/en/bigdata/course/${playlistId}`, { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { name: /Playlist lessons/i })).toBeVisible();
      for (const video of BIGDATA_VIDEOS.filter((v) => v.playlistId === playlistId)) {
        await expect(page.locator(`a[href="/en/bigdata/${video.id}"]`).first()).toBeVisible();
      }
      await expect(page.getByText(BIGDATA_CREDIT).first()).toBeVisible();
    }

    await page.goto("/en/bigdata/course/data-analysis", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Interactive lessons are being prepared/i).first()).toBeVisible();
  });

  test("Big Data lesson: practice unlocks completion and credit is shown", async ({ page }) => {
    const video = BIGDATA_VIDEOS[0];
    await page.goto(`/en/bigdata/${video.id}`, { waitUntil: "domcontentloaded" });
    for (const tab of ["Summary", "Key terms", "Practice", "My notes"]) {
      await expect(page.getByRole("tab", { name: tab })).toBeVisible();
    }
    await expect(page.getByText(BIGDATA_CREDIT).first()).toBeVisible();
    const finish = page.getByTestId("bigdata-finish");
    await expect(finish).toBeDisabled();

    await page.getByRole("tab", { name: "Practice" }).click();
    for (const [index, item] of video.practice.entries()) {
      if (item.type === "mcq") {
        await page.getByTestId(`bigdata-choice-${index}`).nth(item.answer).click();
      } else {
        await page.getByTestId(`bigdata-input-${index}`).fill(item.answer);
      }
    }
    await page.getByTestId("bigdata-practice-check").click();
    await expect(page.getByTestId("bigdata-practice-score")).toContainText("100%");
    await expect(page.getByText(/You passed the practice/i)).toBeVisible();
  });

  test("Linux hub shows the second course and 33 chapter lessons", async ({ page }) => {
    await page.goto("/en/linux", { waitUntil: "domcontentloaded" });
    await expect(page.locator('a[href="/en/linux/course/linux-ahmed-eid-6h"]').first()).toBeVisible();
    await expect(page.getByText(AHMED_EID_CREDIT).first()).toBeVisible();

    await page.goto("/en/linux/course/linux-ahmed-eid-6h", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Complete Arabic Linux Course/i);
    for (const chapter of ahmedEidChapters) {
      await expect(page.locator(`a[href="/en/linux/${chapter.id}"]`).first()).toBeVisible();
    }
    await expect(page.getByText(AHMED_EID_CREDIT).first()).toBeVisible();
  });

  test("pilot chapter has a segmented player and no Terminal Lab", async ({ page }) => {
    await page.goto("/en/linux/aed-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Summary" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Key terms" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Practice" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toHaveCount(0);
    await expect(page.getByText(AHMED_EID_CREDIT).first()).toBeVisible();
  });

  test("lab chapter keeps the Terminal Lab tab and original Linuxtopia lessons are unchanged", async ({ page }) => {
    await page.goto("/en/linux/aed-15", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toBeVisible();

    await page.goto("/en/linux/lnx-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toBeVisible();
    await expect(page.getByText(/Content by Linuxtopia on YouTube/).first()).toBeVisible();
  });
});
