import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Layers3, RefreshCw, Youtube } from "lucide-react";
import {
  BIGDATA_CHANNEL,
  BIGDATA_CHANNEL_ID,
  BIGDATA_PLAYLISTS,
  BIGDATA_TOTAL_LISTED_VIDEOS,
  BIGDATA_VIDEOS,
} from "@/lib/bigdata";
import BigdataCredit from "@/components/bigdata/BigdataCredit";
import BigdataPlaylistCard from "@/components/bigdata/BigdataPlaylistCard";
import { formatNumber, localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "بيج داتا بالعربي — مسار ETM",
    metaDescription: "قنوات @bigdata4756 العامة في مسار تفاعلي: ملخصات أصلية، مصطلحات، وتدريب بعد كل درس. الفيديوهات على YouTube الرسمي فقط.",
    eyebrow: "مسار جديد · من قناة بالعربي Big Data",
    titleLead: "بيج داتا",
    titleAccent: "بالعربي",
    intro: "قوائم قناة بالعربي Big Data العامة، من هندسة البيانات إلى علم البيانات والتحليل. كل درس له ملخص أصلي ومصطلحات وتمرين، والفيديو يبقى على YouTube دائمًا.",
    channel: "القناة على YouTube",
    stats: { playlists: "قائمة عامة", videos: "فيديو في القوائم", ready: "دروس جاهزة الآن" },
    pilot: "التجربة الأولى تشمل قائمتي «هندسة البيانات» (٣ حلقات) و«علم البيانات» (٦ حلقات). قائمتا «تحليل البيانات» و«هندسة البيانات — الجزء الثاني» تعرضان بياناتهما الرسمية وتُجهز دروسهما بعد اعتماد التجربة.",
    reviewTitle: "مراجعة المصطلحات",
    reviewBody: "المصطلحات المستحقة اليوم من نظام المراجعة المتباعدة.",
    reviewCta: "افتح المراجعة",
    topics: "القوائم العامة",
    creditNote: "جميع الفيديوهات تُعرض عبر مشغّل YouTube الرسمي. الملخصات والمصطلحات والتمارين من كتابة ETM الأصلية.",
  },
  en: {
    metaTitle: "Big Data by Arabi — the ETM track",
    metaDescription: "The public playlists of بالعربي Big Data in one interactive track: original summaries, key terms and practice after each lesson. Official YouTube videos only.",
    eyebrow: "New track · by بالعربي Big Data",
    titleLead: "Big Data",
    titleAccent: "in Arabic",
    intro: "The public playlists of بالعربي Big Data, from data engineering to data science and analysis. Each lesson has an original summary, key terms and practice — and every video stays on YouTube.",
    channel: "The channel on YouTube",
    stats: { playlists: "public playlists", videos: "listed videos", ready: "lessons ready now" },
    pilot: "The first pilot covers Data Engineering (3 videos) and Data Science (6 videos). Data Analysis and Data Engineering — Part 2 show their public metadata and will receive lessons after the pilot is approved.",
    reviewTitle: "Key-term review",
    reviewBody: "Terms due today from the spaced-repetition queue.",
    reviewCta: "Open review",
    topics: "Public playlists",
    creditNote: "Every video plays through the official YouTube player. Summaries, terms and practice are original ETM writing.",
  },
} as const;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return pageMetadata({ locale, path: "/bigdata", title: c.metaTitle, description: c.metaDescription });
}

export default function BigdataHubPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.09] via-transparent to-violet-500/[0.09] p-6 sm:p-10">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">{c.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-6xl">
          {c.titleLead} <span className="text-cyan-300">{c.titleAccent}</span>
          <span className="ms-3 align-middle font-mono text-lg font-bold text-slate-500" dir="ltr">@bigdata4756</span>
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">{c.intro}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={BIGDATA_CHANNEL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10">
            <Youtube className="h-4 w-4 text-rose-400" />
            {c.channel}
          </a>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-500" dir="ltr">{BIGDATA_CHANNEL_ID}</span>
        </div>
        <dl className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
          {[
            { value: BIGDATA_PLAYLISTS.length, label: c.stats.playlists },
            { value: BIGDATA_TOTAL_LISTED_VIDEOS, label: c.stats.videos },
            { value: BIGDATA_VIDEOS.length, label: c.stats.ready },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.label}</dt>
              <dd className="mt-1 text-2xl font-black text-white" dir="ltr">{formatNumber(item.value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-4 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] px-5 py-4 text-xs leading-7 text-amber-100">{c.pilot}</p>

      <Link href={localePath(locale, "/bigdata/review")} className="group mt-6 flex items-center gap-4 rounded-2xl border border-violet-500/20 bg-gradient-to-l from-violet-500/[0.08] to-emerald-500/[0.05] p-5 transition-colors hover:border-violet-400/40">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><RefreshCw className="h-6 w-6" /></span>
        <span className="min-w-0">
          <span className="block font-black text-white">{c.reviewTitle}</span>
          <span className="mt-1 block text-xs leading-6 text-slate-400">{c.reviewBody}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-violet-300">{c.reviewCta}<ArrowLeft className="h-3.5 w-3.5 ltr:rotate-180" /></span>
        </span>
      </Link>

      <section className="mt-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Layers3 className="h-5 w-5" /></span>
          <h2 className="text-2xl font-black text-white">{c.topics}</h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIGDATA_PLAYLISTS.map((playlist) => (
            <BigdataPlaylistCard key={playlist.id} playlist={playlist} locale={locale} />
          ))}
        </div>
      </section>

      <p className="mt-8 flex items-start gap-2 text-xs leading-7 text-slate-500">
        <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
        {c.creditNote}
      </p>
      <BigdataCredit />
    </div>
  );
}
