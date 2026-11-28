"use client";

/**
 * Key-term flashcards for @anaHr. Answers emit `term_review` on the `anahr`
 * track, feeding the shared Leitner queue at /anahr/review.
 */

import { useMemo, useState } from "react";
import { Check, Layers, RotateCcw, X } from "lucide-react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { deriveSrs, normalizeTerm } from "@/lib/english/srs";
import type { AnahrKeyTerm } from "@/lib/anahr";

const COPY = {
  ar: {
    title: "مصطلحات الدرس",
    empty: "لا توجد مصطلحات لهذا الدرس بعد.",
    tapToFlip: "اضغط البطاقة لرؤية المعنى",
    know: "أعرفها",
    dontKnow: "لا أعرفها",
    example: "مثال",
    box: "المستوى",
    mastered: "متقنة",
    due: "مستحقة اليوم",
    done: "أحسنت! راجعت كل مصطلحات الدرس.",
    restart: "راجع مرة أخرى",
    count: (done: string, total: string) => `${done} من ${total}`,
  },
  en: {
    title: "Lesson key terms",
    empty: "No key terms for this lesson yet.",
    tapToFlip: "Tap the card to reveal the meaning",
    know: "I know it",
    dontKnow: "I don't know it",
    example: "Example",
    box: "Box",
    mastered: "Mastered",
    due: "due today",
    done: "Well done — you reviewed every term in this lesson.",
    restart: "Review again",
    count: (done: string, total: string) => `${done} of ${total}`,
  },
} as const;

export default function AnahrKeyTerms({
  terms,
  videoId,
  playlistId,
}: {
  terms: AnahrKeyTerm[];
  videoId: string;
  playlistId: string;
}) {
  const c = useCopy(COPY);
  const locale = useLocale();
  const { file, track } = useProgressStore();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState<Set<string>>(new Set());

  const srs = useMemo(() => deriveSrs(file.events, undefined, "anahr"), [file.events]);

  const reset = () => {
    setIndex(0);
    setFlipped(false);
    setDone(new Set());
  };

  if (terms.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-slate-400">
        <Layers className="h-5 w-5 text-cyan-400" />
        {c.empty}
      </div>
    );
  }

  const remaining = terms.filter((term) => !done.has(term.term));
  if (remaining.length === 0) {
    return (
      <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-center">
        <Check className="mx-auto mb-3 h-8 w-8 text-cyan-300" />
        <p className="font-bold text-white">{c.done}</p>
        <p className="mt-2 text-xs text-slate-400">
          {formatNumber(srs.dueCount)} {c.due}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" />
          {c.restart}
        </button>
      </div>
    );
  }

  const current = remaining[Math.min(index, remaining.length - 1)];
  const state = srs.terms.find((term) => term.term === normalizeTerm(current.term));

  const answer = (known: boolean) => {
    track("anahr", "term_review", {
      itemId: videoId,
      topic: playlistId,
      payload: { term: current.term, known },
    });
    setDone((previous) => new Set(previous).add(current.term));
    setFlipped(false);
    setIndex(0);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-bold text-white">
          <Layers className="h-5 w-5 text-cyan-400" />
          {c.title}
        </h3>
        <span className="text-xs text-slate-500">
          {c.count(
            formatNumber(terms.length - remaining.length + 1),
            formatNumber(terms.length),
          )}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-pressed={flipped}
        className="block w-full rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.07] to-emerald-500/[0.07] p-8 text-center transition-transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        {!flipped ? (
          <>
            <span className="text-xs uppercase tracking-widest text-cyan-400">{c.tapToFlip}</span>
            <p dir="ltr" className="mt-3 text-3xl font-black text-white">
              {current.term}
            </p>
            {state && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-400">
                {state.box >= 4 ? c.mastered : `${c.box} ${formatNumber(state.box)}`}
              </p>
            )}
          </>
        ) : (
          <>
            <p dir="rtl" className="text-xl font-black leading-9 text-cyan-200">
              {current.ar}
            </p>
            <span className="mt-4 block space-y-1">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {c.example}
              </span>
              <span dir="auto" className="block text-base leading-7 text-slate-200">
                {locale === "ar" ? current.example.ar : current.example.en}
              </span>
              <span dir="auto" className="block text-sm leading-6 text-slate-400">
                {locale === "ar" ? current.example.en : current.example.ar}
              </span>
            </span>
          </>
        )}
      </button>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => answer(false)}
          className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-bold text-rose-300 hover:bg-rose-500/20"
        >
          <X className="h-5 w-5" />
          {c.dontKnow}
        </button>
        <button
          type="button"
          onClick={() => answer(true)}
          className="flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 font-bold text-cyan-300 hover:bg-cyan-500/20"
        >
          <Check className="h-5 w-5" />
          {c.know}
        </button>
      </div>
    </div>
  );
}
