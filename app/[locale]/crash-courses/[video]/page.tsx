import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, ExternalLink, PlayCircle, Sparkles } from "lucide-react";
import {
  ALL_CRASH_VIDEOS,
  crashVideosOfCourse,
  findCrashCourse,
  findCrashVideo,
} from "@/lib/crash-courses";
import CrashCourseVideoFacade from "@/components/crash-courses/CrashCourseVideoFacade";
import CrashCourseCredit from "@/components/crash-courses/CrashCourseCredit";
import CrashCourseCompletion from "@/components/crash-courses/CrashCourseCompletion";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الفيديو غير موجود",
    metaTitle: (t: string) => `${t} — دورات Crash Course`,
    breadcrumb: "الدورات المختصرة",
    lesson: (n: string) => `الفيديو ${n}`,
    watch: "شاهد على YouTube",
    previous: "الفيديو السابق",
    next: "الفيديو التالي",
    ended: "أكملت كل فيديوهات هذا المسار!",
    summary: "ملخص",
    terms: "مصطلحات أساسية",
    unreviewed: "لم تُراجع بعد",
    unreviewedBody: "الملخص كتابةٌ أصليةٌ اعتمادًا على عنوان الفيديو ووصفه العام، ولم يراجعه إنسان بعد.",
    creditVideo: "شاهد الفيديو الأصلي",
    creditPlaylist: "قائمة التشغيل الأصلية",
  },
  en: {
    metaNotFound: "Video not found",
    metaTitle: (t: string) => `${t} — Crash Courses`,
    breadcrumb: "Crash courses",
    lesson: (n: string) => `Video ${n}`,
    watch: "Watch on YouTube",
    previous: "Previous video",
    next: "Next video",
    ended: "You finished every video in this path!",
    summary: "Summary",
    terms: "Key terms",
    unreviewed: "Not reviewed",
    unreviewedBody: "The summary is original writing based on the public title and description; no human has reviewed it yet.",
    creditVideo: "Watch the original video",
    creditPlaylist: "The original playlist",
  },
} as const;

export function generateStaticParams() {
  return ALL_CRASH_VIDEOS.map((video) => ({ video: video.id }));
}

export async function generateMetadata({ params }: { params: { video: string; locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  const video = findCrashVideo(params.video);
  if (!video) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? video.title : video.titleEn;
  return pageMetadata({
    locale,
    path: `/crash-courses/${video.id}`,
    title: COPY[locale].metaTitle(title),
    description: locale === "ar" ? video.summary : video.summaryEn,
  });
}

export default function CrashCourseVideoPage({ params }: { params: { video: string; locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const video = findCrashVideo(params.video);
  if (!video) notFound();
  const course = findCrashCourse(video.courseId);
  if (!course) notFound();

  const videos = crashVideosOfCourse(course.id);
  const index = videos.findIndex((v) => v.id === video.id);
  const prev = index > 0 ? videos[index - 1] : null;
  const next = index >= 0 && index < videos.length - 1 ? videos[index + 1] : null;
  const title = isAr ? video.title : video.titleEn;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/crash-courses")} className="hover:text-amber-300">
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <Link href={localePath(locale, `/crash-courses/course/${course.id}`)} className="hover:text-amber-300">
          {isAr ? course.title : course.titleEn}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{c.lesson(formatNumber(video.number))}</span>
      </nav>

      <header className="editorial-panel p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-gradient-to-l from-amber-400 to-orange-500 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-ink-950">
            {isAr ? course.title : course.titleEn}
          </span>
          <span className="editorial-chip">{c.lesson(formatNumber(video.number))}</span>
          {!video.reviewed && <span className="editorial-chip border-amber-500/30 text-amber-300">{c.unreviewed}</span>}
        </div>
        <h1 className="editorial-title mt-5 text-3xl text-white sm:text-4xl" dir="auto">
          {title}
        </h1>
        <p className="mt-2 font-mono text-xs text-slate-500" dir="ltr">
          {video.originalTitle}
        </p>
        <p className="mt-1 text-xs text-slate-600" dir="auto">{video.channel}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={video.youtube}
            target="_blank"
            rel="noreferrer"
            className="editorial-cta inline-flex items-center gap-2 border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            <PlayCircle className="h-5 w-5 text-amber-400" />
            {c.watch}
            <ExternalLink className="h-4 w-4" />
          </a>
          <CrashCourseCompletion videoId={video.id} courseId={course.id} />
        </div>
      </header>

      <div className="mt-6">
        <CrashCourseVideoFacade
          youtubeId={video.youtubeId}
          title={title}
          videoId={video.id}
          courseId={course.id}
          watchUrl={video.youtube}
        />
      </div>

      <section className="editorial-card mt-8 p-5 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white">
          <Sparkles className="h-5 w-5 text-amber-400" />
          {c.summary}
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-300" dir={isAr ? "rtl" : "ltr"}>
          {isAr ? video.summary : video.summaryEn}
        </p>
        {!video.reviewed && (
          <p className="mt-3 border border-amber-500/20 bg-amber-500/[0.06] px-4 py-2 text-xs leading-6 text-amber-200/90">
            {c.unreviewedBody}
          </p>
        )}
        <h3 className="mt-6 text-sm font-black uppercase tracking-widest text-slate-400">{c.terms}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {video.terms.map((term) => (
            <li key={term.en} className="editorial-chip" dir="ltr">
              <bdi>{term.en}</bdi>
              <span className="text-slate-600">/</span>
              <bdi dir="rtl">{term.ar}</bdi>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <Link
            href={localePath(locale, `/crash-courses/${prev.id}`)}
            className="inline-flex items-center gap-2 border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 hover:text-white"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            {c.previous}
          </Link>
        ) : <span aria-hidden="true" />}
        {next ? (
          <Link
            href={localePath(locale, `/crash-courses/${next.id}`)}
            className="inline-flex items-center gap-2 bg-white/5 px-4 py-3 text-sm font-bold text-amber-300 ring-1 ring-amber-500/25 hover:bg-white/10"
          >
            {c.next}
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </Link>
        ) : <span className="text-sm text-slate-500">{c.ended}</span>}
      </div>

      <CrashCourseCredit
        course={course}
        video={video}
        videoLabel={c.creditVideo}
        playlistLabel={c.creditPlaylist}
      />
    </div>
  );
}
