import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ListVideo, PlayCircle, Youtube } from "lucide-react";
import {
  CRASH_COURSES,
  crashVideosOfCourse,
  findCrashCourse,
} from "@/lib/crash-courses";
import CrashCourseCredit from "@/components/crash-courses/CrashCourseCredit";
import CrashCourseProgress from "@/components/crash-courses/CrashCourseProgress";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "المسار غير موجود",
    metaTitle: (t: string) => `${t} — دورات Crash Course`,
    breadcrumb: "الدورات المختصرة",
    videos: (n: number) => `${formatNumber(n)} فيديو في المسار`,
    watch: "القائمة على YouTube",
    channel: "القناة الأصلية",
    lessons: "فيديوهات المسار",
    lesson: "الفيديو",
    start: "ابدأ المشاهدة",
    unreviewed: "لم تُراجع بعد",
  },
  en: {
    metaNotFound: "Path not found",
    metaTitle: (t: string) => `${t} — Crash Courses`,
    breadcrumb: "Crash courses",
    videos: (n: number) => `${formatNumber(n)} videos in this path`,
    watch: "Playlist on YouTube",
    channel: "Original channel",
    lessons: "Videos in this path",
    lesson: "Video",
    start: "Start watching",
    unreviewed: "Not reviewed",
  },
} as const;

export function generateStaticParams() {
  return CRASH_COURSES.map((course) => ({ course: course.id }));
}

export async function generateMetadata({ params }: { params: { course: string; locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  const course = findCrashCourse(params.course);
  if (!course) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? course.title : course.titleEn;
  return pageMetadata({
    locale,
    path: `/crash-courses/course/${course.id}`,
    title: COPY[locale].metaTitle(title),
    description: locale === "ar" ? course.description : course.descriptionEn,
  });
}

export default function CrashCoursePage({ params }: { params: { course: string; locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const course = findCrashCourse(params.course);
  if (!course) notFound();
  const videos = crashVideosOfCourse(course.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/crash-courses")} className="hover:text-amber-300">
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{isAr ? course.title : course.titleEn}</span>
      </nav>

      <header className="editorial-panel p-6 sm:p-8">
        <span className="editorial-chip border-amber-500/30 text-amber-300">
          {course.kind === "documentary" ? <PlayCircle className="h-3.5 w-3.5" /> : <ListVideo className="h-3.5 w-3.5" />}
          {course.channel}
        </span>
        <h1 className="editorial-title mt-4 text-3xl text-white sm:text-4xl" dir="auto">
          {isAr ? course.title : course.titleEn}
        </h1>
        <p className="mt-2 font-mono text-sm text-slate-500" dir="ltr">
          {course.originalTitle}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
          {isAr ? course.description : course.descriptionEn}
        </p>
        <p className="mt-3 text-xs font-bold text-slate-400">{c.videos(course.videoCount)}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {course.playlistUrl && (
            <a
              href={course.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-cta inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
            >
              <Youtube className="h-4 w-4 text-amber-400" />
              {c.watch}
            </a>
          )}
          <a
            href={course.channelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
          >
            <PlayCircle className="h-4 w-4" />
            {c.channel}
          </a>
        </div>
        <div className="mt-6">
          <CrashCourseProgress videoIds={videos.map((v) => v.id)} />
        </div>
      </header>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-black text-white">
          <ListVideo className="h-5 w-5 text-amber-400" />
          {c.lessons}
        </h2>
        <ol className="mt-4 space-y-3">
          {videos.map((video) => (
            <li key={video.id}>
              <Link
                href={localePath(locale, `/crash-courses/${video.id}`)}
                className="editorial-card editorial-row group flex flex-wrap items-center gap-4 p-4 transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-500/10 font-mono text-sm font-black text-amber-300">
                  {String(video.number).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-slate-500">
                    {c.lesson} {formatNumber(video.number)}
                    {!video.reviewed && (
                      <span className="ms-2 text-amber-400/80">· {c.unreviewed}</span>
                    )}
                  </span>
                  <span className="mt-1 block font-bold leading-6 text-white" dir="auto">
                    {isAr ? video.title : video.titleEn}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-slate-500" dir="ltr">
                    {video.originalTitle}
                  </span>
                </span>
                <span className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{c.start}</span>
                  <ArrowLeft className="h-4 w-4 text-amber-400 ltr:rotate-180" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <CrashCourseCredit course={course} />
    </div>
  );
}
