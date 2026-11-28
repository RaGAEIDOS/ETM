/**
 * Pure @anaHr progress helpers shared by the lesson gate, completion bar,
 * course list and unit tests. No React and no storage access.
 */

import type { ProgressEvent } from "./progress/core.ts";

export interface AnahrLessonProgress {
  watchedPercent: number;
  battleAttempts: number;
  lastScore: number | null;
  bestScore: number | null;
  battleReady: boolean;
  unlocked: boolean;
  canComplete: boolean;
  offerSkip: boolean;
}

export function anahrLessonProgress(
  events: ProgressEvent[],
  lessonId: string,
): AnahrLessonProgress {
  let watchedPercent = 0;
  let battleAttempts = 0;
  let lastScore: number | null = null;
  let bestScore: number | null = null;
  let battleReady = false;

  const ordered = [...events].sort((a, b) =>
    a.at === b.at ? a.id.localeCompare(b.id) : a.at.localeCompare(b.at),
  );

  for (const event of ordered) {
    if (event.track !== "anahr" || event.itemId !== lessonId) continue;
    if (event.type === "video_progress") {
      const percent = Number(event.payload?.percent ?? 0);
      if (Number.isFinite(percent)) {
        watchedPercent = Math.max(watchedPercent, Math.min(100, Math.round(percent)));
      }
    } else if (event.type === "activity" && event.payload?.battleReady === true) {
      battleReady = true;
    } else if (event.type === "quiz_attempt") {
      if (event.payload?.battle !== true) continue;
      const total = Number(event.payload?.total ?? 0);
      if (total <= 0) continue;
      battleAttempts += 1;
      // `payload.score` keeps the raw correct count for existing XP/dashboard
      // maths; `payload.battleScore` is the final 0–100 percentage.
      const battleScore = Number(event.payload?.battleScore ?? Number.NaN);
      const rawScore = Number(event.payload?.score ?? 0);
      const percent = Number.isFinite(battleScore)
        ? battleScore
        : Math.round((rawScore / total) * 100);
      if (Number.isFinite(percent)) {
        lastScore = Math.max(0, Math.min(100, Math.round(percent)));
        bestScore = bestScore === null ? lastScore : Math.max(bestScore, lastScore);
      }
    }
  }

  return {
    watchedPercent,
    battleAttempts,
    lastScore,
    bestScore,
    battleReady,
    unlocked: watchedPercent >= 80 || battleReady || battleAttempts > 0,
    canComplete: battleAttempts > 0,
    offerSkip: battleAttempts >= 2,
  };
}
