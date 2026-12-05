import { ExternalLink, GraduationCap } from "lucide-react";
import { FREECODECAMP_CHANNEL, FREECODECAMP_CREDIT } from "@/lib/freecodecamp";

/**
 * The exact non-affiliation credit required on every page of the track.
 * `compact` is for the nested layout footer; the full variant is for pages
 * that also link to the original video or course.
 */
export default function FreecodecampCredit({
  compact = false,
  videoUrl,
  videoLabel,
  courseUrl,
  courseLabel,
}: {
  compact?: boolean;
  videoUrl?: string;
  videoLabel?: string;
  courseUrl?: string;
  courseLabel?: string;
}) {
  if (compact) {
    return (
      <p className="text-center text-[11px] leading-5 text-slate-500">
        {FREECODECAMP_CREDIT}{" "}
        <a
          href={FREECODECAMP_CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-slate-400 underline hover:text-emerald-300"
        >
          @freecodecamp
        </a>
      </p>
    );
  }

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300">
          <GraduationCap className="h-4 w-4" />
        </span>
        <p className="text-sm leading-7 text-slate-400">
          {FREECODECAMP_CREDIT}{" "}
          <a
            href={FREECODECAMP_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-bold text-emerald-300 hover:text-emerald-200"
          >
            @freecodecamp
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
      {(videoUrl || courseUrl) && (
        <div className="mt-3 flex flex-wrap gap-3 border-t border-white/5 pt-3 text-xs">
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-slate-300 hover:text-emerald-300"
            >
              {videoLabel}
            </a>
          )}
          {courseUrl && (
            <a
              href={courseUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-slate-300 hover:text-emerald-300"
            >
              {courseLabel}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
