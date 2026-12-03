import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import {
  BIGDATA_VIDEOS,
  bigdataVideosOfPlaylist,
  findBigdataPlaylist,
  findBigdataVideo,
} from "@/lib/bigdata";
import BigdataVideoFacade from "@/components/bigdata/BigdataVideoFacade";
import BigdataLessonPanel from "@/components/bigdata/BigdataLessonPanel";
import BigdataCredit from "@/components/bigdata/BigdataCredit";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "الدرس غير موجود",
    metaTitle: (t: string) => `${t} — بيج داتا بالعربي`,
    breadcrumb: "بيج داتا بالعربي",
    lesson: (n: string) => `الدرس ${n}`,
    watch: "شاهد على YouTube",
    playlist: "القائمة على YouTube",
    previous: "الدرس السابق",
    next: "الدرس التالي",
    ended: "أكملت كل دروس هذه القائمة!",
    creditVideo: "شاهد الفيديو الأصلي",
    creditPlaylist: "قائمة التشغيل على YouTube",
  },
  en: {
    metaNotFound: "Lesson not found",
    metaTitle: (t: string) => `${t} — Big Data by Arabi`,
    breadcrumb: "Big Data by Arabi",
    lesson: (n: string) => `Lesson ${n}`,
    watch: "Watch on YouTube",
    playlist: "Playlist on YouTube",
    previous: "Previous lesson",
    next: "Next lesson",
    ended: "You finished every lesson in this playlist!",
    creditVideo: "Watch the original video",
    creditPlaylist: "The playlist on YouTube",
  },
} as const;

export function generateStaticParams() {
  return BIGDATA_VIDEOS.map((v) => ({ video: v.id }));
}

export async function generateMetadata({ params }: { params: { video: string; locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  const video = findBigdataVideo(params.video);
  if (!video) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? video.title : video.titleEn;
  return pageMetadata({ locale, path: `/bigdata/${video.id}`, title: COPY[locale].metaTitle(title), description: locale === "ar" ? video.summary : video.summaryEn });
}

export default function BigdataLessonPage({ params }: { params: { video: string; locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const video = findBigdataVideo(params.video);
  if (!video) notFound();
  const playlist = findBigdataPlaylist(video.playlistId);
  if (!playlist) notFound();

  const videos = bigdataVideosOfPlaylist(playlist.id);
  const index = videos.findIndex((v) => v.id === video.id);
  const prev = index > 0 ? videos[index - 1] : null;
  const next = index >= 0 && index < videos.length - 1 ? videos[index + 1] : null;
  const title = isAr ? video.title : video.titleEn;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/bigdata")} className="hover:text-cyan-300">{c.breadcrumb}</Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <Link href={localePath(locale, `/bigdata/course/${playlist.id}`)} className="hover:text-cyan-300">{isAr ? playlist.title : playlist.titleEn}</Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{c.lesson(formatNumber(video.number))}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-l from-cyan-400 to-emerald-500 px-3 py-1 text-xs font-black text-ink-950">{isAr ? playlist.title : playlist.titleEn}</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">{c.lesson(formatNumber(video.number))}</span>
          {!video.reviewed && <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-200">{isAr ? "لم تُراجع" : "Not reviewed"}</span>}
        </div>
        <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl" dir="auto">{title}</h1>
        <p className="mt-1 font-mono text-sm text-slate-500" dir={isAr ? "ltr" : "rtl"}>{isAr ? video.titleEn : video.title}</p>
        <p className="mt-2 text-xs font-semibold text-slate-600" dir="auto">{video.originalTitle}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={video.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"><PlayCircle className="h-5 w-5 text-cyan-400" />{c.watch}</a>
          <a href={playlist.playlistUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-400 hover:text-white">{c.playlist}</a>
        </div>
      </header>

      <div className="mt-6">
        <BigdataVideoFacade youtubeId={video.youtubeId} title={title} videoId={video.id} courseId={video.playlistId} watchUrl={video.youtube} />
      </div>
      <BigdataLessonPanel video={video} />

      <div className="mt-8 flex items-center justify-between gap-3">
        {prev ? (
          <Link href={localePath(locale, `/bigdata/${prev.id}`)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 hover:text-white"><ChevronRight className="h-4 w-4 rtl:rotate-180" />{c.previous}</Link>
        ) : <span aria-hidden="true" />}
        {next ? (
          <Link href={localePath(locale, `/bigdata/${next.id}`)} className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm font-bold text-cyan-300 ring-1 ring-cyan-500/25 hover:bg-white/10">{c.next}<ChevronLeft className="h-4 w-4 rtl:rotate-180" /></Link>
        ) : <span className="text-sm text-slate-500">{c.ended}</span>}
      </div>

      <BigdataCredit videoUrl={video.youtube} videoLabel={c.creditVideo} playlistUrl={playlist.playlistUrl} playlistLabel={c.creditPlaylist} />
    </div>
  );
}
