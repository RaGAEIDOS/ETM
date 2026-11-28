"use client";

/**
 * Lesson → battle gate. The battle unlocks at ≥80% watched, or immediately
 * when the learner presses «أنا مستعد — ابدأ المعركة» (an explicit
 * `activity` event with `payload.battleReady = true`).
 */

import Link from "@/lib/i18n/navigation";
import { useMemo } from "react";
import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { anahrLessonProgress } from "@/lib/anahr-progress";
import type { AnahrBattleSpec } from "@/lib/anahr";
import { AlertTriangle, CheckCircle2, Lock, Swords, Trophy } from "lucide-react";

const COPY = {
  ar: {
    title: "معركة الدرس",
    lead: "اختبر فهمك في ٥–٧ أسئلة قصيرة. تحتاج محاولة واحدة على الأقل لإكمال الدرس.",
    watched: "نسبة المشاهدة",
    unlocked: "المعركة مفتوحة",
    locked: "المعركة مقفلة حتى تشاهد ٨٠٪ أو تؤكد استعدادك",
    ready: "أنا مستعد — ابدأ المعركة",
    start: "ابدأ المعركة",
    retry: "أعد المعركة",
    best: "أفضل نتيجة",
    attempts: "المحاولات",
    noAttempts: "لا محاولة بعد",
    skills: "المهارات المشمولة",
    skipWarning:
      "لم تصل إلى ٧٠٪ بعد محاولتين. يمكنك إنهاء الدرس من شريط الإنهاء، لكن ننصح بمحاولة أخيرة بعد مراجعة الشرح.",
  },
  en: {
    title: "Lesson battle",
    lead: "Test your understanding with 5–7 short problems. One attempt is required to finish the lesson.",
    watched: "Watched",
    unlocked: "Battle unlocked",
    locked: "Battle unlocks at 80% watched or when you confirm readiness",
    ready: "I'm ready — start the battle",
    start: "Start the battle",
    retry: "Battle again",
    best: "Best score",
    attempts: "Attempts",
    noAttempts: "No attempt yet",
    skills: "Skills covered",
    skipWarning:
      "You have not reached 70% after two attempts. You can still finish the lesson from the completion bar, but one more attempt after reviewing the explanations is recommended.",
  },
} as const;

export default function AnahrBattleGate({
  lessonId,
  playlistId,
  battle,
}: {
  lessonId: string;
  playlistId: string;
  battle: AnahrBattleSpec;
}) {
  const c = useCopy(COPY);
  const { ready, file, track } = useProgressStore();
  const progress = useMemo(
    () => anahrLessonProgress(file.events, lessonId),
    [file.events, lessonId],
  );
  const battleHref = `/anahr/${playlistId}/${lessonId}/battle`;
  const lowScore = progress.bestScore !== null && progress.bestScore < 70;
  const showSkipWarning = progress.battleAttempts >= 2 && lowScore;

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.06] to-violet-500/[0.06] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
            {progress.unlocked ? <Swords className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </span>
          <div>
            <h3 className="text-lg font-black text-white">{c.title}</h3>
            <p className="mt-1 max-w-lg text-sm leading-6 text-slate-400">{c.lead}</p>
          </div>
        </div>

        <Link
          href={battleHref}
          onClick={() => {
            if (!progress.unlocked) {
              track("anahr", "activity", {
                itemId: lessonId,
                topic: playlistId,
                payload: { battleReady: true },
              });
            }
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-3 text-sm font-black text-ink-950 hover:opacity-90"
        >
          <Swords className="h-4 w-4" />
          {progress.unlocked
            ? progress.battleAttempts > 0
              ? c.retry
              : c.start
            : c.ready}
        </Link>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-slate-500">{c.watched}</div>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-white">
            {progress.watchedPercent >= 80 ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <span className="h-4 w-4 rounded-full border border-slate-600" />
            )}
            {formatNumber(progress.watchedPercent)}%
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-slate-500">{c.attempts}</div>
          <div className="mt-1 text-sm font-bold text-white">
            {progress.battleAttempts === 0
              ? c.noAttempts
              : formatNumber(progress.battleAttempts)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-slate-500">{c.best}</div>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-white">
            <Trophy className="h-4 w-4 text-amber-400" />
            {progress.bestScore === null ? "—" : `${formatNumber(progress.bestScore)}%`}
          </div>
        </div>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-l from-cyan-400 to-emerald-500"
          style={{ width: `${Math.max(2, progress.watchedPercent)}%` }}
        />
      </div>
      <p className="mt-2 text-[11px] text-slate-500">
        {progress.unlocked ? c.unlocked : c.locked}
      </p>

      {battle.skills.length > 0 && (
        <div className="mt-4 border-t border-white/5 pt-3">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            {c.skills}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {battle.skills.map((skill) => (
              <span
                key={skill.en}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300"
              >
                {skill.ar}
              </span>
            ))}
          </div>
        </div>
      )}

      {ready && showSkipWarning && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-4 py-3 text-xs leading-6 text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          {c.skipWarning}
        </p>
      )}
    </div>
  );
}
