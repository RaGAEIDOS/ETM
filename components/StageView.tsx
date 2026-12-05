"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { ChevronLeft, BookOpen, ArrowRight } from "lucide-react";
import type { Stage } from "@/lib/types";
import { useProgress, stageCompletion } from "@/lib/progress";

const COPY = {
  ar: {
    curriculum: "المنهج",
    level: (level: string, name: string) => `المستوى ${level}: ${name}`,
    courses: (count: string) => `${count} كورسات`,
    lessons: (count: string) => `${count} دروس`,
    complete: (percent: string) => `${percent}% مكتمل`,
    viewCourse: "عرض الكورس",
  },
  en: {
    curriculum: "Curriculum",
    level: (level: string, name: string) => `Level ${level}: ${name}`,
    courses: (count: string) => `${count} courses`,
    lessons: (count: string) => `${count} lessons`,
    complete: (percent: string) => `${percent}% complete`,
    viewCourse: "View course",
  },
} as const;

export default function StageView({ stage }: { stage: Stage }) {
  const { map } = useProgress();
  const comp = stageCompletion(map, stage);
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";
  const stageName = isAr ? stage.name : stage.nameEn;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
        <Link href="/curriculum" className="editorial-link hover:text-cyan-300">
          {c.curriculum}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        <span className="text-slate-300">{stageName}</span>
      </nav>

      <header className="editorial-panel editorial-reveal p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <p className="editorial-kicker">
            <span>LEVEL {String(stage.level).padStart(2, "0")}</span>
            <span className="editorial-kicker__slash" aria-hidden>
              /
            </span>
            <span dir="ltr">{stage.nameEn}</span>
          </p>
          <span className="editorial-chip border-cyan-500/30 text-cyan-300">
            {c.complete(formatNumber(comp.percent))}
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div
              className={`mb-5 flex h-14 w-14 items-center justify-center bg-gradient-to-br ${stage.color} text-2xl font-black text-ink-950`}
            >
              {stage.level}
            </div>
            <h1 className="editorial-title text-4xl text-white sm:text-6xl">
              {c.level(formatNumber(stage.level), stageName)}
            </h1>
            <p className="mt-4 text-lg font-semibold text-cyan-300" dir="rtl">
              {stage.tagline}
            </p>
          </div>

          <div className="w-full max-w-xs shrink-0">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <span>{c.complete(formatNumber(comp.percent))}</span>
              <span className="text-cyan-300">{formatNumber(comp.percent)}%</span>
            </div>
            <div className="editorial-progress mt-2">
              <span style={{ width: `${comp.percent}%` }} />
            </div>
          </div>
        </div>

        <p className="mt-7 max-w-3xl leading-8 text-slate-300" dir="rtl">
          {stage.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="editorial-chip">
            {c.courses(formatNumber(stage.courses.length))}
          </span>
          <span className="editorial-chip">
            {c.lessons(formatNumber(comp.total))}
          </span>
        </div>
      </header>

      <div className="editorial-grid mt-8 md:grid-cols-2">
        {stage.courses.map((course, index) => {
          const courseDone = course.lessons.filter((l) => map[l.id]).length;
          const coursePercent = course.lessons.length
            ? Math.round((courseDone / course.lessons.length) * 100)
            : 0;
          return (
            <div
              key={course.id}
              className="group flex flex-col p-6 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="editorial-chip">
                  {c.lessons(formatNumber(course.lessons.length))}
                </span>
              </div>

              <h2
                className="mt-6 text-2xl font-black leading-tight text-white transition-colors group-hover:text-cyan-200"
                dir={isAr ? "rtl" : undefined}
              >
                {isAr ? course.title : course.titleEn}
              </h2>
              {isAr && (
                <p className="mt-1 font-mono text-[11px] text-slate-500" dir="ltr">
                  {course.titleEn}
                </p>
              )}

              <p
                className="mt-3 line-clamp-3 text-sm leading-7 text-slate-400"
                dir="rtl"
              >
                {course.description}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-3">
                  <div className="editorial-progress h-1 flex-1">
                    <span style={{ width: `${coursePercent}%` }} />
                  </div>
                  <span className="font-mono text-[10px] font-bold tabular-nums text-cyan-300">
                    {formatNumber(coursePercent)}%
                  </span>
                </div>
                <Link
                  href={`/learn/${stage.id}/${course.id}`}
                  className="editorial-cta mt-5 inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-200"
                >
                  <BookOpen className="h-4 w-4" />
                  {c.viewCourse}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
