"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy, useLocale } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/progress/store";
import {
  Clock,
  ChevronLeft,
  Lightbulb,
  ListChecks,
  BookMarked,
  PenLine,
} from "lucide-react";
import type { Course, Lesson, Stage } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import Markdown from "./Markdown";
import Quiz from "./Quiz";
import LessonSidebar from "./LessonSidebar";
import LessonNav from "./LessonNav";
import CodeBlock from "./CodeBlock";

const COPY = {
  ar: {
    curriculum: "المنهج",
    lessonOf: (index: string, total: string) =>
      `الدرس ${index} من ${total}`,
    duration: (minutes: string) => `${minutes} دقيقة`,
    codeExamples: "أمثلة برمجية",
    terms: "مصطلحات الدرس",
    exercise: "تمرين تطبيقي",
    tryExercise: "جرّب التمرين في المحرر",
  },
  en: {
    curriculum: "Curriculum",
    lessonOf: (index: string, total: string) =>
      `Lesson ${index} of ${total}`,
    duration: (minutes: string) => `${minutes} min`,
    codeExamples: "Code examples",
    terms: "Lesson terms",
    exercise: "Practice exercise",
    tryExercise: "Try the exercise in the playground",
  },
} as const;

function durationMinutes(duration: string): number {
  return parseInt(duration, 10) || 0;
}

export default function LessonView({
  stage,
  course,
  lesson,
  prev,
  next,
  index,
}: {
  stage: Stage;
  course: Course;
  lesson: Lesson;
  prev: Lesson | null;
  next: Lesson | null;
  index: number;
}) {
  const { isDone, toggle } = useProgress();
  const locale = useLocale();
  const c = useCopy(COPY);
  const isAr = locale === "ar";
  const stageName = isAr ? stage.name : stage.nameEn;
  const courseTitle = isAr ? course.title : course.titleEn;
  const lessonTitle = isAr ? lesson.title : lesson.titleEn;
  const startedRef = useRef<string | null>(null);

  useEffect(() => {
    if (startedRef.current === lesson.id) return;
    startedRef.current = lesson.id;
    trackEvent("cpp", "lesson_started", { itemId: lesson.id, topic: course.id });
  }, [lesson.id, course.id]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
        <Link href="/curriculum" className="editorial-link transition-colors hover:text-cyan-300">
          {c.curriculum}
        </Link>
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        <Link
          href={`/learn/${stage.id}`}
          className="editorial-link transition-colors hover:text-cyan-300"
        >
          {stageName}
        </Link>
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        <Link
          href={`/learn/${stage.id}/${course.id}`}
          className="editorial-link transition-colors hover:text-cyan-300"
        >
          {courseTitle}
        </Link>
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{lessonTitle}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <div className="order-2 lg:order-1">
          <LessonSidebar
            stageId={stage.id}
            course={course}
            currentLessonId={lesson.id}
            isDone={isDone}
          />
        </div>

        <article className="min-w-0 order-1 lg:order-2">
          {/* Header */}
          <header className="editorial-panel editorial-reveal p-6 sm:p-8">
            <p className="editorial-kicker">
              <span>LESSON {String(index + 1).padStart(2, "0")}</span>
              <span className="editorial-kicker__slash" aria-hidden>
                /
              </span>
              <span dir="auto">{courseTitle}</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span
                className={`bg-gradient-to-l ${stage.color} px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-950`}
              >
                {stageName}
              </span>
              <span className="editorial-chip">
                {c.lessonOf(
                  formatNumber(index + 1),
                  formatNumber(course.lessons.length)
                )}
              </span>
              <span className="editorial-chip">
                <Clock className="h-3 w-3" />
                {c.duration(formatNumber(durationMinutes(lesson.duration)))}
              </span>
            </div>
            <h1
              className="editorial-title mt-6 text-3xl text-white sm:text-5xl"
              dir={isAr ? "rtl" : undefined}
            >
              {lessonTitle}
            </h1>
            {isAr && (
              <p className="mt-2 font-mono text-xs text-slate-500" dir="ltr">
                {lesson.titleEn}
              </p>
            )}
            <p className="mt-4 text-base leading-8 text-slate-400" dir="rtl">
              {lesson.description}
            </p>
          </header>

          {/* Sections */}
          <div className="mt-8 space-y-5">
            {lesson.sections.map((section, i) => (
              <section
                key={i}
                className="editorial-card editorial-card--static p-5 sm:p-8"
              >
                {section.heading && (
                  <h2
                    className="mb-5 flex items-center gap-3 text-xl font-bold text-white"
                    dir="rtl"
                  >
                    <span className="flex h-8 w-8 items-center justify-center bg-cyan-500/15 font-mono text-xs font-black text-cyan-300">
                      {formatNumber(i + 1)}
                    </span>
                    {section.heading}
                  </h2>
                )}
                <Markdown content={section.body} />
              </section>
            ))}
          </div>

          {/* Code examples (if not already in sections) */}
          {lesson.code && lesson.code.length > 0 && (
            <div className="mt-8 space-y-4">
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                <ListChecks className="h-5 w-5 text-cyan-400" />
                {c.codeExamples}
              </h2>
              {lesson.code.map((code, i) => (
                <CodeBlock
                  key={i}
                  code={code.code}
                  language={code.language}
                  title={code.title}
                />
              ))}
            </div>
          )}

          {/* Terms */}
          {lesson.terms && lesson.terms.length > 0 && (
            <div className="mt-8 border border-violet-500/20 bg-violet-500/[0.05] p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-violet-300">
                <BookMarked className="h-5 w-5" />
                {c.terms}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {lesson.terms.map((t) => (
                  <div
                    key={t.en}
                    className="border border-white/10 bg-ink-900/60 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-cyan-300" dir="ltr">
                        {t.en}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-slate-300" dir="rtl">
                      {t.ar}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exercise */}
          {lesson.exercise && (
            <div className="mt-8 border border-amber-500/20 bg-amber-500/[0.05] p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-amber-300">
                <PenLine className="h-5 w-5" />
                {c.exercise}
              </h2>
              <p className="mt-3 leading-8 text-slate-200" dir="rtl">
                {lesson.exercise}
              </p>
              <Link
                href="/playground"
                className="editorial-cta mt-4 inline-flex items-center gap-2 border border-amber-500/30 bg-amber-500/15 px-4 py-2 text-sm font-bold text-amber-300 transition-colors hover:bg-amber-500/25"
              >
                <Lightbulb className="h-4 w-4" />
                {c.tryExercise}
              </Link>
            </div>
          )}

          {/* Quiz */}
          {lesson.quiz.length > 0 && (
            <Quiz
              questions={lesson.quiz}
              track="cpp"
              itemId={lesson.id}
              topic={course.id}
            />
          )}

          {/* Navigation */}
          <LessonNav
            stageId={stage.id}
            courseId={course.id}
            prev={prev}
            next={next}
            currentId={lesson.id}
            isDone={isDone}
            toggle={toggle}
          />
        </article>
      </div>
    </div>
  );
}
