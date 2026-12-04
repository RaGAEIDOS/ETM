import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  Clock3,
  ListVideo,
  PlayCircle,
  Swords,
  Youtube,
} from "lucide-react";
import {
  ANAHR_CHANNEL,
  ANAHR_PLAYLISTS,
  anahrTopic,
  anahrVideosOfPlaylist,
  findAnahrPlaylist,
} from "@/lib/anahr";
import AnahrCredit from "@/components/anahr/AnahrCredit";
import AnahrCourseProgress from "@/components/anahr/AnahrCourseProgress";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "القائمة غير موجودة",
    metaTitle: (title: string) => `${title} — مسار أنا حر`,
    metaDescription: (title: string) =>
      `قائمة ${title} على قناة @anaHr: بيانات رسمية، دروس تفاعلية بملخصات ومصطلحات ومعركة بعد كل درس.`,
    breadcrumb: "أنا حر",
    videos: (n: string) => `${n} فيديو في القائمة`,
    watchPlaylist: "القائمة على YouTube",
    channel: "القناة على YouTube",
    lessons: "دروس القائمة",
    lesson: "الدرس",
    battle: "معركة",
    start: "ابدأ الدرس",
    continue: "أكمل الدرس",
    syncingTitle: "الدروس التفاعلية قيد الإعداد",
    syncingBody:
      "هذه القائمة العامة جاهزة في بيانات المسار، لكن دروسها التفاعلية (الملخص، المصطلحات، المعركة) ستُضاف بعد اعتماد التجربة الأولى. يمكنك مشاهدة القائمة كاملة على YouTube الآن.",
    pilotNote:
      "التجربة الأولى مكتملة على قائمة «الأعداد». افتحها لتجربة الدرس والمعركة كاملين.",
    openPilot: "افتح قائمة الأعداد",
    creditVideo: "القائمة الأصلية على YouTube",
  },
  en: {
    metaNotFound: "Playlist not found",
    metaTitle: (title: string) => `${title} — anaHr track`,
    metaDescription: (title: string) =>
      `The ${title} playlist on @anaHr: public metadata plus interactive lessons with summaries, key terms and a battle after each lesson.`,
    breadcrumb: "anaHr",
    videos: (n: string) => `${n} videos in the playlist`,
    watchPlaylist: "Playlist on YouTube",
    channel: "The channel on YouTube",
    lessons: "Playlist lessons",
    lesson: "Lesson",
    battle: "Battle",
    start: "Start lesson",
    continue: "Continue lesson",
    syncingTitle: "Interactive lessons are being prepared",
    syncingBody:
      "This public playlist is already in the track data, but its interactive lessons (summary, terms, battle) will be added after the first pilot is approved. You can watch the full playlist on YouTube now.",
    pilotNote:
      "The first pilot is complete on the “Numbers” playlist. Open it to try the full lesson and battle.",
    openPilot: "Open the Numbers playlist",
    creditVideo: "The original playlist on YouTube",
  },
} as const;

function formatDuration(iso?: string): string {
  if (!iso) return "";
  const match = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return "";
  const h = Number(match[1] ?? 0);
  const m = Number(match[2] ?? 0);
  const s = Number(match[3] ?? 0);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function generateStaticParams() {
  return ANAHR_PLAYLISTS.map((playlist) => ({ course: playlist.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { course: string; locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const playlist = findAnahrPlaylist(params.course);
  if (!playlist) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? playlist.title : playlist.titleEn;
  return pageMetadata({
    locale,
    path: `/anahr/${playlist.id}`,
    title: COPY[locale].metaTitle(title),
    description: COPY[locale].metaDescription(title),
  });
}

export default function AnahrCoursePage({
  params,
}: {
  params: { course: string; locale: string };
}) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const playlist = findAnahrPlaylist(params.course);
  if (!playlist) notFound();

  const topic = anahrTopic(playlist.topic);
  const videos = anahrVideosOfPlaylist(playlist.id);
  const ready = playlist.status === "ready";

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
        <span className="text-slate-300">{isAr ? topic.title : topic.titleEn}</span>
      </nav>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] to-violet-500/[0.07] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-cyan-300">
              {isAr ? topic.title : topic.titleEn}
            </span>
            <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
              {isAr ? playlist.title : playlist.titleEn}
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-500" dir="auto">
              {playlist.originalTitle}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              {isAr ? playlist.description : playlist.descriptionEn}
            </p>
            <p className="mt-3 text-xs font-bold text-slate-400">
              {c.videos(formatNumber(playlist.videoCount))}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2">
            <a
              href={playlist.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500/25"
            >
              <Youtube className="h-4 w-4" />
              {c.watchPlaylist}
            </a>
            <a
              href={ANAHR_CHANNEL}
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
          <AnahrCourseProgress videoIds={videos.map((video) => video.id)} />
        </div>
      </header>

      {ready ? (
        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-xl font-black text-white">
            <ListVideo className="h-5 w-5 text-cyan-400" />
            {c.lessons}
          </h2>
          <ol className="mt-4 space-y-3">
            {videos.map((video) => (
              <li key={video.id}>
                <Link
                  href={localePath(locale, `/anahr/${playlist.id}/${video.id}`)}
                  className="group flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.04]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 font-mono text-sm font-black text-cyan-300">
                    {String(video.number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-slate-500">
                      {c.lesson} {formatNumber(video.number)} · {isAr ? video.section : video.sectionEn}
                    </span>
                    <span className="mt-1 block font-bold leading-6 text-white" dir="auto">
                      {isAr ? video.title : video.titleEn}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Clock3 className="h-3.5 w-3.5" />
                      {formatDuration(video.duration)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-bold text-violet-300">
                      <Swords className="h-3 w-3" />
                      {c.battle}
                    </span>
                    <ArrowLeft className="h-4 w-4 text-cyan-400 transition-transform group-hover:-translate-x-0.5 ltr:rotate-180" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section className="mt-8 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-6">
          <h2 className="text-lg font-black text-amber-100">{c.syncingTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-amber-100/80">{c.syncingBody}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={playlist.playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500/25"
            >
              <Youtube className="h-4 w-4" />
              {c.watchPlaylist}
            </a>
            <Link
              href={localePath(locale, "/anahr/numbers")}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-bold text-cyan-300 hover:bg-cyan-500/20"
            >
              {c.openPilot}
              <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
            </Link>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-400">{c.pilotNote}</p>
        </section>
      )}

      <AnahrCredit
        playlistUrl={playlist.playlistUrl}
        playlistLabel={c.creditVideo}
      />
    </div>
  );
}
