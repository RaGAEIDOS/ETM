import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, GraduationCap, Layers3, RefreshCw, Youtube } from "lucide-react";
import {
  FREECODECAMP_CHANNEL,
  FREECODECAMP_COURSES,
  FREECODECAMP_FINAL_EXAM,
  FREECODECAMP_TOTAL_EXAM_QUESTIONS,
  FREECODECAMP_TOTAL_LESSONS,
  freecodecampLessonsOfCourse,
} from "@/lib/freecodecamp";
import FreecodecampCourseCard from "@/components/freecodecamp/FreecodecampCourseCard";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "مسار الهندسة من freeCodeCamp — ETM",
    metaDescription:
      "ست دورات من freeCodeCamp.org في مسار تفاعلي واحد: الإلكترونيات، C، C++، لينكس، Arduino وتعريفات أجهزة لينكس. ملخصات أصلية وتمارين واختبارات، والفيديوهات على YouTube الرسمي فقط.",
    eyebrow: "مسار جديد · ست دورات من freeCodeCamp.org",
    titleLead: "مسار",
    titleAccent: "الهندسة",
    intro:
      "من الكهرباء إلى نواة لينكس: ست دورات متدرجة من freeCodeCamp.org في مسار واحد. كل درس له ملخص أصلي ومصطلحات وتمرين، وكل دورة لها اختبار، ثم اختبار نهائي يجمع المسار كله.",
    channel: "قناة freeCodeCamp على YouTube",
    stats: {
      courses: "دورات",
      lessons: "درسًا",
      questions: "سؤال اختبار",
    },
    reviewTitle: "مراجعة المصطلحات",
    reviewBody: "المصطلحات المستحقة اليوم من نظام المراجعة المتباعدة.",
    reviewCta: "افتح المراجعة",
    courses: "الدورات الست",
    finalTitle: "الاختبار النهائي",
    finalBody:
      "اختبار شامل من 15 سؤالًا يغطي الدورات الست. اجتزه بنسبة 70% أو أكثر لتثبيت المسار كاملًا.",
    finalCta: "افتح الاختبار النهائي",
    note: "الفيديوهات تُعرض عبر مشغّل YouTube الرسمي لـ freeCodeCamp. الملخصات والمصطلحات والتمارين والأسئلة من كتابة ETM الأصلية، ولم تُراجع بعد مقابل الفيديوهات.",
  },
  en: {
    metaTitle: "The freeCodeCamp engineering track — ETM",
    metaDescription:
      "Six freeCodeCamp.org courses in one interactive track: electronics, C, C++, Linux, Arduino and Linux device drivers. Original summaries, practice and exams — official YouTube videos only.",
    eyebrow: "New track · six freeCodeCamp.org courses",
    titleLead: "The engineering",
    titleAccent: "track",
    intro:
      "From electricity to the Linux kernel: six progressive freeCodeCamp.org courses in one track. Every lesson has an original summary, key terms and practice; every course has an exam, followed by a final exam across the whole track.",
    channel: "freeCodeCamp on YouTube",
    stats: {
      courses: "courses",
      lessons: "lessons",
      questions: "exam questions",
    },
    reviewTitle: "Key-term review",
    reviewBody: "Terms due today from the spaced-repetition queue.",
    reviewCta: "Open review",
    courses: "The six courses",
    finalTitle: "The final exam",
    finalBody:
      "A 15-question exam covering all six courses. Pass with 70% or more to seal the whole track.",
    finalCta: "Open the final exam",
    note: "Every video plays through freeCodeCamp's official YouTube player. Summaries, terms, practice and questions are original ETM writing and have not yet been checked against the videos.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return pageMetadata({
    locale,
    path: "/freecodecamp",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default function FreecodecampHubPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.09] via-transparent to-cyan-500/[0.09] p-6 sm:p-10">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">
          {c.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-6xl">
          {c.titleLead} <span className="text-emerald-300">{c.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">{c.intro}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={FREECODECAMP_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            <Youtube className="h-4 w-4 text-rose-400" />
            {c.channel}
          </a>
          <span
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-500"
            dir="ltr"
          >
            @freecodecamp
          </span>
        </div>
        <dl className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
          {[
            { value: FREECODECAMP_COURSES.length, label: c.stats.courses },
            { value: FREECODECAMP_TOTAL_LESSONS, label: c.stats.lessons },
            { value: FREECODECAMP_TOTAL_EXAM_QUESTIONS, label: c.stats.questions },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-2xl font-black text-white" dir="ltr">
                {formatNumber(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Link
        href={localePath(locale, "/freecodecamp/review")}
        className="group mt-6 flex items-center gap-4 rounded-2xl border border-violet-500/20 bg-gradient-to-l from-violet-500/[0.08] to-emerald-500/[0.05] p-5 transition-colors hover:border-violet-400/40"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
          <RefreshCw className="h-6 w-6" />
        </span>
        <span className="min-w-0">
          <span className="block font-black text-white">{c.reviewTitle}</span>
          <span className="mt-1 block text-xs leading-6 text-slate-400">{c.reviewBody}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-violet-300">
            {c.reviewCta}
            <ArrowLeft className="h-3.5 w-3.5 ltr:rotate-180" />
          </span>
        </span>
      </Link>

      <section className="mt-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
            <Layers3 className="h-5 w-5" />
          </span>
          <h2 className="text-2xl font-black text-white">{c.courses}</h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FREECODECAMP_COURSES.map((course) => (
            <FreecodecampCourseCard
              key={course.id}
              course={course}
              locale={locale}
              lessonCount={freecodecampLessonsOfCourse(course.id).length}
            />
          ))}
        </div>
      </section>

      <Link
        href={localePath(locale, `/freecodecamp/exam/${FREECODECAMP_FINAL_EXAM.id}`)}
        className="group mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-amber-500/25 bg-gradient-to-l from-amber-500/[0.08] to-emerald-500/[0.06] p-6 transition-colors hover:border-amber-400/40"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
            <Award className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl font-black text-white">{c.finalTitle}</h2>
            <p className="mt-1 max-w-2xl text-xs leading-6 text-slate-400">{c.finalBody}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-black text-ink-950">
          {c.finalCta}
          <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
        </span>
      </Link>

      <p className="mt-8 flex items-start gap-2 text-xs leading-7 text-slate-500">
        <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
        {c.note}
      </p>
    </div>
  );
}
