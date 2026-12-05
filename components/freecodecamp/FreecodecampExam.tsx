"use client";

/**
 * Course / final exam for the freeCodeCamp engineering track.
 *
 * Questions are original ETM writing, graded locally, and every attempt is
 * recorded as a `quiz_attempt` event under the `freecodecamp` track. The best
 * previous score is derived from the event log, so it survives reloads and
 * syncs with the rest of the learner's progress.
 */

import { useMemo, useState } from "react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import type { FreecodecampExam } from "@/lib/freecodecamp";
import { AlertCircle, Check, CheckCircle2, RotateCcw, X } from "lucide-react";

const PASS_PERCENT = 70;

const COPY = {
  ar: {
    question: (n: string, total: string) => `السؤال ${n} من ${total}`,
    submit: "صحّح الاختبار",
    retry: "أعد المحاولة",
    correct: "إجابة صحيحة",
    wrong: "إجابة خاطئة",
    score: (ok: string, total: string, pct: string) =>
      `${ok} من ${total} صحيحة · ${pct}%`,
    passed: "اجتزت الاختبار — أحسنت!",
    failed: "لم تجتز الاختبار بعد — راجع الشرح وأعد المحاولة.",
    passMark: "النجاح من 70%.",
    best: (pct: string) => `أفضل نتيجة سابقة: ${pct}%`,
    unanswered: "أجب على كل الأسئلة أولًا.",
    explanation: "الشرح",
    notReviewed: "الأسئلة أصلية من ETM ولم تُراجع بعد مقابل الفيديوهات.",
  },
  en: {
    question: (n: string, total: string) => `Question ${n} of ${total}`,
    submit: "Grade the exam",
    retry: "Try again",
    correct: "Correct answer",
    wrong: "Wrong answer",
    score: (ok: string, total: string, pct: string) => `${ok} of ${total} correct · ${pct}%`,
    passed: "You passed the exam — well done!",
    failed: "Not passed yet — read the explanations and try again.",
    passMark: "The pass mark is 70%.",
    best: (pct: string) => `Best previous score: ${pct}%`,
    unanswered: "Answer every question first.",
    explanation: "Explanation",
    notReviewed: "These questions are original ETM writing and have not yet been checked against the videos.",
  },
} as const;

export default function FreecodecampExam({ exam }: { exam: FreecodecampExam }) {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const { file, track } = useProgressStore();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const best = useMemo(() => {
    let max = 0;
    for (const e of file.events) {
      if (e.track !== "freecodecamp" || e.type !== "quiz_attempt" || e.itemId !== exam.id) continue;
      const total = Number(e.payload?.total ?? 0);
      const score = Number(e.payload?.score ?? 0);
      if (total > 0) max = Math.max(max, Math.round((score / total) * 100));
    }
    return max;
  }, [file.events, exam.id]);

  const score = useMemo(() => {
    const correct = exam.questions.filter((q) => answers[q.id] === q.answer).length;
    const total = exam.questions.length;
    return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 };
  }, [answers, exam.questions]);

  function submit() {
    if (Object.keys(answers).length < exam.questions.length) {
      setError(c.unanswered);
      return;
    }
    setError(null);
    setSubmitted(true);
    const perQuestion = exam.questions.map((q) => answers[q.id] === q.answer);
    track("freecodecamp", "quiz_attempt", {
      itemId: exam.id,
      topic: exam.courseId ?? "final",
      payload: { score: score.correct, total: score.total, perQuestion },
    });
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold text-slate-400">
          {c.question(formatNumber(exam.questions.length), formatNumber(exam.questions.length))} ·{" "}
          {c.passMark}
        </p>
        {best > 0 && (
          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
            {c.best(formatNumber(best))}
          </span>
        )}
      </div>

      <p className="mb-5 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-[11px] leading-6 text-amber-100/90">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        {c.notReviewed}
      </p>

      <ol className="space-y-5">
        {exam.questions.map((q, index) => {
          const chosen = answers[q.id];
          const result = submitted ? chosen === q.answer : null;
          return (
            <li key={q.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 font-mono text-xs font-black text-emerald-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p dir={isAr ? "rtl" : "ltr"} className="text-sm font-bold leading-7 text-white">
                  {isAr ? q.prompt : q.promptEn}
                </p>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {(isAr ? q.options : q.optionsEn).map((option, i) => {
                  const active = chosen === i;
                  const state = submitted
                    ? i === q.answer
                      ? "correct"
                      : active
                        ? "wrong"
                        : "idle"
                    : active
                      ? "active"
                      : "idle";
                  return (
                    <button
                      key={`${q.id}-${i}`}
                      type="button"
                      data-testid={`fcc-exam-choice-${q.id}-${i}`}
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                      className={`rounded-lg border px-3 py-2.5 text-start text-sm font-semibold transition-colors ${
                        state === "correct"
                          ? "border-emerald-400 bg-emerald-500/15 text-emerald-200"
                          : state === "wrong"
                            ? "border-rose-400 bg-rose-500/15 text-rose-200"
                            : state === "active"
                              ? "border-emerald-400 bg-emerald-500/15 text-emerald-200"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-400/40"
                      }`}
                    >
                      <span dir="auto">{option}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p
                  className={`mt-3 flex items-start gap-2 text-xs leading-6 font-bold ${
                    result ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {result ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>
                    {result ? c.correct : c.wrong} — {c.explanation}:{" "}
                    <span className="font-semibold text-slate-300">
                      {isAr ? q.explanation : q.explanationEn}
                    </span>
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        {!submitted ? (
          <button
            type="button"
            data-testid="fcc-exam-submit"
            onClick={submit}
            className="rounded-xl bg-gradient-to-l from-emerald-400 to-teal-500 px-5 py-2.5 text-sm font-black text-ink-950 hover:opacity-90"
          >
            {c.submit}
          </button>
        ) : (
          <>
            <span
              data-testid="fcc-exam-score"
              className={`inline-flex items-center gap-2 text-sm font-black ${
                score.pct >= PASS_PERCENT ? "text-emerald-300" : "text-amber-300"
              }`}
            >
              <CheckCircle2 className="h-5 w-5" />
              {c.score(
                formatNumber(score.correct),
                formatNumber(score.total),
                formatNumber(score.pct),
              )}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {score.pct >= PASS_PERCENT ? c.passed : c.failed}
            </span>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
                setError(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {c.retry}
            </button>
          </>
        )}
        {error && <p className="w-full text-xs font-bold text-rose-300">{error}</p>}
      </div>
    </div>
  );
}
