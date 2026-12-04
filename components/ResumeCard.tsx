"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { ArrowLeft, BookOpen, CheckCircle2, PlayCircle, GraduationCap, Terminal, Swords, Layers3 } from "lucide-react";
import { useProgressStore } from "@/lib/progress/store";
import { formatNumber } from "@/lib/i18n/config";
import { LINUX_SECTIONS, linuxVideos } from "@/lib/linux-videos";
import { findNextLesson } from "@/lib/stats";
import { stages } from "@/lib/data";
import { elzeroVideos } from "@/lib/elzero-videos";
import { englishCourses, englishVideos } from "@/lib/english-videos";
import { CS50X_LECTURES } from "@/lib/cs50x";
import {
  orderedPAVideos,
  findPACourse,
} from "@/lib/programmingadvices-videos";
import { findAnahrPlaylist, orderedAnahrVideos } from "@/lib/anahr";
import { findBigdataPlaylist, orderedBigdataVideos } from "@/lib/bigdata";

/** Section id → localized section title for the linux resume card. */
const LINUX_SECTION_TITLES: Record<string, string> = Object.fromEntries(
  LINUX_SECTIONS.map((s) => [s.id, s.title]),
);

const COPY = {
  ar: {
    label: "تابع من حيث توقفت",
    startCpp: "ابدأ رحلة C++",
    startElzero: "ابدأ رحلة ElZero",
    startEnglish: "ابدأ مسار الإنجليزية",
    startProgrammingAdvices: "ابدأ مسار Programming Advices",
    nextProgrammingAdvices: "الدرس التالي",
    programmingAdvicesDone: "أنهيت كل دروس Programming Advices المتاحة! 🎉",
    programmingAdvicesHubCta: "افتح مسار Programming Advices",
    startCs50x: "ابدأ مسار CS50x",
    nextCs50x: "المحاضرة التالية",
    startLinux: "ابدأ دورة اللينكس",
    nextCpp: "الدرس التالي",
    nextElzero: "الفيديو التالي",
    nextEnglish: "الفيديو التالي",
    nextLinux: "الفيديو التالي",
    cppDone: "أنهيت كل دروس C++! 🎉",
    elzeroDone: "أنهيت كل فيديوهات ElZero! 🎉",
    englishDone: "أنهيت كل فيديوهات الإنجليزية المتاحة! 🎉",
    englishSyncing: "فيديوهات الإنجليزية قيد المزامنة — ستظهر هنا قريبًا",
    englishHubCta: "افتح قسم الإنجليزية",
    cs50xDone: "أنهيت كل محاضرات CS50x المتاحة! 🎓",
    cs50xHubCta: "افتح مسار CS50x",
    linuxDone: "أنهيت كل فيديوهات دورة اللينكس! 🎉",
    linuxHubCta: "افتح قسم لينكس",
    startAnahr: "ابدأ مسار أنا حر",
    nextAnahr: "الدرس التالي",
    anahrDone: "أنهيت كل دروس «أنا حر» المتاحة! 🎉",
    anahrHubCta: "افتح مسار أنا حر",
    startBigdata: "ابدأ مسار بيج داتا",
    nextBigdata: "الدرس التالي",
    bigdataDone: "أنهيت كل دروس بيج داتا المتاحة! 🎉",
    bigdataHubCta: "افتح مسار بيج داتا",
    projectsCta: "تحدَّ نفسك بالمشاريع",
    curriculumCta: "راجع المنهج من البداية",
    lesson: "درس",
  },
  en: {
    label: "Continue where you left off",
    startCpp: "Start the C++ track",
    startElzero: "Start the ElZero track",
    startEnglish: "Start the English track",
    startProgrammingAdvices: "Start the Programming Advices track",
    nextProgrammingAdvices: "Next lesson",
    programmingAdvicesDone: "You finished every available Programming Advices lesson! 🎉",
    programmingAdvicesHubCta: "Open the Programming Advices track",
    startCs50x: "Start the CS50x track",
    nextCs50x: "Next lecture",
    startLinux: "Start the Linux course",
    nextCpp: "Next lesson",
    nextElzero: "Next video",
    nextEnglish: "Next video",
    nextLinux: "Next video",
    cppDone: "You finished every C++ lesson! 🎉",
    elzeroDone: "You finished every ElZero video! 🎉",
    englishDone: "You finished every available English video! 🎉",
    englishSyncing: "The English videos are being synced — they will appear here soon",
    englishHubCta: "Open the English section",
    cs50xDone: "You finished every available CS50x lecture! 🎓",
    cs50xHubCta: "Open the CS50x track",
    linuxDone: "You finished every Linux course video! 🎉",
    linuxHubCta: "Open the Linux section",
    startAnahr: "Start the anaHr track",
    nextAnahr: "Next lesson",
    anahrDone: "You finished every available anaHr lesson! 🎉",
    anahrHubCta: "Open the anaHr track",
    startBigdata: "Start the Big Data track",
    nextBigdata: "Next lesson",
    bigdataDone: "You finished every available Big Data lesson! 🎉",
    bigdataHubCta: "Open the Big Data track",
    projectsCta: "Challenge yourself with projects",
    curriculumCta: "Review the curriculum from the start",
    lesson: "Lesson",
  },
} as const;

/**
 * "Continue where you left off" card. `variant` picks which track to resume:
 *  - "cpp"     → next incomplete C++ lesson (or first lesson if none started)
 *  - "elzero"  → next incomplete ElZero video
 *  - "english" → next incomplete English (@ZAmericanEnglish) video, courses in
 *                suggested order (English from zero first)
 *  - "cs50x"   → next incomplete CS50x (Harvard) lecture, official playlist order
 *  - "linux"   → next incomplete video in the Linuxtopia Linux course order
 *  - "auto"    → whichever track saw activity most recently (default)
 */
export default function ResumeCard({
  variant = "auto",
}: {
  variant?: "auto" | "cpp" | "elzero" | "english" | "programmingadvices" | "cs50x" | "linux" | "anahr" | "bigdata";
}) {
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";
  const { stats, ready } = useProgressStore();

  const cppNext = ready ? findNextLesson({ ...stats.map }, stages) : null;
  const doneVideoIds = new Set(stats.doneVideoIds);
  const elzeroNext = ready
    ? elzeroVideos.find((v) => !doneVideoIds.has(v.id)) ?? null
    : null;
  const doneEnglishIds = new Set(stats.doneEnglishVideoIds);
  const englishNext = ready
    ? englishCourses
        .map((course) =>
          englishVideos.filter((v) => v.courseId === course.id).sort((a, b) => a.number - b.number)
        )
        .flat()
        .find((v) => !doneEnglishIds.has(v.id)) ?? null
    : null;
  const donePAIds = new Set(stats.doneProgrammingAdvicesVideoIds);
  const paNext = ready
    ? orderedPAVideos().find((v) => !donePAIds.has(v.id)) ?? null
    : null;
  const doneCs50xIds = new Set(stats.doneCs50xVideoIds);
  const cs50xNext = ready ? CS50X_LECTURES.find((l) => !doneCs50xIds.has(l.id)) ?? null : null;
  const doneLinuxIds = new Set(stats.doneLinuxVideoIds);
  const linuxNext = ready
    ? linuxVideos.find((v) => !doneLinuxIds.has(v.id)) ?? null
    : null;
  const doneAnahrIds = new Set(stats.doneAnahrVideoIds);
  const anahrNext = ready
    ? orderedAnahrVideos.find((v) => !doneAnahrIds.has(v.id)) ?? null
    : null;
  const doneBigdataIds = new Set(stats.doneBigdataVideoIds);
  const bigdataNext = ready
    ? orderedBigdataVideos.find((v) => !doneBigdataIds.has(v.id)) ?? null
    : null;

  let track:
    | "cpp"
    | "elzero"
    | "english"
    | "programmingadvices"
    | "cs50x"
    | "linux"
    | "anahr"
    | "bigdata" = "cpp";
  if (variant === "elzero") track = "elzero";
  else if (variant === "cpp") track = "cpp";
  else if (variant === "english") track = "english";
  else if (variant === "programmingadvices") track = "programmingadvices";
  else if (variant === "cs50x") track = "cs50x";
  else if (variant === "linux") track = "linux";
  else if (variant === "anahr") track = "anahr";
  else if (variant === "bigdata") track = "bigdata";
  else {
    const at = {
      cpp: stats.lastActivityByTrack.cpp ?? "",
      elzero: stats.lastActivityByTrack.elzero ?? "",
      english: stats.lastActivityByTrack.english ?? "",
      programmingadvices: stats.lastActivityByTrack.programmingadvices ?? "",
      cs50x: stats.lastActivityByTrack.cs50x ?? "",
      linux: stats.lastActivityByTrack.linux ?? "",
      anahr: stats.lastActivityByTrack.anahr ?? "",
      bigdata: stats.lastActivityByTrack.bigdata ?? "",
    } as const;
    const ordered = (
      Object.keys(at) as (
        | "cpp"
        | "elzero"
        | "english"
        | "programmingadvices"
        | "cs50x"
        | "linux"
        | "anahr"
        | "bigdata"
      )[]
    ).sort((a, b) => at[b].localeCompare(at[a]));
    const nextFor = {
      cpp: cppNext,
      elzero: elzeroNext,
      english: englishNext,
      programmingadvices: paNext,
      cs50x: cs50xNext,
      linux: linuxNext,
      anahr: anahrNext,
      bigdata: bigdataNext,
    } as const;
    track = ordered.find((candidate) => nextFor[candidate]) ?? "cpp";
  }

  if (!ready) {
    return (
      <div
        aria-hidden
        className="h-28 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
      />
    );
  }

  if (track === "cpp") {
    if (!cppNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.cppDone}</p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.projectsCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const stageName = isAr ? cppNext.stage.name : cppNext.stage.nameEn;
    const courseTitle = isAr ? cppNext.courseTitle : cppNext.courseTitleEn;
    return (
      <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-l from-cyan-500/[0.08] to-violet-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-400">
                {c.label} · {c.nextCpp}
              </p>
              <h3 className="mt-1 font-black text-white leading-6">
                {isAr ? cppNext.lesson.title : cppNext.lesson.titleEn ?? cppNext.lesson.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                {stageName} · {courseTitle}
              </p>
            </div>
          </div>
          <Link
            href={`/learn/${cppNext.stage.id}/${cppNext.courseId}/${cppNext.lesson.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextCpp}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "english") {
    if (!englishNext) {
      const empty = englishVideos.length === 0;
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">
              {empty ? c.englishSyncing : c.englishDone}
            </p>
          </div>
          <Link
            href="/english"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.englishHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const title = isAr ? englishNext.title : englishNext.titleEn;
    const section = isAr ? englishNext.section : englishNext.sectionEn;
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-l from-emerald-500/[0.08] to-cyan-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-400">
                {c.label} · {c.nextEnglish}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                #{englishNext.id} — {title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{section}</p>
            </div>
          </div>
          <Link
            href={`/english/${englishNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextEnglish}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "programmingadvices") {
    if (!paNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.programmingAdvicesDone}</p>
          </div>
          <Link
            href="/programmingadvices"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.programmingAdvicesHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const course = findPACourse(paNext.courseId);
    const courseTitle = course
      ? (isAr ? course.shortTitle : course.shortTitleEn)
      : (isAr ? paNext.section : paNext.sectionEn);
    const title = isAr ? paNext.title : paNext.titleEn;
    const started = stats.doneProgrammingAdvicesVideoIds.length > 0;
    return (
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-l from-amber-500/[0.08] to-cyan-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-amber-400">
                {c.label} · {started ? c.nextProgrammingAdvices : c.startProgrammingAdvices}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                {paNext.id} — {title}
              </h3>
              <p className="mt-1 text-xs text-slate-400" dir="auto">{courseTitle}</p>
            </div>
          </div>
          <Link
            href={`/programmingadvices/${paNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextProgrammingAdvices}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "cs50x") {
    if (!cs50xNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.cs50xDone}</p>
          </div>
          <Link
            href="/cs50x"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.cs50xHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const section = cs50xNext.week;
    return (
      <div className="rounded-2xl border border-rose-500/25 bg-gradient-to-l from-rose-500/[0.08] to-orange-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-rose-400">
                {c.label} · {c.nextCs50x}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                #{cs50xNext.number} — {cs50xNext.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400" dir="auto">{section}</p>
            </div>
          </div>
          <Link
            href={`/cs50x/${cs50xNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-rose-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextCs50x}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "linux") {
    if (!linuxNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.linuxDone}</p>
          </div>
          <Link
            href="/linux"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.linuxHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const section = LINUX_SECTION_TITLES[linuxNext.section] ?? linuxNext.section;
    return (
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-l from-amber-500/[0.08] to-orange-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
              <Terminal className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-amber-400">
                {c.label} · {c.nextLinux}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                {formatNumber(linuxNext.number)}. {linuxNext.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400" dir="rtl">{section}</p>
            </div>
          </div>
          <Link
            href={`/linux/${linuxNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextLinux}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "anahr") {
    if (!anahrNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.anahrDone}</p>
          </div>
          <Link
            href="/anahr"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.anahrHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const playlist = findAnahrPlaylist(anahrNext.playlistId);
    const courseTitle = playlist
      ? isAr
        ? playlist.title
        : playlist.titleEn
      : anahrNext.sectionEn;
    return (
      <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-l from-cyan-500/[0.08] to-emerald-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <Swords className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-400">
                {c.label} · {c.nextAnahr}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                {formatNumber(anahrNext.number)}. {isAr ? anahrNext.title : anahrNext.titleEn}
              </h3>
              <p className="mt-1 text-xs text-slate-400" dir="auto">{courseTitle}</p>
            </div>
          </div>
          <Link
            href={`/anahr/${anahrNext.playlistId}/${anahrNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-emerald-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextAnahr}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (track === "bigdata") {
    if (!bigdataNext) {
      return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <p className="font-bold text-white">{c.bigdataDone}</p>
          </div>
          <Link
            href="/bigdata"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
          >
            {c.bigdataHubCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      );
    }
    const playlist = findBigdataPlaylist(bigdataNext.playlistId);
    const courseTitle = playlist
      ? isAr
        ? playlist.title
        : playlist.titleEn
      : bigdataNext.sectionEn;
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-l from-emerald-500/[0.08] to-cyan-500/[0.08] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <Layers3 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-400">
                {c.label} · {c.nextBigdata}
              </p>
              <h3 className="mt-1 font-black text-white leading-6" dir="auto">
                {formatNumber(bigdataNext.number)}. {isAr ? bigdataNext.title : bigdataNext.titleEn}
              </h3>
              <p className="mt-1 text-xs text-slate-400" dir="auto">{courseTitle}</p>
            </div>
          </div>
          <Link
            href={`/bigdata/${bigdataNext.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
          >
            {c.nextBigdata}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (!elzeroNext) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-400" />
          <p className="font-bold text-white">{c.elzeroDone}</p>
        </div>
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500/30"
        >
          {c.curriculumCta}
          <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
        </Link>
      </div>
    );
  }
  const videoTitle = isAr ? elzeroNext.title : elzeroNext.titleEn;
  const section = isAr ? elzeroNext.section : elzeroNext.sectionEn;
  return (
    <div className="rounded-2xl border border-violet-500/25 bg-gradient-to-l from-violet-500/[0.08] to-fuchsia-500/[0.08] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <PlayCircle className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-violet-400">
              {c.label} · {c.nextElzero}
            </p>
            <h3 className="mt-1 font-black text-white leading-6" dir="auto">
              #{elzeroNext.id} — {videoTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-400">{section}</p>
          </div>
        </div>
        <Link
          href={`/elzero/${elzeroNext.id}`}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-violet-400 to-fuchsia-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:opacity-90"
        >
          {c.nextElzero}
          <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
        </Link>
      </div>
    </div>
  );
}
