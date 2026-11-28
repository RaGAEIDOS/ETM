"use client";

/**
 * Lesson completion for @anaHr.
 *
 * Soft gate: the learner can only finish the lesson after at least one battle
 * attempt (any score). Auto-completion fires when ≥80% is watched and an
 * attempt exists. After two low-scoring attempts the learner is warned that
 * they may finish anyway — but a better attempt is recommended.
 */

import { useEffect, useMemo, useRef } from "react";
import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { anahrLessonProgress } from "@/lib/anahr-progress";
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Hand,
  MonitorPlay,
  Swords,
} from "lucide-react";

const COPY = {
  ar: {
    title: "إنهاء الدرس",
    watched: "مشاهدة الفيديو",
    battle: "معركة الدرس",
    watchedOf: (pct: string) => `${pct}٪ من الفيديو`,
    battleAttempts: (n: string) => `${n} محاولة`,
    battleNone: "لا محاولة بعد — أكمل معركة واحدة على الأقل",
    battleBest: (pct: string) => `أفضل نتيجة ${pct}٪`,
    markDone: "أنهيت هذا الدرس",
    undoDone: "إلغاء إنهاء الدرس",
    completed: "أكملته — أحسنت!",
    gateHint: "أكمل معركة الدرس أولًا لتفعيل زر الإنهاء",
    manualHint: "يمكنك تأكيد الإنهاء بعد محاولة المعركة الأولى",
    skipWarning:
      "أنهيت محاولتين دون الوصول إلى ٧٠٪. يمكنك إنهاء الدرس الآن مع مراجعة نقاط الضعف لاحقًا.",
  },
  en: {
    title: "Finish the lesson",
    watched: "Watched the video",
    battle: "Lesson battle",
    watchedOf: (pct: string) => `${pct}% of the video`,
    battleAttempts: (n: string) => `${n} attempt${n === "1" ? "" : "s"}`,
    battleNone: "No attempt yet — finish at least one battle",
    battleBest: (pct: string) => `Best score ${pct}%`,
    markDone: "I finished this lesson",
    undoDone: "Mark as not finished",
    completed: "Completed — well done!",
    gateHint: "Finish the lesson battle first to enable completion",
    manualHint: "You can confirm completion after your first battle attempt",
    skipWarning:
      "You finished two attempts without reaching 70%. You may finish the lesson now, then revisit the weak skills later.",
  },
} as const;

export default function AnahrCompletionBar({
  lessonId,
  playlistId,
}: {
  lessonId: string;
  playlistId: string;
}) {
  const c = useCopy(COPY);
  const { ready, file, isDone, toggle } = useProgressStore();
  const autoAppliedRef = useRef(false);

  const progress = useMemo(
    () => anahrLessonProgress(file.events, lessonId),
    [file.events, lessonId],
  );

  const done = ready && isDone("anahr", lessonId);
  const watchedOk = progress.watchedPercent >= 80;
  const battleOk = progress.battleAttempts > 0;
  const lowScore = progress.bestScore !== null && progress.bestScore < 70;
  const showSkipWarning = progress.battleAttempts >= 2 && lowScore;
  const autoComplete = watchedOk && battleOk;

  useEffect(() => {
    if (autoComplete && !autoAppliedRef.current && ready && !isDone("anahr", lessonId)) {
      autoAppliedRef.current = true;
      toggle("anahr", lessonId, playlistId);
    }
    if (!autoComplete) autoAppliedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoComplete, ready, lessonId, playlistId]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-2.5">
          <p className="text-xs font-black uppercase tracking-widest text-cyan-400">{c.title}</p>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            {watchedOk ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <MonitorPlay className="h-4 w-4 shrink-0 text-slate-500" />
            )}
            <span className="text-slate-300">{c.watched}</span>
            <span
              dir="ltr"
              className={`font-mono text-xs ${watchedOk ? "text-emerald-300" : "text-slate-500"}`}
            >
              {formatNumber(progress.watchedPercent)}% / 80%
            </span>
            <span className="hidden text-[11px] text-slate-600 sm:inline">
              ({c.watchedOf(formatNumber(progress.watchedPercent))})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            {battleOk ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Swords className="h-4 w-4 shrink-0 text-slate-500" />
            )}
            <span className="text-slate-300">{c.battle}</span>
            <span
              className={`text-xs font-bold ${battleOk ? "text-emerald-300" : "text-slate-500"}`}
            >
              {battleOk
                ? c.battleAttempts(formatNumber(progress.battleAttempts))
                : c.battleNone}
            </span>
            {progress.bestScore !== null && (
              <span className="hidden text-[11px] text-slate-600 sm:inline">
                ({c.battleBest(formatNumber(progress.bestScore))})
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          {done ? (
            <>
              <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-black text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                {c.completed}
              </span>
              <button
                type="button"
                onClick={() => toggle("anahr", lessonId, playlistId)}
                className="text-[11px] text-slate-500 hover:text-slate-300"
              >
                {c.undoDone}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={!battleOk}
                onClick={() => toggle("anahr", lessonId, playlistId)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                  battleOk
                    ? "border-white/15 bg-white/5 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-300"
                    : "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600"
                }`}
              >
                {battleOk ? <Hand className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                {c.markDone}
              </button>
              <span className="text-[11px] text-slate-600">
                {battleOk ? c.manualHint : c.gateHint}
              </span>
            </>
          )}
        </div>
      </div>

      {ready && showSkipWarning && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-4 py-3 text-xs leading-6 text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          {c.skipWarning}
        </p>
      )}
    </div>
  );
}
