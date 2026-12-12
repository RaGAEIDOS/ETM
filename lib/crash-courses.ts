/**
 * Crash Courses & documentaries track — curated computer-science crash courses
 * and ten history films about operating systems, Unix, Linux and open source.
 *
 * Public metadata only: real YouTube ids, titles and channel links. Nothing is
 * downloaded, re-hosted, mirrored or transcribed. All teaching copy is ORIGINAL
 * ETM writing from public titles/descriptions and stays `reviewed: false` until
 * a human watches the videos. Rights stay with the original creators; the exact
 * non-affiliation credit lines below appear on every page of the track.
 */

import {
  CCS_ROWS,
  FCS_ROWS,
  FCX_ROWS,
  DOC_ROWS,
  type CrashCourseVideoRow,
  type CrashCourseTerm,
} from "./crash-courses-data.ts";

export type { CrashCourseTerm } from "./crash-courses-data.ts";

export const CRASH_COURSES_CHANNEL = "https://www.youtube.com/@crashcourse";
export const CRASH_COURSES_PLAYLIST_ID = "PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo";
export const CRASH_COURSES_PLAYLIST_URL =
  `https://www.youtube.com/playlist?list=${CRASH_COURSES_PLAYLIST_ID}`;
export const FCC_CRASH_CHANNEL = "https://www.youtube.com/@freecodecamp";
export const FCC_CS50_PLAYLIST_ID = "PLWKjhJtqVAbmGw5fN5BQlwuug-8bDmabi";
export const FCC_CS50_PLAYLIST_URL = `https://www.youtube.com/playlist?list=${FCC_CS50_PLAYLIST_ID}`;

export const CRASH_COURSES_CREDIT =
  "Videos © Crash Course / Complexly, produced in association with PBS Digital Studios. This platform is not affiliated with or endorsed by Crash Course, Complexly, or PBS.";
export const FCC_CRASH_CREDIT =
  "Lectures © Harvard University / freeCodeCamp.org. This platform is not affiliated with Harvard University or freeCodeCamp.org.";
export const DOCUMENTARIES_CREDIT =
  "Documentaries © their respective filmmakers and channels on YouTube. Linked for educational reference; this platform is not affiliated with any of them.";

export interface CrashCourseVideo extends CrashCourseVideoRow {
  /** Stable ETM id, e.g. "ccs-01", "doc-10". */
  id: string;
  courseId: string;
  youtube: string;
  kind: "course" | "documentary";
  /** Original channel name (for attribution on the page). */
  channel: string;
  reviewed: boolean;
}

export interface CrashCourse {
  id: string;
  title: string;
  titleEn: string;
  originalTitle: string;
  description: string;
  descriptionEn: string;
  channel: string;
  channelUrl: string;
  credit: string;
  playlistId?: string;
  playlistUrl?: string;
  videoCount: number;
  color: "cyan" | "violet" | "emerald" | "amber";
  kind: "course" | "documentary";
}

function buildVideos(
  rows: CrashCourseVideoRow[],
  prefix: string,
  courseId: string,
  kind: "course" | "documentary",
  channel: string,
): CrashCourseVideo[] {
  return rows.map((row) => ({
    ...row,
    id: `${prefix}-${String(row.number).padStart(2, "0")}`,
    courseId,
    youtube: `https://www.youtube.com/watch?v=${row.youtubeId}`,
    kind,
    channel,
    reviewed: false,
  }));
}

export const CCS_VIDEOS = buildVideos(
  CCS_ROWS,
  "ccs",
  "cs-crash-course",
  "course",
  "CrashCourse",
);
export const FCS_VIDEOS = buildVideos(
  FCS_ROWS,
  "fcs",
  "fcc-cs50-intro",
  "course",
  "freeCodeCamp.org",
);
export const FCX_VIDEOS = buildVideos(
  FCX_ROWS,
  "fcx",
  "fcc-cs-extras",
  "course",
  "freeCodeCamp.org",
);
export const DOC_VIDEOS = buildVideos(
  DOC_ROWS,
  "doc",
  "history-documentaries",
  "documentary",
  "Various creators",
);

export const CRASH_COURSE_VIDEOS: CrashCourseVideo[] = [
  ...CCS_VIDEOS,
  ...FCS_VIDEOS,
  ...FCX_VIDEOS,
];
export const ALL_CRASH_VIDEOS: CrashCourseVideo[] = [
  ...CRASH_COURSE_VIDEOS,
  ...DOC_VIDEOS,
];

export const CRASH_COURSES: CrashCourse[] = [
  {
    id: "cs-crash-course",
    title: "Crash Course Computer Science — دورة علوم الحاسوب",
    titleEn: "Crash Course Computer Science",
    originalTitle: "Crash Course Computer Science",
    description:
      "40 حلقة قصيرة تغطي تاريخ الحاسوب من البوابات المنطقية إلى الذكاء الاصطناعي، من قناة CrashCourse الرسمية وبالتعاون مع PBS Digital Studios.",
    descriptionEn:
      "40 short episodes covering computing history from logic gates to artificial intelligence, from the official CrashCourse channel in association with PBS Digital Studios.",
    channel: "CrashCourse",
    channelUrl: CRASH_COURSES_CHANNEL,
    credit: CRASH_COURSES_CREDIT,
    playlistId: CRASH_COURSES_PLAYLIST_ID,
    playlistUrl: CRASH_COURSES_PLAYLIST_URL,
    videoCount: CCS_VIDEOS.length,
    color: "cyan",
    kind: "course",
  },
  {
    id: "fcc-cs50-intro",
    title: "مقدمة علوم الحاسوب من Harvard — محاضرات freeCodeCamp",
    titleEn: "Harvard CS50 Introduction — freeCodeCamp lectures",
    originalTitle: "Introduction to Computer Science – Harvard's CS50",
    description:
      "9 محاضرات من سلسلة Harvard CS50 نشرتها قناة freeCodeCamp.org: من التفكير الحاسوبي وسكراتش إلى C والذاكرة وقواعد البيانات.",
    descriptionEn:
      "Nine lectures from Harvard's CS50 published by freeCodeCamp.org: from computational thinking and Scratch to C, memory and databases.",
    channel: "freeCodeCamp.org",
    channelUrl: FCC_CRASH_CHANNEL,
    credit: FCC_CRASH_CREDIT,
    playlistId: FCC_CS50_PLAYLIST_ID,
    playlistUrl: FCC_CS50_PLAYLIST_URL,
    videoCount: FCS_VIDEOS.length,
    color: "violet",
    kind: "course",
  },
  {
    id: "fcc-cs-extras",
    title: "دورات ودروس علوم الحاسوب المختصرة",
    titleEn: "Computer Science Crash Courses & Full Courses",
    originalTitle: "freeCodeCamp.org — Computer Science courses",
    description:
      "13 فيديو مختارًا من freeCodeCamp.org: بنيات البيانات، الشبكات، واجهات برمجة التطبيقات، جيت، ومسارات CS50 في بايثون والأمن وقواعد البيانات.",
    descriptionEn:
      "13 selected freeCodeCamp.org videos: data structures, networks, APIs, Git, and CS50 paths in Python, security and databases.",
    channel: "freeCodeCamp.org",
    channelUrl: FCC_CRASH_CHANNEL,
    credit: FCC_CRASH_CREDIT,
    videoCount: FCX_VIDEOS.length,
    color: "emerald",
    kind: "course",
  },
  {
    id: "history-documentaries",
    title: "وثائقيات تاريخ أنظمة التشغيل والمصادر المفتوحة",
    titleEn: "10 Documentaries on OS, Unix, Linux & Open Source",
    originalTitle: "Operating systems, Unix, Linux and open-source history films",
    description:
      "عشرة أفلام ومقابلات موثّقة تغطي تاريخ يونكس ولينكس وجنو والبرمجيات الحرة والحوسبة، من أرشيف AT&T ومتحف تاريخ الحاسوب إلى أفلام وثائقية مستقلة.",
    descriptionEn:
      "Ten verified films and interviews covering Unix, Linux, GNU, free software and computing history, from the AT&T Archives and Computer History Museum to independent documentaries.",
    channel: "Various creators",
    channelUrl: "https://www.youtube.com/results?search_query=unix+linux+open+source+documentary",
    credit: DOCUMENTARIES_CREDIT,
    videoCount: DOC_VIDEOS.length,
    color: "amber",
    kind: "documentary",
  },
];

const COURSE_IDS = new Set(CRASH_COURSES.map((c) => c.id));

export function findCrashCourse(id: string | undefined): CrashCourse | undefined {
  return CRASH_COURSES.find((c) => c.id === id);
}

export function findCrashVideo(id: string | undefined): CrashCourseVideo | undefined {
  return ALL_CRASH_VIDEOS.find((v) => v.id === id);
}

export function crashVideosOfCourse(courseId: string): CrashCourseVideo[] {
  return ALL_CRASH_VIDEOS.filter((v) => v.courseId === courseId);
}

export function crashCourseIndex(courseId: string): number {
  return CRASH_COURSES.findIndex((c) => c.id === courseId);
}

/** Integrity checks used by the content validator and unit tests. */
export function crashCatalogueProblems(): string[] {
  const problems: string[] = [];
  const expected = [
    ["cs-crash-course", CCS_VIDEOS, 40],
    ["fcc-cs50-intro", FCS_VIDEOS, 9],
    ["fcc-cs-extras", FCX_VIDEOS, 13],
    ["history-documentaries", DOC_VIDEOS, 10],
  ] as const;

  if (CRASH_COURSES.length !== 4) problems.push(`expected 4 courses, got ${CRASH_COURSES.length}`);
  for (const c of CRASH_COURSES) {
    if (!COURSE_IDS.has(c.id)) problems.push(`unknown course id ${c.id}`);
    if (!c.title.trim() || !c.titleEn.trim()) problems.push(`course ${c.id}: empty title`);
    if (!c.credit.includes("not affiliated")) problems.push(`course ${c.id}: credit lacks non-affiliation`);
  }

  for (const [courseId, videos, count] of expected) {
    if (videos.length !== count) problems.push(`${courseId}: expected ${count} videos, got ${videos.length}`);
    videos.forEach((video, index) => {
      if (video.number !== index + 1) problems.push(`${video.id}: number != ${index + 1}`);
      if (video.courseId !== courseId) problems.push(`${video.id}: wrong courseId`);
    });
  }

  const ids = ALL_CRASH_VIDEOS.map((v) => v.id);
  if (new Set(ids).size !== ids.length) problems.push("duplicate ETM video ids");
  const youtubeIds = ALL_CRASH_VIDEOS.map((v) => v.youtubeId);
  if (new Set(youtubeIds).size !== youtubeIds.length) problems.push("duplicate YouTube video ids");

  for (const v of ALL_CRASH_VIDEOS) {
    if (!/^[\w-]{11}$/.test(v.youtubeId)) problems.push(`${v.id}: invalid YouTube id ${v.youtubeId}`);
    if (!v.youtube.includes(`v=${v.youtubeId}`)) problems.push(`${v.id}: watch URL missing video id`);
    if (v.reviewed !== false) problems.push(`${v.id}: must stay reviewed:false`);
    if (v.summary.length < 30 || v.summaryEn.length < 30) problems.push(`${v.id}: summary too short`);
    if (v.terms.length < 1 || v.terms.length > 5) problems.push(`${v.id}: needs 1-5 terms`);
    if (!COURSE_IDS.has(v.courseId)) problems.push(`${v.id}: unknown course ${v.courseId}`);
  }

  if (!CRASH_COURSES_PLAYLIST_URL.includes(CRASH_COURSES_PLAYLIST_ID)) {
    problems.push("Crash Course playlist URL missing playlist id");
  }
  if (!FCC_CS50_PLAYLIST_URL.includes(FCC_CS50_PLAYLIST_ID)) {
    problems.push("freeCodeCamp CS50 playlist URL missing playlist id");
  }
  if (DOC_VIDEOS.length !== 10) problems.push("expected exactly 10 documentaries");

  return problems;
}
