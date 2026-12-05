import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  Clock3,
  ListVideo,
  PlayCircle,
  Youtube,
} from "lucide-react";
import {
  FREECODECAMP_COURSES,
  findFreecodecampCourse,
  freecodecampExamForCourse,
  freecodecampLessonsOfCourse,
  formatFreecodecampDuration,
  formatFreecodecampTimestamp,
} from "@/lib/freecodecamp";
import FreecodecampCourseProgress from "@/components/freecodecamp/FreecodecampCourseProgress";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الدورة غير موجودة",
    metaTitle: (t: string) => `${t} — مسار الهندسة من freeCodeCamp`,
    breadcrumb: "مسار الهندسة",
    lessons: "دروس الدورة",
    lesson: "الدرس",
    watchCourse: "الفيديو الكامل على YouTube",
    channel: "قناة freeCodeCamp",
    examTitle: "اختبار الدورة",
    examBody: "أسئلة أصلية تغطي الدورة كاملة. اجتز الاختبار بنسبة 70% أو أكثر.",
    examCta: "افتح اختبار الدورة",
    chapter: "من",
    to: "إلى",
  },
  en: {
    metaNotFound: "Course not found",
    metaTitle: (t: string) => `${t} — the freeCodeCamp engineering track`,
    breadcrumb: "Engineering track",
    lessons: "Course lessons",
    lesson: "Lesson",
    watchCourse: "The full video on YouTube",
    channel: "freeCodeCamp on YouTube",
    examTitle: "Course exam",
    examBody: "Original questions covering the whole course. Pass with 70% or more.",
    examCta: "Open the course exam",
    chapter: "From",
    to: "to",
  },
} as const;

const LEVELS = {
  beginner: { ar: "مبتدئ", en: "Beginner" },
  intermediate: { ar: "متوسط", en: "Intermediate" },
  advanced: { ar: "متقدم", en: "Advanced" },
} as const;

export function generateStaticParams() {
  return FREECODECAMP_COURSES.map((course) => ({ course: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { course: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const course = findFreecodecampCourse(params.course);
  if (!course) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? course.title : course.titleEn;
  return pageMetadata({
    locale,
    path: `/freecodecamp/course/${course.id}`,
    title: COPY[locale].metaTitle(title),
    description: locale === "ar" ? course.description : course.descriptionEn,
  });
}

export default function FreecodecampCoursePage({
  params,
}: {
  params: { course: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const course = findFreecodecampCourse(params.course);
  if (!course) notFound();
  const lessons = freecodecampLessonsOfCourse(course.id);
  const exam = freecodecampExamForCourse(course.id);
  const courseUrl = `https://www.youtube.com/watch?v=${course.youtubeId}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/freecodecamp")} className="hover:text-emerald-300">
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{isAr ? course.title : course.titleEn}</span>
      </nav>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.08] to-cyan-500/[0.07] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-emerald-300">
                {isAr ? LEVELS[course.level].ar : LEVELS[course.level].en}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
                <Clock3 className="h-3.5 w-3.5" />
                {formatFreecodecampDuration(course.duration)}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
              {isAr ? course.title : course.titleEn}
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-500" dir="auto">
              {course.originalTitle}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              {isAr ? course.description : course.descriptionEn}
            </p>
            <p className="mt-3 text-xs font-bold text-slate-400">
              {formatNumber(lessons.length)} {isAr ? "دروس" : "lessons"}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <a
              href={courseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500/25"
            >
              <Youtube className="h-4 w-4" />
              {c.watchCourse}
            </a>
            <a
              href="https://www.youtube.com/@freecodecamp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <PlayCircle className="h-4 w-4" />
              {c.channel}
            </a>
          </div>
        </div>
        <div className="mt-6">
          <FreecodecampCourseProgress lessonIds={lessons.map((lesson) => lesson.id)} />
        </div>
      </header>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-black text-white">
          <ListVideo className="h-5 w-5 text-emerald-400" />
          {c.lessons}
        </h2>
        <ol className="mt-4 space-y-3">
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <Link
                href={localePath(locale, `/freecodecamp/${lesson.id}`)}
                className="group flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.04]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 font-mono text-sm font-black text-emerald-300">
                  {String(lesson.number).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-slate-500">
                    {c.lesson} {formatNumber(lesson.number)} ·{" "}
                    {isAr ? lesson.section : lesson.sectionEn}
                  </span>
                  <span className="mt-1 block font-bold leading-6 text-white" dir="auto">
                    {isAr ? lesson.title : lesson.titleEn}
                  </span>
                </span>
                <span className="flex items-center gap-3 text-xs text-slate-500">
                  {lesson.start !== undefined && (
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Clock3 className="h-3.5 w-3.5" />
                      {formatFreecodecampTimestamp(lesson.start)}
                      {lesson.end !== undefined
                        ? `–${formatFreecodecampTimestamp(lesson.end)}`
                        : ""}
                    </span>
                  )}
                  <ArrowLeft className="h-4 w-4 text-emerald-400 ltr:rotate-180" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {exam && (
        <Link
          href={localePath(locale, `/freecodecamp/exam/${exam.id}`)}
          className="group mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-5 transition-colors hover:border-amber-400/40"
        >
          <div>
            <h2 className="text-lg font-black text-white">{c.examTitle}</h2>
            <p className="mt-1 text-xs leading-6 text-slate-400">{c.examBody}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-4 py-2.5 text-sm font-bold text-amber-200">
            {c.examCta}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </span>
        </Link>
      )}
    </div>
  );
}
