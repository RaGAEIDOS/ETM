"use client";

/**
 * @anaHr Battle Mode (math pilot).
 *
 * One run = 5–7 generated problems, 90 seconds each, 3 hearts. A wrong answer
 * or a timeout costs one heart and skips the problem. The run emits exactly one
 * `quiz_attempt` with `payload.battle = true`; score is (correct/total)×100
 * plus a speed bonus, capped at 100. Everything is generated locally.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import {
  checkBattleAnswer,
  generateMathBattle,
  scoreBattle,
  type AnahrBattleFocus,
  type BattleAnswerRecord,
  type BattleProblem,
  type BattleResult,
} from "@/lib/anahr-battle";
import MaryamAvatar from "@/components/MaryamAvatar";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Heart,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";

const SECONDS_PER_PROBLEM = 90;
const MAX_HEARTS = 3;

const COPY = {
  ar: {
    introTitle: "معركة الرياضيات",
    introLead:
      "أسئلة قصيرة تقيس فهمك للدرس: ترتيب العمليات، التحويلات، المنطق، واكتشاف الأخطاء.",
    rules: [
      "٥–٧ أسئلة عشوائية من الدرس",
      "٩٠ ثانية لكل سؤال",
      "٣ قلوب — الخطأ أو انتهاء الوقت يكلّفك قلبًا",
      "نقطة السرعة تُضاف عندما تجيب بسرعة وبشكل صحيح",
    ],
    start: "ابدأ المعركة",
    best: "أفضل نتيجة سابقة",
    attempts: "محاولاتك",
    none: "لا محاولة بعد",
    question: (i: string, total: string) => `السؤال ${i} من ${total}`,
    seconds: "ثانية",
    trueLabel: "صحيح",
    falseLabel: "خطأ",
    submit: "تحقق",
    placeholder: "اكتب إجابتك…",
    correct: "إجابة صحيحة!",
    wrong: "إجابة خاطئة — فقدت قلبًا",
    timeout: "انتهى الوقت — فقدت قلبًا",
    correctAnswer: "الإجابة الصحيحة",
    explanation: "التفسير",
    next: "السؤال التالي",
    showResult: "عرض النتيجة",
    finish: "إنهاء المعركة",
    quit: "انسحاب",
    quitConfirm: "هل تريد الخروج من المعركة؟ لن تُحتسب محاولة.",
    scoreTitle: "بطاقة النتيجة",
    scoreOf: (correct: string, total: string) => `${correct} من ${total} صحيحة`,
    base: "النتيجة الأساسية",
    speed: "مكافأة السرعة",
    final: "النتيجة النهائية",
    heartsLost: "قلوب مفقودة",
    timedOut: "أسئلة انتهى وقتها",
    weak: "نقاط تحتاج مراجعة (أقل من ٧٠٪)",
    strong: "مهاراتك في هذه المعركة",
    win: "أداء رائع! مريم فخورة بك.",
    loss: "لا بأس — راجع الشرح وأعد المحاولة، مريم معك.",
    retry: "معركة جديدة",
    backLesson: "العودة إلى الدرس",
    nextLesson: "الدرس التالي",
    quick: "معركة سريعة",
    quickNote: "خليط من مهارات كل الدروس المتاحة.",
    skill: "المهارة",
    noAnswer: "لم تجب",
    heartsAria: (n: string) => `${n} قلوب متبقية`,
  },
  en: {
    introTitle: "Math Battle",
    introLead:
      "Short questions that test the lesson: order of operations, conversions, logic and error spotting.",
    rules: [
      "5–7 randomised problems from the lesson",
      "90 seconds per problem",
      "3 hearts — a wrong answer or a timeout costs one",
      "Speed bonus when you answer correctly and quickly",
    ],
    start: "Start the battle",
    best: "Best previous score",
    attempts: "Your attempts",
    none: "No attempt yet",
    question: (i: string, total: string) => `Question ${i} of ${total}`,
    seconds: "sec",
    trueLabel: "True",
    falseLabel: "False",
    submit: "Check",
    placeholder: "Type your answer…",
    correct: "Correct!",
    wrong: "Wrong answer — you lost a heart",
    timeout: "Time is up — you lost a heart",
    correctAnswer: "Correct answer",
    explanation: "Explanation",
    next: "Next question",
    showResult: "Show result",
    finish: "Finish battle",
    quit: "Quit",
    quitConfirm: "Leave the battle? No attempt will be recorded.",
    scoreTitle: "Score card",
    scoreOf: (correct: string, total: string) => `${correct} of ${total} correct`,
    base: "Base score",
    speed: "Speed bonus",
    final: "Final score",
    heartsLost: "Hearts lost",
    timedOut: "Timed out",
    weak: "Needs review (below 70%)",
    strong: "Your skills this run",
    win: "Great run — Maryam is proud of you.",
    loss: "It's okay — review the explanations and try again. Maryam is with you.",
    retry: "New battle",
    backLesson: "Back to the lesson",
    nextLesson: "Next lesson",
    quick: "Quick battle",
    quickNote: "A mix of skills from every available lesson.",
    skill: "Skill",
    noAnswer: "Not answered",
    heartsAria: (n: string) => `${n} hearts left`,
  },
} as const;

function seedFromLocation(): number {
  if (typeof window === "undefined") return 1;
  const raw = Number(new URLSearchParams(window.location.search).get("seed"));
  return Number.isFinite(raw) && raw > 0 ? Math.trunc(raw) : (Date.now() % 2147483647);
}

export default function AnahrBattle({
  lessonId,
  playlistId,
  title,
  focus,
  backHref,
  nextHref,
  quick = false,
}: {
  lessonId: string;
  playlistId: string;
  title: string;
  focus: AnahrBattleFocus;
  backHref: string;
  nextHref?: string;
  quick?: boolean;
}) {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const { file, track } = useProgressStore();

  const [phase, setPhase] = useState<"intro" | "playing" | "done">("intro");
  const [problems, setProblems] = useState<BattleProblem[]>([]);
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [records, setRecords] = useState<BattleAnswerRecord[]>([]);
  const [heartsLost, setHeartsLost] = useState(0);
  const [timedOut, setTimedOut] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SECONDS_PER_PROBLEM);
  const [chosen, setChosen] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; timedOut: boolean } | null>(null);
  const [result, setResult] = useState<BattleResult | null>(null);
  const [runSeed, setRunSeed] = useState(0);

  const progress = useMemo(() => {
    let attempts = 0;
    let best: number | null = null;
    let watched = 0;
    for (const event of file.events) {
      if (event.track !== "anahr" || event.itemId !== lessonId) continue;
      if (event.type === "video_progress") {
        watched = Math.max(watched, Number(event.payload?.percent ?? 0));
      } else if (event.type === "quiz_attempt" && event.payload?.battle === true) {
        const total = Number(event.payload?.total ?? 0);
        if (total <= 0) continue;
        attempts += 1;
        const score = Number(event.payload?.battleScore ?? -1);
        const pct =
          Number.isFinite(score) && score >= 0
            ? score
            : Math.round((Number(event.payload?.score ?? 0) / total) * 100);
        best = best === null ? pct : Math.max(best, pct);
      }
    }
    return { attempts, best, watched: Math.min(100, Math.round(watched)) };
  }, [file.events, lessonId]);

  const current = problems[index];

  const finish = useCallback(
    (finalRecords: BattleAnswerRecord[], finalHeartsLost: number, finalTimedOut: number) => {
      const scored = scoreBattle(
        finalRecords,
        problems.length,
        finalHeartsLost,
        finalTimedOut,
        problems,
      );
      setResult(scored);
      setPhase("done");
      const attempts = file.events.filter(
        (event) =>
          event.track === "anahr" &&
          event.type === "quiz_attempt" &&
          event.itemId === lessonId &&
          event.payload?.battle === true,
      ).length;
      track("anahr", "quiz_attempt", {
        itemId: lessonId,
        topic: playlistId,
        payload: {
          score: scored.correct,
          total: scored.total,
          percent: scored.score,
          battleScore: scored.score,
          baseScore: scored.baseScore,
          speedBonus: scored.speedBonus,
          heartsLost: scored.heartsLost,
          timedOut: scored.timedOut,
          perQuestion: scored.perQuestion,
          battle: true,
          quick,
          attempt: attempts + 1,
        },
      });
    },
    [file.events, lessonId, playlistId, problems, quick, track],
  );

  const resolveAnswer = useCallback(
    (raw: unknown, isTimeout: boolean) => {
      if (!current || feedback) return;
      const correct = !isTimeout && checkBattleAnswer(current, raw);
      const record: BattleAnswerRecord = {
        problemId: current.id,
        correct,
        secondsLeft: isTimeout ? 0 : secondsLeft,
        skill: current.skill,
      };
      setRecords((previous) => [...previous, record]);
      if (!correct) {
        setHearts((h) => Math.max(0, h - 1));
        setHeartsLost((n) => n + 1);
      }
      if (isTimeout) setTimedOut((n) => n + 1);
      if (typeof raw === "number") setChosen(raw);
      setFeedback({ correct, timedOut: isTimeout });
    },
    [current, feedback, secondsLeft],
  );

  useEffect(() => {
    if (phase !== "playing" || feedback) return;
    if (secondsLeft <= 0) {
      resolveAnswer("", true);
      return;
    }
    const timer = window.setTimeout(
      () => setSecondsLeft((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [phase, feedback, secondsLeft, resolveAnswer]);

  const start = (offset = 0) => {
    const seed = seedFromLocation() + offset + runSeed;
    const generated = generateMathBattle({ seed, focus });
    setProblems(generated);
    setIndex(0);
    setHearts(MAX_HEARTS);
    setRecords([]);
    setHeartsLost(0);
    setTimedOut(0);
    setSecondsLeft(SECONDS_PER_PROBLEM);
    setChosen(null);
    setInput("");
    setFeedback(null);
    setResult(null);
    setPhase("playing");
  };

  const goNext = () => {
    if (!feedback) return;
    if (hearts <= 0 || index + 1 >= problems.length) {
      finish(records, heartsLost, timedOut);
      return;
    }
    setIndex((value) => value + 1);
    setFeedback(null);
    setChosen(null);
    setInput("");
    setSecondsLeft(SECONDS_PER_PROBLEM);
  };

  const retry = () => {
    setRunSeed((value) => value + 1);
    setPhase("intro");
  };

  const quit = () => {
    if (typeof window !== "undefined" && !window.confirm(c.quitConfirm)) return;
    setPhase("intro");
  };

  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.07] via-transparent to-violet-500/[0.07] p-6 sm:p-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <MaryamAvatar size={84} mood="default" />
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">
              {quick ? c.quick : "Battle Mode"}
            </p>
            <h1 className="mt-2 text-3xl font-black text-white">{c.introTitle}</h1>
            <p className="mt-1 text-sm font-semibold text-slate-300" dir="auto">
              {title}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
              {c.introLead}
            </p>
            {quick && <p className="mt-1 text-xs text-slate-500">{c.quickNote}</p>}
          </div>

          <ul className="mx-auto grid w-full max-w-xl gap-2 text-start text-sm text-slate-300 sm:grid-cols-2">
            {c.rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span className="leading-6">{rule}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {c.attempts}: <b className="text-white">{formatNumber(progress.attempts)}</b>
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {c.best}:{" "}
              <b className="text-white">
                {progress.best === null ? c.none : `${formatNumber(progress.best)}%`}
              </b>
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-testid="battle-start"
              onClick={() => start()}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-cyan-400 to-violet-500 px-8 py-3.5 text-base font-black text-ink-950 shadow-lg shadow-cyan-500/20 hover:opacity-90"
            >
              <Zap className="h-5 w-5" />
              {c.start}
            </button>
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 hover:text-white"
            >
              {c.backLesson}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "done" && result) {
    const won = result.score >= 70;
    return (
      <div data-testid="battle-score" className="space-y-5">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] via-transparent to-violet-500/[0.08] p-6 text-center sm:p-10">
          <MaryamAvatar size={96} mood={won ? "win" : "loss"} className="mx-auto" />
          <p className="mt-3 text-xs font-black uppercase tracking-[0.2em] text-cyan-400">
            {c.scoreTitle}
          </p>
          <p className="mt-2 text-6xl font-black text-white" data-testid="battle-final-score">
            {formatNumber(result.score)}
            <span className="text-2xl text-slate-400">%</span>
          </p>
          <p className="mt-1 text-sm text-slate-400">
            {c.scoreOf(formatNumber(result.correct), formatNumber(result.total))}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-300">
            {won ? c.win : c.loss}
          </p>

          <div className="mx-auto mt-5 grid max-w-lg grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3">
              <div className="text-[10px] uppercase tracking-widest text-slate-500">{c.base}</div>
              <div className="mt-1 text-xl font-black text-white">
                {formatNumber(result.baseScore)}
              </div>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] px-2 py-3">
              <div className="text-[10px] uppercase tracking-widest text-cyan-400">{c.speed}</div>
              <div className="mt-1 text-xl font-black text-cyan-300">
                +{formatNumber(result.speedBonus)}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3">
              <div className="text-[10px] uppercase tracking-widest text-slate-500">
                {c.heartsLost}
              </div>
              <div className="mt-1 text-xl font-black text-rose-300">
                {formatNumber(result.heartsLost)}
              </div>
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-500">
            {c.timedOut}: <b className="text-slate-300">{formatNumber(result.timedOut)}</b>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-testid="battle-retry"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              {c.retry}
            </button>
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 hover:text-white"
            >
              {c.backLesson}
            </Link>
            {nextHref && (
              <Link
                href={nextHref}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-3 text-sm font-black text-ink-950 hover:opacity-90"
              >
                {c.nextLesson}
                <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
              </Link>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="flex items-center gap-2 font-bold text-white">
            <Trophy className="h-5 w-5 text-amber-400" />
            {result.weakSkills.length > 0 ? c.weak : c.strong}
          </h2>
          <ul className="mt-4 space-y-3">
            {result.skills.map((item) => {
              const weak = item.accuracy < 70;
              return (
                <li key={item.skill.en}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-slate-300">
                      {isAr ? item.skill.ar : item.skill.en}
                    </span>
                    <span className={weak ? "font-bold text-rose-300" : "font-bold text-cyan-300"}>
                      {formatNumber(item.accuracy)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${
                        weak
                          ? "bg-gradient-to-l from-rose-400 to-pink-500"
                          : "bg-gradient-to-l from-cyan-400 to-emerald-500"
                      }`}
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  if (!current) {
    return null;
  }

  const timerPct = Math.max(0, Math.min(100, (secondsLeft / SECONDS_PER_PROBLEM) * 100));
  const lowTime = secondsLeft <= 15;
  const correctIndex = current.kind === "mcq" ? Number(current.answer) : -1;

  return (
    <div data-testid="battle-playing" className="space-y-5">
      {/* HUD */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-widest text-cyan-400">
            {c.question(formatNumber(index + 1), formatNumber(problems.length))}
          </span>
          <div className="flex items-center gap-3">
            <span
              data-testid="battle-hearts"
              aria-label={c.heartsAria(formatNumber(hearts))}
              className="flex items-center gap-1"
            >
              {Array.from({ length: MAX_HEARTS }, (_, i) => (
                <Heart
                  key={i}
                  className={`h-5 w-5 ${
                    i < hearts ? "fill-rose-400 text-rose-400" : "text-slate-700"
                  }`}
                />
              ))}
            </span>
            <span
              data-testid="battle-timer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-sm font-bold ${
                lowTime
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
                  : "border-white/10 bg-white/5 text-slate-200"
              }`}
            >
              <Clock3 className="h-4 w-4" />
              {formatNumber(secondsLeft)}
              <span className="text-[10px] font-semibold text-slate-400">{c.seconds}</span>
            </span>
            <button
              type="button"
              onClick={quit}
              className="text-xs font-bold text-slate-500 hover:text-rose-300"
            >
              {c.quit}
            </button>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full transition-all duration-1000 ${
              lowTime
                ? "bg-gradient-to-l from-rose-400 to-pink-500"
                : "bg-gradient-to-l from-cyan-400 to-emerald-500"
            }`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>

      {/* Problem */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        <p
          className="text-lg font-bold leading-8 text-white"
          dir={isAr ? "rtl" : "ltr"}
          data-testid="battle-prompt"
        >
          {isAr ? current.prompt : current.promptEn}
        </p>
        {current.expression && (
          <div
            dir="ltr"
            className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] px-4 py-5 text-center font-mono text-2xl font-black tracking-wide text-cyan-200 sm:text-3xl"
          >
            {current.expression}
          </div>
        )}

        {current.kind === "mcq" ? (
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {(isAr ? current.choices : current.choicesEn)?.map((choice, i) => {
              let cls =
                "border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-400/40 hover:bg-white/[0.06]";
              if (feedback) {
                if (i === correctIndex) {
                  cls = "border-emerald-500/50 bg-emerald-500/10 text-emerald-200";
                } else if (i === chosen) {
                  cls = "border-rose-500/50 bg-rose-500/10 text-rose-200";
                } else {
                  cls = "border-white/5 bg-white/[0.01] text-slate-500";
                }
              }
              return (
                <button
                  key={`${choice}-${i}`}
                  type="button"
                  data-testid="battle-choice"
                  disabled={feedback !== null}
                  onClick={() => resolveAnswer(i, false)}
                  className={`rounded-xl border px-4 py-3.5 text-start text-sm font-bold transition-colors ${cls}`}
                >
                  <span dir="auto">{choice}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <form
            className="mt-5 flex flex-wrap gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!feedback && input.trim()) resolveAnswer(input, false);
            }}
          >
            <input
              type="text"
              data-testid="battle-answer-input"
              value={input}
              disabled={feedback !== null}
              onChange={(event) => setInput(event.target.value)}
              placeholder={c.placeholder}
              dir="auto"
              inputMode={current.kind === "numeric" ? "decimal" : "text"}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="min-w-[12rem] flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base font-bold text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
            />
            {!feedback && (
              <button
                type="submit"
                data-testid="battle-submit"
                className="rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-black text-ink-950 hover:bg-cyan-300"
              >
                {c.submit}
              </button>
            )}
          </form>
        )}

        {feedback && (
          <div
            role="status"
            aria-live="assertive"
            className={`mt-5 rounded-xl border p-4 ${
              feedback.correct
                ? "border-emerald-500/30 bg-emerald-500/[0.08]"
                : "border-rose-500/30 bg-rose-500/[0.08]"
            }`}
          >
            <p className="flex items-center gap-2 font-bold">
              {feedback.correct ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400" />
              )}
              <span className={feedback.correct ? "text-emerald-300" : "text-rose-300"}>
                {feedback.correct ? c.correct : feedback.timedOut ? c.timeout : c.wrong}
              </span>
            </p>
            {!feedback.correct && current.kind !== "mcq" && (
              <p className="mt-2 text-sm text-slate-300">
                {c.correctAnswer}:{" "}
                <b dir="auto" className="text-emerald-300">
                  {String(current.answer)}
                </b>
              </p>
            )}
            <p className="mt-2 flex items-start gap-2 text-sm leading-7 text-slate-300">
              <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-amber-300" />
              <span className="font-semibold text-slate-400">{c.explanation}:&nbsp;</span>
              <span dir={isAr ? "rtl" : "ltr"}>
                {isAr ? current.explanation : current.explanationEn}
              </span>
            </p>
            <button
              type="button"
              data-testid="battle-next"
              onClick={goNext}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-black text-ink-950 hover:opacity-90"
            >
              {hearts <= 0 || index + 1 >= problems.length ? c.showResult : c.next}
              <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
