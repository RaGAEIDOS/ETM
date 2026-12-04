import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Clock3, ListVideo, PlayCircle, Youtube } from "lucide-react";
import {
  BIGDATA_PLAYLISTS,
  BIGDATA_SECTION_AR,
  BIGDATA_VIDEOS,
  bigdataVideosOfPlaylist,
  findBigdataPlaylist,
} from "@/lib/bigdata";
import BigdataCredit from "@/components/bigdata/BigdataCredit";
import BigdataCourseProgress from "@/components/bigdata/BigdataCourseProgress";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "القائمة غير موجودة",
    metaTitle: (t: string) => `${t} — بيج داتا بالعربي`,
    breadcrumb: "بيج داتا بالعربي",
    videos: (n: string) => `${n} فيديو في القائمة`,
    watch: "القائمة على YouTube",
    channel: "القناة على YouTube",
    lessons: "دروس القائمة",
    lesson: "الدرس",
    start: "ابدأ الدرس",
    syncing: "الدروس التفاعلية قيد الإعداد",
    syncingBody: "هذه القائمة العامة مسجّلة في بيانات المسار، لكن دروسها التفاعلية ستُضاف بعد اعتماد التجربة الأولى. يمكنك مشاهدة القائمة كاملة على YouTube الآن.",
    pilot: "التجربة الأولى مكتملة على قائمتي «هندسة البيانات» و«علم البيانات». افتح أي درس لتجربة المسار كاملًا.",
    openPilot: "افتح قائمة هندسة البيانات",
  },
  en: {
    metaNotFound: "Playlist not found",
    metaTitle: (t: string) => `${t} — Big Data by Arabi`,
    breadcrumb: "Big Data by Arabi",
    videos: (n: string) => `${n} videos in the playlist`,
    watch: "Playlist on YouTube",
    channel: "The channel on YouTube",
    lessons: "Playlist lessons",
    lesson: "Lesson",
    start: "Start lesson",
    syncing: "Interactive lessons are being prepared",
    syncingBody: "This public playlist is already in the track data, but its interactive lessons will be added after the first pilot is approved. You can watch the full playlist on YouTube now.",
    pilot: "The first pilot is complete on the Data Engineering and Data Science playlists. Open any lesson to try the full track.",
    openPilot: "Open the Data Engineering playlist",
  },
} as const;

function formatDuration(iso?: string): string {
  if (!iso) return "";
  const m = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return "";
  const h = Number(m[1] ?? 0), mins = Number(m[2] ?? 0), s = Number(m[3] ?? 0);
  return h > 0 ? `${h}:${String(mins).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${mins}:${String(s).padStart(2, "0")}`;
}

export function generateStaticParams() {
  return BIGDATA_PLAYLISTS.map((p) => ({ course: p.id }));
}

export async function generateMetadata({ params }: { params: { course: string; locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  const playlist = findBigdataPlaylist(params.course);
  if (!playlist) return { title: COPY[locale].metaNotFound };
  const title = locale === "ar" ? playlist.title : playlist.titleEn;
  return pageMetadata({ locale, path: `/bigdata/course/${playlist.id}`, title: COPY[locale].metaTitle(title), description: locale === "ar" ? playlist.description : playlist.descriptionEn });
}

export default function BigdataCoursePage({ params }: { params: { course: string; locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";
  const playlist = findBigdataPlaylist(params.course);
  if (!playlist) notFound();
  const videos = bigdataVideosOfPlaylist(playlist.id);
  const ready = playlist.status === "ready";

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href={localePath(locale, "/bigdata")} className="hover:text-cyan-300">{c.breadcrumb}</Link>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        <span className="text-slate-300">{isAr ? playlist.title : playlist.titleEn}</span>
      </nav>

      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] to-violet-500/[0.07] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-cyan-300">{isAr ? playlist.title : playlist.titleEn}</span>
            <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">{isAr ? playlist.title : playlist.titleEn}</h1>
            <p className="mt-1 text-sm font-semibold text-slate-500" dir="auto">{playlist.originalTitle}</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{isAr ? playlist.description : playlist.descriptionEn}</p>
            <p className="mt-3 text-xs font-bold text-slate-400">{c.videos(formatNumber(playlist.videoCount))}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <a href={playlist.playlistUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500/25">
              <Youtube className="h-4 w-4" />{c.watch}
            </a>
            <a href="https://www.youtube.com/@bigdata4756" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white">
              <PlayCircle className="h-4 w-4" />{c.channel}
            </a>
          </div>
        </div>
        <div className="mt-6">
          <BigdataCourseProgress videoIds={videos.map((v) => v.id)} />
        </div>
      </header>

      {ready ? (
        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-xl font-black text-white"><ListVideo className="h-5 w-5 text-cyan-400" />{c.lessons}</h2>
          <ol className="mt-4 space-y-3">
            {videos.map((video) => (
              <li key={video.id}>
                <Link href={localePath(locale, `/bigdata/${video.id}`)} className="group flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.04]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 font-mono text-sm font-black text-cyan-300">{String(video.number).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-slate-500">{c.lesson} {formatNumber(video.number)} · {isAr ? BIGDATA_SECTION_AR[video.section] : video.sectionEn}</span>
                    <span className="mt-1 block font-bold leading-6 text-white" dir="auto">{isAr ? video.title : video.titleEn}</span>
                  </span>
                  <span className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1" dir="ltr"><Clock3 className="h-3.5 w-3.5" />{formatDuration(video.duration)}</span>
                    <ArrowLeft className="h-4 w-4 text-cyan-400 ltr:rotate-180" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section className="mt-8 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-6">
          <h2 className="text-lg font-black text-amber-100">{c.syncing}</h2>
          <p className="mt-2 text-sm leading-7 text-amber-100/80">{c.syncingBody}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={playlist.playlistUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200"><Youtube className="h-4 w-4" />{c.watch}</a>
            <Link href={localePath(locale, "/bigdata/course/data-engineering")} className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-bold text-cyan-300"><ArrowLeft className="h-4 w-4 ltr:rotate-180" />{c.openPilot}</Link>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-400">{c.pilot}</p>
        </section>
      )}

      <BigdataCredit playlistUrl={playlist.playlistUrl} playlistLabel={isAr ? "القائمة الأصلية على YouTube" : "The original playlist on YouTube"} />
    </div>
  );
}
