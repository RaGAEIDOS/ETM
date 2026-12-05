"use client";

import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: {
    of: (done: string, total: string) => `${done} من ${total} دروس`,
    progress: "تقدم الدورة",
  },
  en: {
    of: (done: string, total: string) => `${done} of ${total} lessons`,
    progress: "Course progress",
  },
} as const;

export default function FreecodecampCourseProgress({ lessonIds }: { lessonIds: string[] }) {
  const c = useCopy(COPY);
  const { stats } = useProgressStore();
  const doneSet = new Set(stats.doneFreecodecampVideoIds);
  const done = lessonIds.filter((id) => doneSet.has(id)).length;
  const pct = lessonIds.length ? Math.round((done / lessonIds.length) * 100) : 0;

  if (!lessonIds.length) return null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-emerald-300">{c.progress}</span>
        <span className="text-slate-400">
          {c.of(formatNumber(done), formatNumber(lessonIds.length))} · {formatNumber(pct)}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
