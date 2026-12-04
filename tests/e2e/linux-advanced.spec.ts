import { test, expect } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";
import { YOCTO_COURSE_ID, YOCTO_CREDIT, yoctoVideos } from "../../lib/linux-yocto.ts";
import { SECURITY_COURSE_ID, SECURITY_CREDIT, securityChapters } from "../../lib/linux-security.ts";

test.describe("Linux advanced + security pilots", () => {
  test.beforeEach(({ page }) => seedMaryamDone(page));

  test("Linux hub shows beginner and advanced tracks with suggested path", async ({ page }) => {
    await page.goto("/en/linux", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Two learning paths/i)).toBeVisible();
    await expect(page.getByText(/Suggested path/i)).toBeVisible();
    await expect(page.locator(`a[href="/en/linux/course/${YOCTO_COURSE_ID}"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="/en/linux/course/${SECURITY_COURSE_ID}"]`).first()).toBeVisible();
    await expect(page.getByText(YOCTO_CREDIT).first()).toBeVisible();
    await expect(page.getByText(SECURITY_CREDIT).first()).toBeVisible();
  });

  test("Yocto course lists all 33 lessons with a Continue button", async ({ page }) => {
    await page.goto(`/en/linux/course/${YOCTO_COURSE_ID}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Embedded Linux & Yocto Golden Course/i);
    await expect(page.getByRole("link", { name: /Start course|Continue course/i }).first()).toBeVisible();
    for (const video of yoctoVideos) {
      await expect(page.locator(`a[href="/en/linux/${video.id}"]`).first()).toBeVisible();
    }
    await expect(page.getByText(YOCTO_CREDIT).first()).toBeVisible();
  });

  test("Yocto pilot lesson has no Terminal Lab and shows TechLeef credit", async ({ page }) => {
    await page.goto("/en/linux/yocto-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Summary" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Practice" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toHaveCount(0);
    await expect(page.getByText(YOCTO_CREDIT).first()).toBeVisible();
  });

  test("Security Jordan course lists 28 lessons including the remaining-content lesson", async ({ page }) => {
    await page.goto(`/en/linux/course/${SECURITY_COURSE_ID}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Learn Linux from Zero/i);
    await expect(page.getByRole("link", { name: /Start course|Continue course/i }).first()).toBeVisible();
    for (const chapter of securityChapters) {
      await expect(page.locator(`a[href="/en/linux/${chapter.id}"]`).first()).toBeVisible();
    }
    await expect(page.getByText("المحتوى المتبقي").first()).toBeVisible();
    await expect(page.getByText(SECURITY_CREDIT).first()).toBeVisible();
  });

  test("Security pilot chapter has no lab; a supported chapter has the lab", async ({ page }) => {
    await page.goto("/en/linux/sec-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toHaveCount(0);
    await expect(page.getByText(SECURITY_CREDIT).first()).toBeVisible();

    await page.goto("/en/linux/sec-14", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toBeVisible();
  });

  test("original Linuxtopia lesson and its Terminal Lab remain intact", async ({ page }) => {
    await page.goto("/en/linux/lnx-01", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("tab", { name: "Terminal Lab" })).toBeVisible();
    await expect(page.getByText(/Content by Linuxtopia on YouTube/).first()).toBeVisible();
  });
});
