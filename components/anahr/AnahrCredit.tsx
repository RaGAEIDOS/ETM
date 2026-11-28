import { ExternalLink, GraduationCap, ListVideo, PlayCircle } from "lucide-react";
import { ANAHR_CHANNEL, ANAHR_CREDIT } from "@/lib/anahr";

export default function AnahrCredit({
  videoUrl,
  videoLabel,
  playlistUrl,
  playlistLabel,
  compact = false,
}: {
  videoUrl?: string;
  videoLabel?: string;
  playlistUrl?: string;
  playlistLabel?: string;
  /** A transparent one-line version for the full-screen battle overlay. */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <p className="text-center text-[11px] leading-5 text-slate-500">
        {ANAHR_CREDIT}{" "}
        <a
          href={ANAHR_CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-slate-400 underline-offset-2 hover:text-cyan-300 hover:underline"
        >
          @anaHr
        </a>
      </p>
    );
  }

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300">
          <GraduationCap className="h-4 w-4" />
        </span>
        <div className="text-sm leading-7 text-slate-400">
          {ANAHR_CREDIT}{" "}
          <a
            href={ANAHR_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-bold text-cyan-300 hover:text-cyan-200"
          >
            @anaHr
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      {(videoUrl || playlistUrl) && (
        <div className="mt-3 flex flex-wrap gap-3 border-t border-white/5 pt-3 text-xs">
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-slate-300 hover:text-cyan-300"
            >
              <PlayCircle className="h-4 w-4 text-cyan-400" />
              {videoLabel}
            </a>
          )}
          {playlistUrl && (
            <a
              href={playlistUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-slate-300 hover:text-cyan-300"
            >
              <ListVideo className="h-4 w-4 text-cyan-400" />
              {playlistLabel}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
