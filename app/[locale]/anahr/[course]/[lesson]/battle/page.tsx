import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  anahrVideosOfPlaylist,
  findAnahrPlaylist,
  findAnahrVideo,
  orderedAnahrVideos,
} from "@/lib/anahr";
import AnahrBattle from "@/components/anahr/AnahrBattle";
import AnahrCredit from "@/components/anahr/AnahrCredit";
import { localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaNotFound: "المعركة غير موجودة",
    metaTitle: (title: string) => `معركة: ${title} — أنا حر`,
    back: "العودة إلى الدرس",
    breadcrumb: "أنا حر",
  },
  en: {
    metaNotFound: "Battle not found",
    metaTitle: (title: string) => `Battle: ${title} — anaHr`,
    back: "Back to the lesson",
    breadcrumb: "anaHr",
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
  const meta = pageMetadata({
    locale,
    path: `/anahr/${video.playlistId}/${video.id}/battle`,
    title: COPY[locale].metaTitle(title),
    description:
      locale === "ar"
        ? `معركة قصيرة على درس ${video.title} من قناة @anaHr.`
        : `A short battle on ${video.titleEn} from @anaHr.`,
  });
  return { ...meta, robots: { index: false, follow: true } };
}

export default function AnahrBattlePage({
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
  const next = index >= 0 && index < videos.length - 1 ? videos[index + 1] : null;
  const lessonHref = `/anahr/${playlist.id}/${video.id}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          <Link href={localePath(locale, "/anahr")} className="hover:text-cyan-300">
            {c.breadcrumb}
          </Link>
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          <Link
            href={localePath(locale, `/anahr/${playlist.id}`)}
            className="hover:text-cyan-300"
          >
            {isAr ? playlist.title : playlist.titleEn}
          </Link>
        </nav>
        <Link
          href={localePath(locale, lessonHref)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:text-white"
        >
          {c.back}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>

      <AnahrBattle
        lessonId={video.id}
        playlistId={video.playlistId}
        title={isAr ? video.title : video.titleEn}
        focus={video.battle.focus}
        backHref={lessonHref}
        nextHref={next ? `/anahr/${playlist.id}/${next.id}` : undefined}
      />

      <div className="mt-6">
        <AnahrCredit videoUrl={video.youtube} compact />
      </div>
    </div>
  );
}
