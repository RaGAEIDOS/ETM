import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import FreecodecampReviewClient from "@/components/freecodecamp/FreecodecampReviewClient";
import { localePath } from "@/lib/i18n/config";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "مراجعة مصطلحات مسار الهندسة",
    metaDescription:
      "مراجعة متباعدة لمصطلحات مسار الهندسة من freeCodeCamp: المصطلحات المستحقة اليوم فقط.",
    title: "مراجعة مصطلحات مسار الهندسة",
    body: "النظام يعيد المصطلحات في الوقت المناسب: بعد يوم، ثم 3 أيام، ثم أسبوع. أجب بصدق ليبني النظام جدولك.",
    back: "العودة إلى مسار الهندسة",
  },
  en: {
    metaTitle: "Engineering track key-term review",
    metaDescription:
      "Spaced review for the freeCodeCamp engineering track terms: only the terms due today.",
    title: "Engineering track key-term review",
    body: "The scheduler brings terms back at the right time: after a day, then 3 days, then a week. Answer honestly so it can build your schedule.",
    back: "Back to the engineering track",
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
    path: "/freecodecamp/review",
    title: COPY[locale].metaTitle,
    description: COPY[locale].metaDescription,
  });
}

export default function FreecodecampReviewPage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-violet-400">
          <RefreshCw className="h-4 w-4" />
          {c.title}
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{c.title}</h1>
        <p className="mt-2 text-sm leading-7 text-slate-400">{c.body}</p>
        <Link
          href={localePath(locale, "/freecodecamp")}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200"
        >
          {c.back}
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      </header>
      <FreecodecampReviewClient />
    </div>
  );
}
