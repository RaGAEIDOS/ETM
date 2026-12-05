import Link from "@/lib/i18n/navigation";
import { Braces, CircuitBoard, Code2, Cpu, MemoryStick, Terminal } from "lucide-react";
import type { FreecodecampCourse } from "@/lib/freecodecamp";

const ICONS = {
  circuit: CircuitBoard,
  c: Code2,
  cpp: Braces,
  terminal: Terminal,
  cpu: Cpu,
  chip: MemoryStick,
} as const;

const LEVELS = {
  beginner: { ar: "مبتدئ", en: "Beginner" },
  intermediate: { ar: "متوسط", en: "Intermediate" },
  advanced: { ar: "متقدم", en: "Advanced" },
} as const;

export default function FreecodecampCourseCard({
  course,
  locale,
  lessonCount,
}: {
  course: FreecodecampCourse;
  locale: "ar" | "en";
  lessonCount: number;
}) {
  const isAr = locale === "ar";
  const Icon = ICONS[course.icon] ?? CircuitBoard;

  return (
    <Link
      href={`/freecodecamp/course/${course.id}`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.04]"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${course.color} text-ink-950`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-slate-400">
          {isAr ? LEVELS[course.level].ar : LEVELS[course.level].en}
        </span>
      </div>
      <p className="mt-4 font-mono text-[11px] font-bold text-emerald-400" dir="ltr">
        {String(course.number).padStart(2, "0")}
      </p>
      <h3 className="mt-1 text-base font-black leading-6 text-white group-hover:text-emerald-200">
        {isAr ? course.title : course.titleEn}
      </h3>
      <p className="mt-0.5 text-[11px] font-semibold text-slate-500" dir="auto">
        {course.originalTitle}
      </p>
      <p className="mt-2 flex-1 text-xs leading-6 text-slate-400">
        {isAr ? course.description : course.descriptionEn}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[11px]">
        <span className="font-bold text-slate-400">
          {lessonCount} {isAr ? "دروس" : "lessons"}
        </span>
        <span className="font-bold text-emerald-400">
          {isAr ? "افتح الدورة ←" : "Open course →"}
        </span>
      </div>
    </Link>
  );
}
