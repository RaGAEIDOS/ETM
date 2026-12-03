"use client";

import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: { of: (done: string, total: string) => `${done} من ${total} دروس`, progress: "تقدم القائمة", soon: "المحتوى التفاعلي قيد الإعداد" },
  en: { of: (done: string, total: string) => `${done} of ${total} lessons`, progress: "Playlist progress", soon: "Interactive content is being prepared" },
} as const;

export default function BigdataCourseProgress({ videoIds }: { videoIds: string[] }) {
  const c = useCopy(COPY);
  const { stats } = useProgressStore();
  const doneSet = new Set(stats.doneBigdataVideoIds);
  const done = videoIds.filter((id) => doneSet.has(id)).length;
  const pct = videoIds.length ? Math.round((done / videoIds.length) * 100) : 0;

  if (!videoIds.length) return <p className="text-xs text-slate-500">{c.soon}</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-cyan-300">{c.progress}</span>
        <span className="text-slate-400">
          {c.of(formatNumber(done), formatNumber(videoIds.length))} · {formatNumber(pct)}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-gradient-to-l from-cyan-400 to-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
