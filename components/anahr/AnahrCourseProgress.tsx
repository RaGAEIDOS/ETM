"use client";

/** Per-playlist progress line on the @anaHr course page. */

import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: {
    of: (done: string, total: string) => `${done} من ${total} دروس`,
    all: "أنهيت كل دروس هذه القائمة المتاحة! 🎉",
    soon: "الدروس التفاعلية قيد الإعداد — البيانات الوصفية والقائمة الرسمية متاحة الآن",
    progress: "تقدم القائمة",
  },
  en: {
    of: (done: string, total: string) => `${done} of ${total} lessons`,
    all: "You finished every available lesson in this playlist! 🎉",
    soon: "Interactive lessons are being prepared — metadata and the official playlist are available now",
    progress: "Playlist progress",
  },
} as const;

export default function AnahrCourseProgress({ videoIds }: { videoIds: string[] }) {
  const c = useCopy(COPY);
  const { ready, stats } = useProgressStore();

  if (videoIds.length === 0) {
    return <p className="text-xs leading-6 text-slate-500">{c.soon}</p>;
  }

  const doneSet = new Set(stats.doneAnahrVideoIds);
  const done = videoIds.filter((id) => doneSet.has(id)).length;
  const pct = Math.round((done / videoIds.length) * 100);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-cyan-300">{c.progress}</span>
        <span className="text-slate-400">
          {ready ? c.of(formatNumber(done), formatNumber(videoIds.length)) : "…"} ·{" "}
          {formatNumber(pct)}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-l from-cyan-400 to-emerald-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      {done === videoIds.length && (
        <p className="mt-2 text-xs font-bold text-emerald-300">{c.all}</p>
      )}
    </div>
  );
}
