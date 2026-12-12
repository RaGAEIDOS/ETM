import { test, expect } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";
import {
  ALL_CRASH_VIDEOS,
  CRASH_COURSES,
  CRASH_COURSES_CREDIT,
  DOC_VIDEOS,
  DOCUMENTARIES_CREDIT,
  crashVideosOfCourse,
} from "../../lib/crash-courses.ts";

test.describe("Crash courses & computing-history documentaries", () => {
  test.beforeEach(({ page }) => seedMaryamDone(page));

  test("Courses menu lists the new hub in Arabic and English", async ({ page }) => {
    async function openMenu(label: string) {
      const hamburger = page.locator('header button[aria-label="القائمة"], header button[aria-label="Menu"]').first();
      if (await hamburger.isVisible()) await hamburger.click();
      else await page.locator("header button", { hasText: label }).first().click();
    }

    await page.goto("/curriculum", { waitUntil: "domcontentloaded" });
    await openMenu("الدورات");
    await expect(page.locator('header a[href="/crash-courses"]').first()).toContainText("دورات مختصرة");

    await page.goto("/en/curriculum", { waitUntil: "domcontentloaded" });
    await openMenu("Courses");
    await expect(page.locator('header a[href="/en/crash-courses"]').first()).toContainText("Crash courses");
  });

  test("hub shows four paths, ten documentaries and both exact credits", async ({ page }) => {
    await page.goto("/en/crash-courses", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Crash courses");
    for (const course of CRASH_COURSES) {
      await expect(page.locator(`a[href="/en/crash-courses/course/${course.id}"]`).first()).toBeVisible();
    }
    for (const video of DOC_VIDEOS) {
      await expect(page.locator(`a[href="/en/crash-courses/${video.id}"]`).first()).toBeVisible();
    }
    await expect(page.getByText(CRASH_COURSES_CREDIT).first()).toBeVisible();
    await expect(page.getByText(DOCUMENTARIES_CREDIT).first()).toBeVisible();
  });

  test("course pages list every video in both locales with the credit", async ({ page }) => {
    for (const course of CRASH_COURSES) {
      await page.goto(`/en/crash-courses/course/${course.id}`, { waitUntil: "domcontentloaded" });
      for (const video of crashVideosOfCourse(course.id)) {
        await expect(page.locator(`a[href="/en/crash-courses/${video.id}"]`).first()).toBeVisible();
      }
      await expect(page.getByText(course.credit).first()).toBeVisible();
    }
    await page.goto("/crash-courses/course/cs-crash-course", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Crash Course");
  });

  test("video page: no YouTube request before the click, summary, terms and completion", async ({ page }) => {
    let embeds = 0;
    page.on("request", (request) => {
      if (request.url().includes("youtube")) embeds += 1;
    });
    await page.goto("/en/crash-courses/ccs-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Early Computing");
    await expect(page.getByText("Summary").first()).toBeVisible();
    await expect(page.getByText("Key terms").first()).toBeVisible();
    await expect(page.getByText(CRASH_COURSES_CREDIT).first()).toBeVisible();
    expect(embeds).toBe(0);

    const complete = page.getByTestId("crash-course-complete");
    await expect(complete).toHaveAttribute("aria-pressed", "false");
    await complete.click();
    await expect(complete).toHaveAttribute("aria-pressed", "true");
  });

  test("documentary page keeps its own attribution and 390px has no overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/ar/crash-courses/doc-07", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("يونكس");
    await expect(page.getByText(DOCUMENTARIES_CREDIT).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(overflow).toBe(false);
    expect(ALL_CRASH_VIDEOS.length).toBe(72);
  });
});
