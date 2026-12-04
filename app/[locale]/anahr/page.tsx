import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  GraduationCap,
  Layers3,
  RefreshCw,
  Swords,
  Youtube,
} from "lucide-react";
import {
  ANAHR_CHANNEL,
  ANAHR_CHANNEL_ID,
  ANAHR_PLAYLISTS,
  ANAHR_TOPICS,
  ANAHR_TOTAL_LISTED_VIDEOS,
  orderedAnahrVideos,
} from "@/lib/anahr";
import AnahrCredit from "@/components/anahr/AnahrCredit";
import AnahrPlaylistCard from "@/components/anahr/AnahrPlaylistCard";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "أنا حر — مسار @anaHr على ETM",
    metaDescription:
      "كل قوائم @anaHr العامة في مسار تفاعلي واحد: ملخصات أصلية، مصطلحات، ومعركة بعد كل درس. فيديوهات من YouTube الرسمي فقط.",
    eyebrow: "مسار جديد · بالتعاون مع قناة @anaHr",
    titleLead: "أنا",
    titleAccent: "حر",
    intro:
      "قوائم @anaHr العامة كاملة، مرتبة حسب الرياضيات والفيزياء وعلوم الحاسوب ولينكس. كل درس له ملخص أصلي ومصطلحات ومعركة قصيرة، والفيديو يبقى على YouTube دائمًا.",
    channel: "القناة على YouTube",
    stats: {
      playlists: "قائمة عامة",
      videos: "فيديو في القوائم",
      ready: "دروس جاهزة الآن",
    },
    pilot:
      "التجربة الأولى مكتملة على قائمة «الأعداد» (٥ دروس). بقية القوائم تعرض بياناتها الرسمية وتُفتح دروسها بعد اعتماد التجربة.",
    quickTitle: "معركة سريعة",
    quickBody: "خليط عشوائي من كل المهارات المتاحة — بدون التزام بدرس واحد.",
    quickCta: "ابدأ معركة سريعة",
    reviewTitle: "مراجعة المصطلحات",
    reviewBody: "المصطلحات المستحقة اليوم من نظام المراجعة المتباعدة.",
    reviewCta: "افتح المراجعة",
    topics: "القوائم حسب الموضوع",
    emptyTopic: "لا توجد قائمة عامة تحت هذا الموضوع بعد.",
    creditNote:
      "جميع الفيديوهات تُعرض عبر مشغّل YouTube الرسمي. الملخصات والمصطلحات والمعارك من كتابة ETM الأصلية.",
  },
  en: {
    metaTitle: "anaHr — the @anaHr track on ETM",
    metaDescription:
      "Every public @anaHr playlist in one interactive track: original summaries, key terms and a battle after each lesson. Official YouTube videos only.",
    eyebrow: "New track · powered by @anaHr",
    titleLead: "I'm",
    titleAccent: "Free",
    intro:
      "All public @anaHr playlists, grouped by math, physics, computer science and Linux. Each lesson gets an original summary, key terms and a short battle — and every video stays on YouTube.",
    channel: "The channel on YouTube",
    stats: {
      playlists: "public playlists",
      videos: "listed videos",
      ready: "lessons ready now",
    },
    pilot:
      "The first pilot is complete on “Numbers” (5 lessons). The other playlists show their public metadata and will receive lessons after the pilot is approved.",
    quickTitle: "Quick battle",
    quickBody: "A random mix of every available skill — no single lesson required.",
    quickCta: "Start a quick battle",
    reviewTitle: "Key-term review",
    reviewBody: "The terms due today from the spaced-repetition queue.",
    reviewCta: "Open review",
    topics: "Playlists by topic",
    emptyTopic: "No public playlist is listed under this topic yet.",
    creditNote:
      "Every video plays through the official YouTube player. Summaries, terms and battles are original ETM writing.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return pageMetadata({
    locale,
    path: "/anahr",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default function AnahrHubPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.09] via-transparent to-violet-500/[0.09] p-6 sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">{c.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-6xl">
          {c.titleLead} <span className="text-cyan-300">{c.titleAccent}</span>
          <span className="ms-3 align-middle font-mono text-lg font-bold text-slate-500" dir="ltr">
            @anaHr
          </span>
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">{c.intro}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={ANAHR_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            <Youtube className="h-4 w-4 text-rose-400" />
            {c.channel}
          </a>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-500" dir="ltr">
            {ANAHR_CHANNEL_ID}
          </span>
        </div>

        <dl className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
          {[
            { value: ANAHR_PLAYLISTS.length, label: c.stats.playlists },
            { value: ANAHR_TOTAL_LISTED_VIDEOS, label: c.stats.videos },
            { value: orderedAnahrVideos.length, label: c.stats.ready },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-2xl font-black text-white" dir="ltr">
                {formatNumber(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-4 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] px-5 py-4 text-xs leading-7 text-amber-100">
        {c.pilot}
      </p>

      {/* Quick + review */}
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <Link
          href={localePath(locale, "/anahr/quick-battle")}
          className="group flex items-start gap-4 rounded-2xl border border-cyan-500/20 bg-gradient-to-l from-cyan-500/[0.08] to-violet-500/[0.06] p-5 transition-colors hover:border-cyan-400/40"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
            <Swords className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-black text-white">{c.quickTitle}</span>
            <span className="mt-1 block text-xs leading-6 text-slate-400">{c.quickBody}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300">
              {c.quickCta}
              <ArrowLeft className="h-3.5 w-3.5 ltr:rotate-180" />
            </span>
          </span>
        </Link>

        <Link
          href={localePath(locale, "/anahr/review")}
          className="group flex items-start gap-4 rounded-2xl border border-violet-500/20 bg-gradient-to-l from-violet-500/[0.08] to-emerald-500/[0.05] p-5 transition-colors hover:border-violet-400/40"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <RefreshCw className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-black text-white">{c.reviewTitle}</span>
            <span className="mt-1 block text-xs leading-6 text-slate-400">{c.reviewBody}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-violet-300">
              {c.reviewCta}
              <ArrowLeft className="h-3.5 w-3.5 ltr:rotate-180" />
            </span>
          </span>
        </Link>
      </section>

      {/* Topics */}
      <section className="mt-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
            <Layers3 className="h-5 w-5" />
          </span>
          <h2 className="text-2xl font-black text-white">{c.topics}</h2>
        </div>

        <div className="mt-6 space-y-10">
          {ANAHR_TOPICS.map((topic) => {
            const playlists = ANAHR_PLAYLISTS.filter((item) => item.topic === topic.id);
            return (
              <div key={topic.id}>
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/5 pb-3">
                  <div>
                    <h3 className="text-lg font-black text-white">
                      {topic.title}{" "}
                      <span className="text-sm font-semibold text-slate-500">
                        {topic.titleEn}
                      </span>
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {isAr ? topic.description : topic.descriptionEn}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-slate-400">
                    {formatNumber(playlists.length)}
                  </span>
                </div>

                {playlists.length === 0 ? (
                  <p className="mt-4 rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-slate-500">
                    {c.emptyTopic}
                  </p>
                ) : (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {playlists.map((playlist) => (
                      <AnahrPlaylistCard key={playlist.id} playlist={playlist} locale={locale} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <p className="mt-8 flex items-start gap-2 text-xs leading-7 text-slate-500">
        <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
        {c.creditNote}
      </p>

      <AnahrCredit />
    </div>
  );
}
