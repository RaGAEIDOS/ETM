/**
 * freeCodeCamp engineering track — public catalogue and helpers.
 *
 * The six courses take the learner from electronics and C to C++, Linux,
 * Arduino and Linux device drivers. Every video is an official freeCodeCamp
 * YouTube embed; every summary, term, practice item and exam question is
 * original ETM writing and stays `reviewed: false` until a human verifies it.
 */

import { FREECODECAMP_COURSES, findFreecodecampCourse } from "./freecodecamp/courses.ts";
import { ELECTRONICS_LESSONS } from "./freecodecamp/lessons-electronics.ts";
import { C_LESSONS } from "./freecodecamp/lessons-c.ts";
import { CPP_LESSONS } from "./freecodecamp/lessons-cpp.ts";
import { LINUX_LESSONS } from "./freecodecamp/lessons-linux.ts";
import { ARDUINO_LESSONS } from "./freecodecamp/lessons-arduino.ts";
import { DRIVERS_LESSONS } from "./freecodecamp/lessons-drivers.ts";
import { FREECODECAMP_COURSE_EXAMS, FREECODECAMP_FINAL_EXAM } from "./freecodecamp/exams.ts";
import type {
  FreecodecampCourseId,
  FreecodecampExam,
  FreecodecampLesson,
} from "./freecodecamp/types.ts";

export * from "./freecodecamp/types.ts";
export { FREECODECAMP_COURSES, findFreecodecampCourse };
export { FREECODECAMP_COURSE_EXAMS, FREECODECAMP_FINAL_EXAM };

export const FREECODECAMP_LESSONS: FreecodecampLesson[] = [
  ...ELECTRONICS_LESSONS,
  ...C_LESSONS,
  ...CPP_LESSONS,
  ...LINUX_LESSONS,
  ...ARDUINO_LESSONS,
  ...DRIVERS_LESSONS,
];

const COURSE_ORDER = new Map(FREECODECAMP_COURSES.map((course) => [course.id, course.number]));

/** Lessons sorted by course order, then by lesson number. */
export const orderedFreecodecampLessons: FreecodecampLesson[] = [...FREECODECAMP_LESSONS].sort(
  (a, b) =>
    (COURSE_ORDER.get(a.courseId) ?? 0) - (COURSE_ORDER.get(b.courseId) ?? 0) ||
    a.number - b.number,
);

export const FREECODECAMP_TOTAL_LESSONS = FREECODECAMP_LESSONS.length;

export function freecodecampLessonsOfCourse(courseId: FreecodecampCourseId | string): FreecodecampLesson[] {
  return orderedFreecodecampLessons.filter((lesson) => lesson.courseId === courseId);
}

export function findFreecodecampLesson(id: string): FreecodecampLesson | undefined {
  return FREECODECAMP_LESSONS.find((lesson) => lesson.id === id);
}

export function freecodecampExamForCourse(courseId: FreecodecampCourseId | string): FreecodecampExam | undefined {
  return FREECODECAMP_COURSE_EXAMS.find((exam) => exam.courseId === courseId);
}

export function findFreecodecampExam(id: string): FreecodecampExam | undefined {
  if (id === FREECODECAMP_FINAL_EXAM.id) return FREECODECAMP_FINAL_EXAM;
  return FREECODECAMP_COURSE_EXAMS.find((exam) => exam.id === id);
}

export const FREECODECAMP_TOTAL_EXAM_QUESTIONS =
  FREECODECAMP_COURSE_EXAMS.reduce((sum, exam) => sum + exam.questions.length, 0) +
  FREECODECAMP_FINAL_EXAM.questions.length;
