"use client";

/**
 * Big Data lesson panel: Summary / Key terms / Practice / Notes plus the
 * completion bar. All content and grading is local and original.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { deriveSrs, normalizeTerm } from "@/lib/english/srs";
import type { BigdataPracticeItem, BigdataVideo } from "@/lib/bigdata";
import { AlertCircle, Check, CheckCircle2, Circle, FileText, Hand, Layers, NotebookPen, RotateCcw, X } from "lucide-react";

const NOTES_KEY = "etm-bigdata-notes-v1";

const COPY = {
  ar: {
    tabs: { summary: "الملخص", terms: "مصطلحات", practice: "تدرّب", notes: "ملاحظاتي" },
    summaryTitle: "ماذا ستتعلم في هذا الفيديو",
    secondary: "ملخص الإنجليزية",
    original: "العنوان الأصلي على القناة",
    unreviewed: "هذا الملخص مستنتج من بيانات الفيديو العامة ولم يُراجع مقابل المحتوى — راجعه مع الفيديو.",
    know: "أعرفها",
    dontKnow: "لا أعرفها",
    reveal: "اضغط لإظهار المعنى",
    due: "المصطلحات المستحقة",
    practiceTitle: "تدرّب على ما قرأت",
    check: "تحقق",
    retry: "إعادة التمرين",
    correct: "إجابة صحيحة",
    wrong: "إجابة خاطئة",
    score: (ok: string, total: string) => `أجبت بشكل صحيح على ${ok} من ${total}`,
    pass: "اجتزت التمرين — أحسنت!",
    passNote: "تحتاج ٧٠٪ أو أكثر لإنهاء الدرس تلقائيًا",
    typedPlaceholder: "اكتب إجابتك…",
    notesTitle: "ملاحظاتك لهذا الدرس",
    notesHint: "تُحفظ الملاحظات على جهازك فقط.",
    finish: "إنهاء الدرس",
    undo: "إلغاء إنهاء الدرس",
    completed: "أكملته — أحسنت!",
    doneHint: "أكمل التمرين أولًا لتفعيل زر الإنهاء",
  },
  en: {
    tabs: { summary: "Summary", terms: "Key terms", practice: "Practice", notes: "My notes" },
    summaryTitle: "What you'll learn in this video",
    secondary: "Arabic summary",
    original: "Original title on the channel",
    unreviewed: "This summary is inferred from public video metadata and has not been checked against the video — review it as you watch.",
    know: "I know it",
    dontKnow: "I don't know it",
    reveal: "Tap to reveal the meaning",
    due: "Terms due",
    practiceTitle: "Practice what you learned",
    check: "Check",
    retry: "Retry practice",
    correct: "Correct answer",
    wrong: "Wrong answer",
    score: (ok: string, total: string) => `You answered ${ok} of ${total} correctly`,
    pass: "You passed the practice — well done!",
    passNote: "You need 70% or more for automatic completion",
    typedPlaceholder: "Type your answer…",
    notesTitle: "Your notes for this lesson",
    notesHint: "Notes stay on this device only.",
    finish: "Finish lesson",
    undo: "Mark as not finished",
    completed: "Completed — well done!",
    doneHint: "Finish the practice first to enable completion",
  },
} as const;

const TABS = [
  { id: "summary", icon: FileText },
  { id: "terms", icon: Layers },
  { id: "practice", icon: CheckCircle2 },
  { id: "notes", icon: NotebookPen },
] as const;
type TabId = (typeof TABS)[number]["id"];

function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/["'`]/g, "")
    .replace(/\s+/g, " ");
}

function loadNotes(videoId: string): string {
  try {
    const all = JSON.parse(window.localStorage.getItem(NOTES_KEY) ?? "{}") as Record<string, { text?: string }>;
    return all[videoId]?.text ?? "";
  } catch {
    return "";
  }
}

function saveNotes(videoId: string, text: string): void {
  try {
    const all = JSON.parse(window.localStorage.getItem(NOTES_KEY) ?? "{}") as Record<string, { text: string; updatedAt: string }>;
    all[videoId] = { text, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(all));
  } catch {}
}

export default function BigdataLessonPanel({ video }: { video: BigdataVideo }) {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const { ready, file, isDone, toggle, track } = useProgressStore();
  const [tab, setTab] = useState<TabId>("summary");
  const [revealed, setRevealed] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string | number>>({});
  const [results, setResults] = useState<boolean[] | null>(null);
  const [notes, setNotes] = useState("");
  const notesLoaded = useRef(false);

  const srs = useMemo(() => deriveSrs(file.events, undefined, "bigdata"), [file.events]);
  const progress = useMemo(() => {
    let watched = 0;
    let practice: number | null = null;
    for (const e of file.events) {
      if (e.track !== "bigdata" || e.itemId !== video.id) continue;
      if (e.type === "video_progress") {
        watched = Math.max(watched, Math.min(100, Number(e.payload?.percent ?? 0)));
      } else if (e.type === "quiz_attempt") {
        const total = Number(e.payload?.total ?? 0);
        if (total > 0) practice = (Number(e.payload?.score ?? 0) / total) * 100;
      }
    }
    return { watched: Math.round(watched), practice: practice === null ? null : Math.round(practice) };
  }, [file.events, video.id]);

  const done = ready && isDone("bigdata", video.id);
  const passed = progress.practice !== null && progress.practice >= 70;
  const canFinish = passed;

  useEffect(() => {
    if (notesLoaded.current) return;
    notesLoaded.current = true;
    setNotes(loadNotes(video.id));
  }, [video.id]);

  useEffect(() => {
    if (ready && !done && progress.watched >= 80 && passed) {
      toggle("bigdata", video.id, video.playlistId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, done, progress.watched, passed, video.id]);

  function answer(item: BigdataPracticeItem, index: number, value: string | number) {
    setAnswers((prev) => ({ ...prev, [index]: value }));
  }

  function checkPractice() {
    const correctness = video.practice.map((item, index) => {
      const chosen = answers[index];
      if (item.type === "mcq") return Number(chosen) === item.answer;
      return normalize(String(chosen ?? "")) === normalize(item.answer) || item.accept.some((a) => normalize(a) === normalize(String(chosen ?? "")));
    });
    setResults(correctness);
    const correct = correctness.filter(Boolean).length;
    track("bigdata", "quiz_attempt", {
      itemId: video.id,
      topic: video.playlistId,
      payload: { score: correct, total: video.practice.length, perQuestion: correctness },
    });
  }

  return (
    <div className="mt-6">
      <div role="tablist" aria-label={c.tabs.summary} className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${tab === id ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300" : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"}`}
          >
            <Icon className="h-4 w-4" />
            {c.tabs[id]}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        {tab === "summary" && (
          <div role="tabpanel">
            <h3 className="text-lg font-bold text-white">{c.summaryTitle}</h3>
            <p dir={isAr ? "rtl" : "ltr"} className="mt-3 leading-8 text-slate-300">
              {isAr ? video.summary : video.summaryEn}
            </p>
            <div className="mt-4 border-t border-white/5 pt-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{c.secondary}</p>
              <p dir={isAr ? "ltr" : "rtl"} className="mt-2 text-sm leading-7 text-slate-400">
                {isAr ? video.summaryEn : video.summary}
              </p>
            </div>
            <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">{c.original}</p>
            <p dir="auto" className="mt-1 text-sm font-semibold text-slate-300">{video.originalTitle}</p>
            {!video.reviewed && (
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-4 py-3 text-xs leading-6 text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {c.unreviewed}
              </p>
            )}
          </div>
        )}

        {tab === "terms" && (
          <div role="tabpanel">
            <p className="mb-4 text-xs font-bold text-cyan-300">
              {c.due}: {formatNumber(srs.due.filter((t) => video.terms.some((term) => normalizeTerm(term.term) === t.term)).length)}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {video.terms.map((term) => {
                const open = revealed === term.term;
                const state = srs.terms.find((t) => t.term === normalizeTerm(term.term));
                return (
                  <div key={term.term} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <button type="button" onClick={() => setRevealed(open ? null : term.term)} className="w-full text-start" dir="ltr">
                      <p className="text-lg font-black text-white">{term.term}</p>
                      <p className="mt-1 text-[11px] text-cyan-400">{open ? term.ar : c.reveal}</p>
                    </button>
                    {open && (
                      <>
                        <p dir="rtl" className="mt-3 text-sm leading-7 text-slate-300">{term.example.ar}</p>
                        <p dir="ltr" className="mt-1 text-xs leading-6 text-slate-500">{term.example.en}</p>
                        {state && <p className="mt-2 text-[10px] text-slate-500">Box {formatNumber(state.box)}</p>}
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button type="button" onClick={() => track("bigdata", "term_review", { itemId: video.id, topic: video.playlistId, payload: { term: term.term, known: false } })} className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 py-2 text-xs font-bold text-rose-300">
                            {c.dontKnow}
                          </button>
                          <button type="button" onClick={() => track("bigdata", "term_review", { itemId: video.id, topic: video.playlistId, payload: { term: term.term, known: true } })} className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2 py-2 text-xs font-bold text-cyan-300">
                            {c.know}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "practice" && (
          <div role="tabpanel">
            <h3 className="text-lg font-bold text-white">{c.practiceTitle}</h3>
            <p className="mt-1 text-xs text-slate-500">{c.passNote}</p>
            <div className="mt-5 space-y-5">
              {video.practice.map((item, index) => (
                <div key={index} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <p dir={isAr ? "rtl" : "ltr"} className="text-sm font-bold leading-7 text-white">{isAr ? item.prompt : item.promptEn}</p>
                  {item.type === "mcq" ? (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {(isAr ? item.options : item.optionsEn).map((option, i) => (
                        <button
                          key={`${option}-${i}`}
                          type="button"
                          data-testid={`bigdata-choice-${index}`}
                          onClick={() => answer(item, index, i)}
                          className={`rounded-lg border px-3 py-2.5 text-start text-sm font-semibold ${answers[index] === i ? "border-cyan-400 bg-cyan-500/15 text-cyan-200" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40"}`}
                        >
                          <span dir="auto">{option}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      data-testid={`bigdata-input-${index}`}
                      value={String(answers[index] ?? "")}
                      onChange={(e) => answer(item, index, e.target.value)}
                      placeholder={c.typedPlaceholder}
                      dir="auto"
                      className="mt-3 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                    />
                  )}
                  {results && (
                    <p className={`mt-3 flex items-center gap-2 text-xs font-bold ${results[index] ? "text-emerald-300" : "text-rose-300"}`}>
                      {results[index] ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      {results[index] ? c.correct : c.wrong} — {isAr ? item.explanation : item.explanationEn}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" data-testid="bigdata-practice-check" onClick={checkPractice} className="rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-black text-ink-950 hover:opacity-90">
                {c.check}
              </button>
              {progress.practice !== null && (
                <span className="text-xs font-bold text-slate-400" data-testid="bigdata-practice-score">
                  {c.score(formatNumber(Math.round((progress.practice / 100) * video.practice.length)), formatNumber(video.practice.length))} · {formatNumber(progress.practice)}%
                </span>
              )}
              {passed && <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300"><CheckCircle2 className="h-4 w-4" />{c.pass}</span>}
              {results && <button type="button" onClick={() => { setResults(null); setAnswers({}); }} className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white"><RotateCcw className="h-3.5 w-3.5" />{c.retry}</button>}
            </div>
          </div>
        )}

        {tab === "notes" && (
          <div role="tabpanel">
            <h3 className="text-lg font-bold text-white">{c.notesTitle}</h3>
            <p className="mt-1 text-xs text-slate-500">{c.notesHint}</p>
            <textarea
              value={notes}
              onChange={(e) => { setNotes(e.target.value); saveNotes(video.id, e.target.value); }}
              rows={10}
              className="mt-4 w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
              placeholder={isAr ? "اكتب ملاحظاتك هنا..." : "Write your notes here..."}
            />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <div className="space-y-2 text-xs">
          <p className="flex items-center gap-2 text-slate-300">
            {progress.watched >= 80 ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Circle className="h-4 w-4 text-slate-500" />}
            {isAr ? "مشاهدة الفيديو" : "Watched"}: {formatNumber(progress.watched)}% / 80%
          </p>
          <p className="flex items-center gap-2 text-slate-300">
            {passed ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Circle className="h-4 w-4 text-slate-500" />}
            {isAr ? "التمرين" : "Practice"}: {progress.practice === null ? "—" : `${formatNumber(progress.practice)}%`}
          </p>
        </div>
        {done ? (
          <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-black text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
            {c.completed}
            <button type="button" onClick={() => toggle("bigdata", video.id, video.playlistId)} className="ms-2 text-[11px] font-semibold text-slate-400 hover:text-white">{c.undo}</button>
          </span>
        ) : (
          <button
            type="button"
            data-testid="bigdata-finish"
            disabled={!canFinish}
            onClick={() => toggle("bigdata", video.id, video.playlistId)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold ${canFinish ? "border-white/15 bg-white/5 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-300" : "cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-600"}`}
          >
            <Hand className="h-4 w-4" />
            {c.finish}
          </button>
        )}
        {!canFinish && <p className="w-full text-[11px] text-slate-600">{c.doneHint}</p>}
      </div>
    </div>
  );
}
