import type { Metadata } from "next";
import Link from "next/link";
import { PlayCircle, BookMarked, ListChecks, GraduationCap } from "lucide-react";
import { elzeroVideos, sectionsList } from "@/lib/elzero-videos";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";
import YouTubeThumbnail from "@/components/YouTubeThumbnail";
import { youtubeIdFromUrl } from "@/lib/youtube";

const COPY = {
  ar: {
    metaTitle: "فيديوهات ElZero",
    metaDescription:
      "أساسيات البرمجة بلغة C++ مع الزيرو: 78 فيديو، كل فيديو بملخص ومصطلحات مهمة واختبار سريع — من المقدمة حتى المؤشرات.",
    eyebrow: "مسار الزيرو — أساسيات البرمجة بلغة C++",
    titleLead: "فيديوهات",
    titleAccent: "ElZero",
    introBefore: "كل فيديو في قائمة التشغيل المكوّنة من",
    episodes: "78 حلقة",
    introHas: "له",
    summary: "ملخص سريع",
    terms: "مصطلحات مهمة",
    quiz: "اختبار سريع",
    introAfter:
      ". شاهد الفيديو الأصلي على YouTube، ثم ارجع هنا للمراجعة والاختبار — وأكمل كل فيديو قبل الانتقال إلى الذي يليه.",
    openPlaylist: "افتح قائمة التشغيل على YouTube",
    startFirst: "ابدأ من الدرس الأول",
    videoCount: (n: number) => `عدد الفيديوهات: ${formatNumber(n)}`,
    termCount: (n: number) => `${formatNumber(n)} مصطلحات`,
    questionCount: (n: number) => `${formatNumber(n)} أسئلة`,
  },
  en: {
    metaTitle: "ElZero Videos",
    metaDescription:
      "The Fundamentals of Programming with C++ ElZero playlist: 78 videos, each with a summary, key terms and a quick quiz — from the intro to pointers.",
    eyebrow: "The ElZero path — Fundamentals Of Programming With C++",
    titleLead: "ElZero",
    titleAccent: "Videos",
    introBefore: "Every video in the",
    episodes: "78-episode playlist",
    introHas: "has a",
    summary: "quick summary",
    terms: "key terms",
    quiz: "a quick quiz",
    introAfter:
      ". Watch the original on YouTube, come back here for the review and quiz — and finish each video before moving to the next one.",
    openPlaylist: "Open the YouTube playlist",
    startFirst: "Start from the first lesson",
    videoCount: (n: number) =>
      `${formatNumber(n)} ${n === 1 ? "video" : "videos"}`,
    termCount: (n: number) => `${formatNumber(n)} terms`,
    questionCount: (n: number) =>
      `${formatNumber(n)} ${n === 1 ? "question" : "questions"}`,
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  return pageMetadata({
    locale,
    path: "/elzero",
    title: COPY[locale].metaTitle,
    description: COPY[locale].metaDescription,
  });
}

export default function ElzeroPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12">
      <header className="editorial-panel editorial-reveal mx-auto mb-10 max-w-3xl p-6 text-center sm:p-10">
        <span className="editorial-chip border-cyan-500/30 text-cyan-300">
          <GraduationCap className="h-4 w-4" />
          {c.eyebrow}
        </span>
        <h1 className="editorial-title mt-5 text-4xl text-white sm:text-6xl">
          {c.titleLead}{" "}
          <span className="gradient-text" dir="ltr">
            {c.titleAccent}
          </span>
        </h1>
        <p className="mt-4 text-slate-400 leading-8 text-base sm:text-lg">
          {c.introBefore} <strong className="text-white">{c.episodes}</strong>{" "}
          {c.introHas} <strong className="text-white">{c.summary}</strong> +{" "}
          <strong className="text-white">{c.terms}</strong> +{" "}
          <strong className="text-white">{c.quiz}</strong>
          {c.introAfter}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <a
            href="https://www.youtube.com/playlist?list=PLDoPjvoNmBAwy-rS6WKudwVeb_x63EzgS"
            target="_blank"
            rel="noreferrer"
            className="editorial-cta inline-flex items-center gap-2 bg-gradient-to-l from-cyan-400 to-violet-500 px-5 py-3 font-bold text-ink-950 hover:opacity-90"
          >
            <PlayCircle className="h-5 w-5" />
            {c.openPlaylist}
          </a>
          <Link
            href={localePath(locale, "/learn/stage-1/elzero-fundamentals/zero-intro")}
            className="editorial-cta inline-flex items-center gap-2 border border-white/15 bg-white/5 px-5 py-3 font-bold text-white hover:bg-white/10"
          >
            {c.startFirst}
          </Link>
        </div>
      </header>

      <div className="grid gap-2 sm:gap-3 sm:grid-cols-2 lg:grid-cols-5 mb-10">
        {sectionsList.map((s) => (
          <a
            key={s.en}
            href={`#sec-${s.en.replace(/\s+/g, "-")}`}
            className="editorial-card block p-4"
          >
            <div className="text-xs font-bold text-cyan-400">{s.range}</div>
            <div className="mt-1 font-bold text-white text-sm">
              {locale === "en" ? s.en : s.ar}
            </div>
            <div
              className="text-xs text-slate-500"
              dir={locale === "en" ? "rtl" : "ltr"}
            >
              {locale === "en" ? s.ar : s.en}
            </div>
          </a>
        ))}
      </div>

      <div className="space-y-12">
        {sectionsList.map((sec) => {
          const vids = elzeroVideos.filter((v) => v.sectionEn === sec.en);
          if (!vids.length) return null;
          return (
            <section key={sec.en} id={`sec-${sec.en.replace(/\s+/g, "-")}`}>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-2xl font-black text-white" dir="auto">
                    {locale === "en" ? sec.en : sec.ar}{" "}
                    <span className="text-sm font-medium text-slate-500 font-mono">
                      {sec.range}
                    </span>
                  </h2>
                  <p
                    className="text-sm text-slate-500"
                    dir={locale === "en" ? "rtl" : "ltr"}
                  >
                    {locale === "en" ? sec.ar : sec.en}
                  </p>
                </div>
                <span className="text-sm text-slate-400">
                  {c.videoCount(vids.length)}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {vids.map((v) => {
                  const youtubeId = youtubeIdFromUrl(v.youtube);
                  return (
                  <Link
                    key={v.id}
                    href={localePath(locale, `/elzero/${v.id}`)}
                    className="editorial-card group block p-5"
                  >
                    {youtubeId && (
                      <div className="-mx-5 -mt-5 mb-4 overflow-hidden border-b border-white/10 bg-black">
                        <YouTubeThumbnail
                          youtubeId={youtubeId}
                          alt={`${v.title} — ${v.titleEn}`}
                          className="aspect-video w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                        />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <span className="editorial-chip border-cyan-500/30 text-cyan-300">
                        #{v.id}
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-gradient-to-br from-cyan-400 to-violet-500 text-ink-950">
                        <PlayCircle className="h-5 w-5" />
                      </span>
                    </div>
                    <h3
                      className="mt-3 font-black text-white leading-7 group-hover:text-cyan-300 transition-colors"
                      dir="auto"
                    >
                      {locale === "en" ? v.titleEn : v.title}
                    </h3>
                    <p
                      className="text-xs text-slate-500 font-mono"
                      dir={locale === "en" ? "rtl" : "ltr"}
                    >
                      {locale === "en" ? v.title : v.titleEn}
                    </p>
                    <p
                      className="mt-3 text-sm text-slate-400 leading-6 line-clamp-2"
                      dir="rtl"
                    >
                      {v.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      <span className="editorial-chip border-violet-500/20 text-violet-300">
                        <BookMarked className="h-3 w-3" />
                        {c.termCount(v.terms.length)}
                      </span>
                      <span className="editorial-chip border-cyan-500/20 text-cyan-300">
                        <ListChecks className="h-3 w-3" />
                        {c.questionCount(v.quiz.length)}
                      </span>
                    </div>
                  </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
