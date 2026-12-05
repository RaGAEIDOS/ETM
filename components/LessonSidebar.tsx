"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { CheckCircle2, Clock } from "lucide-react";
import type { Course } from "@/lib/types";

const COPY = {
  ar: {
    completed: (done: string, total: string) =>
      `${done} من ${total} درساً مكتمل`,
    duration: (minutes: string) => `${minutes} دقيقة`,
  },
  en: {
    completed: (done: string, total: string) =>
      `${done} of ${total} lessons completed`,
    duration: (minutes: string) => `${minutes} min`,
  },
} as const;

function durationMinutes(duration: string): number {
  return parseInt(duration, 10) || 0;
}

export default function LessonSidebar({
  stageId,
  course,
  currentLessonId,
  isDone,
}: {
  stageId: string;
  course: Course;
  currentLessonId: string;
  isDone: (id: string) => boolean;
}) {
  const done = course.lessons.filter((l) => isDone(l.id)).length;
  const percent = course.lessons.length
    ? Math.round((done / course.lessons.length) * 100)
    : 0;
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";
  const courseTitle = isAr ? course.title : course.titleEn;

  return (
    <aside className="lg:sticky lg:top-24">
      <div className="border border-white/15 bg-white/[0.025] overflow-hidden">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="editorial-kicker">COURSE</p>
          <h3
            className="mt-2 text-sm font-bold text-white"
            dir={isAr ? "rtl" : undefined}
          >
            {courseTitle}
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <div className="editorial-progress h-1.5 flex-1">
              <span style={{ width: `${percent}%` }} />
            </div>
            <span className="font-mono text-[10px] font-bold tabular-nums text-cyan-300">
              {formatNumber(percent)}%
            </span>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
            {c.completed(
              formatNumber(done),
              formatNumber(course.lessons.length)
            )}
          </p>
        </div>
        <nav className="max-h-[40vh] overflow-y-auto p-2 lg:max-h-[60vh]">
          {course.lessons.map((lesson, i) => {
            const active = lesson.id === currentLessonId;
            const completed = isDone(lesson.id);
            return (
              <Link
                key={lesson.id}
                href={`/learn/${stageId}/${course.id}/${lesson.id}`}
                data-active={active ? "true" : undefined}
                className={`editorial-row flex items-start gap-3 px-3 py-3 text-sm transition-colors ${
                  active
                    ? "bg-cyan-500/10 text-cyan-300"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[10px] font-bold ${
                    completed
                      ? "bg-emerald-500/20 text-emerald-300"
                      : active
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "bg-white/5 text-slate-500"
                  }`}
                >
                  {completed ? <CheckCircle2 className="h-4 w-4" /> : formatNumber(i + 1)}
                </span>
                <span
                  className="flex-1 leading-6"
                  dir={isAr ? "rtl" : undefined}
                >
                  {isAr ? lesson.title : lesson.titleEn}
                </span>
                <span className="mt-1 flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-600">
                  <Clock className="h-3 w-3" />
                  {c.duration(formatNumber(durationMinutes(lesson.duration)))}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
