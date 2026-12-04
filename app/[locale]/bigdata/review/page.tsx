import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import BigdataReviewClient from "@/components/bigdata/BigdataReviewClient";
import BigdataCredit from "@/components/bigdata/BigdataCredit";
import { localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "مراجعة مصطلحات بيج داتا",
    metaDescription: "مراجعة متباعدة لمصطلحات قناة بالعربي Big Data: المصطلحات المستحقة اليوم فقط.",
    title: "مراجعة مصطلحات بيج داتا",
    body: "النظام يعيد المصطلحات في الوقت المناسب: بعد يوم، ثم ٣ أيام، ثم أسبوع. أجب بصدق ليبني النظام جدولك.",
    back: "العودة إلى بيج داتا",
  },
  en: {
    metaTitle: "Big Data key-term review",
    metaDescription: "Spaced review for بالعربي Big Data terms: only the terms due today.",
    title: "Big Data key-term review",
    body: "The scheduler brings terms back at the right time: after a day, then 3 days, then a week. Answer honestly so it can build your schedule.",
    back: "Back to Big Data",
  },
} as const;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = localeFromParams(params);
  return pageMetadata({ locale, path: "/bigdata/review", title: COPY[locale].metaTitle, description: COPY[locale].metaDescription });
}

export default function BigdataReviewPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-violet-400"><RefreshCw className="h-4 w-4" />{c.title}</p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{c.title}</h1>
        <p className="mt-2 text-sm leading-7 text-slate-400">{c.body}</p>
        <Link href={localePath(locale, "/bigdata")} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200">{c.back}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link>
      </header>
      <BigdataReviewClient />
      <div className="mt-6"><BigdataCredit compact /></div>
    </div>
  );
}
