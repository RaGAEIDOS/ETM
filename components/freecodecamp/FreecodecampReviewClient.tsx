"use client";

/** Spaced-repetition session for the freeCodeCamp track's key terms. */

import Link from "@/lib/i18n/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { deriveSrs } from "@/lib/english/srs";
import { FREECODECAMP_LESSONS } from "@/lib/freecodecamp";
import { ArrowLeft, Check, Layers, RotateCcw, X } from "lucide-react";

const COPY = {
  ar: {
    title: "مراجعة مصطلحات مسار الهندسة",
    emptyTitle: "لا توجد مصطلحات مستحقة الآن",
    emptyBody: "راجع مصطلحات الدروس أولًا، أو عد لاحقًا عندما يحين وقت المراجعة.",
    browse: "تصفّح دروس المسار",
    know: "أعرفها",
    dontKnow: "لا أعرفها",
    reveal: "اضغط لإظهار المعنى",
    progress: (a: string, b: string) => `${a} من ${b}`,
    done: "أتممت مراجعة اليوم! 🎉",
    restart: "مراجعة أخرى",
    meaning: "المعنى",
  },
  en: {
    title: "Engineering track key-term review",
    emptyTitle: "No terms are due right now",
    emptyBody: "Review the lesson terms first, or come back when the scheduler brings them up.",
    browse: "Browse the track lessons",
    know: "I know it",
    dontKnow: "I don't know it",
    reveal: "Tap to reveal the meaning",
    progress: (a: string, b: string) => `${a} of ${b}`,
    done: "Today's review is complete! 🎉",
    restart: "Review again",
    meaning: "Meaning",
  },
} as const;

const DETAILS = new Map<string, { ar: string; exampleAr: string; exampleEn: string }>();
for (const lesson of FREECODECAMP_LESSONS) {
  for (const term of lesson.terms) {
    if (!DETAILS.has(term.term)) {
      DETAILS.set(term.term, {
        ar: term.ar,
        exampleAr: term.example.ar,
        exampleEn: term.example.en,
      });
    }
  }
}

export default function FreecodecampReviewClient() {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const { ready, file, track } = useProgressStore();
  const srs = useMemo(() => deriveSrs(file.events, undefined, "freecodecamp"), [file.events]);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [total, setTotal] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!ready || initialized.current) return;
    initialized.current = true;
    setQueue(srs.due.map((t) => t.term));
    setTotal(srs.due.length);
  }, [ready, srs]);

  if (!ready || queue === null) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
        …
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.08] to-teal-500/[0.06] p-8 text-center">
        <Layers className="mx-auto h-10 w-10 text-emerald-300" />
        <h2 className="mt-3 text-xl font-black text-white">
          {total === 0 ? c.emptyTitle : c.done}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-400">
          {total === 0 ? c.emptyBody : ""}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {total > 0 && (
            <button
              type="button"
              onClick={() => {
                setQueue(srs.due.map((t) => t.term));
                setRevealed(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200"
            >
              <RotateCcw className="h-4 w-4" />
              {c.restart}
            </button>
          )}
          <Link
            href="/freecodecamp"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-teal-500 px-5 py-2.5 text-sm font-black text-ink-950"
          >
            {c.browse}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  const term = queue[0];
  const detail = DETAILS.get(term);
  const answer = (known: boolean) => {
    track("freecodecamp", "term_review", {
      itemId: "review",
      topic: "review",
      payload: { term, known },
    });
    setQueue((current) => current?.slice(1) ?? []);
    setRevealed(false);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-black text-white">
          <Layers className="h-5 w-5 text-emerald-400" />
          {c.title}
        </h2>
        <span className="text-xs font-bold text-slate-500">
          {c.progress(formatNumber(total - queue.length + 1), formatNumber(total))}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setRevealed((v) => !v)}
        className="block w-full rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.08] to-teal-500/[0.08] p-8 text-center transition hover:border-emerald-400/40"
      >
        <p dir="ltr" className="text-3xl font-black text-white">
          {term}
        </p>
        {!revealed ? (
          <p className="mt-4 text-xs uppercase tracking-widest text-emerald-400">{c.reveal}</p>
        ) : (
          <div className="mt-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              {c.meaning}
            </p>
            <p dir="rtl" className="mt-1 text-lg font-bold leading-8 text-emerald-200">
              {detail?.ar ?? "—"}
            </p>
            {detail && (
              <>
                <p dir="rtl" className="mt-3 text-sm leading-7 text-slate-200">
                  {detail.exampleAr}
                </p>
                <p dir="ltr" className="mt-1 text-xs text-slate-500">
                  {detail.exampleEn}
                </p>
              </>
            )}
          </div>
        )}
      </button>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => answer(false)}
          className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-bold text-rose-300"
        >
          <X className="h-5 w-5" />
          {c.dontKnow}
        </button>
        <button
          type="button"
          onClick={() => answer(true)}
          className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-bold text-emerald-300"
        >
          <Check className="h-5 w-5" />
          {c.know}
        </button>
      </div>
      <p className="mt-4 text-center text-[11px] text-slate-600">
        {isAr ? "كل إجابة تُحفظ في تقدمك." : "Every answer is saved to your progress."}
      </p>
    </div>
  );
}
