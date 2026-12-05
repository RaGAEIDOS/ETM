import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, ChevronLeft, ChevronRight, Clock3, PlayCircle } from "lucide-react";
import {
  FREECODECAMP_LESSONS,
  findFreecodecampCourse,
  findFreecodecampLesson,
  freecodecampExamForCourse,
  freecodecampLessonsOfCourse,
  formatFreecodecampTimestamp,
} from "@/lib/freecodecamp";
import FreecodecampVideoFacade from "@/components/freecodecamp/FreecodecampVideoFacade";
import FreecodecampLessonPanel from "@/components/freecodecamp/FreecodecampLessonPanel";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الدرس غير موجود",
    metaTitle: (t: string) => `${t} — مسار الهندسة من freeCodeCamp`,
    breadcrumb: "مسار الهندسة",
    lesson: (n: string) => `الدرس ${n}`,
    watch: "شاهد على YouTube",
    course: "الفيديو الكامل للدورة",
    previous: "الدرس السابق",
    next: "الدرس التالي",
    ended: "أكملت كل دروس هذه الدورة!",
    exam: "اختبار الدورة",
    unreviewed: "لم تُراجع",
  },
  en: {
    metaNotFound: "Lesson not found",
    metaTitle: (t: string) => `${t} — the freeCodeCamp engineering track`,
    breadcrumb: "Engineering track",
    lesson: (n: string) => `Lesson ${n}`,
    watch: "Watch on YouTube",
    course: "The full course video",
    previous: "Previous lesson",
    next: "Next lesson",
    ended: "You finished every lesson in this course!",
    exam: "Course exam",
    unreviewed: "Not reviewed",
  },
} as const;

export function generateStaticParams() {
  return FREECODECAMP_LESSONS.map((lesson) => ({ lesson: lesson.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { lesson: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const lesson = findFreecodecampLesson(params.lesson);
  if (!lesson) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? lesson.title : lesson.titleEn;
  return pageMetadata({
    locale,
    path: `/freecodecamp/${lesson.id}`,
    title: COPY[locale].metaTitle(title),
    description: locale === "ar" ? lesson.summary : lesson.summaryEn,
  });
}

export default function FreecodecampLessonPage({
  params,
}: {
  params: { lesson: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const lesson = findFreecodecampLesson(params.lesson);
  if (!lesson) notFound();
  const course = findFreecodecampCourse(lesson.courseId);
  if (!course) notFound();
  const courseUrl = `https://www.youtube.com/watch?v=${course.youtubeId}`;
  const exam = freecodecampExamForCourse(course.id);

  const lessons = freecodecampLessonsOfCourse(course.id);
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
  const title = isAr ? lesson.title : lesson.titleEn;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/freecodecamp")} className="hover:text-emerald-300">
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <Link
          href={localePath(locale, `/freecodecamp/course/${course.id}`)}
          className="hover:text-emerald-300"
        >
          {isAr ? course.title : course.titleEn}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{c.lesson(formatNumber(lesson.number))}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-l from-emerald-400 to-teal-500 px-3 py-1 text-xs font-black text-ink-950">
            {isAr ? course.shortTitle : course.shortTitleEn}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
            {c.lesson(formatNumber(lesson.number))}
          </span>
          {lesson.start !== undefined && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400" dir="ltr">
              <Clock3 className="h-3 w-3" />
              {formatFreecodecampTimestamp(lesson.start)}
              {lesson.end !== undefined ? `–${formatFreecodecampTimestamp(lesson.end)}` : ""}
            </span>
          )}
          {!lesson.reviewed && (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-200">
              {c.unreviewed}
            </span>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl" dir="auto">
          {title}
        </h1>
        <p className="mt-1 font-mono text-sm text-slate-500" dir={isAr ? "ltr" : "rtl"}>
          {isAr ? lesson.titleEn : lesson.title}
        </p>
        <p className="mt-2 text-xs font-semibold text-slate-600" dir="auto">
          {lesson.originalTitle}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={lesson.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            <PlayCircle className="h-5 w-5 text-emerald-400" />
            {c.watch}
          </a>
          <a
            href={courseUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-400 hover:text-white"
          >
            {c.course}
          </a>
        </div>
      </header>

      <div className="mt-6">
        <FreecodecampVideoFacade
          youtubeId={lesson.youtubeId}
          title={title}
          videoId={lesson.id}
          courseId={lesson.courseId}
          watchUrl={lesson.youtube}
          start={lesson.start}
          end={lesson.end}
        />
      </div>
      <FreecodecampLessonPanel lesson={lesson} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {prev ? (
          <Link
            href={localePath(locale, `/freecodecamp/${prev.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 hover:text-white"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            {c.previous}
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={localePath(locale, `/freecodecamp/${next.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/25 hover:bg-white/10"
          >
            {c.next}
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </Link>
        ) : exam ? (
          <Link
            href={localePath(locale, `/freecodecamp/exam/${exam.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-4 py-3 text-sm font-bold text-amber-200 ring-1 ring-amber-500/25 hover:bg-amber-500/25"
          >
            <Award className="h-4 w-4" />
            {c.exam}
          </Link>
        ) : (
          <span className="text-sm text-slate-500">{c.ended}</span>
        )}
      </div>
    </div>
  );
}
