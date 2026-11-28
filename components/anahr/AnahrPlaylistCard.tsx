import Link from "@/lib/i18n/navigation";
import {
  Activity,
  Atom,
  Cpu,
  History,
  Infinity as InfinityIcon,
  Layers,
  Sigma,
  Terminal,
  TrendingUp,
  Variable,
  Waves,
} from "lucide-react";
import type { AnahrPlaylist } from "@/lib/anahr";

const ICONS = {
  sigma: Sigma,
  function: Variable,
  infinity: InfinityIcon,
  trend: TrendingUp,
  integral: Activity,
  wave: Waves,
  history: History,
  atom: Atom,
  cpu: Cpu,
  terminal: Terminal,
  layers: Layers,
} as const;

export default function AnahrPlaylistCard({
  playlist,
  locale,
}: {
  playlist: AnahrPlaylist;
  locale: "ar" | "en";
}) {
  const isAr = locale === "ar";
  const Icon = ICONS[playlist.icon] ?? Sigma;
  const ready = playlist.status === "ready";

  return (
    <Link
      href={`/anahr/${playlist.id}`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.04]"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${playlist.color} text-ink-950`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={`rounded-full border px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${
            ready
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-white/10 bg-white/5 text-slate-400"
          }`}
        >
          {ready
            ? isAr
              ? "جاهزة"
              : "Ready"
            : isAr
              ? "قيد الإعداد"
              : "Preparing"}
        </span>
      </div>

      <h3 className="mt-4 text-base font-black leading-6 text-white group-hover:text-cyan-200">
        {isAr ? playlist.title : playlist.titleEn}
      </h3>
      <p className="mt-0.5 text-[11px] font-semibold text-slate-500" dir="auto">
        {playlist.originalTitle}
      </p>
      <p className="mt-2 flex-1 text-xs leading-6 text-slate-400">
        {isAr ? playlist.description : playlist.descriptionEn}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[11px]">
        <span className="font-bold text-slate-400">
          {playlist.videoCount} {isAr ? "فيديو" : "videos"}
        </span>
        <span className="font-bold text-cyan-400 group-hover:text-cyan-300">
          {isAr ? "افتح القائمة ←" : "Open playlist →"}
        </span>
      </div>
    </Link>
  );
}
