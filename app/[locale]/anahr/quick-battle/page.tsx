import type { Metadata } from "next";
import { Swords } from "lucide-react";
import AnahrBattle from "@/components/anahr/AnahrBattle";
import AnahrCredit from "@/components/anahr/AnahrCredit";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";

const COPY = {
  ar: {
    metaTitle: "معركة سريعة — أنا حر",
    metaDescription:
      "خليط عشوائي من مهارات @anaHr: ترتيب العمليات، التحويلات، المنطق، اكتشاف الأخطاء والمزيد.",
    eyebrow: "تدريب حر",
    title: "معركة سريعة",
    body: "خليط من مهارات كل الدروس المتاحة. كل جولة ٥–٧ أسئلة، ٩٠ ثانية للسؤال، و٣ قلوب — مناسبة كتسخين سريع أو مراجعة متنوعة.",
    note: "هذه الجولة لا تُحتسب ضمن إكمال درس معيّن، لكنها تُسجَّل في تقدمك وتؤثر في نقاط الضعف.",
  },
  en: {
    metaTitle: "Quick battle — anaHr",
    metaDescription:
      "A random mix of @anaHr skills: order of operations, conversions, logic, error spotting and more.",
    eyebrow: "Free practice",
    title: "Quick battle",
    body: "A mix of every available lesson skill. Each run has 5–7 problems, 90 seconds per problem and 3 hearts — a quick warm-up or a varied review.",
    note: "This run does not count toward any single lesson's completion, but it is recorded in your progress and weak-skill report.",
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
    path: "/anahr/quick-battle",
    title: COPY[locale].metaTitle,
    description: COPY[locale].metaDescription,
  });
}

export default function AnahrQuickBattlePage({ params }: { params: { locale: string } }) {
  const locale = localeFromParams(params);
  const c = COPY[locale];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-400">
          <Swords className="h-4 w-4" />
          {c.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{c.title}</h1>
        <p className="mt-2 text-sm leading-7 text-slate-400">{c.body}</p>
      </header>

      <AnahrBattle
        lessonId="quick-battle"
        playlistId="quick"
        title={c.title}
        focus="mixed"
        backHref="/anahr"
        quick
      />

      <p className="mt-4 text-xs leading-6 text-slate-500">{c.note}</p>
      <div className="mt-6">
        <AnahrCredit compact />
      </div>
    </div>
  );
}
