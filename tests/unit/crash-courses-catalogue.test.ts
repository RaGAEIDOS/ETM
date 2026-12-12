import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ALL_CRASH_VIDEOS,
  CCS_VIDEOS,
  CRASH_COURSES,
  CRASH_COURSES_CREDIT,
  CRASH_COURSES_PLAYLIST_ID,
  CRASH_COURSES_PLAYLIST_URL,
  DOC_VIDEOS,
  FCC_CRASH_CREDIT,
  FCC_CS50_PLAYLIST_ID,
  FCC_CS50_PLAYLIST_URL,
  crashCatalogueProblems,
  crashVideosOfCourse,
  findCrashCourse,
  findCrashVideo,
} from "../../lib/crash-courses.ts";
import { deriveProgress, type ProgressEvent } from "../../lib/progress/core.ts";

test("catalogue integrity: zero problems", () => {
  assert.deepEqual(crashCatalogueProblems(), []);
});

test("four paths with 40 + 9 + 13 + 10 videos", () => {
  assert.deepEqual(
    CRASH_COURSES.map((c) => c.id),
    ["cs-crash-course", "fcc-cs50-intro", "fcc-cs-extras", "history-documentaries"],
  );
  assert.equal(CCS_VIDEOS.length, 40);
  assert.equal(crashVideosOfCourse("fcc-cs50-intro").length, 9);
  assert.equal(crashVideosOfCourse("fcc-cs-extras").length, 13);
  assert.equal(DOC_VIDEOS.length, 10);
  assert.equal(ALL_CRASH_VIDEOS.length, 72);
});

test("official playlists and exact non-affiliation credits", () => {
  assert.ok(CRASH_COURSES_PLAYLIST_URL.includes(CRASH_COURSES_PLAYLIST_ID));
  assert.ok(FCC_CS50_PLAYLIST_URL.includes(FCC_CS50_PLAYLIST_ID));
  assert.ok(CRASH_COURSES_CREDIT.includes("not affiliated with or endorsed by Crash Course"));
  assert.ok(FCC_CRASH_CREDIT.includes("not affiliated with Harvard University or freeCodeCamp.org"));
  for (const course of CRASH_COURSES) {
    assert.ok(course.credit.includes("not affiliated"), `${course.id} credit`);
  }
});

test("ids, watch URLs, summaries and terms", () => {
  const ids = ALL_CRASH_VIDEOS.map((v) => v.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const v of ALL_CRASH_VIDEOS) {
    assert.match(v.youtubeId, /^[\w-]{11}$/);
    assert.ok(v.youtube.includes(`v=${v.youtubeId}`));
    assert.equal(v.reviewed, false, `${v.id} must stay unreviewed`);
    assert.ok(v.summary.length > 30 && v.summaryEn.length > 30, `${v.id} summaries`);
    assert.ok(v.terms.length >= 1 && v.terms.length <= 5, `${v.id} terms`);
    assert.ok(findCrashCourse(v.courseId));
  }
  assert.equal(findCrashVideo("ccs-01")?.youtubeId, "O5nskjZ_GoI");
  assert.equal(findCrashVideo("doc-10")?.youtubeId, "sQDvkd2wtxU");
  assert.equal(findCrashVideo("missing"), undefined);
});

test("crash-courses progress stays separate from every other track", () => {
  const now = "2026-12-12T10:00:00.000Z";
  const events: ProgressEvent[] = [
    { id: "1", v: 2, track: "crash-courses", type: "lesson_completed", itemId: "ccs-01", at: now },
    { id: "2", v: 2, track: "cs50x", type: "lesson_completed", itemId: "ccs-01", at: now },
    { id: "3", v: 2, track: "crash-courses", type: "video_progress", itemId: "doc-01", topic: "history-documentaries", payload: { seconds: 120, duration: 3600, percent: 3 }, at: now },
  ];
  const stats = deriveProgress(events, { todayKey: "2026-12-12" });
  assert.deepEqual(stats.doneCrashCoursesVideoIds, ["ccs-01"]);
  assert.ok(stats.map["crash-ccs-01"]);
  assert.deepEqual(stats.doneCs50xVideoIds, ["ccs-01"]);
});
