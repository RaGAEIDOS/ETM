"use client";

import { useState } from "react";
import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import {
  ChevronDown,
  Clock,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Circle,
} from "lucide-react";
import type { Stage } from "@/lib/types";
import { useProgress, stageCompletion } from "@/lib/progress";

const COPY = {
  ar: {
    meta: (courses: string, lessons: string) =>
      `${courses} كورسات · ${lessons} دروس`,
    startCourse: "ابدأ الكورس",
    duration: (minutes: string) => `${minutes} دقيقة`,
  },
  en: {
    meta: (courses: string, lessons: string) =>
      `${courses} courses · ${lessons} lessons`,
    startCourse: "Start course",
    duration: (minutes: string) => `${minutes} min`,
  },
} as const;

function durationMinutes(duration: string): number {
  return parseInt(duration, 10) || 0;
}

export default function CurriculumAccordion({ stages }: { stages: Stage[] }) {
  const { map, ready, isDone } = useProgress();
  const [open, setOpen] = useState<string | null>(stages[0]?.id ?? null);
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";

  return (
    <div className="space-y-4">
      {stages.map((stage) => {
        const comp = stageCompletion(map, stage);
        const isOpen = open === stage.id;
        const stageName = isAr ? stage.name : stage.nameEn;
        return (
          <div
            key={stage.id}
            className="overflow-hidden border border-white/15 bg-white/[0.02]"
          >
            <button
              onClick={() => setOpen(isOpen ? null : stage.id)}
              className="flex w-full items-center gap-4 px-5 py-5 text-start transition-colors hover:bg-white/[0.03] sm:px-6"
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center bg-gradient-to-br ${stage.color} font-mono text-lg font-black text-ink-950`}
              >
                {String(stage.level).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2.5">
                  <span className="text-lg font-black text-white">{stageName}</span>
                  <span className="editorial-chip">
                    {c.meta(
                      formatNumber(stage.courses.length),
                      formatNumber(comp.total)
                    )}
                  </span>
                </span>
                <span
                  className="mt-1 block truncate text-start text-sm text-slate-400"
                  dir="rtl"
                >
                  {stage.tagline}
                </span>
                <span className="mt-3 flex items-center gap-3">
                  <span className="editorial-progress h-1 w-36">
                    <span style={{ width: `${comp.percent}%` }} />
                  </span>
                  <span className="font-mono text-[10px] font-bold tabular-nums text-cyan-300">
                    {formatNumber(comp.percent)}%
                  </span>
                </span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="space-y-5 border-t border-white/10 px-4 py-5 sm:px-6">
                <p className="max-w-3xl leading-7 text-slate-400" dir="rtl">
                  {stage.description}
                </p>
                {stage.courses.map((course) => (
                  <div
                    key={course.id}
                    className="overflow-hidden border border-white/10 bg-ink-900/50"
                  >
                    <div className="px-5 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="flex items-center gap-2 font-bold text-white">
                            <BookOpen className="h-4 w-4 text-cyan-400" />
                            <span>{isAr ? course.title : course.titleEn}</span>
                          </h3>
                          {isAr && (
                            <p className="mt-1 font-mono text-[11px] text-slate-500">
                              {course.titleEn}
                            </p>
                          )}
                        </div>
                        <Link
                          href={`/learn/${stage.id}/${course.id}/${course.lessons[0]?.id ?? ""}`}
                          className="editorial-cta border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-bold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                        >
                          {c.startCourse}
                        </Link>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-400" dir="rtl">
                        {course.description}
                      </p>
                      {course.sources.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {course.sources.map((s) => (
                            <a
                              key={s.url}
                              href={s.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400 transition-colors hover:bg-white/10 hover:text-cyan-300"
                            >
                              <ExternalLink className="h-3 w-3" />
                              {s.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="border-t border-white/10 px-2 py-2">
                      {course.lessons.map((lesson, i) => {
                        const completed = ready && isDone(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            href={`/learn/${stage.id}/${course.id}/${lesson.id}`}
                            className="editorial-row group flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.04]"
                          >
                            <span className="w-5 shrink-0 text-center font-mono text-[10px] text-slate-600">
                              {formatNumber(i + 1)}
                            </span>
                            {completed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Circle className="h-4 w-4 shrink-0 text-slate-700" />
                            )}
                            <span
                              className="flex-1 leading-6 text-slate-300 transition-colors group-hover:text-white"
                              dir={isAr ? "rtl" : undefined}
                            >
                              {isAr ? lesson.title : lesson.titleEn}
                            </span>
                            <span className="flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-600">
                              <Clock className="h-3 w-3" />
                              {c.duration(formatNumber(durationMinutes(lesson.duration)))}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
