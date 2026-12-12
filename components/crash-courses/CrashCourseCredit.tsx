import { ExternalLink, ListVideo, PlayCircle, Scale } from "lucide-react";
import type { CrashCourse, CrashCourseVideo } from "@/lib/crash-courses";

/**
 * Attribution for the Crash Courses & documentaries track.
 * The credit string is rendered verbatim (no interpolation inside it) so the
 * exact non-affiliation line is present on every page of the track.
 */
export default function CrashCourseCredit({
  course,
  video,
  videoLabel,
  playlistLabel,
}: {
  course: CrashCourse;
  video?: CrashCourseVideo;
  videoLabel?: string;
  playlistLabel?: string;
}) {
  return (
    <div className="mt-10 border border-white/10 bg-white/[0.02] p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-amber-500/10 text-amber-400">
          <Scale className="h-4 w-4" />
        </span>
        <div className="text-sm leading-7 text-slate-400">
          <bdi dir="ltr" className="block text-start">
            {course.credit}
          </bdi>
          <span className="mt-2 flex flex-wrap items-center gap-3 border-t border-white/5 pt-2 text-xs">
            {video && (
              <a
                href={video.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-300 hover:text-white"
              >
                <PlayCircle className="h-4 w-4 text-amber-400" />
                {videoLabel ?? "Watch the original video on YouTube"}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {course.playlistUrl && (
              <a
                href={course.playlistUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-300 hover:text-white"
              >
                <ListVideo className="h-4 w-4 text-amber-400" />
                {playlistLabel ?? "The original playlist on YouTube"}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={course.channelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300"
            >
              {course.channel}
              <ExternalLink className="h-3 w-3" />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
