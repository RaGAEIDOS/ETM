import type { MetadataRoute } from "next";
import { stages } from "@/lib/data";
import { elzeroVideos } from "@/lib/elzero-videos";
import { ELZERO_WEB_COURSES, elzeroWebVideos } from "@/lib/elzero-web-videos";
import { englishCourses, englishVideos } from "@/lib/english-videos";
import { CS50X_LECTURES } from "@/lib/cs50x";
import { linuxVideos } from "@/lib/linux-videos";
import { AHMED_EID_COURSE_ID, ahmedEidChapters } from "@/lib/linux-chapters";
import { YOCTO_COURSE_ID, yoctoVideos } from "@/lib/linux-yocto";
import { SECURITY_COURSE_ID, securityChapters } from "@/lib/linux-security";
import {
  FREECODECAMP_COURSES,
  orderedFreecodecampLessons,
} from "@/lib/freecodecamp";
import { allReligiousLessons, religiousCourses } from "@/lib/religious";
import { SELF_DEVELOPMENT_BOOKS } from "@/lib/self-development";
import { ANAHR_PLAYLISTS, orderedAnahrVideos } from "@/lib/anahr";
import { BIGDATA_PLAYLISTS, BIGDATA_VIDEOS } from "@/lib/bigdata";
import { ALL_CRASH_VIDEOS, CRASH_COURSES } from "@/lib/crash-courses";

const BASE_URL = "https://etm-learning.vercel.app";

/** Unprefixed = Arabic (default). English lives under /en. */
function entry(
  path: string,
  changeFrequency: "weekly" | "monthly",
  priority: number
): MetadataRoute.Sitemap[number] {
  const arPath = path === "" ? "/" : path;
  return {
    url: `${BASE_URL}${arPath}`,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        ar: `${BASE_URL}${arPath}`,
        en: `${BASE_URL}/en${arPath === "/" ? "/" : arPath}`,
        "x-default": `${BASE_URL}${arPath}`,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    entry("/", "weekly", 1),
    entry("/landing", "weekly", 0.9),
    entry("/curriculum", "weekly", 0.9),
    entry("/dashboard", "weekly", 0.8),
    entry("/leaderboard", "weekly", 0.8),
    entry("/playground", "monthly", 0.7),
    entry("/glossary", "monthly", 0.6),
    entry("/projects", "monthly", 0.6),
    entry("/sources", "monthly", 0.5),
    entry("/books", "monthly", 0.6),
    entry("/guide", "monthly", 0.6),
    entry("/about", "monthly", 0.6),
  ];

  entries.push(entry("/elzero", "weekly", 0.9));
  elzeroVideos.forEach((video) => {
    entries.push(entry(`/elzero/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/elzero-web", "weekly", 0.9));
  ELZERO_WEB_COURSES.forEach((course) => {
    entries.push(entry(`/elzero-web/course/${course.id}`, "monthly", 0.6));
  });
  elzeroWebVideos.forEach((video) => {
    entries.push(entry(`/elzero-web/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/english", "weekly", 0.9));
  englishCourses.forEach((course) => {
    entries.push(entry(`/english/course/${course.id}`, "monthly", 0.6));
  });
  englishVideos.forEach((video) => {
    entries.push(entry(`/english/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/english/review", "monthly", 0.4));
  entries.push(entry("/cs50x", "weekly", 0.9));
  entries.push(entry("/cs50x/review", "monthly", 0.4));
  CS50X_LECTURES.forEach((lecture) => {
    entries.push(entry(`/cs50x/${lecture.id}`, "monthly", 0.5));
  });
  entries.push(entry("/linux", "weekly", 0.9));
  entries.push(entry("/linux/course/linux-2021", "monthly", 0.6));
  entries.push(entry(`/linux/course/${AHMED_EID_COURSE_ID}`, "monthly", 0.6));
  entries.push(entry(`/linux/course/${YOCTO_COURSE_ID}`, "monthly", 0.6));
  entries.push(entry(`/linux/course/${SECURITY_COURSE_ID}`, "monthly", 0.6));
  entries.push(entry("/linux/review", "monthly", 0.4));
  linuxVideos.forEach((video) => {
    entries.push(entry(`/linux/${video.id}`, "monthly", 0.5));
  });
  [...ahmedEidChapters, ...yoctoVideos, ...securityChapters].forEach((video) => {
    entries.push(entry(`/linux/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/freecodecamp", "weekly", 0.8));
  entries.push(entry("/freecodecamp/review", "monthly", 0.4));
  FREECODECAMP_COURSES.forEach((course) => {
    entries.push(entry(`/freecodecamp/course/${course.id}`, "monthly", 0.6));
  });
  orderedFreecodecampLessons.forEach((lesson) => {
    entries.push(entry(`/freecodecamp/${lesson.id}`, "monthly", 0.5));
  });
  entries.push(entry("/crash-courses", "weekly", 0.8));
  CRASH_COURSES.forEach((course) => {
    entries.push(entry(`/crash-courses/course/${course.id}`, "monthly", 0.6));
  });
  ALL_CRASH_VIDEOS.forEach((video) => {
    entries.push(entry(`/crash-courses/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/anahr", "weekly", 0.8));
  entries.push(entry("/anahr/quick-battle", "monthly", 0.5));
  entries.push(entry("/anahr/review", "monthly", 0.4));
  ANAHR_PLAYLISTS.forEach((playlist) => {
    entries.push(entry(`/anahr/${playlist.id}`, "monthly", 0.6));
  });
  orderedAnahrVideos.forEach((video) => {
    entries.push(entry(`/anahr/${video.playlistId}/${video.id}`, "monthly", 0.5));
    entries.push(entry(`/anahr/${video.playlistId}/${video.id}/battle`, "monthly", 0.4));
  });
  entries.push(entry("/bigdata", "weekly", 0.8));
  entries.push(entry("/bigdata/review", "monthly", 0.4));
  BIGDATA_PLAYLISTS.forEach((playlist) => {
    entries.push(entry(`/bigdata/course/${playlist.id}`, "monthly", 0.6));
  });
  BIGDATA_VIDEOS.forEach((video) => {
    entries.push(entry(`/bigdata/${video.id}`, "monthly", 0.5));
  });
  entries.push(entry("/islamic-studies", "weekly", 0.8));
  religiousCourses.forEach((course) => {
    entries.push(entry(`/islamic-studies/course/${course.id}`, "monthly", 0.6));
  });
  allReligiousLessons().forEach(({ lesson }) => {
    entries.push(entry(`/islamic-studies/${lesson.id}`, "monthly", 0.5));
  });
  SELF_DEVELOPMENT_BOOKS.forEach((book) => {
    entries.push(entry(`/books/self-development/${book.slug}`, "monthly", 0.6));
  });
  stages.forEach((stage) => {
    entries.push(entry(`/learn/${stage.id}`, "weekly", 0.8));
    stage.courses.forEach((course) => {
      entries.push(entry(`/learn/${stage.id}/${course.id}`, "weekly", 0.7));
      course.lessons.forEach((lesson) => {
        entries.push(
          entry(`/learn/${stage.id}/${course.id}/${lesson.id}`, "monthly", 0.5)
        );
      });
    });
  });

  return entries;
}
