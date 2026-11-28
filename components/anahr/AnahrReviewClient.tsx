"use client";

/**
 * @anaHr spaced-review session. Replays key terms that are due according to
 * the shared Leitner queue, derived from `term_review` events on the `anahr`
 * track. Term meanings/examples come from the original ETM lesson data.
 */

import Link from "@/lib/i18n/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import { deriveSrs, normalizeTerm } from "@/lib/english/srs";
import { ANAHR_VIDEOS, findAnahrVideo } from "@/lib/anahr";
import { ArrowLeft, Check, Layers, RotateCcw, Sparkles, X } from "lucide-react";

interface TermDetail {
  ar: string;
  example: { ar: string; en: string };
  videoId: string;
}

const TERM_DETAILS = new Map<string, TermDetail>();
for (const video of ANAHR_VIDEOS) {
  for (const term of video.terms) {
    const key = normalizeTerm(term.term);
    if (!TERM_DETAILS.has(key)) {
      TERM_DETAILS.set(key, { ar: term.ar, example: term.example, videoId: video.id });
    }
  }
}

const COPY = {
  ar: {
    eyebrow: "مراجعة متباعدة",
    title: "مراجعة مصطلحات أنا حر",
    lead: "نعيد لك المصطلحات المستحقة اليوم فقط. أجب بصدق: «أعرفها» يرفع المستوى، و«لا أعرفها» يعيدها للبداية.",
    loading: "جاري تجهيز المراجعة…",
    noneTitle: "لا توجد مصطلحات مستحقة الآن",
    noneBody:
      "راجع مصطلحات دروسك أولًا، أو عد غدًا — سيعيد النظام تذكيرك في الوقت المناسب.",
    browse: "تصفّح دروس أنا حر",
    all: "كل شيء محدّث",
    term: "المصطلح",
    example: "مثال",
    know: "أعرفها",
    dontKnow: "لا أعرفها",
    reveal: "اضغط لإظهار المعنى",
    progress: (done: string, total: string) => `${done} من ${total}`,
    doneTitle: "أتممت مراجعة اليوم! 🎉",
    doneBody: (known: string, total: string) =>
      `تذكرت ${known} من ${total} مصطلحات. سيعود ما لم تتذكره قريبًا.`,
    restart: "ابدأ من جديد",
    source: "من درس",
    reviewAgain: "مراجعة أخرى",
  },
  en: {
    eyebrow: "Spaced review",
    title: "anaHr key-term review",
    lead: "Only the terms due today. Answer honestly: “I know it” promotes the term, “I don't” returns it to the start.",
    loading: "Preparing your review…",
    noneTitle: "No terms are due right now",
    noneBody:
      "Review your lesson terms first, or come back tomorrow — the scheduler will bring them back at the right time.",
    browse: "Browse the anaHr lessons",
    all: "All caught up",
    term: "Term",
    example: "Example",
    know: "I know it",
    dontKnow: "I don't know it",
    reveal: "Tap to reveal the meaning",
    progress: (done: string, total: string) => `${done} of ${total}`,
    doneTitle: "Today's review is complete! 🎉",
    doneBody: (known: string, total: string) =>
      `You remembered ${known} of ${total} terms. Anything you missed will return soon.`,
    restart: "Start again",
    source: "From lesson",
    reviewAgain: "Review again",
  },
} as const;

export default function AnahrReviewClient() {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const { ready, file, track } = useProgressStore();
  const srs = useMemo(() => deriveSrs(file.events, undefined, "anahr"), [file.events]);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [initialTotal, setInitialTotal] = useState(0);
  const [knownCount, setKnownCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!ready || initialized.current) return;
    initialized.current = true;
    const due = srs.due.map((term) => term.term);
    setQueue(due);
    setInitialTotal(due.length);
  }, [ready, srs]);

  if (!ready || queue === null) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
        {c.loading}
      </div>
    );
  }

  if (queue.length === 0 && initialTotal === 0) {
    return (
      <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/[0.08] to-violet-500/[0.06] p-8 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-cyan-300" />
        <h2 className="mt-3 text-xl font-black text-white">{c.noneTitle}</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-400">{c.noneBody}</p>
        <Link
          href="/anahr"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-3 text-sm font-black text-ink-950 hover:opacity-90"
        >
          {c.browse}
          <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
        </Link>
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <Check className="mx-auto h-10 w-10 text-emerald-400" />
        <h2 className="mt-3 text-xl font-black text-white">{c.doneTitle}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          {c.doneBody(formatNumber(knownCount), formatNumber(initialTotal))}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setQueue(srs.due.map((term) => term.term));
              setInitialTotal(srs.due.length);
              setKnownCount(0);
              setRevealed(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            {c.restart}
          </button>
          <Link
            href="/anahr"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-black text-ink-950 hover:opacity-90"
          >
            {c.browse}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  const term = queue[0];
  const detail = TERM_DETAILS.get(normalizeTerm(term));
  const video = detail ? findAnahrVideo(detail.videoId) : undefined;
  const done = initialTotal - queue.length;

  const answer = (known: boolean) => {
    track("anahr", "term_review", {
      itemId: "review",
      topic: "review",
      payload: { term, known },
    });
    if (known) setKnownCount((n) => n + 1);
    setQueue((current) => current?.slice(1) ?? []);
    setRevealed(false);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-black text-white">
          <Layers className="h-5 w-5 text-cyan-400" />
          {c.term}
        </h2>
        <span className="text-xs font-bold text-slate-500">
          {c.progress(formatNumber(done + 1), formatNumber(initialTotal))}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setRevealed((value) => !value)}
        aria-pressed={revealed}
        className="block w-full rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] to-violet-500/[0.08] p-8 text-center transition hover:border-cyan-400/40"
      >
        <p dir="ltr" className="text-3xl font-black text-white">
          {term}
        </p>
        {!revealed ? (
          <p className="mt-4 text-xs uppercase tracking-widest text-cyan-400">{c.reveal}</p>
        ) : (
          <div className="mt-4">
            <p dir="rtl" className="text-lg font-bold leading-8 text-cyan-200">
              {detail?.ar ?? "—"}
            </p>
            {detail && (
              <>
                <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                  {c.example}
                </p>
                <p
                  dir={isAr ? "rtl" : "ltr"}
                  className="mt-1 text-sm leading-7 text-slate-200"
                >
                  {isAr ? detail.example.ar : detail.example.en}
                </p>
                <p
                  dir={isAr ? "ltr" : "rtl"}
                  className="mt-1 text-xs leading-6 text-slate-500"
                >
                  {isAr ? detail.example.en : detail.example.ar}
                </p>
              </>
            )}
            {video && (
              <p className="mt-4 text-[11px] text-slate-500">
                {c.source}:{" "}
                <Link
                  href={`/anahr/${video.playlistId}/${video.id}`}
                  className="font-bold text-cyan-300 hover:underline"
                >
                  {isAr ? video.title : video.titleEn}
                </Link>
              </p>
            )}
          </div>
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
