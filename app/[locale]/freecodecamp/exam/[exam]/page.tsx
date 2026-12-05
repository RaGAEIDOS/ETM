import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, ChevronRight, GraduationCap } from "lucide-react";
import {
  FREECODECAMP_COURSE_EXAMS,
  FREECODECAMP_FINAL_EXAM,
  findFreecodecampCourse,
  findFreecodecampExam,
} from "@/lib/freecodecamp";
import FreecodecampExam from "@/components/freecodecamp/FreecodecampExam";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الاختبار غير موجود",
    breadcrumb: "مسار الهندسة",
    finalBadge: "اختبار نهائي",
    courseBadge: "اختبار دورة",
    questions: (n: string) => `${n} سؤالًا`,
    backCourse: "العودة إلى الدورة",
    backHub: "العودة إلى المسار",
    courseExams: "اختبارات الدورات",
  },
  en: {
    metaNotFound: "Exam not found",
    breadcrumb: "Engineering track",
    finalBadge: "Final exam",
    courseBadge: "Course exam",
    questions: (n: string) => `${n} questions`,
    backCourse: "Back to the course",
    backHub: "Back to the track",
    courseExams: "Course exams",
  },
} as const;

export function generateStaticParams() {
  return [...FREECODECAMP_COURSE_EXAMS, FREECODECAMP_FINAL_EXAM].map((exam) => ({
    exam: exam.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { exam: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const exam = findFreecodecampExam(params.exam);
  if (!exam) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? exam.title : exam.titleEn;
  return pageMetadata({
    locale,
    path: `/freecodecamp/exam/${exam.id}`,
    title,
    description: locale === "ar" ? exam.description : exam.descriptionEn,
  });
}

export default function FreecodecampExamPage({
  params,
}: {
  params: { exam: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const exam = findFreecodecampExam(params.exam);
  if (!exam) notFound();
  const course = exam.courseId ? findFreecodecampCourse(exam.courseId) : undefined;
  const title = isAr ? exam.title : exam.titleEn;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/freecodecamp")} className="hover:text-emerald-300">
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        {course && (
          <>
            <Link
              href={localePath(locale, `/freecodecamp/course/${course.id}`)}
              className="hover:text-emerald-300"
            >
              {isAr ? course.title : course.titleEn}
            </Link>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </>
        )}
        <span className="text-slate-300">{title}</span>
      </nav>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/[0.08] to-emerald-500/[0.06] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-wide text-amber-300">
            <Award className="h-3.5 w-3.5" />
            {exam.kind === "final" ? c.finalBadge : c.courseBadge}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-bold text-slate-400">
            {c.questions(formatNumber(exam.questions.length))}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
          {isAr ? exam.description : exam.descriptionEn}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {course && (
            <Link
              href={localePath(locale, `/freecodecamp/course/${course.id}`)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200"
            >
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              {c.backCourse}
            </Link>
          )}
          <Link
            href={localePath(locale, "/freecodecamp")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            {c.backHub}
          </Link>
        </div>
      </header>

      <div className="mt-6">
        <FreecodecampExam exam={exam} />
      </div>

      {exam.kind === "final" && (
        <section className="mt-8">
          <h2 className="text-lg font-black text-white">{c.courseExams}</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {FREECODECAMP_COURSE_EXAMS.map((courseExam) => {
              const courseExamCourse = courseExam.courseId
                ? findFreecodecampCourse(courseExam.courseId)
                : undefined;
              return (
                <Link
                  key={courseExam.id}
                  href={localePath(locale, `/freecodecamp/exam/${courseExam.id}`)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-bold text-slate-300 hover:border-emerald-400/40 hover:text-white"
                >
                  <span>
                    {isAr
                      ? courseExam.title
                      : (courseExamCourse?.titleEn ?? courseExam.titleEn)}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-emerald-400 rtl:rotate-180" />
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
