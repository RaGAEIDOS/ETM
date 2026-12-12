"use client";

import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: {
    of: (done: string, total: string) => `${done} من ${total} فيديو`,
    progress: "تقدّم المسار",
    empty: "لا توجد فيديوهات في هذا القسم بعد",
  },
  en: {
    of: (done: string, total: string) => `${done} of ${total} videos`,
    progress: "Track progress",
    empty: "No videos in this section yet",
  },
} as const;

export default function CrashCourseProgress({ videoIds }: { videoIds: string[] }) {
  const c = useCopy(COPY);
  const { stats } = useProgressStore();
  const doneSet = new Set(stats.doneCrashCoursesVideoIds);
  const done = videoIds.filter((id) => doneSet.has(id)).length;
  const pct = videoIds.length ? Math.round((done / videoIds.length) * 100) : 0;

  if (!videoIds.length) return <p className="text-xs text-slate-500">{c.empty}</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-amber-300">{c.progress}</span>
        <span className="text-slate-400">
          {c.of(formatNumber(done), formatNumber(videoIds.length))} · {formatNumber(pct)}%
        </span>
      </div>
      <div className="editorial-progress mt-2 h-2">
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
