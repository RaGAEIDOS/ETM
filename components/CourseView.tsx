"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { Clock, CheckCircle2, ChevronLeft, ExternalLink, PlayCircle } from "lucide-react";
import type { Course, Stage } from "@/lib/types";
import { useProgress } from "@/lib/progress";

const COPY = {
  ar: {
    curriculum: "المنهج",
    lessons: (count: string) => `${count} دروس`,
    minutes: (count: string) => `${count} دقيقة من التعلم`,
    complete: "مكتمل",
    sources: "المصادر الخارجية",
    duration: (minutes: string) => `${minutes} دقيقة`,
  },
  en: {
    curriculum: "Curriculum",
    lessons: (count: string) => `${count} lessons`,
    minutes: (count: string) => `${count} min of learning`,
    complete: "complete",
    sources: "External sources",
    duration: (minutes: string) => `${minutes} min`,
  },
} as const;

function durationMinutes(duration: string): number {
  return parseInt(duration, 10) || 0;
}

export default function CourseView({
  stage,
  course,
}: {
  stage: Stage;
  course: Course;
}) {
  const { isDone, ready } = useProgress();
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";
  const stageName = isAr ? stage.name : stage.nameEn;
  const courseTitle = isAr ? course.title : course.titleEn;
  const done = course.lessons.filter((l) => isDone(l.id)).length;
  const percent = course.lessons.length
    ? Math.round((done / course.lessons.length) * 100)
    : 0;
  const totalMinutes = course.lessons.reduce(
    (sum, l) => sum + durationMinutes(l.duration),
    0
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
        <Link href="/curriculum" className="editorial-link hover:text-cyan-300">
          {c.curriculum}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        <Link
          href={`/learn/${stage.id}`}
          className="editorial-link hover:text-cyan-300"
        >
          {stageName}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        <span className="text-slate-300">{courseTitle}</span>
      </nav>

      <header className="editorial-panel editorial-reveal p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <p className="editorial-kicker">
            <span>COURSE</span>
            <span className="editorial-kicker__slash" aria-hidden>
              /
            </span>
            <span dir="ltr">{stage.nameEn}</span>
          </p>
          <span className="editorial-chip border-cyan-500/30 text-cyan-300">
            {formatNumber(percent)}% {c.complete}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 bg-gradient-to-l ${stage.color} px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-950`}
          >
            {stageName}
          </span>
          <span className="editorial-chip">
            {c.lessons(formatNumber(course.lessons.length))}
          </span>
          <span className="editorial-chip">
            {c.minutes(formatNumber(totalMinutes))}
          </span>
        </div>

        <h1
          className="editorial-title mt-6 text-4xl text-white sm:text-5xl"
          dir={isAr ? "rtl" : undefined}
        >
          {courseTitle}
        </h1>
        {isAr && (
          <p className="mt-2 font-mono text-xs text-slate-500" dir="ltr">
            {course.titleEn}
          </p>
        )}
        <p
          className="mt-5 max-w-3xl text-base leading-8 text-slate-300"
          dir="rtl"
        >
          {course.description}
        </p>

        <div className="mt-7 flex items-center gap-4">
          <div className="editorial-progress h-2 max-w-xs flex-1">
            <span style={{ width: `${percent}%` }} />
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-cyan-300">
            {formatNumber(percent)}%
          </span>
          <span className="text-xs text-slate-400">{c.complete}</span>
        </div>

        {course.sources.length > 0 && (
          <div className="mt-7">
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              {c.sources}
            </h3>
            <div className="flex flex-wrap gap-2">
              {course.sources.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-300 transition-colors hover:border-cyan-500/30 hover:text-cyan-300"
                >
                  <ExternalLink className="h-3 w-3" />
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="mt-8 border border-white/15">
        {course.lessons.map((lesson, i) => {
          const completed = ready && isDone(lesson.id);
          return (
            <Link
              key={lesson.id}
              href={`/learn/${stage.id}/${course.id}/${lesson.id}`}
              className="editorial-row group flex items-center gap-4 border-b border-white/10 px-4 py-4 last:border-b-0 hover:bg-white/[0.04] sm:px-6"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center font-mono text-xs font-black ${
                  completed
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/5 text-slate-400"
                }`}
              >
                {completed ? <CheckCircle2 className="h-5 w-5" /> : formatNumber(i + 1)}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block font-bold text-white transition-colors group-hover:text-cyan-300"
                  dir={isAr ? "rtl" : undefined}
                >
                  {isAr ? lesson.title : lesson.titleEn}
                </span>
                <span
                  className="mt-0.5 block line-clamp-1 text-sm leading-6 text-slate-500"
                  dir="rtl"
                >
                  {lesson.description}
                </span>
              </span>
              <span className="hidden shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 sm:flex">
                <Clock className="h-3.5 w-3.5" />
                {c.duration(formatNumber(durationMinutes(lesson.duration)))}
              </span>
              <PlayCircle className="h-5 w-5 shrink-0 text-slate-600 transition-colors group-hover:text-cyan-400" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
