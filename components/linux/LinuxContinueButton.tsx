"use client";

import Link from "@/lib/i18n/navigation";
import { useCopy } from "@/lib/i18n/context";
import { PlayCircle } from "lucide-react";
import { useProgressStore } from "@/lib/progress/store";

const COPY = {
  ar: { continue: "متابعة الدورة", start: "ابدأ الدورة" },
  en: { continue: "Continue course", start: "Start course" },
} as const;

export default function LinuxContinueButton({ videoIds }: { videoIds: string[] }) {
  const c = useCopy(COPY);
  const { ready, stats } = useProgressStore();
  const done = new Set(stats.doneLinuxVideoIds);
  const next = videoIds.find((id) => !done.has(id)) ?? videoIds[0];
  if (!next) return null;
  const started = ready && videoIds.some((id) => done.has(id));
  return (
    <Link
      href={`/linux/${next}`}
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-400 to-emerald-500 px-5 py-2.5 text-sm font-black text-ink-950 hover:opacity-90"
    >
      <PlayCircle className="h-4 w-4" />
      {started ? c.continue : c.start}
    </Link>
  );
}
