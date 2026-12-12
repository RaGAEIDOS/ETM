// Content integrity validator for ETM.
//
// Guarantees (hard, exit 1):
//  - no stray characters from unexpected scripts anywhere in the repo
//    (CJK / Hebrew / Cyrillic / Devanagari / Thai / Hiragana-Katakana /
//     Hangul / Fullwidth)
//  - every (lesson, video) id unique; no empty ids
//  - every quiz: integer answer index inside options range, non-empty
//    question, non-empty options, no duplicate options, no placeholder-only
//    questions
//  - ElZero videos: id matches zero-padded number, in 001..078, unique,
//    and every video has at least 2 quiz questions and at least 1 key term
//  - glossary entries: unique `en`, valid category, non-empty fields
//  - free books: non-empty title/author/url, non-empty categories, level in 1..4
//  - courses/stages/sources: non-empty name + url on every source
//  - sitemap BASE_URL matches PASS_URL when PASS_URL is exported
//  - elzero-video youtube links from the real watcher list decode to a valid id
//  - no Arabic/Latin words glued together in runtime content strings
//  - every literal internal href in app/ and components/ resolves to a real
//    route (static page or a dynamic route with an existing stage/course/
//    lesson/video id)
//  - no Unicode replacement characters (U+FFFD) anywhere
//
// Advisory (never exit 1 by default; become failures with --strict):
//  - glossary entries never referenced by any lesson term
//  - book records with ISBN-13 whose checksum is invalid (only if isbn fields
//    exist; none today)
//  - elzero video listed outside its declared section range
//
// Exit code: 0 = pass (advisories printed but not blocking), 1 = failures.
// Usage:
//   node --experimental-strip-types scripts/validate-content.mjs [--strict]
//   PASS_URL=https://etm-learning.vercel.app node scripts/validate-content.mjs

import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const cwd = process.cwd();
const PASS_URL = process.env.PASS_URL || '';
const strict = process.argv.includes('--strict');
const FAILURES = [];
const ADVISORIES = [];
const fail = (file, line, detail) => FAILURES.push({ file, line, detail });
const warn = (file, line, detail) => ADVISORIES.push({ file, line, detail });
const finish = () => {
  const maybeHard = strict ? ADVISORIES.map((a) => a.detail) : [];
  if (strict) FAILURES.push(...ADVISORIES);
  console.log(
    JSON.stringify(
      {
        summary: {
          pass: FAILURES.length === 0,
          strict,
          blocking: FAILURES.length,
          advisories: ADVISORIES.length,
        },
        failures: FAILURES,
        advisories: ADVISORIES,
      },
      null,
      2
    )
  );
  process.exit(FAILURES.length ? 1 : 0);
};

// ---------- stray scripts: whole repo ----------
const STRAY_RANGES = [
  [0x3400, 0x9fff, 'CJK Ideographs'],
  [0xf900, 0xfaff, 'CJK Compatibility'],
  [0x0590, 0x05ff, 'Hebrew'],
  [0x0400, 0x04ff, 'Cyrillic'],
  [0x0900, 0x097f, 'Devanagari'],
  [0x0e00, 0x0e7f, 'Thai'],
  [0x3040, 0x30ff, 'Hiragana/Katakana'],
  [0xac00, 0xd7af, 'Hangul syllables'],
  [0xff00, 0xffef, 'Fullwidth forms'],
];
const SCAN_EXCLUDE = new Set(['node_modules', '.next', '.git', 'test-results', 'playwright-report', 'out']);
const SCAN_EXT = new Set(['.ts', '.tsx', '.md', '.json', '.mjs', '.yml', '.css', '.html']);
function scanStray(dir) {
  for (const entry of fs.readdirSync(dir)) {
    if (SCAN_EXCLUDE.has(entry)) continue;
    const p = path.join(dir, entry);
    const st = fs.statSync(p);
    if (st.isDirectory()) { scanStray(p); continue; }
    if (!SCAN_EXT.has(path.extname(p))) continue;
    const rel = path.relative(cwd, p);
    // The read-only audit report quotes non-Arabic source text verbatim
    // (e.g. Chinese navigation labels) as evidence; it is documentation,
    // not shipped content, so the stray-script gate does not apply to it.
    if (rel === path.join('docs', 'AUDIT.md')) continue;
    const src = fs.readFileSync(p, 'utf8');
    const lines = src.split(/\r?\n/);
    for (let li = 0; li < lines.length; li++) {
      for (const ch of lines[li]) {
        const cp = ch.codePointAt(0);
        if (cp === 0xfffd) {
          fail(rel, li + 1, 'Unicode replacement character U+FFFD (garbled text)');
          continue;
        }
        for (const [lo, hi, name] of STRAY_RANGES) {
          if (cp >= lo && cp <= hi) {
            fail(rel, li + 1, `stray script char ${name} (U+${cp.toString(16).padStart(4, '0')}) "${ch}"`);
            break;
          }
        }
      }
    }
  }
}
scanStray(cwd);

// ---------- helpers ----------
const importLib = (rel) => import(pathToFileURL(path.join(cwd, rel)));
const importEachLesson = async (fn) => {
  for (const f of fs.readdirSync('lib/content').filter((x) => x.endsWith('.ts'))) {
    const m = await importLib(path.join('lib', 'content', f));
    await fn(m, f);
  }
};
const isPlaceholder = (s) => /^\s*(\.\.\.|…|todo|fixme|tbd)\s*$/i.test(String(s ?? ''));
const MIXED_SCRIPT_RE = /[A-Za-z]{2,}[\u0621-\u064A]{2,}|[\u0621-\u064A]{2,}[A-Za-z]{2,}/;
const checkMixed = (file, tag, value) => {
  if (typeof value !== 'string') return;
  const m = value.match(MIXED_SCRIPT_RE);
  if (m) fail(file, -1, `${tag}: Arabic/Latin glued without a space: "${m[0]}"`);
};

// ---------- lessons: ids + quiz schema ----------
const seenLessonIds = new Map();
await importEachLesson(async (m, f) => {
  for (const l of m.lessons ?? []) {
    if (!String(l?.id ?? '').trim()) fail(f, -1, 'lesson with missing/empty id');
    else if (seenLessonIds.has(l.id)) fail(f, -1, `duplicate lesson id "${l.id}" (also in ${seenLessonIds.get(l.id)})`);
    else seenLessonIds.set(l.id, f);
    checkMixed(f, `lesson "${l.id}" title`, l.title);
    checkMixed(f, `lesson "${l.id}" description`, l.description);
    checkMixed(f, `lesson "${l.id}" exercise`, l.exercise);
    for (const [si, s] of (l.sections ?? []).entries()) {
      checkMixed(f, `lesson "${l.id}" section ${si} heading`, s.heading);
      checkMixed(f, `lesson "${l.id}" section ${si} body`, s.body);
    }
    for (const [ci, c] of (l.code ?? []).entries()) {
      checkMixed(f, `lesson "${l.id}" code ${ci} title`, c.title);
      checkMixed(f, `lesson "${l.id}" code ${ci}`, c.code);
    }
    for (const [ti, t] of (l.terms ?? []).entries()) checkMixed(f, `lesson "${l.id}" term ${ti}`, t.ar);
    if (!Array.isArray(l?.quiz) || l.quiz.length === 0) { fail(f, -1, `lesson "${l?.id}": missing/empty quiz`); continue; }
    l.quiz.forEach((q, qi) => {
      const tag = `lesson "${l.id}" q${qi}`;
      checkMixed(f, `${tag} question`, q.question);
      checkMixed(f, `${tag} explanation`, q.explanation);
      (q.options ?? []).forEach((o, oi) => checkMixed(f, `${tag} option ${oi}`, o));
      if (!String(q.question ?? '').trim()) fail(f, -1, `${tag}: empty question`);
      if (isPlaceholder(q.question)) fail(f, -1, `${tag}: placeholder question`);
      if (!Number.isInteger(q.answer)) return fail(f, -1, `${tag}: answer "${q.answer}" not an integer`);
      if (q.answer < 0 || q.answer >= (q.options?.length ?? 0)) return fail(f, -1, `${tag}: answer ${q.answer} out of range 0..${(q.options?.length ?? 1) - 1}`);
      const opts = (q.options ?? []).map((o) => String(o ?? '').trim());
      if (opts.some((o) => !o)) fail(f, -1, `${tag}: empty option(s)`);
      if (opts.some(isPlaceholder)) fail(f, -1, `${tag}: placeholder option`);
      if (new Set(opts).size !== opts.length) fail(f, -1, `${tag}: duplicate option strings`);
    });
  }
});

// ---------- ElZero videos: integrity + advisories ----------
{
  const m = await importLib('lib/elzero-videos.ts');
  const videos = m.elzeroVideos ?? [];
  const seenNums = new Set();
  for (const v of videos) {
    const vid = String(v.id).padStart(3, '0');
    if (!/^(0[0-7][0-9]|078)$/.test(vid)) fail('lib/elzero-videos.ts', -1, `video id "${v.id}" not in 001..078`);
    if (Number(v.id) !== Number(v.number)) fail('lib/elzero-videos.ts', -1, `video #${vid}: id=${v.id} != number=${v.number}`);
    if (seenNums.has(v.number)) fail('lib/elzero-videos.ts', -1, `duplicate video number ${v.number}`);
    seenNums.add(v.number);
    if (!String(v.title ?? '').trim() || !String(v.summary ?? '').trim()) fail('lib/elzero-videos.ts', -1, `video #${vid}: empty title/summary`);
    checkMixed('lib/elzero-videos.ts', `video #${vid} summary`, v.summary);
    if (!Array.isArray(v.terms) || v.terms.length === 0) {
      fail('lib/elzero-videos.ts', -1, `video #${vid}: zero terms`);
    } else if (v.terms.some((t) => !String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim())) {
      fail('lib/elzero-videos.ts', -1, `video #${vid}: term with empty en or ar`);
    }
    for (const [ti, t] of (v.terms ?? []).entries()) checkMixed('lib/elzero-videos.ts', `video #${vid} term ${ti}`, t.ar);
    if (!Array.isArray(v.quiz) || v.quiz.length < 2) fail('lib/elzero-videos.ts', -1, `video #${vid}: only ${v.quiz?.length ?? 0} question(s) (need >= 2)`);
    v.quiz?.forEach((q, qi) => {
      const tag = `video #${vid} q${qi}`;
      checkMixed('lib/elzero-videos.ts', `${tag} question`, q.question);
      checkMixed('lib/elzero-videos.ts', `${tag} explanation`, q.explanation);
      (q.options ?? []).forEach((o, oi) => checkMixed('lib/elzero-videos.ts', `${tag} option ${oi}`, o));
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options?.length ?? 0)) fail('lib/elzero-videos.ts', -1, `${tag}: invalid answer key ${q.answer}`);
      if (!String(q?.question ?? '').trim()) fail('lib/elzero-videos.ts', -1, `${tag}: empty question`);
      if (isPlaceholder(q.question)) fail('lib/elzero-videos.ts', -1, `${tag}: placeholder question`);
      const opts = (q.options ?? []).map((o) => String(o ?? '').trim());
      if (opts.some((o) => !o)) fail('lib/elzero-videos.ts', -1, `${tag}: empty option`);
      if (new Set(opts).size !== opts.length) fail('lib/elzero-videos.ts', -1, `${tag}: duplicate option strings`);
    });
    const yt = String(v.youtube ?? '');
    if (!/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}/.test(yt)) {
      fail('lib/elzero-videos.ts', -1, `video #${vid}: youtube URL "${yt.slice(0, 80)}" has no valid v= id`);
    }
  }
  const sorted = [...seenNums].sort((a, b) => a - b);
  const max = sorted[sorted.length - 1] ?? 0;
  const missingNums = [];
  for (let i = 1; i <= max; i++) if (!seenNums.has(i)) missingNums.push(i);
  if (missingNums.length) warn('lib/elzero-videos.ts', -1, `missing video numbers: ${missingNums.map((n) => String(n).padStart(3, '0')).join(', ')}`);
  // section ranges from sectionsList
  const sections = (m.sectionsList ?? []).map((s) => {
    const match = /^#(\d+) - #(\d+)$/.exec(s.range ?? '');
    return match ? { ar: s.ar, lo: Number(match[1]), hi: Number(match[2]) } : null;
  }).filter(Boolean);
  for (const v of videos) {
    const sec = sections.find((s) => v.number >= s.lo && v.number <= s.hi);
    if (sec && sec.ar !== v.section) warn('lib/elzero-videos.ts', -1, `video #${String(v.id).padStart(3, '0')}: section "${v.section}" but lies in range of "${sec.ar}"`);
  }
}

// ---------- ElZero Web catalogue: integrity ----------
{
  const m = await importLib('lib/elzero-web-videos.ts');
  const videos = m.elzeroWebVideos ?? [];
  const courses = m.ELZERO_WEB_COURSES ?? [];
  const sections = m.ELZERO_WEB_SECTIONS ?? [];
  const courseIds = new Set(courses.map((c) => c.id));
  const sectionKeys = new Set(sections.map((s) => `${s.course}::${s.id}`));
  const sectionListed = new Set();
  for (const s of sections) {
    if (!courseIds.has(s.course)) fail('lib/elzero-web-videos.ts', -1, `section "${s.course}/${s.id}": unknown course`);
    for (const n of s.videos ?? []) {
      if (!Number.isInteger(n) || n < 1) fail('lib/elzero-web-videos.ts', -1, `section "${s.course}/${s.id}": bad video number ${n}`);
      sectionListed.add(`${s.course}::${n}`);
    }
  }
  const seenIds = new Set();
  const seenNumbers = new Set();
  const counts = new Map();
  for (const v of videos) {
    const vid = String(v?.id ?? '');
    if (!vid) fail('lib/elzero-web-videos.ts', -1, 'video with empty id');
    else if (seenIds.has(vid)) fail('lib/elzero-web-videos.ts', -1, `duplicate video id "${vid}"`);
    seenIds.add(vid);
    if (!courseIds.has(v.course)) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": unknown course "${v.course}"`);
    if (!sectionKeys.has(`${v.course}::${v.section}`)) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": unknown section "${v.course}/${v.section}"`);
    if (!Number.isInteger(v.number) || v.number < 1) {
      fail('lib/elzero-web-videos.ts', -1, `video "${vid}": bad number ${v.number}`);
    } else {
      const key = `${v.course}::${v.number}`;
      if (seenNumbers.has(key)) fail('lib/elzero-web-videos.ts', -1, `duplicate number ${v.number} in course "${v.course}"`);
      seenNumbers.add(key);
      if (!sectionListed.has(key)) fail('lib/elzero-web-videos.ts', -1, `video "${vid}" (#${v.number}): not listed in any ELZERO_WEB_SECTIONS entry`);
      counts.set(v.course, (counts.get(v.course) ?? 0) + 1);
    }
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(v.youtubeId ?? ''))) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": invalid youtubeId "${v.youtubeId}"`);
    if (!String(v.youtube ?? '').startsWith('https://www.youtube.com/watch?v=')) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": unexpected youtube URL "${String(v.youtube ?? '').slice(0, 80)}"`);
    if (!String(v.title ?? '').trim() || !String(v.summary ?? '').trim()) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": empty title/summary`);
    checkMixed('lib/elzero-web-videos.ts', `video "${vid}" summary`, v.summary);
    if (typeof v.reviewed !== 'boolean') fail('lib/elzero-web-videos.ts', -1, `video "${vid}": reviewed flag not boolean`);
    const terms = v.terms ?? [];
    const practice = v.practice ?? [];
    if (terms.length > 5) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": ${terms.length} terms (max 5)`);
    if (practice.length > 5) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": ${practice.length} practice items (max 5)`);
    if (terms.length > 0 || practice.length > 0) {
      if (terms.length < 1) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": has practice but zero terms`);
      if (practice.length < 2) fail('lib/elzero-web-videos.ts', -1, `video "${vid}": only ${practice.length} practice item(s) (need >= 2)`);
      for (const [ti, t] of terms.entries()) {
        if (!String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim()) fail('lib/elzero-web-videos.ts', -1, `video "${vid}" term ${ti}: empty en or ar`);
        checkMixed('lib/elzero-web-videos.ts', `video "${vid}" term ${ti}`, t.ar);
      }
      practice.forEach((p, pi) => {
        const tag = `video "${vid}" practice ${pi} (${p?.type})`;
        if (!String(p?.prompt ?? '').trim() && p?.type !== 'match') fail('lib/elzero-web-videos.ts', -1, `${tag}: empty prompt`);
        checkMixed('lib/elzero-web-videos.ts', `${tag} prompt`, p?.prompt);
        checkMixed('lib/elzero-web-videos.ts', `${tag} explanation`, p?.explanation);
        if (!String(p?.explanation ?? '').trim()) fail('lib/elzero-web-videos.ts', -1, `${tag}: empty explanation`);
        if (p.type === 'mcq') {
          const opts = (p.options ?? []).map((o) => String(o ?? '').trim());
          if (opts.length < 2) fail('lib/elzero-web-videos.ts', -1, `${tag}: fewer than 2 options`);
          if (opts.some((o) => !o)) fail('lib/elzero-web-videos.ts', -1, `${tag}: empty option`);
          if (new Set(opts).size !== opts.length) fail('lib/elzero-web-videos.ts', -1, `${tag}: duplicate option strings`);
          if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer >= opts.length) fail('lib/elzero-web-videos.ts', -1, `${tag}: invalid answer key ${p.answer}`);
        } else if (p.type === 'fill') {
          if (!String(p.answer ?? '').trim()) fail('lib/elzero-web-videos.ts', -1, `${tag}: empty answer`);
        } else if (p.type === 'order') {
          const steps = (p.steps ?? []).map((s) => String(s ?? '').trim());
          if (steps.length < 2) fail('lib/elzero-web-videos.ts', -1, `${tag}: fewer than 2 steps`);
          if (steps.some((s) => !s)) fail('lib/elzero-web-videos.ts', -1, `${tag}: empty step`);
          if (new Set(steps).size !== steps.length) fail('lib/elzero-web-videos.ts', -1, `${tag}: duplicate steps`);
        } else if (p.type === 'match') {
          const pairs = p.pairs ?? [];
          if (pairs.length < 2) fail('lib/elzero-web-videos.ts', -1, `${tag}: fewer than 2 pairs`);
          const lefts = pairs.map((pr) => String(pr?.left ?? '').trim());
          const rights = pairs.map((pr) => String(pr?.right ?? '').trim());
          if (lefts.some((x) => !x) || rights.some((x) => !x)) fail('lib/elzero-web-videos.ts', -1, `${tag}: empty pair side`);
          if (new Set(lefts).size !== lefts.length) fail('lib/elzero-web-videos.ts', -1, `${tag}: duplicate left side`);
          if (new Set(rights).size !== rights.length) fail('lib/elzero-web-videos.ts', -1, `${tag}: duplicate right side`);
        } else {
          fail('lib/elzero-web-videos.ts', -1, `${tag}: unknown type "${p?.type}"`);
        }
      });
    }
  }
  for (const c of courses) {
    const actual = counts.get(c.id) ?? 0;
    if (actual !== c.lessons) fail('lib/elzero-web-videos.ts', -1, `course "${c.id}": declares ${c.lessons} lessons, found ${actual}`);
    if (!String(c.playlistUrl ?? '').startsWith('https://www.youtube.com/playlist?list=')) fail('lib/elzero-web-videos.ts', -1, `course "${c.id}": invalid playlistUrl`);
    if (!String(c.courseUrl ?? '').startsWith('https://elzero.org/')) fail('lib/elzero-web-videos.ts', -1, `course "${c.id}": invalid courseUrl`);
  }
  console.log(`elzero-web: ${courses.length} courses, ${videos.length} videos`);
}

// ---------- English catalogue: integrity ----------
{
  const m = await importLib('lib/english-videos.ts');
  const videos = m.englishVideos ?? [];
  const courses = m.englishCourses ?? [];
  const courseIds = new Set(courses.map((c) => c.id));
  const seenIds = new Set();
  const seenNumbers = new Set();
  for (const c of courses) {
    if (!String(c.id ?? '').trim()) fail('lib/english-videos.ts', -1, 'course with empty id');
    if (!String(c.playlistUrl ?? '').startsWith('https://www.youtube.com/playlist?list=')) fail('lib/english-videos.ts', -1, `course "${c.id}": invalid playlistUrl`);
    if (!String(c.title ?? '').trim() || !String(c.titleEn ?? '').trim()) fail('lib/english-videos.ts', -1, `course "${c.id}": empty title/titleEn`);
  }
  for (const v of videos) {
    const vid = String(v?.id ?? '');
    if (!vid) fail('lib/english-videos.ts', -1, 'video with empty id');
    else if (seenIds.has(vid)) fail('lib/english-videos.ts', -1, `duplicate video id "${vid}"`);
    seenIds.add(vid);
    if (!Number.isInteger(v.number) || v.number < 1) fail('lib/english-videos.ts', -1, `video "${vid}": bad number ${v.number}`);
    else if (seenNumbers.has(v.number)) fail('lib/english-videos.ts', -1, `duplicate video number ${v.number}`);
    seenNumbers.add(v.number);
    if (!courseIds.has(v.courseId)) fail('lib/english-videos.ts', -1, `video "${vid}": unknown courseId "${v.courseId}"`);
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(v.youtubeId ?? ''))) fail('lib/english-videos.ts', -1, `video "${vid}": invalid youtubeId "${v.youtubeId}"`);
    if (!/^https:\/\/(www\.youtube\.com\/watch\?v=|youtu\.be\/)[A-Za-z0-9_-]{11}/.test(String(v.youtube ?? ''))) fail('lib/english-videos.ts', -1, `video "${vid}": unexpected youtube URL "${String(v.youtube ?? '').slice(0, 80)}"`);
    if (!String(v.title ?? '').trim() || !String(v.titleEn ?? '').trim() || !String(v.summary ?? '').trim()) fail('lib/english-videos.ts', -1, `video "${vid}": empty title/titleEn/summary`);
    if (!String(v.section ?? '').trim() || !String(v.sectionEn ?? '').trim()) fail('lib/english-videos.ts', -1, `video "${vid}": empty section/sectionEn`);
    checkMixed('lib/english-videos.ts', `video "${vid}" summary`, v.summary);
    if (typeof v.reviewed !== 'boolean') fail('lib/english-videos.ts', -1, `video "${vid}": reviewed flag not boolean`);
    const terms = v.terms ?? [];
    const practice = v.practice ?? [];
    if (terms.length > 5) fail('lib/english-videos.ts', -1, `video "${vid}": ${terms.length} terms (max 5)`);
    if (practice.length > 5) fail('lib/english-videos.ts', -1, `video "${vid}": ${practice.length} practice items (max 5)`);
    if (terms.length > 0 || practice.length > 0) {
      if (terms.length < 1) fail('lib/english-videos.ts', -1, `video "${vid}": has practice but zero terms`);
      if (practice.length < 2) fail('lib/english-videos.ts', -1, `video "${vid}": only ${practice.length} practice item(s) (need >= 2)`);
      for (const [ti, t] of terms.entries()) {
        if (!String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim()) fail('lib/english-videos.ts', -1, `video "${vid}" term ${ti}: empty en or ar`);
        checkMixed('lib/english-videos.ts', `video "${vid}" term ${ti}`, t.ar);
      }
      practice.forEach((p, pi) => {
        const tag = `video "${vid}" practice ${pi} (${p?.type})`;
        if (!String(p?.prompt ?? '').trim() && p?.type !== 'match') fail('lib/english-videos.ts', -1, `${tag}: empty prompt`);
        checkMixed('lib/english-videos.ts', `${tag} prompt`, p?.prompt);
        checkMixed('lib/english-videos.ts', `${tag} explanation`, p?.explanation);
        if (p.type === 'mcq') {
          const opts = (p.options ?? []).map((o) => String(o ?? '').trim());
          if (opts.length < 2) fail('lib/english-videos.ts', -1, `${tag}: fewer than 2 options`);
          if (opts.some((o) => !o)) fail('lib/english-videos.ts', -1, `${tag}: empty option`);
          if (new Set(opts).size !== opts.length) fail('lib/english-videos.ts', -1, `${tag}: duplicate option strings`);
          if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer >= opts.length) fail('lib/english-videos.ts', -1, `${tag}: invalid answer key ${p.answer}`);
        } else if (p.type === 'fill' || p.type === 'dictation') {
          if (!String(p.answer ?? '').trim()) fail('lib/english-videos.ts', -1, `${tag}: empty answer`);
          if (p.type === 'dictation' && !String(p.say ?? '').trim()) fail('lib/english-videos.ts', -1, `${tag}: empty dictation text`);
        } else if (p.type === 'order') {
          const words = (p.words ?? []).map((w) => String(w ?? '').trim());
          if (words.length < 2) fail('lib/english-videos.ts', -1, `${tag}: fewer than 2 words`);
          if (words.some((w) => !w)) fail('lib/english-videos.ts', -1, `${tag}: empty word`);
          if (!String(p.answer ?? '').trim()) fail('lib/english-videos.ts', -1, `${tag}: empty answer`);
        } else if (p.type === 'match') {
          const pairs = p.pairs ?? [];
          if (pairs.length < 2) fail('lib/english-videos.ts', -1, `${tag}: fewer than 2 pairs`);
          const lefts = pairs.map((pr) => String(pr?.left ?? '').trim());
          const rights = pairs.map((pr) => String(pr?.right ?? '').trim());
          if (lefts.some((x) => !x) || rights.some((x) => !x)) fail('lib/english-videos.ts', -1, `${tag}: empty pair side`);
          if (new Set(lefts).size !== lefts.length) fail('lib/english-videos.ts', -1, `${tag}: duplicate left side`);
          if (new Set(rights).size !== rights.length) fail('lib/english-videos.ts', -1, `${tag}: duplicate right side`);
        } else {
          fail('lib/english-videos.ts', -1, `${tag}: unknown type "${p?.type}"`);
        }
      });
    }
  }
  console.log(`english: ${courses.length} courses, ${videos.length} videos`);
}

// ---------- freeCodeCamp engineering track: integrity + legal boundaries ----------
{
  const m = await importLib('lib/freecodecamp.ts');
  const courses = m.FREECODECAMP_COURSES ?? [];
  const lessons = m.FREECODECAMP_LESSONS ?? [];
  const courseExams = m.FREECODECAMP_COURSE_EXAMS ?? [];
  const finalExam = m.FREECODECAMP_FINAL_EXAM;
  const requiredCredit =
    'Content by freeCodeCamp.org on YouTube. This platform is not affiliated with freeCodeCamp.org.';
  if (m.FREECODECAMP_CREDIT !== requiredCredit) {
    fail('lib/freecodecamp/types.ts', -1, 'FREECODECAMP_CREDIT differs from the required credit line');
  }
  if (!/^https:\/\/www\.youtube\.com\/@freecodecamp$/.test(String(m.FREECODECAMP_CHANNEL ?? ''))) {
    fail('lib/freecodecamp/types.ts', -1, 'invalid FREECODECAMP_CHANNEL');
  }

  const expectedCourses = new Map([
    ['electronics', { number: 1, youtubeId: 'zJ-LqeX_fLU', prefix: 'el', count: 7 }],
    ['c', { number: 2, youtubeId: 'KJgsSFOSQv0', prefix: 'c', count: 4, extraYoutubeIds: ['MIL2BK02X8A'] }],
    ['cpp', { number: 3, youtubeId: 'vLnPwxZdW4Y', prefix: 'cpp', count: 4 }],
    ['linux', { number: 4, youtubeId: 'sWbUDq4S6Y8', prefix: 'linux', count: 8 }],
    ['arduino', { number: 5, youtubeId: 'DPqiIzK97K0', prefix: 'ard', count: 4 }],
    ['drivers', { number: 6, youtubeId: 'iSiyDHobXHA', prefix: 'drv', count: 6 }],
  ]);
  if (courses.length !== 6) {
    fail('lib/freecodecamp/courses.ts', -1, `expected exactly 6 courses, got ${courses.length}`);
  }
  const seenCourseIds = new Set();
  for (const c of courses) {
    const expected = expectedCourses.get(c.id);
    if (!expected) {
      fail('lib/freecodecamp/courses.ts', -1, `unexpected course "${c.id}"`);
      continue;
    }
    if (seenCourseIds.has(c.id)) {
      fail('lib/freecodecamp/courses.ts', -1, `duplicate course id "${c.id}"`);
    }
    seenCourseIds.add(c.id);
    if (c.number !== expected.number) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": number ${c.number} != ${expected.number}`);
    }
    if (c.youtubeId !== expected.youtubeId) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": unexpected youtubeId "${c.youtubeId}"`);
    }
    if (!String(c.title ?? '').trim() || !String(c.titleEn ?? '').trim()) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": empty title/titleEn`);
    }
    if (!String(c.shortTitle ?? '').trim() || !String(c.shortTitleEn ?? '').trim()) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": empty shortTitle/shortTitleEn`);
    }
    if (!String(c.description ?? '').trim() || !String(c.descriptionEn ?? '').trim()) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": empty description/descriptionEn`);
    }
    if (!/^PT(?:\d+H)?(?:\d+M)?(?:\d+S)?$/.test(String(c.duration ?? ''))) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": invalid ISO duration "${c.duration}"`);
    }
    if (!/^from-[a-z]+-\d+ to-[a-z]+-\d+$/.test(String(c.color ?? ''))) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": invalid color "${c.color}"`);
    }
    if (!['beginner', 'intermediate', 'advanced'].includes(c.level)) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": invalid level "${c.level}"`);
    }
    if (!['circuit', 'c', 'cpp', 'terminal', 'cpu', 'chip'].includes(c.icon)) {
      fail('lib/freecodecamp/courses.ts', -1, `course "${c.id}": invalid icon "${c.icon}"`);
    }
  }
  for (const id of expectedCourses.keys()) {
    if (!seenCourseIds.has(id)) fail('lib/freecodecamp/courses.ts', -1, `missing course "${id}"`);
  }

  const sentences = (text) => (String(text).match(/[.!?؟]/g) ?? []).length;
  const seenLessonIds = new Set();
  const seenNumbers = new Map();
  const perCourse = new Map();
  for (const l of lessons) {
    const id = String(l?.id ?? '');
    const match = id.match(/^fcc-(el|cpp|c|linux|ard|drv)-(\d{2})$/);
    if (!match) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson id "${id}" not matching fcc-<course>-NN`);
      continue;
    }
    if (seenLessonIds.has(id)) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `duplicate lesson id "${id}"`);
    }
    seenLessonIds.add(id);
    const expected = expectedCourses.get(l.courseId);
    if (!expected) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": unknown courseId "${l.courseId}"`);
      continue;
    }
    if (match[1] !== expected.prefix) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": prefix/courseId mismatch (${l.courseId})`);
    }
    if (!Number.isInteger(l.number) || l.number < 1 || l.number > expected.count) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": number ${l.number} out of 1..${expected.count}`);
    }
    if (Number(match[2]) !== l.number) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": id suffix != number ${l.number}`);
    }
    const key = `${l.courseId}:${l.number}`;
    if (seenNumbers.has(key)) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `duplicate number ${l.number} in course "${l.courseId}"`);
    }
    seenNumbers.set(key, id);
    perCourse.set(l.courseId, (perCourse.get(l.courseId) ?? 0) + 1);
    const allowedYoutubeIds = new Set([expected.youtubeId, ...(expected.extraYoutubeIds ?? [])]);
    if (!allowedYoutubeIds.has(l.youtubeId)) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": unexpected youtubeId "${l.youtubeId}"`);
    }
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(l.youtubeId ?? ''))) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": invalid youtubeId "${l.youtubeId}"`);
    }
    if (l.youtube !== `https://www.youtube.com/watch?v=${l.youtubeId}`) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": unexpected youtube URL`);
    }
    if (!String(l.title ?? '').trim() || !String(l.titleEn ?? '').trim()) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": empty title/titleEn`);
    }
    if (!String(l.originalTitle ?? '').trim()) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": empty originalTitle`);
    }
    if (!String(l.section ?? '').trim() || !String(l.sectionEn ?? '').trim()) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": empty section/sectionEn`);
    }
    if (!String(l.summary ?? '').trim() || !String(l.summaryEn ?? '').trim()) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": empty summary/summaryEn`);
    }
    checkMixed('lib/freecodecamp/lessons-*.ts', `lesson "${id}" summary`, l.summary);
    checkMixed('lib/freecodecamp/lessons-*.ts', `lesson "${id}" section`, l.section);
    const arSentences = sentences(l.summary);
    if (arSentences < 2 || arSentences > 4) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": Arabic summary has ${arSentences} sentences (need 2..4)`);
    }
    if (typeof l.reviewed !== 'boolean') {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": reviewed flag not boolean`);
    }
    if (l.start !== undefined && (!Number.isInteger(l.start) || l.start < 0)) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": invalid start timestamp`);
    }
    if (l.end !== undefined && (!Number.isInteger(l.end) || l.end <= (l.start ?? 0))) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": invalid end timestamp`);
    }
    const terms = l.terms ?? [];
    const practice = l.practice ?? [];
    if (terms.length < 1 || terms.length > 5) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": ${terms.length} terms (need 1..5)`);
    }
    if (practice.length < 2 || practice.length > 5) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}": ${practice.length} practice items (need 2..5)`);
    }
    for (const [ti, t] of terms.entries()) {
      if (!String(t?.term ?? '').trim() || !String(t?.ar ?? '').trim()) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}" term ${ti}: empty term or ar`);
      }
      checkMixed('lib/freecodecamp/lessons-*.ts', `lesson "${id}" term ${ti}`, t.ar);
      if (!String(t.example?.ar ?? '').trim() || !String(t.example?.en ?? '').trim()) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `lesson "${id}" term ${ti}: incomplete example`);
      }
      checkMixed('lib/freecodecamp/lessons-*.ts', `lesson "${id}" term ${ti} example`, t.example.ar);
    }
    practice.forEach((p, pi) => {
      const tag = `lesson "${id}" practice ${pi}`;
      if (!String(p?.prompt ?? '').trim() || !String(p?.promptEn ?? '').trim()) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: empty prompt/promptEn`);
      }
      checkMixed('lib/freecodecamp/lessons-*.ts', `${tag} prompt`, p?.prompt);
      if (!String(p?.explanation ?? '').trim() || !String(p?.explanationEn ?? '').trim()) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: empty explanation/explanationEn`);
      }
      checkMixed('lib/freecodecamp/lessons-*.ts', `${tag} explanation`, p?.explanation);
      const opts = (p.options ?? []).map((o) => String(o ?? '').trim());
      if (opts.length < 2) fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: fewer than 2 options`);
      if (opts.some((o) => !o)) fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: empty option`);
      if (new Set(opts).size !== opts.length) fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: duplicate option strings`);
      if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer >= opts.length) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: invalid answer key ${p.answer}`);
      }
      if (!Array.isArray(p.optionsEn) || p.optionsEn.length !== opts.length) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: optionsEn length mismatch`);
      } else if (p.optionsEn.some((o) => !String(o ?? '').trim())) {
        fail('lib/freecodecamp/lessons-*.ts', -1, `${tag}: empty English option`);
      }
    });
  }
  if (lessons.length !== 33) {
    fail('lib/freecodecamp/lessons-*.ts', -1, `expected exactly 33 lessons, got ${lessons.length}`);
  }
  for (const [courseId, expected] of expectedCourses) {
    const count = perCourse.get(courseId) ?? 0;
    if (count !== expected.count) {
      fail('lib/freecodecamp/lessons-*.ts', -1, `course "${courseId}": ${count} lessons (expected ${expected.count})`);
    }
  }

  const examIds = new Set();
  const questionIds = new Set();
  const validateQuestions = (exam, file) => {
    const questions = exam?.questions ?? [];
    for (const [qi, q] of questions.entries()) {
      const qid = String(q?.id ?? '');
      if (!qid) fail(file, -1, `${exam.id} question ${qi}: empty id`);
      if (questionIds.has(qid)) fail(file, -1, `duplicate question id "${qid}"`);
      questionIds.add(qid);
      if (!String(q.prompt ?? '').trim() || !String(q.promptEn ?? '').trim()) {
        fail(file, -1, `${qid}: empty prompt/promptEn`);
      }
      checkMixed(file, `${qid} prompt`, q.prompt);
      const opts = (q.options ?? []).map((o) => String(o ?? '').trim());
      if (opts.length < 2) fail(file, -1, `${qid}: fewer than 2 options`);
      if (opts.some((o) => !o)) fail(file, -1, `${qid}: empty option`);
      if (new Set(opts).size !== opts.length) fail(file, -1, `${qid}: duplicate option strings`);
      if (!Array.isArray(q.optionsEn) || q.optionsEn.length !== opts.length) {
        fail(file, -1, `${qid}: optionsEn length mismatch`);
      } else if (q.optionsEn.some((o) => !String(o ?? '').trim())) {
        fail(file, -1, `${qid}: empty English option`);
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= opts.length) {
        fail(file, -1, `${qid}: invalid answer key ${q.answer}`);
      }
      if (!String(q.explanation ?? '').trim() || !String(q.explanationEn ?? '').trim()) {
        fail(file, -1, `${qid}: empty explanation/explanationEn`);
      }
      checkMixed(file, `${qid} explanation`, q.explanation);
    }
  };
  if (courseExams.length !== 6) {
    fail('lib/freecodecamp/exams.ts', -1, `expected exactly 6 course exams, got ${courseExams.length}`);
  }
  for (const exam of courseExams) {
    if (examIds.has(exam.id)) fail('lib/freecodecamp/exams.ts', -1, `duplicate exam id "${exam.id}"`);
    examIds.add(exam.id);
    if (exam.kind !== 'course') fail('lib/freecodecamp/exams.ts', -1, `exam "${exam.id}": kind must be course`);
    if (!expectedCourses.has(exam.courseId)) {
      fail('lib/freecodecamp/exams.ts', -1, `exam "${exam.id}": unknown courseId "${exam.courseId}"`);
    }
    if ((exam.questions ?? []).length !== 6) {
      fail('lib/freecodecamp/exams.ts', -1, `exam "${exam.id}": ${exam.questions?.length ?? 0} questions (expected 6)`);
    }
    if (!String(exam.title ?? '').trim() || !String(exam.titleEn ?? '').trim()) {
      fail('lib/freecodecamp/exams.ts', -1, `exam "${exam.id}": empty title/titleEn`);
    }
    if (!String(exam.description ?? '').trim() || !String(exam.descriptionEn ?? '').trim()) {
      fail('lib/freecodecamp/exams.ts', -1, `exam "${exam.id}": empty description/descriptionEn`);
    }
    validateQuestions(exam, 'lib/freecodecamp/exams.ts');
  }
  if (!finalExam) {
    fail('lib/freecodecamp/exams.ts', -1, 'missing final exam');
  } else {
    if (examIds.has(finalExam.id)) fail('lib/freecodecamp/exams.ts', -1, `duplicate exam id "${finalExam.id}"`);
    examIds.add(finalExam.id);
    if (finalExam.kind !== 'final') fail('lib/freecodecamp/exams.ts', -1, `final exam kind must be final`);
    if ((finalExam.questions ?? []).length !== 15) {
      fail('lib/freecodecamp/exams.ts', -1, `final exam: ${finalExam.questions?.length ?? 0} questions (expected 15)`);
    }
    if (!String(finalExam.title ?? '').trim() || !String(finalExam.titleEn ?? '').trim()) {
      fail('lib/freecodecamp/exams.ts', -1, 'final exam: empty title/titleEn');
    }
    if (!String(finalExam.description ?? '').trim() || !String(finalExam.descriptionEn ?? '').trim()) {
      fail('lib/freecodecamp/exams.ts', -1, 'final exam: empty description/descriptionEn');
    }
    validateQuestions(finalExam, 'lib/freecodecamp/exams.ts');
  }
  const totalQuestions = [...courseExams, finalExam]
    .filter(Boolean)
    .reduce((sum, exam) => sum + (exam.questions?.length ?? 0), 0);
  if (totalQuestions !== 51) {
    fail('lib/freecodecamp/exams.ts', -1, `${totalQuestions} exam questions (expected 51)`);
  }

  // The old Programming Advices track is permanently removed. Guard against
  // reintroducing its routes, data or imports anywhere in the live app.
  let paRefs = 0;
  for (const dir of ['app', 'components', 'lib']) {
    const walk = (d) => {
      for (const entry of fs.readdirSync(d)) {
        const p = path.join(d, entry);
        const st = fs.statSync(p);
        if (st.isDirectory()) walk(p);
        else if (/\.(ts|tsx|mjs)$/.test(p)) {
          const src = fs.readFileSync(p, 'utf8');
          if (/programmingadvices/i.test(src)) paRefs += 1;
        }
      }
    };
    walk(path.join(cwd, dir));
  }
  if (fs.existsSync(path.join(cwd, 'lib', 'programmingadvices-videos.ts'))) {
    fail('lib/programmingadvices-videos.ts', -1, 'Programming Advices data file must not exist');
  }
  if (paRefs > 0) {
    fail('app/components/lib', -1, `Programming Advices references remain in ${paRefs} file(s)`);
  }
  console.log(
    `freecodecamp: ${courses.length} courses, ${lessons.length} lessons, ${totalQuestions} exam questions`,
  );
}

// ---------- linux videos: integrity ----------
{
  const m = await importLib('lib/linux-videos.ts');
  const videos = m.linuxVideos ?? [];
  const sections = m.LINUX_SECTIONS ?? [];
  const sectionIds = new Set(sections.map((s) => s.id));
  const sectionVideos = new Set();
  for (const s of sections) {
    for (const n of s.videos ?? []) sectionVideos.add(Number(n));
    const badIds = (s.videos ?? []).filter((n) => !Number.isInteger(n) || n < 1 || n > 53);
    if (badIds.length) fail('lib/linux-videos.ts', -1, `section "${s.id}": video numbers out of 1..53: ${badIds.join(', ')}`);
  }
  const seenIds = new Set();
  const seenNums = new Set();
  for (const v of videos) {
    const vid = String(v?.id ?? '');
    if (!/^lnx-\d{2}$/.test(vid)) fail('lib/linux-videos.ts', -1, `video id "${vid}" not matching lnx-NN`);
    else if (seenIds.has(vid)) fail('lib/linux-videos.ts', -1, `duplicate video id "${vid}"`);
    seenIds.add(vid);
    if (!Number.isInteger(v.number) || v.number < 1 || v.number > 53) fail('lib/linux-videos.ts', -1, `video "${vid}": number ${v.number} out of 1..53`);
    else if (seenNums.has(v.number)) fail('lib/linux-videos.ts', -1, `duplicate video number ${v.number}`);
    seenNums.add(v.number);
    if (vid !== `lnx-${String(v.number).padStart(2, '0')}`) fail('lib/linux-videos.ts', -1, `video id "${vid}" != number ${v.number}`);
    if (!sectionIds.has(v.section)) fail('lib/linux-videos.ts', -1, `video "${vid}": unknown section "${v.section}"`);
    if (!String(v.title ?? '').trim() || !String(v.summary ?? '').trim()) fail('lib/linux-videos.ts', -1, `video "${vid}": empty title/summary`);
    checkMixed('lib/linux-videos.ts', `video "${vid}" title`, v.title);
    checkMixed('lib/linux-videos.ts', `video "${vid}" summary`, v.summary);
    if (!sectionVideos.has(Number(v.number))) fail('lib/linux-videos.ts', -1, `video "${vid}" (#${v.number}): not listed in any LINUX_SECTIONS entry`);
    const yt = String(v.youtube ?? '');
    const embedOk = /^[A-Za-z0-9_-]{11}$/.test(String(v.youtubeId ?? ''));
    if (!embedOk) fail('lib/linux-videos.ts', -1, `video "${vid}": invalid youtubeId "${v.youtubeId}"`);
    if (!yt.startsWith('https://www.youtube.com/watch?v=')) fail('lib/linux-videos.ts', -1, `video "${vid}": youtube URL "${yt.slice(0, 80)}" unexpected`);
    if (typeof v.reviewed !== 'boolean') fail('lib/linux-videos.ts', -1, `video "${vid}": reviewed flag not boolean`);
    const terms = v.terms ?? [];
    const practice = v.practice ?? [];
    // Bulk lessons (11-53) ship empty terms/practice until curated — that is
    // allowed; lessons WITH content must be complete.
    if (terms.length > 0 || practice.length > 0) {
      if (terms.length < 1) fail('lib/linux-videos.ts', -1, `video "${vid}": has practice but zero terms`);
      if (practice.length < 2) fail('lib/linux-videos.ts', -1, `video "${vid}": only ${practice.length} practice item(s) (need >= 2)`);
      for (const [ti, t] of terms.entries()) {
        if (!String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim()) fail('lib/linux-videos.ts', -1, `video "${vid}" term ${ti}: empty en or ar`);
        checkMixed('lib/linux-videos.ts', `video "${vid}" term ${ti}`, t.ar);
      }
      if (terms.length > 5) fail('lib/linux-videos.ts', -1, `video "${vid}": ${terms.length} terms (max 5)`);
      if (practice.length > 5) fail('lib/linux-videos.ts', -1, `video "${vid}": ${practice.length} practice items (max 5)`);
      practice.forEach((p, pi) => {
        const tag = `video "${vid}" practice ${pi} (${p?.type})`;
        if (!String(p?.prompt ?? '').trim() && p?.type !== 'match') fail('lib/linux-videos.ts', -1, `${tag}: empty prompt`);
        checkMixed('lib/linux-videos.ts', `${tag} prompt`, p?.prompt);
        checkMixed('lib/linux-videos.ts', `${tag} explanation`, p?.explanation);
        if (!String(p?.explanation ?? '').trim()) fail('lib/linux-videos.ts', -1, `${tag}: empty explanation`);
        if (p.type === 'mcq') {
          const opts = (p.options ?? []).map((o) => String(o ?? '').trim());
          if (opts.length < 2) fail('lib/linux-videos.ts', -1, `${tag}: fewer than 2 options`);
          if (opts.some((o) => !o)) fail('lib/linux-videos.ts', -1, `${tag}: empty option`);
          if (new Set(opts).size !== opts.length) fail('lib/linux-videos.ts', -1, `${tag}: duplicate option strings`);
          if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer >= opts.length) fail('lib/linux-videos.ts', -1, `${tag}: invalid answer key ${p.answer}`);
        } else if (p.type === 'cmd' || p.type === 'chmod') {
          if (!String(p.answer ?? '').trim()) fail('lib/linux-videos.ts', -1, `${tag}: empty answer`);
          if (!Array.isArray(p.accept) || p.accept.length === 0) fail('lib/linux-videos.ts', -1, `${tag}: empty accept list`);
          else if (p.accept.some((a) => !String(a ?? '').trim())) fail('lib/linux-videos.ts', -1, `${tag}: empty accept entry`);
        } else if (p.type === 'order') {
          const steps = (p.steps ?? []).map((s) => String(s ?? '').trim());
          if (steps.length < 2) fail('lib/linux-videos.ts', -1, `${tag}: fewer than 2 steps`);
          if (steps.some((s) => !s)) fail('lib/linux-videos.ts', -1, `${tag}: empty step`);
          if (new Set(steps).size !== steps.length) fail('lib/linux-videos.ts', -1, `${tag}: duplicate steps`);
        } else if (p.type === 'match') {
          const pairs = p.pairs ?? [];
          if (pairs.length < 2) fail('lib/linux-videos.ts', -1, `${tag}: fewer than 2 pairs`);
          const lefts = pairs.map((pr) => String(pr?.left ?? '').trim());
          const rights = pairs.map((pr) => String(pr?.right ?? '').trim());
          if (lefts.some((x) => !x) || rights.some((x) => !x)) fail('lib/linux-videos.ts', -1, `${tag}: empty pair side`);
          if (new Set(lefts).size !== lefts.length) fail('lib/linux-videos.ts', -1, `${tag}: duplicate left side`);
          if (new Set(rights).size !== rights.length) fail('lib/linux-videos.ts', -1, `${tag}: duplicate right side`);
        } else {
          fail('lib/linux-videos.ts', -1, `${tag}: unknown type "${p?.type}"`);
        }
      });
    }
  }
  for (let i = 1; i <= 53; i++) if (!seenNums.has(i)) fail('lib/linux-videos.ts', -1, `missing video number ${i}`);
}

// ---------- @anaHr track: integrity, credit, battle generator ----------
{
  const m = await importLib('lib/anahr.ts');
  const playlists = m.ANAHR_PLAYLISTS ?? [];
  const topics = new Set((m.ANAHR_TOPICS ?? []).map((t) => t.id));
  const requiredCredit =
    'Content by @anaHr on YouTube. This platform is not affiliated with this channel.';
  if (m.ANAHR_CREDIT !== requiredCredit) fail('lib/anahr.ts', -1, 'ANAHR_CREDIT differs from the required credit line');
  if (m.ANAHR_CHANNEL !== 'https://www.youtube.com/@anaHr') fail('lib/anahr.ts', -1, 'invalid ANAHR_CHANNEL');
  if (m.ANAHR_CHANNEL_ID !== 'UCLIvNqBJtlcw9ymmRhyAacw') fail('lib/anahr.ts', -1, 'invalid ANAHR_CHANNEL_ID');
  if (playlists.length !== 16) fail('lib/anahr.ts', -1, `expected 16 public playlists, got ${playlists.length}`);
  if (playlists.filter((p) => p.status === 'ready').length !== 1) fail('lib/anahr.ts', -1, 'exactly one pilot playlist must be ready');
  const seenSlugs = new Set();
  const seenPlaylistIds = new Set();
  let listedVideos = 0;
  for (const p of playlists) {
    const slug = String(p?.id ?? '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail('lib/anahr.ts', -1, `playlist slug "${slug}" invalid`);
    else if (seenSlugs.has(slug)) fail('lib/anahr.ts', -1, `duplicate playlist slug "${slug}"`);
    seenSlugs.add(slug);
    if (!topics.has(p.topic)) fail('lib/anahr.ts', -1, `playlist "${slug}": unknown topic "${p.topic}"`);
    if (!/^PL[A-Za-z0-9_-]{32}$/.test(String(p.playlistId ?? ''))) fail('lib/anahr.ts', -1, `playlist "${slug}": invalid playlist id "${p.playlistId}"`);
    else if (seenPlaylistIds.has(p.playlistId)) fail('lib/anahr.ts', -1, `duplicate playlist id "${p.playlistId}"`);
    seenPlaylistIds.add(p.playlistId);
    if (p.playlistUrl !== `https://www.youtube.com/playlist?list=${p.playlistId}`) fail('lib/anahr.ts', -1, `playlist "${slug}": unexpected playlistUrl`);
    if (!String(p.title ?? '').trim() || !String(p.titleEn ?? '').trim()) fail('lib/anahr.ts', -1, `playlist "${slug}": empty title`);
    if (!String(p.originalTitle ?? '').trim()) fail('lib/anahr.ts', -1, `playlist "${slug}": empty originalTitle`);
    if (!String(p.description ?? '').trim() || !String(p.descriptionEn ?? '').trim()) fail('lib/anahr.ts', -1, `playlist "${slug}": empty description`);
    checkMixed('lib/anahr.ts', `playlist "${slug}" description`, p.description);
    if (!Number.isInteger(p.videoCount) || p.videoCount < 1) fail('lib/anahr.ts', -1, `playlist "${slug}": invalid videoCount ${p.videoCount}`);
    if (!/^from-[a-z]+-\d+ to-[a-z]+-\d+$/.test(String(p.color ?? ''))) fail('lib/anahr.ts', -1, `playlist "${slug}": invalid color "${p.color}"`);
    if (p.status !== 'ready' && p.status !== 'metadata-only') fail('lib/anahr.ts', -1, `playlist "${slug}": invalid status "${p.status}"`);
    listedVideos += p.videoCount;
  }
  if (listedVideos !== m.ANAHR_TOTAL_LISTED_VIDEOS) fail('lib/anahr.ts', -1, `ANAHR_TOTAL_LISTED_VIDEOS ${m.ANAHR_TOTAL_LISTED_VIDEOS} != sum ${listedVideos}`);

  const videos = m.ANAHR_VIDEOS ?? [];
  if (videos.length !== 5) fail('lib/anahr.ts', -1, `pilot playlist must have exactly 5 curated lessons, got ${videos.length}`);
  const pilot = playlists.find((p) => p.id === 'numbers');
  if (!pilot || pilot.status !== 'ready') fail('lib/anahr.ts', -1, 'the "numbers" pilot playlist is missing or not ready');
  const seenIds = new Set();
  const seenNumbers = new Set();
  const seenYouTube = new Set();
  const focusIds = new Set(['intro', 'properties', 'identity', 'order', 'types']);
  const sentenceCount = (text) => (String(text).match(/[.!?؟]/g) ?? []).length;
  for (const v of videos) {
    const vid = String(v?.id ?? '');
    if (!/^numbers-\d{2}$/.test(vid)) fail('lib/anahr.ts', -1, `video id "${vid}" not matching numbers-NN`);
    else if (seenIds.has(vid)) fail('lib/anahr.ts', -1, `duplicate video id "${vid}"`);
    seenIds.add(vid);
    if (v.playlistId !== 'numbers') fail('lib/anahr.ts', -1, `video "${vid}": pilot lesson must belong to "numbers"`);
    if (!Number.isInteger(v.number) || v.number < 1 || v.number > 5) fail('lib/anahr.ts', -1, `video "${vid}": number ${v.number} out of 1..5`);
    else if (seenNumbers.has(v.number)) fail('lib/anahr.ts', -1, `video "${vid}": duplicate number ${v.number}`);
    seenNumbers.add(v.number);
    if (vid !== `numbers-${String(v.number).padStart(2, '0')}`) fail('lib/anahr.ts', -1, `video id "${vid}" != number ${v.number}`);
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(v.youtubeId ?? ''))) fail('lib/anahr.ts', -1, `video "${vid}": invalid youtubeId "${v.youtubeId}"`);
    else if (seenYouTube.has(v.youtubeId)) fail('lib/anahr.ts', -1, `video "${vid}": duplicate youtubeId "${v.youtubeId}"`);
    seenYouTube.add(v.youtubeId);
    if (v.youtube !== `https://www.youtube.com/watch?v=${v.youtubeId}&list=${pilot?.playlistId ?? ''}`) fail('lib/anahr.ts', -1, `video "${vid}": unexpected youtube URL`);
    if (!/^PT(?:\d+H)?(?:\d+M)?(?:\d+S)?$/.test(String(v.duration ?? ''))) fail('lib/anahr.ts', -1, `video "${vid}": invalid ISO duration "${v.duration}"`);
    if (!String(v.title ?? '').trim() || !String(v.titleEn ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}": empty title/titleEn`);
    if (!String(v.originalTitle ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}": empty originalTitle`);
    if (!String(v.section ?? '').trim() || !String(v.sectionEn ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}": empty section/sectionEn`);
    if (!String(v.summary ?? '').trim() || !String(v.summaryEn ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}": empty summary/summaryEn`);
    checkMixed('lib/anahr.ts', `video "${vid}" summary`, v.summary);
    checkMixed('lib/anahr.ts', `video "${vid}" title`, v.title);
    const arSentences = sentenceCount(v.summary);
    const enSentences = sentenceCount(v.summaryEn);
    if (arSentences < 2 || arSentences > 5) fail('lib/anahr.ts', -1, `video "${vid}": Arabic summary has ${arSentences} sentence marks (need 2..4)`);
    if (enSentences < 2 || enSentences > 5) fail('lib/anahr.ts', -1, `video "${vid}": English summary has ${enSentences} sentence marks (need 2..4)`);
    if (v.reviewed !== false) fail('lib/anahr.ts', -1, `video "${vid}": pilot summaries must stay reviewed:false until caption review`);
    const terms = v.terms ?? [];
    if (terms.length < 1 || terms.length > 5) fail('lib/anahr.ts', -1, `video "${vid}": ${terms.length} terms (need 1..5)`);
    const seenTerms = new Set();
    for (const [ti, t] of terms.entries()) {
      if (!String(t?.term ?? '').trim() || !String(t?.ar ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}" term ${ti}: empty term/ar`);
      if (!String(t?.example?.ar ?? '').trim() || !String(t?.example?.en ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}" term ${ti}: incomplete example`);
      checkMixed('lib/anahr.ts', `video "${vid}" term ${ti}`, t.ar);
      checkMixed('lib/anahr.ts', `video "${vid}" term ${ti} example`, t.example.ar);
      if (seenTerms.has(t.term)) fail('lib/anahr.ts', -1, `video "${vid}": duplicate term "${t.term}"`);
      seenTerms.add(t.term);
    }
    const battle = v.battle ?? {};
    if (battle.generator !== 'math') fail('lib/anahr.ts', -1, `video "${vid}": pilot battle generator must be "math"`);
    if (!focusIds.has(battle.focus)) fail('lib/anahr.ts', -1, `video "${vid}": invalid battle focus "${battle.focus}"`);
    if (!Array.isArray(battle.skills) || battle.skills.length < 1) fail('lib/anahr.ts', -1, `video "${vid}": empty battle skills`);
    for (const [si, skill] of (battle.skills ?? []).entries()) {
      if (!String(skill?.ar ?? '').trim() || !String(skill?.en ?? '').trim()) fail('lib/anahr.ts', -1, `video "${vid}" skill ${si}: empty ar/en`);
    }
  }
  if (seenNumbers.size !== 5) fail('lib/anahr.ts', -1, `pilot lessons cover ${seenNumbers.size}/5 numbers`);
  if (typeof m.findAnahrVideo !== 'function') fail('lib/anahr.ts', -1, 'findAnahrVideo helper missing');
  if (typeof m.anahrVideosOfPlaylist !== 'function') fail('lib/anahr.ts', -1, 'anahrVideosOfPlaylist helper missing');
  if ((m.orderedAnahrVideos ?? []).length !== 5) fail('lib/anahr.ts', -1, `orderedAnahrVideos has ${(m.orderedAnahrVideos ?? []).length} lessons (expected 5)`);

  // Every page in the track must render the required credit.
  const trackDir = path.join(cwd, 'app', '[locale]', 'anahr');
  const pageFiles = [];
  const walkPages = (dir) => {
    for (const entry of fs.readdirSync(dir)) {
      const p = path.join(dir, entry);
      if (fs.statSync(p).isDirectory()) walkPages(p);
      else if (entry === 'page.tsx') pageFiles.push(p);
    }
  };
  walkPages(trackDir);
  if (pageFiles.length !== 6) fail('app/[locale]/anahr', -1, `expected 6 route pages, found ${pageFiles.length}`);
  for (const file of pageFiles) {
    const rel = path.relative(cwd, file).replace(/\\/g, '/');
    if (!fs.readFileSync(file, 'utf8').includes('AnahrCredit')) fail(rel, -1, 'page does not render AnahrCredit (required on every @anaHr page)');
  }

  // Battle generator: many seeds and every focus must produce valid problems.
  const battleLib = await importLib('lib/anahr-battle.ts');
  let generatedRuns = 0;
  for (const focus of ['intro', 'properties', 'identity', 'order', 'types', 'mixed']) {
    for (let seed = 1; seed <= 40; seed += 1) {
      let problems;
      try {
        problems = battleLib.generateMathBattle({ seed, focus });
        battleLib.assertBattleValid(problems);
      } catch (error) {
        fail('lib/anahr-battle.ts', -1, `generateMathBattle(seed=${seed}, focus=${focus}) failed: ${error.message}`);
        continue;
      }
      generatedRuns += 1;
      if (problems.length < 5 || problems.length > 7) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}: ${problems.length} problems (need 5..7)`);
      const ids = new Set();
      for (const p of problems) {
        if (ids.has(p.id)) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}: duplicate problem id "${p.id}"`);
        ids.add(p.id);
        if (p.kind === 'mcq') {
          if (!Array.isArray(p.choices) || !Array.isArray(p.choicesEn) || p.choices.length !== p.choicesEn.length) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}/${p.id}: bilingual choices mismatch`);
          if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer >= (p.choices?.length ?? 0)) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}/${p.id}: invalid answer index`);
        } else {
          if (typeof p.answer !== 'string' || !p.answer.trim()) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}/${p.id}: empty typed answer`);
          const accepted = (p.accept ?? []).map(battleLib.normalizeBattleAnswer);
          if (!accepted.includes(battleLib.normalizeBattleAnswer(p.answer))) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}/${p.id}: canonical answer missing from accept`);
          if (!battleLib.checkBattleAnswer(p, p.answer)) fail('lib/anahr-battle.ts', -1, `seed ${seed}/${focus}/${p.id}: own answer rejected`);
        }
      }
    }
  }
  try {
    battleLib.assertBattleValid([]);
    fail('lib/anahr-battle.ts', -1, 'assertBattleValid accepted an empty battle');
  } catch {
    /* expected */
  }
  console.log(`anahr: ${playlists.length} playlists, ${videos.length} pilot lessons, ${generatedRuns} generated battle runs`);
}

// ---------- added Linux courses: Yocto (advanced) and Security Jordan (beginner) ----------
function validateLinuxCourseSet(file, label, videos, expectedCount, idPattern, credit, extra) {
  if (videos.length !== expectedCount) fail(file, -1, `${label}: expected ${expectedCount} lessons, got ${videos.length}`);
  if (extra.credit !== credit) fail(file, -1, `${label}: credit mismatch`);
  const seen = new Set();
  let previousStart = -1;
  for (const [i, v] of videos.entries()) {
    const id = String(v?.id ?? "");
    if (!idPattern.test(id)) fail(file, -1, `${label} lesson ${i}: invalid id "${id}"`);
    if (seen.has(id)) fail(file, -1, `${label}: duplicate id "${id}"`);
    seen.add(id);
    if (v.number !== i + 1) fail(file, -1, `${label} lesson ${id}: number mismatch`);
    if (v.courseId !== extra.courseId) fail(file, -1, `${label} lesson ${id}: wrong courseId`);
    if (v.reviewed !== false) fail(file, -1, `${label} lesson ${id}: must stay reviewed:false`);
    if (extra.singleVideo && v.youtubeId !== extra.videoId) fail(file, -1, `${label} lesson ${id}: wrong youtubeId`);
    if (extra.playlistId && v.youtube !== `https://www.youtube.com/watch?v=${v.youtubeId}&list=${extra.playlistId}`) fail(file, -1, `${label} lesson ${id}: wrong watch URL`);
    if (!String(v.summary ?? '').trim()) fail(file, -1, `${label} lesson ${id}: empty summary`);
    const sentences = (String(v.summary ?? '').match(/[.!?؟]/g) ?? []).length;
    if (sentences < 2 || sentences > 5) fail(file, -1, `${label} lesson ${id}: summary has ${sentences} sentences`);
    checkMixed(file, `${label} lesson ${id} summary`, v.summary);
    const terms = v.terms ?? [];
    if (terms.length < 1 || terms.length > 5) fail(file, -1, `${label} lesson ${id}: ${terms.length} terms`);
    for (const t of terms) {
      if (!String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim()) fail(file, -1, `${label} lesson ${id}: incomplete term`);
      checkMixed(file, `${label} lesson ${id} term`, t.ar);
    }
    const practice = v.practice ?? [];
    if (practice.length < 2 || practice.length > 5) fail(file, -1, `${label} lesson ${id}: ${practice.length} practice items`);
    for (const [pi, item] of practice.entries()) {
      if (!String(item?.prompt ?? '').trim() || !String(item?.explanation ?? '').trim()) fail(file, -1, `${label} lesson ${id} practice ${pi}: empty prompt/explanation`);
      if (item.type === 'mcq') {
        const opts = item.options ?? [];
        if (opts.length < 2 || new Set(opts).size !== opts.length) fail(file, -1, `${label} lesson ${id} practice ${pi}: bad options`);
        if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= opts.length) fail(file, -1, `${label} lesson ${id} practice ${pi}: invalid answer index`);
      } else if (item.type === 'cmd' || item.type === 'chmod') {
        if (!String(item.answer ?? '').trim() || !Array.isArray(item.accept)) fail(file, -1, `${label} lesson ${id} practice ${pi}: invalid typed answer`);
      } else if (item.type === 'order') {
        if (!Array.isArray(item.steps) || item.steps.length < 2) fail(file, -1, `${label} lesson ${id} practice ${pi}: bad order steps`);
      } else if (item.type === 'match') {
        if (!Array.isArray(item.pairs) || item.pairs.length < 2) fail(file, -1, `${label} lesson ${id} practice ${pi}: bad match pairs`);
      } else fail(file, -1, `${label} lesson ${id} practice ${pi}: unknown type`);
    }
    if (extra.singleVideo) {
      if (!Number.isInteger(v.start) || v.start < previousStart) fail(file, -1, `${label} lesson ${id}: chapter timestamps not increasing`);
      if (i < videos.length - 1 && v.end !== videos[i + 1].start) fail(file, -1, `${label} lesson ${id}: end != next start`);
      if (i === videos.length - 1 && v.end !== undefined) fail(file, -1, `${label}: last chapter must have no end`);
      if (v.labSection && !new Set(['start', 'filesystem', 'commands', 'permissions', 'packages', 'users', 'bash', 'servers']).has(v.labSection)) fail(file, -1, `${label} lesson ${id}: invalid labSection`);
      previousStart = v.start;
    }
  }
}

{
  const m = await importLib('lib/linux-yocto.ts');
  validateLinuxCourseSet('lib/linux-yocto.ts', 'yocto', m.yoctoVideos ?? [], 33, /^yocto-\d{2}$/, 'Content by TechLeef on YouTube. This platform is not affiliated with TechLeef.', {
    credit: m.YOCTO_CREDIT,
    courseId: m.YOCTO_COURSE_ID,
    playlistId: m.YOCTO_PLAYLIST_ID,
  });
  if (m.yoctoVideos?.some((v) => v.labSection)) fail('lib/linux-yocto.ts', -1, 'Yocto course must not have Terminal Lab challenges');
  console.log(`linux-yocto: ${(m.yoctoVideos ?? []).length} lessons`);
}
{
  const m = await importLib('lib/linux-security.ts');
  validateLinuxCourseSet('lib/linux-security.ts', 'security', m.securityChapters ?? [], 28, /^sec-\d{2}$/, 'Content by Security Jordan on YouTube. This platform is not affiliated with Security Jordan.', {
    credit: m.SECURITY_CREDIT,
    courseId: m.SECURITY_COURSE_ID,
    singleVideo: true,
    videoId: m.SECURITY_VIDEO_ID,
  });
  const last = (m.securityChapters ?? []).at(-1);
  if (last?.start !== m.SECURITY_VIDEO_DURATION) fail('lib/linux-security.ts', -1, 'final "remaining content" lesson must start at the real video duration');
  if (last?.end !== undefined) fail('lib/linux-security.ts', -1, 'final lesson must have no end');
  if (m.SECURITY_VIDEO_DURATION <= (m.securityChapters ?? [])[26]?.start) fail('lib/linux-security.ts', -1, 'video must be longer than the last published chapter');
  console.log(`linux-security: ${(m.securityChapters ?? []).length} lessons, ${(m.securityChapters ?? []).filter((v) => v.labSection).length} with Terminal Lab`);
}

// ---------- بالعربي Big Data track ----------
{
  const m = await importLib('lib/bigdata.ts');
  const playlists = m.BIGDATA_PLAYLISTS ?? [];
  const requiredCredit =
    'Content by بالعربي Big Data on YouTube. This platform is not affiliated with بالعربي Big Data.';
  if (m.BIGDATA_CREDIT !== requiredCredit) fail('lib/bigdata.ts', -1, 'BIGDATA_CREDIT differs from the required credit line');
  if (m.BIGDATA_CHANNEL !== 'https://www.youtube.com/@bigdata4756') fail('lib/bigdata.ts', -1, 'invalid BIGDATA_CHANNEL');
  if (m.BIGDATA_CHANNEL_ID !== 'UCFEnFy6vRzxYXslnY6mEweQ') fail('lib/bigdata.ts', -1, 'invalid BIGDATA_CHANNEL_ID');
  if (playlists.length !== 4) fail('lib/bigdata.ts', -1, `expected 4 public playlists, got ${playlists.length}`);
  if (playlists.filter((p) => p.status === 'ready').length !== 2) fail('lib/bigdata.ts', -1, 'exactly two pilot playlists must be ready');
  const seenPlaylistIds = new Set();
  const seenSlugs = new Set();
  let listed = 0;
  for (const p of playlists) {
    const slug = String(p?.id ?? '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail('lib/bigdata.ts', -1, `invalid playlist slug "${slug}"`);
    else if (seenSlugs.has(slug)) fail('lib/bigdata.ts', -1, `duplicate playlist slug "${slug}"`);
    seenSlugs.add(slug);
    if (!/^PL[A-Za-z0-9_-]{10,}$/.test(String(p.playlistId ?? ''))) fail('lib/bigdata.ts', -1, `playlist "${slug}": invalid playlistId`);
    else if (seenPlaylistIds.has(p.playlistId)) fail('lib/bigdata.ts', -1, `duplicate playlistId "${p.playlistId}"`);
    seenPlaylistIds.add(p.playlistId);
    if (p.playlistUrl !== `https://www.youtube.com/playlist?list=${p.playlistId}`) fail('lib/bigdata.ts', -1, `playlist "${slug}": unexpected playlistUrl`);
    if (!Number.isInteger(p.videoCount) || p.videoCount < 1) fail('lib/bigdata.ts', -1, `playlist "${slug}": invalid videoCount`);
    listed += p.videoCount;
    checkMixed('lib/bigdata.ts', `bigdata playlist "${slug}"`, p.description);
  }
  if (listed !== 24) fail('lib/bigdata.ts', -1, `listed videos ${listed} != 24`);
  if (m.BIGDATA_TOTAL_LISTED_VIDEOS !== listed) fail('lib/bigdata.ts', -1, 'BIGDATA_TOTAL_LISTED_VIDEOS mismatch');

  const videos = m.BIGDATA_VIDEOS ?? [];
  const seenVideoIds = new Set();
  const seenYouTube = new Set();
  for (const v of videos) {
    const id = String(v?.id ?? '');
    if (!/^bd-\d{2}$/.test(id)) fail('lib/bigdata.ts', -1, `invalid bigdata video id "${id}"`);
    else if (seenVideoIds.has(id)) fail('lib/bigdata.ts', -1, `duplicate bigdata video id "${id}"`);
    seenVideoIds.add(id);
    if (!seenSlugs.has(String(v.playlistId))) fail('lib/bigdata.ts', -1, `video "${id}": unknown playlistId`);
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(v.youtubeId ?? ''))) fail('lib/bigdata.ts', -1, `video "${id}": invalid youtubeId`);
    else if (seenYouTube.has(v.youtubeId)) {
      // A shared video may appear in two playlists only with different ids.
      if ((videos.filter((x) => x.youtubeId === v.youtubeId).length) < 2) fail('lib/bigdata.ts', -1, `video "${id}": duplicate youtubeId`);
    }
    seenYouTube.add(v.youtubeId);
    if (v.youtube !== `https://www.youtube.com/watch?v=${v.youtubeId}&list=${v.playlistId}`) fail('lib/bigdata.ts', -1, `video "${id}": unexpected watch URL`);
    if (!/^PT(?:\d+H)?(?:\d+M)?(?:\d+S)?$/.test(String(v.duration ?? ''))) fail('lib/bigdata.ts', -1, `video "${id}": invalid duration`);
    const sentences = (String(v.summary ?? '').match(/[.!?؟]/g) ?? []).length;
    if (sentences < 2 || sentences > 5) fail('lib/bigdata.ts', -1, `video "${id}": summary has ${sentences} sentences`);
    checkMixed('lib/bigdata.ts', `bigdata video "${id}"`, v.summary);
    checkMixed('lib/bigdata.ts', `bigdata video "${id}" title`, v.title);
    if (v.reviewed !== false) fail('lib/bigdata.ts', -1, `video "${id}": must stay reviewed:false`);
    const terms = v.terms ?? [];
    if (terms.length < 1 || terms.length > 5) fail('lib/bigdata.ts', -1, `video "${id}": ${terms.length} terms`);
    for (const t of terms) {
      if (!String(t?.term ?? '').trim() || !String(t?.ar ?? '').trim() || !String(t?.example?.ar ?? '').trim() || !String(t?.example?.en ?? '').trim()) fail('lib/bigdata.ts', -1, `video "${id}": incomplete term`);
      checkMixed('lib/bigdata.ts', `bigdata video "${id}" term`, t.ar);
    }
    const practice = v.practice ?? [];
    if (practice.length < 2 || practice.length > 5) fail('lib/bigdata.ts', -1, `video "${id}": ${practice.length} practice items`);
    for (const [i, item] of practice.entries()) {
      if (!String(item?.prompt ?? '').trim() || !String(item?.explanation ?? '').trim()) fail('lib/bigdata.ts', -1, `video "${id}" practice ${i}: empty prompt/explanation`);
      if (item.type === 'mcq') {
        const opts = item.options ?? [];
        if (opts.length < 2 || new Set(opts).size !== opts.length) fail('lib/bigdata.ts', -1, `video "${id}" practice ${i}: bad options`);
        if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= opts.length) fail('lib/bigdata.ts', -1, `video "${id}" practice ${i}: invalid answer index`);
      } else if (item.type === 'cmd') {
        if (!String(item.answer ?? '').trim() || !Array.isArray(item.accept) || !item.accept.includes(String(item.answer))) fail('lib/bigdata.ts', -1, `video "${id}" practice ${i}: invalid typed answer`);
      } else fail('lib/bigdata.ts', -1, `video "${id}" practice ${i}: unknown type`);
    }
  }
  if (videos.length !== 9) fail('lib/bigdata.ts', -1, `expected 9 bigdata lessons, got ${videos.length}`);

  const bigDir = path.join(cwd, 'app', '[locale]', 'bigdata');
  const pages = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir)) {
      const p = path.join(dir, entry);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (entry === 'page.tsx') pages.push(p);
    }
  };
  walk(bigDir);
  if (pages.length !== 4) fail('app/[locale]/bigdata', -1, `expected 4 route pages, found ${pages.length}`);
  for (const file of pages) {
    const rel = path.relative(cwd, file).replace(/\\\\/g, '/');
    if (!fs.readFileSync(file, 'utf8').includes('BigdataCredit')) fail(rel, -1, 'page does not render BigdataCredit');
  }
  console.log(
    `bigdata: ${playlists.length} playlists, ${playlists.filter((p) => p.status === 'ready').length} ready, ${videos.length} lessons`,
  );
}

// ---------- Ahmed Eid chapter course (Linux) ----------
{
  const m = await importLib('lib/linux-chapters.ts');
  const chapters = m.ahmedEidChapters ?? [];
  if (m.AHMED_EID_VIDEO_ID !== '8f2Zsb89uoM') fail('lib/linux-chapters.ts', -1, 'wrong Ahmed Eid video id');
  if (m.AHMED_EID_CHANNEL_ID !== 'UCMhONEmMSM6yiwxDPhfgR4g') fail('lib/linux-chapters.ts', -1, 'wrong Ahmed Eid channel id');
  if (m.AHMED_EID_CREDIT !== 'Content by Ahmed Eid on YouTube. This platform is not affiliated with Ahmed Eid.') fail('lib/linux-chapters.ts', -1, 'wrong Ahmed Eid credit');
  if (chapters.length !== 33) fail('lib/linux-chapters.ts', -1, `expected 33 chapters, got ${chapters.length}`);
  const seen = new Set();
  let previousEnd = -1;
  const labSections = new Set(['start', 'filesystem', 'commands', 'permissions', 'packages', 'users', 'bash', 'servers']);
  for (const [i, ch] of chapters.entries()) {
    const id = String(ch?.id ?? '');
    if (id !== `aed-${String(i + 1).padStart(2, '0')}`) fail('lib/linux-chapters.ts', -1, `chapter ${i + 1}: unexpected id "${id}"`);
    if (seen.has(id)) fail('lib/linux-chapters.ts', -1, `duplicate chapter id "${id}"`);
    seen.add(id);
    if (ch.number !== i + 1 || ch.chapter !== i + 1) fail('lib/linux-chapters.ts', -1, `chapter ${id}: number mismatch`);
    if (ch.youtubeId !== m.AHMED_EID_VIDEO_ID) fail('lib/linux-chapters.ts', -1, `chapter ${id}: wrong youtubeId`);
    if (!Number.isInteger(ch.start) || ch.start < previousEnd) fail('lib/linux-chapters.ts', -1, `chapter ${id}: timestamps overlap (start ${ch.start}, previous end ${previousEnd})`);
    if (!labSections.has(ch.section)) fail('lib/linux-chapters.ts', -1, `chapter ${id}: unknown section "${ch.section}"`);
    if (i < chapters.length - 1 && ch.end !== chapters[i + 1].start) fail('lib/linux-chapters.ts', -1, `chapter ${id}: end does not match next start`);
    if (i === chapters.length - 1 && ch.end !== undefined) fail('lib/linux-chapters.ts', -1, 'last chapter must have no end');
    if (ch.labSection !== undefined && !labSections.has(ch.labSection)) fail('lib/linux-chapters.ts', -1, `chapter ${id}: invalid labSection`);
    if ((String(ch.summary ?? '').match(/[.!?؟]/g) ?? []).length < 2) fail('lib/linux-chapters.ts', -1, `chapter ${id}: summary too short`);
    checkMixed('lib/linux-chapters.ts', `chapter ${id} summary`, ch.summary);
    if (ch.reviewed !== false) fail('lib/linux-chapters.ts', -1, `chapter ${id}: must stay reviewed:false`);
    const terms = ch.terms ?? [];
    if (terms.length < 1 || terms.length > 5) fail('lib/linux-chapters.ts', -1, `chapter ${id}: ${terms.length} terms`);
    for (const t of terms) {
      if (!String(t?.en ?? '').trim() || !String(t?.ar ?? '').trim()) fail('lib/linux-chapters.ts', -1, `chapter ${id}: incomplete term`);
      checkMixed('lib/linux-chapters.ts', `chapter ${id} term`, t.ar);
    }
    const practice = ch.practice ?? [];
    if (practice.length < 2 || practice.length > 5) fail('lib/linux-chapters.ts', -1, `chapter ${id}: ${practice.length} practice items`);
    for (const [pi, item] of practice.entries()) {
      if (!String(item?.prompt ?? '').trim() || !String(item?.explanation ?? '').trim()) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: empty prompt/explanation`);
      if (item.type === 'mcq') {
        const opts = item.options ?? [];
        if (opts.length < 2 || new Set(opts).size !== opts.length) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: bad options`);
        if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= opts.length) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: invalid answer index`);
      } else if (item.type === 'cmd' || item.type === 'chmod') {
        if (!String(item.answer ?? '').trim() || !Array.isArray(item.accept)) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: invalid typed answer`);
      } else if (item.type === 'order') {
        if (!Array.isArray(item.steps) || item.steps.length < 2) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: bad order steps`);
      } else if (item.type === 'match') {
        if (!Array.isArray(item.pairs) || item.pairs.length < 2) fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: bad match pairs`);
      } else fail('lib/linux-chapters.ts', -1, `chapter ${id} practice ${pi}: unknown type`);
    }
    if (ch.end !== undefined) previousEnd = ch.end;
  }
  if (chapters[0]?.start !== 0) fail('lib/linux-chapters.ts', -1, 'first chapter must start at 0');
  if (chapters[chapters.length - 1]?.start !== 23280) fail('lib/linux-chapters.ts', -1, 'last chapter must start at 23280');
  console.log(`linux-chapters: ${chapters.length} chapters, ${chapters.filter((c) => c.labSection).length} with Terminal Lab`);
}

// ---------- glossary: schema + curated-coverage advisory ----------
{
  const m = await importLib('lib/glossary.ts');
  const terms = m.glossaryTerms ?? [];
  const categories = new Set(m.GLOSSARY_CATEGORIES ?? []);
  const seenEn = new Map();
  for (const t of terms) {
    if (!String(t?.en ?? '').trim()) fail('lib/glossary.ts', -1, 'glossary term with empty `en`');
    else if (seenEn.has(t.en)) fail('lib/glossary.ts', -1, `duplicate glossary term "${t.en}" (also ${seenEn.get(t.en)})`);
    else seenEn.set(t.en, 'lib/glossary.ts');
    if (!String(t?.ar ?? '').trim() || !String(t?.description ?? '').trim() || !String(t?.category ?? '').trim()) fail('lib/glossary.ts', -1, `glossary "${t?.en}": empty ar/description/category`);
    if (t?.category && !categories.has(t.category)) fail('lib/glossary.ts', -1, `glossary "${t?.en}": category "${t.category}" not in GLOSSARY_CATEGORIES`);
    if (isPlaceholder(t.en) || isPlaceholder(t.ar)) fail('lib/glossary.ts', -1, `glossary "${t?.en}": placeholder field`);
    checkMixed('lib/glossary.ts', `glossary "${t?.en}" ar`, t.ar);
    checkMixed('lib/glossary.ts', `glossary "${t?.en}" description`, t.description);
  }
  const referenced = new Set();
  await importEachLesson(async (m2) => {
    for (const l of m2.lessons ?? [])
      for (const t of l.terms ?? []) referenced.add(String(t.en).toLowerCase());
  });
  const linuxGlossary = await importLib('lib/linux-videos.ts');
  for (const v of linuxGlossary.linuxVideos ?? [])
    for (const t of v.terms ?? []) referenced.add(String(t.en).toLowerCase());
  for (const t of terms) {
    if (!referenced.has(String(t.en).toLowerCase())) warn('lib/glossary.ts', -1, `glossary term "${t.en}" not referenced by any lesson term (informational)`);
  }
}

// ---------- free books: schema ----------
{
  const m = await importLib('lib/free-books.ts');
  const list = (m.freeBooksByCategory ?? []).flatMap((c) => (c.books ?? []).map((b) => ({ ...b, category: c.category })));
  let idx = 0;
  for (const c of m.freeBooksByCategory ?? []) {
    if (!Array.isArray(c.books) || c.books.length === 0) fail('lib/free-books.ts', -1, `category "${c.category}" has no books`);
  }
  for (const b of list) {
    idx++;
    const name = b.title || `book#${idx}`;
    if (!String(b.title ?? '').trim() || !String(b.author ?? '').trim()) fail('lib/free-books.ts', -1, `${name}: empty title/author`);
    else if (!/^https?:\/\//.test(String(b.url ?? ''))) fail('lib/free-books.ts', -1, `${name}: missing/invalid url`);
    else if (!Number.isInteger(b.level) || b.level < 1 || b.level > 4) fail('lib/free-books.ts', -1, `${name}: level ${b.level} not in 1..4`);
    else if (!['PDF', 'Online', 'Ebook', 'Tutorial', 'List'].includes(b.format)) fail('lib/free-books.ts', -1, `${name}: format "${b.format}" invalid`);
    if (isPlaceholder(b.title) || isPlaceholder(b.desc)) fail('lib/free-books.ts', -1, `${name}: placeholder text`);
    // ISBN-13 checksum detection (only if it ever shows up in the data)
    for (const field of ['isbn', 'isbn13']) {
      if (b[field] && !isbn13Valid(b[field])) warn('lib/free-books.ts', -1, `${name}: ${field} ${b[field]} failed ISBN-13 checksum (advisory)`);
    }
    const digits = String(b.url).match(/(?:978|979)\d{10}/);
    if (digits && !isbn13Valid(digits[0])) warn('lib/free-books.ts', -1, `${name}: ISBN-13 ${digits[0]} in url failed checksum (advisory)`);
  }
}

// ---------- stages/courses/sources: schema ----------
{
  const m = await importLib('lib/stages.ts');
  for (const s of m.stageMetas ?? []) {
    if (!String(s.name ?? '').trim() || !String(s.tagline ?? '').trim()) fail('lib/stages.ts', -1, `stage "${s.id}": empty name/tagline`);
    checkMixed('lib/stages.ts', `stage "${s.id}" name`, s.name);
    checkMixed('lib/stages.ts', `stage "${s.id}" tagline`, s.tagline);
    checkMixed('lib/stages.ts', `stage "${s.id}" description`, s.description);
    for (const c of s.courses ?? []) {
      if (!String(c.title ?? '').trim()) fail('lib/stages.ts', -1, `course "${c.id}": empty title`);
      checkMixed('lib/stages.ts', `course "${c.id}" title`, c.title);
      checkMixed('lib/stages.ts', `course "${c.id}" description`, c.description);
      for (const src of c.sources ?? []) {
        if (!String(src?.name ?? '').trim() || !/^https?:\/\//.test(String(src?.url ?? ''))) fail('lib/stages.ts', -1, `course "${c.id}": source with empty/invalid name or url: ${JSON.stringify(src)}`);
      }
    }
  }
}

// ---------- CS50x catalogue: hard integrity (lib/cs50x.ts) ----------
{
  const m = await importLib('lib/cs50x.ts');
  const problems = typeof m.cs50xCatalogueProblems === 'function' ? m.cs50xCatalogueProblems() : ['cs50xCatalogueProblems() missing'];
  for (const p of problems) fail('lib/cs50x.ts', -1, p);
  const lectures = m.CS50X_LECTURES ?? [];
  if (lectures.length !== 13) fail('lib/cs50x.ts', -1, `expected 13 lectures, got ${lectures.length}`);
  console.log(`cs50x: ${lectures.length} lectures, ${problems.length} problem(s)`);
}

// ---------- Crash courses + documentaries (lib/crash-courses.ts) ----------
{
  const m = await importLib('lib/crash-courses.ts');
  const problems = typeof m.crashCatalogueProblems === 'function' ? m.crashCatalogueProblems() : ['crashCatalogueProblems() missing'];
  for (const p of problems) fail('lib/crash-courses.ts', -1, p);
  const courses = m.CRASH_COURSES ?? [];
  const videos = m.ALL_CRASH_VIDEOS ?? [];
  if (courses.length !== 4) fail('lib/crash-courses.ts', -1, `expected 4 crash-course paths, got ${courses.length}`);
  if (videos.length !== 72) fail('lib/crash-courses.ts', -1, `expected 72 crash-course videos, got ${videos.length}`);
  if ((m.DOC_VIDEOS ?? []).length !== 10) fail('lib/crash-courses.ts', -1, 'expected exactly 10 documentaries');
  const exactCredits = [m.CRASH_COURSES_CREDIT, m.FCC_CRASH_CREDIT, m.DOCUMENTARIES_CREDIT];
  for (const credit of exactCredits) {
    if (typeof credit !== 'string' || !credit.includes('not affiliated')) fail('lib/crash-courses.ts', -1, `missing non-affiliation credit: ${credit}`);
  }
  const routeFiles = [
    'app/[locale]/crash-courses/page.tsx',
    'app/[locale]/crash-courses/course/[course]/page.tsx',
    'app/[locale]/crash-courses/[video]/page.tsx',
    'components/crash-courses/CrashCourseCredit.tsx',
    'components/crash-courses/CrashCourseVideoFacade.tsx',
  ];
  for (const rel of routeFiles) {
    const p = path.join(cwd, ...rel.split('/'));
    if (!fs.existsSync(p)) { fail(rel, -1, 'missing crash-course route/component file'); continue; }
    const src = fs.readFileSync(p, 'utf8');
    if (rel.includes('page.tsx') || rel.includes('CrashCourseCredit')) {
      if (!src.includes('CrashCourseCredit') && !src.includes('CRASH_COURSES_CREDIT')) {
        fail(rel, -1, 'crash-course page must render the exact credit component');
      }
    }
    if (!src.includes('crash-courses')) fail(rel, -1, 'crash-course page/component must use the crash-courses track');
  }
  console.log(`crash-courses: ${courses.length} paths, ${videos.length} videos, ${problems.length} problem(s)`);
}

// ---------- internal links: app/ + components/ hrefs ----------
{
  const { stageMetas } = await importLib('lib/stages.ts');
  const { elzeroVideos } = await importLib('lib/elzero-videos.ts');
  const cs50xModule = await importLib('lib/cs50x.ts');
  const cs50xLectureIds = new Set((cs50xModule.CS50X_LECTURES ?? []).map((l) => String(l.id)));
  const stageIds = new Set((stageMetas ?? []).map((s) => s.id));
  const courseStage = new Map();
  const courseIds = new Set();
  for (const s of stageMetas ?? []) {
    for (const c of s.courses ?? []) {
      courseIds.add(c.id);
      courseStage.set(c.id, s.id);
    }
  }
  const lessonsByCourse = new Map();
  await importEachLesson(async (m, f) => {
    lessonsByCourse.set(f.replace(/\.ts$/, ''), new Set((m.lessons ?? []).map((l) => l.id)));
  });
  const routePages = [];
  const linkFiles = [];
  const walk = (dir, collectLinks) => {
    for (const entry of fs.readdirSync(dir)) {
      const p = path.join(dir, entry);
      const st = fs.statSync(p);
      if (st.isDirectory()) { walk(p, collectLinks); continue; }
      if (entry === 'page.tsx') routePages.push(p);
      if (collectLinks && p.endsWith('.tsx')) linkFiles.push(p);
    }
  };
  walk(path.join(cwd, 'app'), true);
  walk(path.join(cwd, 'components'), true);

  const routes = routePages.map((p) => {
    const rel = path.relative(path.join(cwd, 'app'), p);
    const segs = rel.split(path.sep).slice(0, -1);
    // Drop the [locale] segment: it matches both ar (unprefixed, the default
    // locale) and /en/..., so routes stay in their pre-i18n shape.
    if (segs[0] === '[locale]') segs.shift();
    return segs;
  });
  const videoIds = new Set(elzeroVideos.map((v) => String(v.id)));
  const { linuxVideos: linuxVideosRaw, linuxCourses: linuxCoursesRaw } = await importLib('lib/linux-videos.ts');
  const { ahmedEidChapters: ahmedEidChaptersRaw, AHMED_EID_COURSE_ID: ahmedEidCourseId } = await importLib('lib/linux-chapters.ts');
  const { yoctoVideos: yoctoVideosRaw, YOCTO_COURSE_ID: yoctoCourseId } = await importLib('lib/linux-yocto.ts');
  const { securityChapters: securityChaptersRaw, SECURITY_COURSE_ID: securityCourseId } = await importLib('lib/linux-security.ts');
  const linuxVideoIds = new Set([...(linuxVideosRaw ?? []), ...(ahmedEidChaptersRaw ?? []), ...(yoctoVideosRaw ?? []), ...(securityChaptersRaw ?? [])].map((v) => String(v.id)));
  const linuxCourseIds = new Set([...(linuxCoursesRaw ?? []).map((c) => String(c.id)), String(ahmedEidCourseId), String(yoctoCourseId), String(securityCourseId)]);
  const {
    FREECODECAMP_COURSES: fccCoursesRaw,
    FREECODECAMP_LESSONS: fccLessonsRaw,
    FREECODECAMP_COURSE_EXAMS: fccCourseExamsRaw,
    FREECODECAMP_FINAL_EXAM: fccFinalExamRaw,
  } = await importLib('lib/freecodecamp.ts');
  const fccCourseIds = new Set((fccCoursesRaw ?? []).map((c) => String(c.id)));
  const fccVideoIds = new Set((fccLessonsRaw ?? []).map((v) => String(v.id)));
  const fccExamIds = new Set(
    [...(fccCourseExamsRaw ?? []), fccFinalExamRaw]
      .filter(Boolean)
      .map((e) => String(e.id)),
  );
  const { ANAHR_PLAYLISTS: anahrPlaylistsRaw, ANAHR_VIDEOS: anahrVideosRaw } = await importLib('lib/anahr.ts');
  const { CRASH_COURSES: crashCoursesRaw, ALL_CRASH_VIDEOS: crashVideosRaw } = await importLib('lib/crash-courses.ts');
  const crashCourseIds = new Set((crashCoursesRaw ?? []).map((c) => String(c.id)));
  const crashVideoIds = new Set((crashVideosRaw ?? []).map((v) => String(v.id)));
  const { BIGDATA_PLAYLISTS: bigdataPlaylistsRaw, BIGDATA_VIDEOS: bigdataVideosRaw } = await importLib('lib/bigdata.ts');
  const bigdataPlaylistIds = new Set((bigdataPlaylistsRaw ?? []).map((p) => String(p.id)));
  const bigdataVideoIds = new Set((bigdataVideosRaw ?? []).map((v) => String(v.id)));
  const anahrPlaylistIds = new Set((anahrPlaylistsRaw ?? []).map((p) => String(p.id)));
  const anahrVideoPlaylist = new Map(
    (anahrVideosRaw ?? []).map((v) => [String(v.id), String(v.playlistId)]),
  );
  const paramChecks = {
    stage: (v, segs) => segs[0] === 'learn' && stageIds.has(segs[1]),
    course: (v, segs) =>
      segs[0] === 'crash-courses'
        ? crashCourseIds.has(segs[2])
        : segs[0] === 'anahr'
        ? anahrPlaylistIds.has(segs[1])
        : segs[0] === 'bigdata'
          ? bigdataPlaylistIds.has(segs[2])
          : segs[0] === 'linux'
          ? linuxCourseIds.has(segs[2])
          : segs[0] === 'freecodecamp'
            ? fccCourseIds.has(segs[2])
            : courseIds.has(segs[2]) && courseStage.get(segs[2]) === segs[1],
    lesson: (v, segs) =>
      segs[0] === 'anahr'
        ? anahrPlaylistIds.has(segs[2]) &&
          anahrVideoPlaylist.get(segs[3]) === segs[2]
        : segs[0] === 'learn' &&
          courseIds.has(segs[2]) &&
          courseStage.get(segs[2]) === segs[1] &&
          Boolean(lessonsByCourse.get(segs[2])?.has(segs[3])),
    video: (v, segs) =>
      segs[0] === 'crash-courses'
        ? crashVideoIds.has(segs[1])
        : segs[0] === 'bigdata'
        ? bigdataVideoIds.has(segs[1])
        : segs[0] === 'cs50x'
          ? cs50xLectureIds.has(segs[1])
          : segs[0] === 'linux'
          ? linuxVideoIds.has(segs[1])
          : segs[0] === 'freecodecamp'
            ? fccVideoIds.has(segs[1])
            : videoIds.has(segs[1]),
    exam: (v, segs) => segs[0] === 'freecodecamp' && fccExamIds.has(segs[2]),
  };
  const resolves = (pathname) => {
    let segs = pathname.split('/').filter(Boolean);
    // Strip an explicit locale prefix: ar (default) also serves unprefixed
    // URLs, and /en/... is the English variant of the same route.
    if (segs[0] === 'en' || segs[0] === 'ar') segs = segs.slice(1);
    if (!segs.length) return true;
    for (const route of routes) {
      if (route.length !== segs.length) continue;
      const params = {};
      let matched = true;
      for (let i = 0; i < segs.length; i++) {
        const part = route[i];
        if (part.startsWith('[') && part.endsWith(']')) params[part.slice(1, -1)] = segs[i];
        else if (part !== segs[i]) { matched = false; break; }
      }
      if (!matched) continue;
      if (Object.entries(params).every(([name, value]) => paramChecks[name]?.(value, segs))) return true;
    }
    return false;
  };

  const hrefRe = /href=["']([^"']+)["']/g;
  for (const file of linkFiles) {
    const rel = path.relative(cwd, file).replace(/\\/g, '/');
    const src = fs.readFileSync(file, 'utf8');
    const lines = src.split(/\r?\n/);
    for (let li = 0; li < lines.length; li++) {
      hrefRe.lastIndex = 0;
      let m;
      while ((m = hrefRe.exec(lines[li]))) {
        let href = m[1];
        if (/^(?:https?:|mailto:|#|\/\/)/.test(href) || href.includes('${')) continue;
        href = href.split(/[?#]/)[0];
        if (!href.startsWith('/')) continue;
        if (!resolves(href)) fail(rel, li + 1, `internal link "${m[1]}" does not resolve to a known route`);
      }
    }
  }
}

// ---------- sitemap: base URL ----------
try {
  const src = fs.readFileSync(path.join(cwd, 'app', 'sitemap.ts'), 'utf8');
  const m2 = src.match(/const BASE_URL\s*=\s*["'`]([^"'`]+)["'`]/);
  if (m2 && PASS_URL && m2[1] !== PASS_URL) fail('app/sitemap.ts', -1, `BASE_URL="${m2[1]}" != PASS_URL="${PASS_URL}"`);
} catch {
  /* sitemap not present on every build */
}

finish();

function isbn13Valid(isbn) {
  const s = String(isbn).replace(/[-\s]/g, '');
  if (!/^(978|979)\d{10}$/.test(s)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(s[i]) * (i % 2 === 0 ? 1 : 3);
  const mod = (10 - (sum % 10)) % 10;
  return Number(s[12]) === mod;
}
