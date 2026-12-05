/**
 * freeCodeCamp engineering track — shared types and constants.
 *
 * All videos stay on YouTube and are embedded through the official player.
 * Nothing is downloaded, re-hosted or transcribed. Summaries, key terms,
 * practice items and exams below are ORIGINAL ETM writing based on the public
 * course structure and titles. They stay `reviewed: false` until a human
 * compares them with the actual videos.
 */

export const FREECODECAMP_CHANNEL = "https://www.youtube.com/@freecodecamp";
export const FREECODECAMP_CREDIT =
  "Content by freeCodeCamp.org on YouTube. This platform is not affiliated with freeCodeCamp.org.";

export type FreecodecampCourseId =
  | "electronics"
  | "c"
  | "cpp"
  | "linux"
  | "arduino"
  | "drivers";

export type FreecodecampLevel = "beginner" | "intermediate" | "advanced";

export type FreecodecampIcon = "circuit" | "c" | "cpp" | "terminal" | "cpu" | "chip";

export interface FreecodecampCourse {
  id: FreecodecampCourseId;
  number: number;
  title: string;
  titleEn: string;
  shortTitle: string;
  shortTitleEn: string;
  description: string;
  descriptionEn: string;
  /** Official freeCodeCamp YouTube video for the course. */
  youtubeId: string;
  /** Original public video title, kept verbatim. */
  originalTitle: string;
  /** Approximate ISO 8601 duration from the public course page. */
  duration: string;
  level: FreecodecampLevel;
  /** Tailwind gradient pair used by the UI. */
  color: string;
  icon: FreecodecampIcon;
}

export interface FreecodecampKeyTerm {
  term: string;
  ar: string;
  example: { ar: string; en: string };
}

export interface FreecodecampPracticeItem {
  prompt: string;
  promptEn: string;
  options: string[];
  optionsEn: string[];
  answer: number;
  explanation: string;
  explanationEn: string;
}

export interface FreecodecampLesson {
  /** Stable, globally unique ETM lesson id ("fcc-el-01" …). */
  id: string;
  number: number;
  courseId: FreecodecampCourseId;
  youtubeId: string;
  /** Full watch URL for the official video. */
  youtube: string;
  title: string;
  titleEn: string;
  /** Original public video title, kept verbatim. */
  originalTitle: string;
  section: string;
  sectionEn: string;
  /** Verified chapter window in seconds, when available. */
  start?: number;
  end?: number;
  summary: string;
  summaryEn: string;
  terms: FreecodecampKeyTerm[];
  practice: FreecodecampPracticeItem[];
  /** False until a human compares the summary with the actual video. */
  reviewed: boolean;
}

export interface FreecodecampExamQuestion {
  id: string;
  prompt: string;
  promptEn: string;
  options: string[];
  optionsEn: string[];
  answer: number;
  explanation: string;
  explanationEn: string;
}

export interface FreecodecampExam {
  id: string;
  kind: "course" | "final";
  courseId?: FreecodecampCourseId;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  questions: FreecodecampExamQuestion[];
}

const WATCH = "https://www.youtube.com/watch?v=";

export const lesson = (data: Omit<FreecodecampLesson, "youtube">): FreecodecampLesson => ({
  ...data,
  youtube: `${WATCH}${data.youtubeId}`,
});

/** Format an ISO 8601 duration for display; falls back to the raw value. */
export function formatFreecodecampDuration(iso?: string): string {
  if (!iso) return "";
  const m = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return iso;
  const h = Number(m[1] ?? 0);
  const mins = Number(m[2] ?? 0);
  const s = Number(m[3] ?? 0);
  return h > 0
    ? `${h}:${String(mins).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${mins}:${String(s).padStart(2, "0")}`;
}

/** Format a chapter timestamp in seconds as m:ss or h:mm:ss. */
export function formatFreecodecampTimestamp(seconds?: number): string {
  if (seconds === undefined) return "";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}
