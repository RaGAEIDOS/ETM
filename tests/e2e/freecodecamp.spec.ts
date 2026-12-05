import { test, expect } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";
import {
  FREECODECAMP_COURSES,
  FREECODECAMP_COURSE_EXAMS,
  FREECODECAMP_CREDIT,
  FREECODECAMP_FINAL_EXAM,
  FREECODECAMP_LESSONS,
  freecodecampLessonsOfCourse,
} from "../../lib/freecodecamp.ts";

test.describe("freeCodeCamp engineering track", () => {
  test.beforeEach(({ page }) => seedMaryamDone(page));

  test("hub shows six courses, the review link, the final exam and the exact credit", async ({
    page,
  }) => {
    await page.goto("/en/freecodecamp", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("engineering");
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
    for (const course of FREECODECAMP_COURSES) {
      await expect(
        page.locator(`a[href="/en/freecodecamp/course/${course.id}"]`).first(),
      ).toBeVisible();
    }
    await expect(page.locator('a[href="/en/freecodecamp/review"]').first()).toBeVisible();
    await expect(
      page.locator(`a[href="/en/freecodecamp/exam/${FREECODECAMP_FINAL_EXAM.id}"]`).first(),
    ).toBeVisible();
  });

  test("course page lists its lessons, progress and course exam", async ({ page }) => {
    const course = FREECODECAMP_COURSES[0];
    await page.goto(`/en/freecodecamp/course/${course.id}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(course.titleEn);
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
    for (const lesson of freecodecampLessonsOfCourse(course.id)) {
      await expect(
        page.locator(`a[href="/en/freecodecamp/${lesson.id}"]`).first(),
      ).toBeVisible();
    }
    const exam = FREECODECAMP_COURSE_EXAMS.find((item) => item.courseId === course.id)!;
    await expect(page.locator(`a[href="/en/freecodecamp/exam/${exam.id}"]`).first()).toBeVisible();
  });

  test("lesson: tabs, practice, completion and the exact credit", async ({ page }) => {
    const lesson = FREECODECAMP_LESSONS[0];
    await page.goto(`/en/freecodecamp/${lesson.id}`, { waitUntil: "domcontentloaded" });
    for (const tab of ["Summary", "Key terms", "Practice", "My notes"]) {
      await expect(page.getByRole("tab", { name: tab })).toBeVisible();
    }
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
    await expect(page.getByTestId("fcc-finish")).toBeDisabled();

    await page.getByRole("tab", { name: "Practice" }).click();
    for (const [index, item] of lesson.practice.entries()) {
      await page.getByTestId(`fcc-choice-${index}`).nth(item.answer).click();
    }
    await page.getByTestId("fcc-practice-check").click();
    await expect(page.getByTestId("fcc-practice-score")).toContainText("100%");
    await expect(page.getByText(/You passed the practice/i)).toBeVisible();
    await expect(page.getByTestId("fcc-finish")).toBeEnabled();
    await page.getByTestId("fcc-finish").click();
    await expect(page.getByText(/Completed — well done!/i).first()).toBeVisible();
  });

  test("notes are saved under the freeCodeCamp notes key", async ({ page }) => {
    const lesson = FREECODECAMP_LESSONS[1];
    await page.goto(`/en/freecodecamp/${lesson.id}`, { waitUntil: "domcontentloaded" });
    await page.getByRole("tab", { name: "My notes" }).click();
    await page.getByTestId("fcc-notes").fill("freeCodeCamp note");
    const stored = await page.evaluate(() =>
      window.localStorage.getItem("etm-freecodecamp-notes-v1"),
    );
    expect(stored).toContain("freeCodeCamp note");
  });

  test("course exam: answer every question, score 100% and pass", async ({ page }) => {
    const exam = FREECODECAMP_COURSE_EXAMS[0];
    await page.goto(`/en/freecodecamp/exam/${exam.id}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
    for (const question of exam.questions) {
      await page
        .getByTestId(`fcc-exam-choice-${question.id}-${question.answer}`)
        .click();
    }
    await page.getByTestId("fcc-exam-submit").click();
    await expect(page.getByTestId("fcc-exam-score")).toContainText("100%");
    await expect(page.getByText(/You passed the exam/i)).toBeVisible();
  });

  test("final exam has 15 questions and links to every course exam", async ({ page }) => {
    await page.goto(`/en/freecodecamp/exam/${FREECODECAMP_FINAL_EXAM.id}`, {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
    await expect(page.locator("[data-testid^='fcc-exam-choice-']")).toHaveCount(
      FREECODECAMP_FINAL_EXAM.questions.reduce((sum, q) => sum + q.options.length, 0),
    );
    for (const exam of FREECODECAMP_COURSE_EXAMS) {
      await expect(page.locator(`a[href="/en/freecodecamp/exam/${exam.id}"]`).first()).toBeVisible();
    }
  });

  test("review page is reachable and shows the exact credit", async ({ page }) => {
    await page.goto("/en/freecodecamp/review", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText(FREECODECAMP_CREDIT).first()).toBeVisible();
  });

  test("the old Programming Advices route is gone", async ({ page }) => {
    const response = await page.goto("/programmingadvices", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(404);
  });
});
