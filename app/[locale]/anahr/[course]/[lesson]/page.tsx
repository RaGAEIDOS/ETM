import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  Swords,
} from "lucide-react";
import {
  anahrVideosOfPlaylist,
  findAnahrPlaylist,
  findAnahrVideo,
  orderedAnahrVideos,
} from "@/lib/anahr";
import AnahrVideoFacade from "@/components/anahr/AnahrVideoFacade";
import AnahrCompletionBar from "@/components/anahr/AnahrCompletionBar";
import AnahrLessonPanel from "@/components/anahr/AnahrLessonPanel";
import AnahrCredit from "@/components/anahr/AnahrCredit";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الدرس غير موجود",
    metaTitle: (title: string) => `${title} — أنا حر`,
    breadcrumb: "أنا حر",
    lesson: (n: string) => `الدرس ${n}`,
    watch: "شاهد على YouTube",
    playlist: "القائمة على YouTube",
    battle: "معركة الدرس",
    previous: "الدرس السابق",
    next: "الدرس التالي",
    ended: "أكملت كل دروس هذه القائمة!",
    backToCourse: "العودة إلى القائمة",
    creditVideo: "شاهد الفيديو الأصلي",
    creditPlaylist: "قائمة التشغيل على YouTube",
  },
  en: {
    metaNotFound: "Lesson not found",
    metaTitle: (title: string) => `${title} — anaHr`,
    breadcrumb: "anaHr",
    lesson: (n: string) => `Lesson ${n}`,
    watch: "Watch on YouTube",
    playlist: "Playlist on YouTube",
    battle: "Lesson battle",
    previous: "Previous lesson",
    next: "Next lesson",
    ended: "You finished every lesson in this playlist!",
    backToCourse: "Back to the playlist",
    creditVideo: "Watch the original video",
    creditPlaylist: "The playlist on YouTube",
  },
} as const;

export function generateStaticParams() {
  return orderedAnahrVideos.map((video) => ({
    course: video.playlistId,
    lesson: video.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { course: string; lesson: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const video = findAnahrVideo(params.lesson);
  if (!video || video.playlistId !== params.course) {
    return { title: COPY[locale].metaNotFound };
  }
  const title = locale === "ar" ? video.title : video.titleEn;
  return pageMetadata({
    locale,
    path: `/anahr/${video.playlistId}/${video.id}`,
    title: COPY[locale].metaTitle(title),
    description: locale === "ar" ? video.summary : video.summaryEn,
  });
}

export default function AnahrLessonPage({
  params,
}: {
  params: { course: string; lesson: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const playlist = findAnahrPlaylist(params.course);
  const video = findAnahrVideo(params.lesson);
  if (!playlist || !video || video.playlistId !== playlist.id) notFound();

  const videos = anahrVideosOfPlaylist(playlist.id);
  const index = videos.findIndex((item) => item.id === video.id);
  const prev = index > 0 ? videos[index - 1] : null;
  const next = index >= 0 && index < videos.length - 1 ? videos[index + 1] : null;

  const title = isAr ? video.title : video.titleEn;
  const subtitle = isAr ? video.titleEn : video.title;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav
        className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500"
        aria-label={c.breadcrumb}
      >
        <Link
          href={localePath(locale, "/anahr")}
          className="transition-colors hover:text-cyan-300"
        >
          {c.breadcrumb}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <Link
          href={localePath(locale, `/anahr/${playlist.id}`)}
          className="transition-colors hover:text-cyan-300"
        >
          {isAr ? playlist.title : playlist.titleEn}
        </Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{c.lesson(formatNumber(video.number))}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-l from-cyan-400 to-emerald-500 px-3 py-1 text-xs font-black text-ink-950">
            {isAr ? playlist.title : playlist.titleEn}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">
            {c.lesson(formatNumber(video.number))}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl" dir="auto">
          {title}
        </h1>
        <p className="mt-1 font-mono text-sm text-slate-500" dir={isAr ? "ltr" : "rtl"}>
          {subtitle}
        </p>
        <p className="mt-2 text-xs font-semibold text-slate-600" dir="auto">
          {video.originalTitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={video.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <PlayCircle className="h-5 w-5 text-cyan-400" />
            {c.watch}
          </a>
          <Link
            href={localePath(locale, `/anahr/${playlist.id}/${video.id}/battle`)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-violet-400 to-cyan-400 px-5 py-2.5 text-sm font-black text-ink-950 transition-opacity hover:opacity-90"
          >
            <Swords className="h-4 w-4" />
            {c.battle}
          </Link>
          <a
            href={playlist.playlistUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-400 transition-colors hover:text-white"
          >
            {c.playlist}
          </a>
        </div>
      </header>

      <div className="mt-6">
        <AnahrVideoFacade
          youtubeId={video.youtubeId}
          title={title}
          videoId={video.id}
          playlistId={video.playlistId}
          watchUrl={video.youtube}
        />
      </div>

      <div className="mt-4">
        <AnahrCompletionBar lessonId={video.id} playlistId={video.playlistId} />
      </div>

      <AnahrLessonPanel video={video} />

      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <Link
            href={localePath(locale, `/anahr/${playlist.id}/${prev.id}`)}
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
            href={localePath(locale, `/anahr/${playlist.id}/${next.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm font-bold text-cyan-300 ring-1 ring-cyan-500/25 transition-colors hover:bg-white/10"
          >
            {c.next}
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </Link>
        ) : (
          <span className="text-sm text-slate-500">{c.ended}</span>
        )}
      </div>

      <AnahrCredit
        videoUrl={video.youtube}
        videoLabel={c.creditVideo}
        playlistUrl={playlist.playlistUrl}
        playlistLabel={c.creditPlaylist}
      />
    </div>
  );
}
