"use client";

import { Check, Circle } from "lucide-react";
import { useCopy } from "@/lib/i18n/context";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: { done: "تمت المشاهدة", todo: "حدّد كمشاهدة", hint: "يُحفظ في تقدّمك الخاص" },
  en: { done: "Watched", todo: "Mark as watched", hint: "Saved to your own progress" },
} as const;

export default function CrashCourseCompletion({ videoId, courseId }: { videoId: string; courseId: string }) {
  const c = useCopy(COPY);
  const { isDone, toggle } = useProgressStore();
  const done = isDone("crash-courses", videoId);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => toggle("crash-courses", videoId, courseId)}
        data-testid="crash-course-complete"
        aria-pressed={done}
        className={`editorial-cta inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-sm font-bold transition-colors ${
          done
            ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
            : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
        }`}
      >
        {done ? <Check className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
        {done ? c.done : c.todo}
      </button>
      <span className="text-xs text-slate-500">{c.hint}</span>
    </div>
  );
}
