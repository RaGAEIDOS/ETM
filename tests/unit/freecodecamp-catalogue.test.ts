import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FREECODECAMP_CHANNEL,
  FREECODECAMP_COURSES,
  FREECODECAMP_COURSE_EXAMS,
  FREECODECAMP_CREDIT,
  FREECODECAMP_FINAL_EXAM,
  FREECODECAMP_LESSONS,
  FREECODECAMP_TOTAL_EXAM_QUESTIONS,
  FREECODECAMP_TOTAL_LESSONS,
  findFreecodecampCourse,
  findFreecodecampExam,
  findFreecodecampLesson,
  freecodecampExamForCourse,
  freecodecampLessonsOfCourse,
  orderedFreecodecampLessons,
} from "../../lib/freecodecamp.ts";
import { deriveProgress, type ProgressEvent } from "../../lib/progress/core.ts";

const EXPECTED_PER_COURSE: Record<string, number> = {
  electronics: 7,
  c: 4,
  cpp: 4,
  linux: 8,
  arduino: 4,
  drivers: 6,
};

test("catalogue: 6 courses, 33 lessons and 51 exam questions", () => {
  assert.equal(FREECODECAMP_COURSES.length, 6);
  assert.equal(FREECODECAMP_LESSONS.length, 33);
  assert.equal(FREECODECAMP_TOTAL_LESSONS, 33);
  assert.equal(FREECODECAMP_TOTAL_EXAM_QUESTIONS, 51);
  for (const [courseId, count] of Object.entries(EXPECTED_PER_COURSE)) {
    assert.equal(freecodecampLessonsOfCourse(courseId).length, count, courseId);
  }
});

test("the exact non-affiliation credit and official channel are present", () => {
  assert.equal(
    FREECODECAMP_CREDIT,
    "Content by freeCodeCamp.org on YouTube. This platform is not affiliated with freeCodeCamp.org.",
  );
  assert.equal(FREECODECAMP_CHANNEL, "https://www.youtube.com/@freecodecamp");
});

test("course ids, numbers and official course videos are unique", () => {
  const ids = FREECODECAMP_COURSES.map((c) => c.id);
  const numbers = FREECODECAMP_COURSES.map((c) => c.number);
  const videos = FREECODECAMP_COURSES.map((c) => c.youtubeId);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(numbers).size, numbers.length);
  assert.equal(new Set(videos).size, videos.length);
  assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6]);
});

test("lesson ids are unique and ordered by course then lesson number", () => {
  const ids = FREECODECAMP_LESSONS.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(orderedFreecodecampLessons.length, FREECODECAMP_LESSONS.length);
  orderedFreecodecampLessons.forEach((lesson, index) => {
    if (index === 0) return;
    const prev = orderedFreecodecampLessons[index - 1];
    const prevCourse = findFreecodecampCourse(prev.courseId)!;
    const course = findFreecodecampCourse(lesson.courseId)!;
    assert.ok(
      prevCourse.number < course.number ||
        (prevCourse.number === course.number && prev.number < lesson.number),
      `${lesson.id} is out of order`,
    );
  });
});

test("every lesson uses an official freeCodeCamp video and a watch URL", () => {
  for (const lesson of FREECODECAMP_LESSONS) {
    const course = findFreecodecampCourse(lesson.courseId)!;
    assert.ok(course, `${lesson.id}: unknown course`);
    assert.match(lesson.youtubeId, /^[A-Za-z0-9_-]{11}$/);
    assert.equal(lesson.youtube, `https://www.youtube.com/watch?v=${lesson.youtubeId}`);
    assert.ok(
      lesson.youtubeId === course.youtubeId || lesson.id === "fcc-c-04",
      `${lesson.id}: unexpected video ${lesson.youtubeId}`,
    );
    if (lesson.start !== undefined) assert.ok(lesson.start >= 0, `${lesson.id}: negative start`);
    if (lesson.start !== undefined && lesson.end !== undefined) {
      assert.ok(lesson.end > lesson.start, `${lesson.id}: end <= start`);
    }
  }
});

test("every lesson is conservative: unreviewed, with terms and practice", () => {
  for (const lesson of FREECODECAMP_LESSONS) {
    assert.equal(lesson.reviewed, false, `${lesson.id} should be reviewed:false`);
    assert.ok(lesson.summary.length > 30, `${lesson.id}: summary too short`);
    assert.ok(lesson.summaryEn.length > 30, `${lesson.id}: English summary too short`);
    assert.ok(lesson.terms.length >= 2 && lesson.terms.length <= 5, `${lesson.id}: terms`);
    assert.ok(lesson.practice.length >= 2 && lesson.practice.length <= 5, `${lesson.id}: practice`);
    for (const term of lesson.terms) {
      assert.ok(term.term.trim() && term.ar.trim(), `${lesson.id}: empty term`);
      assert.ok(term.example.ar.trim() && term.example.en.trim(), `${lesson.id}: empty example`);
    }
    for (const item of lesson.practice) {
      assert.ok(item.prompt.trim() && item.promptEn.trim(), `${lesson.id}: empty prompt`);
      assert.ok(item.options.length >= 2, `${lesson.id}: options`);
      assert.equal(item.options.length, item.optionsEn.length, `${lesson.id}: optionsEn`);
      assert.ok(
        item.answer >= 0 && item.answer < item.options.length,
        `${lesson.id}: answer out of range`,
      );
      assert.ok(item.explanation.trim() && item.explanationEn.trim(), `${lesson.id}: explanation`);
    }
  }
});

test("exams: one 6-question exam per course plus a 15-question final", () => {
  assert.equal(FREECODECAMP_COURSE_EXAMS.length, 6);
  assert.equal(FREECODECAMP_FINAL_EXAM.questions.length, 15);
  const ids = new Set<string>();
  const questionIds = new Set<string>();
  for (const exam of [...FREECODECAMP_COURSE_EXAMS, FREECODECAMP_FINAL_EXAM]) {
    assert.equal(ids.has(exam.id), false, `duplicate exam id ${exam.id}`);
    ids.add(exam.id);
    assert.ok(exam.questions.length === 6 || exam.questions.length === 15, exam.id);
    for (const q of exam.questions) {
      assert.equal(questionIds.has(q.id), false, `duplicate question id ${q.id}`);
      questionIds.add(q.id);
      assert.equal(q.options.length, q.optionsEn.length, q.id);
      assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
      assert.ok(q.explanation.trim() && q.explanationEn.trim(), q.id);
    }
  }
  assert.equal(questionIds.size, 51);
  for (const exam of FREECODECAMP_COURSE_EXAMS) {
    assert.equal(exam.kind, "course");
    assert.ok(exam.courseId && findFreecodecampCourse(exam.courseId), exam.id);
    assert.equal(freecodecampExamForCourse(exam.courseId!)?.id, exam.id);
  }
  assert.equal(FREECODECAMP_FINAL_EXAM.kind, "final");
});

test("finders round-trip and reject unknown ids", () => {
  assert.equal(findFreecodecampLesson("fcc-el-01")?.id, "fcc-el-01");
  assert.equal(findFreecodecampLesson("fcc-nope"), undefined);
  assert.equal(findFreecodecampExam("fcc-exam-final")?.id, FREECODECAMP_FINAL_EXAM.id);
  assert.equal(findFreecodecampExam("fcc-exam-nope"), undefined);
  assert.equal(findFreecodecampCourse("electronics")?.number, 1);
  assert.equal(findFreecodecampCourse("nope"), undefined);
});

test("progress: freeCodeCamp completions are tracked separately", () => {
  const events = [
    {
      id: "fcc-1",
      v: 2,
      at: "2026-12-01T10:00:00.000Z",
      track: "freecodecamp",
      type: "lesson_completed",
      itemId: "fcc-el-01",
    },
  ] satisfies ProgressEvent[];
  const derived = deriveProgress(events, { todayKey: "2026-12-01" });
  assert.deepEqual(derived.doneFreecodecampVideoIds, ["fcc-el-01"]);
  assert.equal(derived.map["fcc-fcc-el-01"], true);
  assert.equal(derived.totalCompletions, 1);
});

test("progress: legacy Programming Advices events do not inflate C++ completions", () => {
  const legacy = {
    id: "legacy-pa-1",
    v: 2,
    at: "2026-12-01T10:00:00.000Z",
    track: "programmingadvices",
    type: "lesson_completed",
    itemId: "pa1-01",
  } as unknown as ProgressEvent;
  const derived = deriveProgress([legacy], { todayKey: "2026-12-01" });
  assert.deepEqual(derived.doneLessonIds, []);
  assert.equal(derived.totalCompletions, 0);
});
