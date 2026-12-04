import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  PlayCircle,
  ChevronRight,
  ChevronLeft,
  Terminal,
} from "lucide-react";
import {
  LINUX_SECTIONS,
  findLinuxCourse,
  findLinuxVideo,
  linuxVideos,
} from "@/lib/linux-videos";
import LinuxVideoFacade from "@/components/linux/LinuxVideoFacade";
import LinuxCompletionBar from "@/components/linux/LinuxCompletionBar";
import LinuxLessonPanel from "@/components/linux/LinuxLessonPanel";
import LinuxCredit from "@/components/linux/LinuxCredit";
import { formatNumber, localePath } from "@/lib/i18n/config";
import {
  AHMED_EID_CHANNEL,
  AHMED_EID_COURSE,
  AHMED_EID_COURSE_ID,
  AHMED_EID_CREDIT,
  ahmedEidChapters,
  findAhmedEidChapter,
} from "@/lib/linux-chapters";
import {
  SECURITY_CHANNEL,
  SECURITY_COURSE,
  SECURITY_COURSE_ID,
  SECURITY_CREDIT,
  findSecurityChapter,
  securityChapters,
} from "@/lib/linux-security";
import {
  YOCTO_CHANNEL,
  YOCTO_COURSE,
  YOCTO_COURSE_ID,
  YOCTO_CREDIT,
  findYoctoVideo,
  yoctoVideos,
} from "@/lib/linux-yocto";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الفيديو غير موجود",
    metaTitle: (id: string, title: string) => `درس ${id}: ${title}`,
    breadcrumb: "قسم لينكس",
    videoBadge: (n: string) => `فيديو ${n} من 53`,
    watch: "شاهد على YouTube",
    playlist: "قائمة التشغيل على YouTube",
    previous: "الفيديو السابق",
    next: "الفيديو التالي",
    ended: "أنهيت كل فيديوهات الدورة!",
    backToHub: "العودة إلى قسم لينكس",
    creditVideo: "مشاهدة الفيديو الأصلي",
    creditPlaylist: "مشاهدة قائمة التشغيل كاملة",
  },
  en: {
    metaNotFound: "Video not found",
    metaTitle: (id: string, title: string) => `Lesson ${id}: ${title}`,
    breadcrumb: "Linux section",
    videoBadge: (n: string) => `Video ${n} of 53`,
    watch: "Watch on YouTube",
    playlist: "Full playlist on YouTube",
    previous: "Previous video",
    next: "Next video",
    ended: "You finished every video in this course!",
    backToHub: "Back to the Linux section",
    creditVideo: "Watch the original video",
    creditPlaylist: "Watch the full playlist",
  },
} as const;

/** Course order = publication order on the playlist. */
const orderedVideos = [...linuxVideos].sort((a, b) => a.number - b.number);

export function generateStaticParams() {
  return [...linuxVideos, ...ahmedEidChapters, ...yoctoVideos, ...securityChapters].map((v) => ({ video: v.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { video: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const v =
    findLinuxVideo(params.video) ??
    findAhmedEidChapter(params.video) ??
    findYoctoVideo(params.video) ??
    findSecurityChapter(params.video);
  if (!v) return { title: COPY[locale].metaNotFound };
  return pageMetadata({
    locale,
    path: `/linux/${v.id}`,
    title: COPY[locale].metaTitle(String(v.number), v.title),
    description: v.summary,
  });
}

export default function LinuxVideoPage({
  params,
}: {
  params: { video: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const ahmed = findAhmedEidChapter(params.video);
  const yocto = findYoctoVideo(params.video);
  const security = findSecurityChapter(params.video);
  const v = findLinuxVideo(params.video) ?? ahmed ?? yocto ?? security;
  if (!v) notFound();
  const courseId = ahmed
    ? AHMED_EID_COURSE_ID
    : yocto
      ? YOCTO_COURSE_ID
      : security
        ? SECURITY_COURSE_ID
        : "linux-2021";
  const course = ahmed
    ? AHMED_EID_COURSE
    : yocto
      ? YOCTO_COURSE
      : security
        ? SECURITY_COURSE
        : findLinuxCourse("linux-2021");
  const section = LINUX_SECTIONS.find((s) => s.id === v.section);
  const navigation = ahmed
    ? ahmedEidChapters
    : yocto
      ? [...yoctoVideos].sort((a, b) => a.number - b.number)
      : security
        ? [...securityChapters].sort((a, b) => (a.start ?? 0) - (b.start ?? 0))
        : orderedVideos;
  const badge = ahmed
    ? `${formatNumber(v.number)} / ${formatNumber(ahmedEidChapters.length)}`
    : yocto
      ? c.videoBadge(`${formatNumber(v.number)} / ${formatNumber(yoctoVideos.length)}`)
      : security
        ? `${formatNumber(v.number)} / ${formatNumber(securityChapters.length)}`
        : c.videoBadge(formatNumber(v.number));
  const showLab = ahmed
    ? Boolean(v.labSection)
    : yocto
      ? false
      : security
        ? Boolean(v.labSection)
        : true;
  const credit = ahmed
    ? AHMED_EID_CREDIT
    : yocto
      ? YOCTO_CREDIT
      : security
        ? SECURITY_CREDIT
        : null;
  const channel = ahmed
    ? AHMED_EID_CHANNEL
    : yocto
      ? YOCTO_CHANNEL
      : security
        ? SECURITY_CHANNEL
        : null;

  const idx = navigation.findIndex((item) => item.id === v.id);
  const prev = idx > 0 ? navigation[idx - 1] : null;
  const next = idx >= 0 && idx < navigation.length - 1 ? navigation[idx + 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500"
        aria-label={c.breadcrumb}
      >
        <Link
          href={localePath(locale, "/linux")}
          className="transition-colors hover:text-amber-300"
        >
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{badge}</span>
      </nav>

      {/* Header */}
      <header>
        <div className="flex flex-wrap items-center gap-2">
          {section && (
            <span
              className="rounded-full bg-gradient-to-l from-amber-400 to-orange-500 px-3 py-1 text-xs font-black text-ink-950"
              dir="auto"
            >
              {locale === "ar" ? section.title : section.titleEn}
            </span>
          )}
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
            {badge}
          </span>
        </div>
        <h1 className="mt-4 text-2xl font-black leading-snug text-white sm:text-3xl" dir="auto">
          {v.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={v.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <PlayCircle className="h-5 w-5 text-amber-400" />
            {c.watch}
          </a>
          {course && (
            <a
              href={course.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-400 transition-colors hover:text-white"
            >
              {c.playlist}
            </a>
          )}
        </div>
      </header>

      {/* Player (click-to-load facade, youtube-nocookie) */}
      <div className="mt-6">
        <LinuxVideoFacade
          youtubeId={v.youtubeId}
          title={v.title}
          videoId={v.id}
          courseId={courseId}
          playlistUrl={v.youtube}
          startAt={v.start}
          endAt={v.end}
        />
      </div>

      {/* Completion bar */}
      <div className="mt-4">
        <LinuxCompletionBar videoId={v.id} courseId={courseId} />
      </div>

      {/* Interactive panel */}
      <LinuxLessonPanel video={v} courseId={courseId} showLab={showLab} />

      {/* Prev / next */}
      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <Link
            href={localePath(locale, `/linux/${prev.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 transition-colors hover:text-white"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            {c.previous}
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={localePath(locale, `/linux/${next.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm font-bold text-amber-300 ring-1 ring-amber-500/25 transition-colors hover:bg-white/10"
          >
            {c.next}
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </Link>
        ) : (
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <Terminal className="h-4 w-4 text-amber-400" />
            {c.ended}
          </span>
        )}
      </div>

      {credit && (
        <>
          <p className="mt-6 text-center text-[11px] text-slate-500">{credit}</p>
          {channel && (
            <a href={channel} target="_blank" rel="noreferrer" className="mt-2 block text-center text-xs font-bold text-cyan-300 hover:text-cyan-200">
              {locale === "ar" ? "القناة على YouTube" : "Channel on YouTube"}
            </a>
          )}
        </>
      )}
      <LinuxCredit
        videoUrl={v.youtube}
        videoLabel={c.creditVideo}
        playlistUrl={course?.playlistUrl}
        playlistLabel={c.creditPlaylist}
      />
    </div>
  );
}
