import { test } from "node:test";
import assert from "node:assert/strict";
import { anahrLessonProgress } from "../../lib/anahr-progress.ts";
import { deriveProgress, type ProgressEvent } from "../../lib/progress/core.ts";

let counter = 0;
function ev(
  partial: Partial<ProgressEvent> & Pick<ProgressEvent, "track" | "type">,
  at: string,
): ProgressEvent {
  counter += 1;
  return { id: partial.id ?? `a-${counter}`, v: 2, at, ...partial };
}

const LESSON = "numbers-01";
const TIME = (n: number) => `2026-11-${String(n).padStart(2, "0")}T12:00:00.000Z`;

const watched = (percent: number, day = 11) =>
  ev(
    {
      track: "anahr",
      type: "video_progress",
      itemId: LESSON,
      payload: { percent },
    },
    TIME(day),
  );

const battle = (
  correct: number,
  total: number,
  day = 11,
  score = correct,
  extra: Record<string, unknown> = {},
) =>
  ev(
    {
      track: "anahr",
      type: "quiz_attempt",
      itemId: LESSON,
      topic: "numbers",
      payload: { score, total, battle: true, battleScore: Math.round((correct / total) * 100), ...extra },
    },
    TIME(day),
  );

test("empty history: locked, nothing watched, no attempts", () => {
  const p = anahrLessonProgress([], LESSON);
  assert.deepEqual(p, {
    watchedPercent: 0,
    battleAttempts: 0,
    lastScore: null,
    bestScore: null,
    battleReady: false,
    unlocked: false,
    canComplete: false,
    offerSkip: false,
  });
});

test("watched percentage is clamped to 0..100 and keeps the maximum", () => {
  const p = anahrLessonProgress(
    [watched(120), watched(42), watched(-5), watched(79, 12)],
    LESSON,
  );
  assert.equal(p.watchedPercent, 100);
  assert.equal(p.unlocked, true);
  assert.equal(p.canComplete, false, "watching alone never permits completion");
});

test("explicit readiness unlocks the battle without watching", () => {
  const p = anahrLessonProgress(
    [
      ev(
        {
          track: "anahr",
          type: "activity",
          itemId: LESSON,
          payload: { battleReady: true },
        },
        TIME(11),
      ),
    ],
    LESSON,
  );
  assert.equal(p.battleReady, true);
  assert.equal(p.unlocked, true);
});

test("readiness flag on another event type does not unlock", () => {
  const p = anahrLessonProgress(
    [
      ev(
        {
          track: "anahr",
          type: "activity",
          itemId: LESSON,
          payload: { battleReady: "true" },
        },
        TIME(11),
      ),
    ],
    LESSON,
  );
  assert.equal(p.battleReady, false);
  assert.equal(p.unlocked, false);
});

test("events from other lessons and tracks are ignored", () => {
  const p = anahrLessonProgress(
    [
      watched(95),
      ev(
        {
          track: "anahr",
          type: "video_progress",
          itemId: "numbers-02",
          payload: { percent: 100 },
        },
        TIME(11),
      ),
      ev(
        {
          track: "english",
          type: "quiz_attempt",
          itemId: LESSON,
          payload: { score: 5, total: 5, battle: true, battleScore: 100 },
        },
        TIME(11),
      ),
    ],
    LESSON,
  );
  assert.equal(p.watchedPercent, 95);
  assert.equal(p.battleAttempts, 0);
});

test("battle attempts use the final percentage, track best and last, and unlock", () => {
  const p = anahrLessonProgress(
    [battle(3, 5, 11), battle(5, 5, 12)],
    LESSON,
  );
  assert.equal(p.battleAttempts, 2);
  assert.equal(p.lastScore, 100);
  assert.equal(p.bestScore, 100);
  assert.equal(p.unlocked, true);
  assert.equal(p.canComplete, true);
  assert.equal(p.offerSkip, true);
});

test("fallback computes the percentage when battleScore is absent", () => {
  const p = anahrLessonProgress(
    [
      ev(
        {
          track: "anahr",
          type: "quiz_attempt",
          itemId: LESSON,
          payload: { score: 4, total: 5, battle: true },
        },
        TIME(11),
      ),
    ],
    LESSON,
  );
  assert.equal(p.bestScore, 80);
  assert.equal(p.canComplete, true);
});

test("non-battle quiz attempts never count toward @anaHr completion", () => {
  const p = anahrLessonProgress(
    [
      ev(
        {
          track: "anahr",
          type: "quiz_attempt",
          itemId: LESSON,
          payload: { score: 5, total: 5 },
        },
        TIME(11),
      ),
    ],
    LESSON,
  );
  assert.equal(p.battleAttempts, 0);
  assert.equal(p.canComplete, false);
});

test("offerSkip appears from the second attempt even with a low score", () => {
  const one = anahrLessonProgress([battle(2, 5, 11)], LESSON);
  assert.equal(one.offerSkip, false);
  const two = anahrLessonProgress([battle(2, 5, 11), battle(1, 5, 12)], LESSON);
  assert.equal(two.offerSkip, true);
  assert.equal(two.bestScore, 40);
});

test("@anaHr completions derive into their own derived-progress set", () => {
  const events = [
    ev(
      { track: "anahr", type: "lesson_completed", itemId: LESSON, topic: "numbers" },
      TIME(11),
    ),
  ];
  const d = deriveProgress(events);
  assert.ok(d.doneAnahrVideoIds.includes(LESSON));
  assert.equal(d.totalCompletions, 1);
  assert.equal(d.map[`anahr-${LESSON}`], true);
});
