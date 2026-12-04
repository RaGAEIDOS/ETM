import { test, expect, type Page } from "@playwright/test";
import { seedMaryamDone } from "./helpers/ui";
import { generateMathBattle, type BattleProblem } from "../../lib/anahr-battle.ts";
import { ANAHR_PLAYLISTS, ANAHR_VIDEOS } from "../../lib/anahr.ts";

const CREDIT = "Content by @anaHr on YouTube. This platform is not affiliated with this channel.";
const LESSON = "numbers-01";
const BATTLE_PATH = `/en/anahr/numbers/${LESSON}/battle`;

function battleFor(seed: number, focus: Parameters<typeof generateMathBattle>[0]["focus"] = "intro") {
  return generateMathBattle({ seed, focus });
}

async function answerProblems(
  page: Page,
  problems: BattleProblem[],
  correct: (problem: BattleProblem, index: number) => boolean,
): Promise<void> {
  for (const [index, problem] of problems.entries()) {
    await expect(page.getByTestId("battle-prompt")).toContainText(problem.promptEn);
    const isCorrect = correct(problem, index);

    if (problem.kind === "mcq") {
      const count = problem.choices?.length ?? 0;
      const target = isCorrect
        ? Number(problem.answer)
        : (Number(problem.answer) + 1) % count;
      await page.getByTestId("battle-choice").nth(target).click();
    } else {
      await page
        .getByTestId("battle-answer-input")
        .fill(isCorrect ? String(problem.answer) : "not-the-answer");
      await page.getByTestId("battle-submit").click();
    }

    await expect(page.getByRole("status")).toBeVisible();
    await expect(page.getByTestId("battle-next")).toBeVisible();
    await page.getByTestId("battle-next").click();
  }
}

test.describe("@anaHr track", () => {
  test.beforeEach(({ page }) => seedMaryamDone(page));

  test("hub groups all 16 public playlists by topic with the exact credit", async ({ page }) => {
    await page.goto("/en/anahr", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Free");
    await expect(page.getByText(CREDIT).first()).toBeVisible();
    for (const topic of ["Math", "Physics", "Computer Science & Programming", "Linux & Open Source"]) {
      await expect(page.getByRole("heading", { name: new RegExp(topic.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }).first()).toBeVisible();
    }
    for (const playlist of ANAHR_PLAYLISTS) {
      await expect(page.locator(`a[href="/en/anahr/${playlist.id}"]`).first()).toBeVisible();
    }
    await expect(page.locator('a[href="/en/anahr/quick-battle"]').first()).toBeVisible();
    await expect(page.locator('a[href="/en/anahr/review"]').first()).toBeVisible();
  });

  test("pilot course lists five lessons; metadata-only playlists explain the pilot scope", async ({ page }) => {
    await page.goto("/en/anahr/numbers", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Lessons/i })).toBeVisible();
    for (const video of ANAHR_VIDEOS) {
      await expect(page.locator(`a[href="/en/anahr/numbers/${video.id}"]`).first()).toBeVisible();
    }
    await expect(page.getByText(CREDIT).first()).toBeVisible();

    await page.goto("/en/anahr/functions", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Interactive lessons are being prepared/i).first()).toBeVisible();
    await expect(page.getByText(CREDIT).first()).toBeVisible();
  });

  test("lesson page shows Summary / Key terms / Battle tabs and a soft completion gate", async ({ page }) => {
    await page.goto(`/en/anahr/numbers/${LESSON}`, { waitUntil: "domcontentloaded" });
    for (const tab of ["Summary", "Key terms", "Battle"]) {
      await expect(page.getByRole("tab", { name: tab })).toBeVisible();
    }
    await expect(page.getByText(CREDIT).first()).toBeVisible();
    const finish = page.getByRole("button", { name: /I finished this lesson/i });
    await expect(finish).toBeDisabled();

    await page.getByRole("tab", { name: "Battle" }).click();
    await expect(page.getByRole("link", { name: /I'm ready — start the battle/i })).toBeVisible();
  });

  test("a recorded battle attempt unlocks lesson completion", async ({ page }) => {
    await page.addInitScript(() => {
      const at = new Date(Date.now() - 60_000).toISOString();
      window.localStorage.setItem(
        "etm-progress-v2",
        JSON.stringify({
          version: 2,
          settings: { dailyGoalMinutes: 15 },
          events: [
            {
              id: "seed-watched",
              v: 2,
              track: "anahr",
              type: "video_progress",
              itemId: "numbers-01",
              topic: "numbers",
              payload: { seconds: 1500, duration: 1800, percent: 90 },
              at,
            },
            {
              id: "seed-attempt",
              v: 2,
              track: "anahr",
              type: "quiz_attempt",
              itemId: "numbers-01",
              topic: "numbers",
              payload: { score: 5, total: 5, battleScore: 100, battle: true },
              at,
            },
          ],
        }),
      );
    });
    await page.goto(`/en/anahr/numbers/${LESSON}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Completed — well done/i).first()).toBeVisible();
  });

  test("full deterministic battle: correct answers produce a 100% score card and win mood", async ({ page }) => {
    const problems = battleFor(42);
    await page.goto(`${BATTLE_PATH}?seed=42`, { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("battle-start")).toBeVisible();
    await page.getByTestId("battle-start").click();
    await expect(page.getByTestId("battle-playing")).toBeVisible();

    await answerProblems(page, problems, () => true);

    const score = page.getByTestId("battle-score");
    await expect(score).toBeVisible();
    await expect(page.getByTestId("battle-final-score")).toContainText("100");
    await expect(score.locator('svg[data-mood="win"]')).toBeVisible();
    await expect(page.getByText(/Maryam is proud of you/i)).toBeVisible();
    await expect(page.getByText(CREDIT).first()).toBeVisible();

    const attempts = await page.evaluate(() => {
      const file = JSON.parse(window.localStorage.getItem("etm-progress-v2") ?? "{}");
      return (file.events ?? []).filter(
        (e: { track: string; type: string; payload?: { battle?: boolean } }) =>
          e.track === "anahr" && e.type === "quiz_attempt" && e.payload?.battle === true,
      );
    });
    expect(attempts).toHaveLength(1);
    expect(attempts[0].payload.battleScore).toBe(100);
    expect(attempts[0].payload.score).toBe(problems.length);
  });

  test("wrong answers and timeout cost hearts, end the run and show the loss mood", async ({ page }) => {
    const problems = battleFor(7);
    await page.goto(`${BATTLE_PATH}?seed=7`, { waitUntil: "domcontentloaded" });
    await page.clock.install();
    await page.getByTestId("battle-start").click();
    await expect(page.getByTestId("battle-playing")).toBeVisible();

    // Q1 wrong → first heart lost.
    await answerProblems(page, problems.slice(0, 1), () => false);
    await expect(page.getByTestId("battle-hearts")).toHaveAttribute(
      "aria-label",
      /2 hearts left/,
    );

    // Q2 times out → second heart lost. Each tick re-arms a one-second timer
    // from a React effect, so advance one second at a time.
    for (let step = 0; step < 100; step += 1) {
      await page.clock.runFor(1_000);
      if (await page.getByText(/Time is up — you lost a heart/i).count()) break;
    }
    await expect(page.getByText(/Time is up — you lost a heart/i)).toBeVisible();
    await expect(page.getByTestId("battle-hearts")).toHaveAttribute(
      "aria-label",
      /1 hearts left/,
    );
    await page.getByTestId("battle-next").click();

    // Q3 wrong → no hearts remain; the run ends early.
    await answerProblems(page, problems.slice(2, 3), () => false);

    const score = page.getByTestId("battle-score");
    await expect(score).toBeVisible();
    await expect(score.locator('svg[data-mood="loss"]')).toBeVisible();
    await expect(page.getByText(/try again/i)).toBeVisible();
    await expect(page.getByTestId("battle-hearts")).toHaveCount(0);
  });

  test("retry starts a fresh seeded run", async ({ page }) => {
    const first = battleFor(11);
    await page.goto(`${BATTLE_PATH}?seed=11`, { waitUntil: "domcontentloaded" });
    await page.getByTestId("battle-start").click();
    const firstText = await page.getByTestId("battle-playing").innerText();
    expect(firstText).toContain(first[0].expression ?? "");

    // Three wrong answers exhaust the hearts and end the run early.
    await answerProblems(page, first.slice(0, 3), () => false);
    await expect(page.getByTestId("battle-score")).toBeVisible();
    await page.getByTestId("battle-retry").click();
    await page.getByTestId("battle-start").click();
    const secondText = await page.getByTestId("battle-playing").innerText();
    // Retry increments the seed (11 → 12), so the generated expression changes.
    expect(secondText).toContain(battleFor(12)[0].expression ?? "");
    expect(secondText).not.toBe(firstText);
  });

  test("quick battle and the empty review state render with credit", async ({ page }) => {
    await page.goto("/en/anahr/quick-battle", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Quick battle/i })).toBeVisible();
    await expect(page.getByTestId("battle-start")).toBeVisible();
    await expect(page.getByText(CREDIT).first()).toBeVisible();

    await page.goto("/en/anahr/review", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/No terms are due right now/i)).toBeVisible();
    await expect(page.getByText(CREDIT).first()).toBeVisible();
  });

  test("a due term appears in the spaced-review queue", async ({ page }) => {
    const term = ANAHR_VIDEOS[0].terms[0].term;
    await page.addInitScript((dueTerm) => {
      window.localStorage.setItem(
        "etm-progress-v2",
        JSON.stringify({
          version: 2,
          settings: { dailyGoalMinutes: 15 },
          events: [
            {
              id: "seed-review",
              v: 2,
              track: "anahr",
              type: "term_review",
              itemId: "numbers-01",
              topic: "numbers",
              payload: { term: dueTerm, known: false },
              at: new Date(Date.now() - 5 * 86_400_000).toISOString(),
            },
          ],
        }),
      );
    }, term);

    await page.goto("/en/anahr/review", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(term, { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /Tap to reveal the meaning/i }).click();
    await expect(page.getByText(ANAHR_VIDEOS[0].terms[0].ar)).toBeVisible();
    await page.getByRole("button", { name: /I know it/i }).click();
    await expect(page.getByText(/Today's review is complete/i)).toBeVisible();
  });
});
