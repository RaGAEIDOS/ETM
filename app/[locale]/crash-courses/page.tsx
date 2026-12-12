import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Film,
  ListVideo,
  PlayCircle,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import {
  ALL_CRASH_VIDEOS,
  CRASH_COURSES,
  CRASH_COURSES_CREDIT,
  CRASH_COURSES_PLAYLIST_URL,
  CRASH_COURSES_CHANNEL,
  DOCUMENTARIES_CREDIT,
  DOC_VIDEOS,
} from "@/lib/crash-courses";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";
import CrashCourseProgress from "@/components/crash-courses/CrashCourseProgress";

const COPY = {
  ar: {
    metaTitle: "دورات Crash Course ووثائقيات تاريخ الحوسبة",
    metaDescription:
      "دورات Crash Course Computer Science كاملة (40 حلقة)، ومحاضرات CS50 من freeCodeCamp، وعشرة أفلام وثائقية عن تاريخ يونكس ولينكس والمصادر المفتوحة — بملخص عربي وتتبع تقدم.",
    eyebrow: "مكتبة فيديو تعليمية · عربية وإنجليزية",
    titleLead: "دورات مختصرة،",
    titleAccent: "وتاريخ الحوسبة",
    intro:
      "أربع مسارات من فيديوهات يوتيوب عامة: سلسلة Crash Course Computer Science كاملة، ومحاضرات CS50 التي نشرتها freeCodeCamp، ودورات مختصرة في بنيات البيانات والشبكات وواجهات برمجة التطبيقات، ثم عشرة أفلام وثائقية عن أنظمة التشغيل ويونكس ولينكس والمصادر المفتوحة.",
    catalogue: (videos: number, courses: number) =>
      `${formatNumber(videos)} فيديو · ${formatNumber(courses)} مسارات`,
    watch: "قائمة التشغيل الرسمية",
    channel: "قناة CrashCourse",
    coursesTitle: "المسارات",
    coursesIntro: "ابدأ من أي مسار — كل فيديو يُفتح داخل المنصة بضغطة واحدة ويُحفظ موضعك تلقائيًا.",
    videos: (n: number) => `${formatNumber(n)} فيديو`,
    start: "افتح المسار",
    docsTitle: "عشرة أفلام وثائقية",
    docsIntro:
      "قصص يونكس ولينكس وجنو والبرمجيات الحرة من أرشيف AT&T ومتحف تاريخ الحاسوب ومخرجين مستقلين.",
    docsCount: "10 أفلام ومقابلات",
    allVideos: "كل الفيديوهات",
    creditTitle: "حقوق المصادر",
    creditNote:
      "الفيديوهات مملوكة لأصحابها على YouTube. نضع روابط وتضميمًا تعليميًا فقط؛ لا ننزّل الفيديوهات ولا نعيد نشرها، وليس لنا أي ارتباط بالقنوات أو الأفلام.",
  },
  en: {
    metaTitle: "Crash Courses & computing-history documentaries",
    metaDescription:
      "The full Crash Course Computer Science series (40 episodes), Harvard CS50 lectures from freeCodeCamp, and ten documentaries about Unix, Linux and open-source history — with original summaries and progress tracking.",
    eyebrow: "Educational video library · Arabic & English",
    titleLead: "Crash courses,",
    titleAccent: "and the story of computing",
    intro:
      "Four paths built from public YouTube videos: the complete Crash Course Computer Science series, Harvard CS50 lectures published by freeCodeCamp, short courses on data structures, networks and APIs, and ten documentaries about operating systems, Unix, Linux and open source.",
    catalogue: (videos: number, courses: number) =>
      `${formatNumber(videos)} videos · ${formatNumber(courses)} paths`,
    watch: "Official playlist",
    channel: "CrashCourse channel",
    coursesTitle: "The paths",
    coursesIntro: "Start anywhere — every video opens inside the platform with one click and your position is saved automatically.",
    videos: (n: number) => `${formatNumber(n)} videos`,
    start: "Open path",
    docsTitle: "Ten documentaries",
    docsIntro:
      "Stories of Unix, Linux, GNU and free software from the AT&T Archives, the Computer History Museum and independent filmmakers.",
    docsCount: "10 films & interviews",
    allVideos: "All videos",
    creditTitle: "Source credits",
    creditNote:
      "All videos belong to their creators on YouTube. We only link and embed them for reference; nothing is downloaded or re-hosted, and we are not affiliated with any channel or film.",
  },
} as const;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return pageMetadata({
    locale,
    path: "/crash-courses",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default function CrashCoursesHubPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="editorial-panel editorial-reveal mx-auto mb-10 max-w-4xl p-6 text-center sm:p-10">
        <span className="editorial-chip border-amber-500/30 text-amber-300">
          <Sparkles className="h-4 w-4" />
          {c.eyebrow}
        </span>
        <h1 className="editorial-title mt-5 text-4xl text-white sm:text-6xl">
          {c.titleLead}{" "}
          <span className="gradient-text">{c.titleAccent}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-400">{c.intro}</p>
        <p className="mt-4 font-mono text-sm font-bold text-amber-300">
          {c.catalogue(ALL_CRASH_VIDEOS.length, CRASH_COURSES.length)}
        </p>
        <div className="mx-auto mt-6 max-w-2xl">
          <CrashCourseProgress videoIds={ALL_CRASH_VIDEOS.map((v) => v.id)} />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <a
            href={CRASH_COURSES_PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="editorial-cta inline-flex items-center gap-2 border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 hover:text-white"
          >
            <ListVideo className="h-5 w-5 text-amber-400" />
            {c.watch}
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={CRASH_COURSES_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-300"
          >
            {c.channel}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="mb-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-black text-white">
              <BookOpen className="h-6 w-6 text-cyan-400" />
              {c.coursesTitle}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">{c.coursesIntro}</p>
          </div>
          <span className="editorial-chip">{c.allVideos}</span>
        </div>
        <div className="editorial-grid">
          {CRASH_COURSES.map((course) => (
            <Link
              key={course.id}
              href={localePath(locale, `/crash-courses/course/${course.id}`)}
              className="editorial-card group flex flex-col p-6 transition-colors hover:bg-white/[0.04]"
            >
              <span className="editorial-kicker">
                {course.kind === "documentary" ? <Film className="h-3.5 w-3.5" /> : <PlayCircle className="h-3.5 w-3.5" />}
                {course.channel}
              </span>
              <h3 className="mt-4 text-xl font-black leading-snug text-white" dir="auto">
                {isAr ? course.title : course.titleEn}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-slate-500" dir="ltr">
                {course.originalTitle}
              </p>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                {isAr ? course.description : course.descriptionEn}
              </p>
              <span className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs font-bold text-cyan-300">
                {c.videos(course.videoCount)}
                <ArrowLeft className="h-4 w-4 ltr:rotate-180 transition-transform group-hover:-translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-black text-white">
              <Film className="h-6 w-6 text-amber-400" />
              {c.docsTitle}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">{c.docsIntro}</p>
          </div>
          <span className="editorial-chip border-amber-500/30 text-amber-300">{c.docsCount}</span>
        </div>
        <ol className="editorial-grid">
          {DOC_VIDEOS.map((video) => (
            <li key={video.id}>
              <Link
                href={localePath(locale, `/crash-courses/${video.id}`)}
                className="editorial-card editorial-row group flex h-full items-start gap-4 p-5 transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-amber-500/15 font-mono text-sm font-black text-amber-300">
                  {String(video.number).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-6 text-white" dir="auto">
                    {isAr ? video.title : video.titleEn}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500" dir="auto">
                    {video.channel}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-400">
                    {isAr ? video.summary : video.summaryEn}
                  </span>
                </span>
                <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-amber-400 ltr:rotate-180" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="editorial-panel p-6">
        <h2 className="text-lg font-black text-white">{c.creditTitle}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-400">{c.creditNote}</p>
        <bdi dir="ltr" className="mt-4 block border-t border-white/10 pt-4 text-start font-mono text-xs leading-6 text-slate-400">
          {CRASH_COURSES_CREDIT}
        </bdi>
        <bdi dir="ltr" className="mt-2 block text-start font-mono text-xs leading-6 text-slate-500">
          {DOCUMENTARIES_CREDIT}
        </bdi>
      </section>
    </div>
  );
}
