"use client";

/**
 * Interactive lesson panel for @anaHr — tabs: Summary / Key terms / Battle.
 * The battle tab hosts the readiness gate; the full battle lives on its own
 * route so the score card can take over the screen.
 */

import { useState } from "react";
import { useCopy, useLocale } from "@/lib/i18n/context";
import type { AnahrVideo } from "@/lib/anahr";
import AnahrKeyTerms from "./AnahrKeyTerms";
import AnahrBattleGate from "./AnahrBattleGate";
import { AlertCircle, FileText, Layers, Swords } from "lucide-react";

const COPY = {
  ar: {
    tabs: {
      summary: "الملخص",
      terms: "مصطلحات",
      battle: "المعركة",
    },
    summaryTitle: "ماذا ستتعلم في هذا الفيديو",
    secondary: "ملخص الإنجليزية",
    original: "العنوان الأصلي على القناة",
    unreviewed:
      "هذا الملخص مبني على بيانات الفيديو العامة ولم يُتحقق منه مقابل المحتوى بعد — قد لا يعكس كل التفاصيل.",
    battleIntro:
      "معركة قصيرة تقيس فهمك. افتحها عندما تكون مستعدًا — أو بعد مشاهدة ٨٠٪ من الفيديو.",
  },
  en: {
    tabs: {
      summary: "Summary",
      terms: "Key terms",
      battle: "Battle",
    },
    summaryTitle: "What you'll learn in this video",
    secondary: "Arabic summary",
    original: "Original title on the channel",
    unreviewed:
      "This summary is based on public video metadata and has not been verified against the content yet. It may miss details.",
    battleIntro:
      "A short battle that checks your understanding. Open it when you're ready — or after watching 80% of the video.",
  },
} as const;

const TABS = [
  { id: "summary", icon: FileText },
  { id: "terms", icon: Layers },
  { id: "battle", icon: Swords },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AnahrLessonPanel({ video }: { video: AnahrVideo }) {
  const c = useCopy(COPY);
  const locale = useLocale();
  const isAr = locale === "ar";
  const [tab, setTab] = useState<TabId>("summary");

  return (
    <div className="mt-6">
      <div role="tablist" aria-label={c.tabs.summary} className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(({ id, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                active
                  ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {c.tabs[id]}
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        {tab === "summary" && (
          <div role="tabpanel">
            <h3 className="text-lg font-bold text-white">{c.summaryTitle}</h3>
            <p dir={isAr ? "rtl" : "ltr"} className="mt-3 leading-8 text-slate-300">
              {isAr ? video.summary : video.summaryEn}
            </p>
            <div className="mt-4 border-t border-white/5 pt-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                {c.secondary}
              </p>
              <p dir={isAr ? "ltr" : "rtl"} className="mt-2 text-sm leading-7 text-slate-400">
                {isAr ? video.summaryEn : video.summary}
              </p>
            </div>
            <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">{c.original}</p>
            <p dir="auto" className="mt-1 text-sm font-semibold text-slate-300">
              {video.originalTitle}
            </p>
            {!video.reviewed && (
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-4 py-3 text-xs leading-6 text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {c.unreviewed}
              </p>
            )}
          </div>
        )}

        {tab === "terms" && (
          <div role="tabpanel">
            <AnahrKeyTerms
              terms={video.terms}
              videoId={video.id}
              playlistId={video.playlistId}
            />
          </div>
        )}

        {tab === "battle" && (
          <div role="tabpanel">
            <p className="mb-4 text-sm leading-7 text-slate-400">{c.battleIntro}</p>
            <AnahrBattleGate
              lessonId={video.id}
              playlistId={video.playlistId}
              battle={video.battle}
            />
          </div>
        )}
      </div>
    </div>
  );
}
