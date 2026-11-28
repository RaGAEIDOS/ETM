# @anaHr track — inventory and pilot plan

Branch: `feat/anahr-track`
Source channel: [@anaHr](https://www.youtube.com/@anaHr) (`UCLIvNqBJtlcw9ymmRhyAacw`)

## Legal / content rules

- Videos are only embedded through YouTube's official player or linked to
  YouTube. Nothing is downloaded, re-hosted, mirrored or transcribed.
- Every summary, key term, example, quiz and battle problem is original text
  written for ETM.
- Every screen of the track carries this exact credit line:
  `Content by @anaHr on YouTube. This platform is not affiliated with this channel.`
- Public videos without a caption review keep `reviewed: false`; their summaries
  stay deliberately conservative and are based on public title metadata.
- No video id or duration is invented. The pilot metadata came from the public
  playlist page through a text-rendering fallback on 2026-11-28.

## Public playlist inventory

The channel page listed 16 playlists and 181 playlist entries at the time of
the audit. The channel reported 188 uploads, so some uploads are not in a
playlist. Topic order follows the user's grouping.

### Math — الرياضيات

| # | Playlist | Videos | Playlist id | Pilot state |
|---|----------|-------:|-------------|-------------|
| 1 | 1-Calculus - Numbers \| الأعداد | 5 | `PL8pYI62gCNsUIR42KUAH7QoUWyYgdCk1J` | **complete pilot** |
| 2 | 2-Calculus - Functions \| الدوال | 13 | `PL8pYI62gCNsVpDO6OZZgix7N4A7i2sH8_` | metadata only |
| 3 | 3-Calculus - Limits \| النهايات | 14 | `PL8pYI62gCNsXVvv1jWd-t3O8_l45Vj65x` | metadata only |
| 4 | 4-Calculus - Continuity \| الإتصال | 14 | `PL8pYI62gCNsVzaLoGkHrmM8g-qjtEDv_4` | metadata only |
| 5 | 5-Calculus - Derivatives \| التفاضل | 21 | `PL8pYI62gCNsUJvxHc6uzWINUfvdoWSWia` | metadata only |
| 6 | 6-Calculus - Integrals \| التكامل | 13 | `PL8pYI62gCNsW2tmaDJHuqC_U7muWUCdEf` | metadata only |
| 7 | 7-Calculus - TrigFunctions \| المعادلات المثلثية | 3 | `PL8pYI62gCNsWUhiXetyAEFeJNW4ChNCfH` | metadata only |
| 8 | 8-Calculus - Exp/Log \| الدوال الأسية و اللوغارتمية | 3 | `PL8pYI62gCNsX_vrnlEOR_9fki_gRBTAGd` | metadata only |
| 9 | Arithmetic \| الحساب | 19 | `PL8pYI62gCNsWsSWnO7PX5oiGSfAJ9OcDx` | metadata only |
| 10 | Fractions \| الكسور | 8 | `PL8pYI62gCNsXfVcwXprTbJEWxQg3qlUur` | metadata only |
| 11 | History of Numbers \| تاريخ الأعداد | 9 | `PL8pYI62gCNsVzDRYZw5VvKQplFWCZa4_W` | metadata only |

### Physics — الفيزياء

| Playlist | Videos | Playlist id | Pilot state |
|----------|-------:|-------------|-------------|
| Theoretical Physics - Mechanics | 15 | `PL8pYI62gCNsWWFCWDXO0Bm8BpC7VwB78t` | metadata only |
| Newtonian Mechanics \| عربي | 19 | `PL8pYI62gCNsXyl6qNmOBlYdVQy6RLNItO` | metadata only |

### Computer science / programming — الحاسوب والبرمجة

| Playlist | Videos | Playlist id | Pilot state |
|----------|-------:|-------------|-------------|
| Computer | 7 | `PL8pYI62gCNsWZeum5ynEDd3PtD-C6K4s3` | metadata only |

### Linux & open source — لينكس والمصادر المفتوحة

| Playlist | Videos | Playlist id | Pilot state |
|----------|-------:|-------------|-------------|
| Linux System | 12 | `PL8pYI62gCNsWTppELEUCpforC4avEiLox` | metadata only |
| vim-LaTeX-Zathura | 6 | `PL8pYI62gCNsVQcrZ46jXlNePNMJBRVssc` | metadata only |

### Other — أخرى

No public playlist was listed under this topic at audit time. The hub still
renders the group with an explicit empty state, so the data model is ready.

## Pilot scope

1. Shared `@anaHr` data model for all 16 playlists, grouped by the five topics.
2. Hub `/anahr`, playlist page `/anahr/[course]`, lesson page
   `/anahr/[course]/[lesson]`, battle `/anahr/[course]/[lesson]/battle`,
   quick mix `/anahr/quick-battle`, and SRS review `/anahr/review`.
3. Complete the first math playlist (`Calculus - Numbers`, 5 videos):
   original Arabic/English summaries, 2–5 key terms, battle focus, conservative
   `reviewed: false`, official embeds and YouTube links.
4. Battle engine foundation for math: seeded generator, PEMDAS, conversions,
   Boolean evaluation, error-spotting, typed fill-in and number classification.
   5–7 problems per run, 90 seconds each, 3 hearts, timeout penalty, instant
   feedback, speed bonus, weak-skill report, Maryam win/loss reaction.
5. Progress event integration under a new `anahr` track: video progress, battle
   attempts, completion, dashboard/Resume and SRS term reviews.
6. Validation + unit + E2E coverage for the pilot.
7. Stop after the first playlist for product approval; do not import the other
   15 playlists' lesson content yet.

### Battle type contract for later phases

| Topic | Battle format | Validation source |
|-------|---------------|-------------------|
| Math | generated numeric/MCQ/typed problems | pure generated-answer checks |
| Physics / Other | conceptual MCQ, formula matching, numeric ±5% | answer key and tolerance |
| CS / Programming | predict output, explain function, fix bug; C++ prefilled Playground cases | code runner output / rubric check |
| Linux | 2–3 Terminal Lab tasks | simulated filesystem + command output state |

The shared battle UI accepts these problem shapes; only the math generator is
enabled in this pilot. Later playlists plug in their generator and content
without changing progress, completion, score card or review code.

## Data model

`lib/anahr.ts`:

- `AnahrPlaylist`: stable slug, Arabic/English title, topic, public playlist id,
  real video count, colour/icon and `status` (`ready` | `metadata-only`).
- `AnahrVideo`: stable lesson id, playlist id, real YouTube id/duration/original
  title, Arabic/English original summaries, 1–5 terms with Arabic meaning and a
  bilingual example, battle focus and `reviewed`.
- Helpers: playlist/video lookup, ordered playlist videos, all ready lessons.

`lib/anahr-battle.ts`:

- Pure seeded generator and runtime `assertBattleValid` guard.
- Problem kinds cover math now and leave room for code/Terminal Lab payloads in
  the shared visual layer.

## Progress and completion contract

- Track id: `anahr` (added to `Track` and `DerivedProgress`).
- Video position: `video_progress` with `itemId = lesson id`, topic = playlist
  slug, saved through the existing YouTube facade pattern.
- Battle activation: watched ≥ 80% **or** an explicit `activity` event with
  `payload.battleReady = true` from «أنا مستعد — ابدأ المعركة».
- Battle result: one `quiz_attempt` with `payload.battle = true`, score, total,
  per-question flags, speed bonus, hearts lost and attempt number.
- Completion: soft-gated. The learner cannot mark the lesson complete until at
  least one battle attempt exists (any score). Auto-completion fires when the
  watched threshold is met and a battle attempt exists. After two failed battle
  attempts the lesson page shows a warning and explicitly allows finishing
  without a better score.
- SRS: key-term flashcards emit `term_review` on the `anahr` track; `/anahr/review`
  replays due terms with the shared Leitner scheduler.
- Dashboard/Resume: `anahr` contributes completions and XP through existing
  event derivation, and the hub shows a track-specific resume card.

## Validation plan

- Extend `scripts/validate-content.mjs` to assert:
  - unique playlist slugs/ids and real 11-character playlist ids;
  - exactly 5 first-playlist lessons, unique video ids and valid YouTube ids;
  - each curated video has 2–4 sentence summaries in both languages, 1–5 terms,
    non-empty term/meaning/example fields and `reviewed: false`;
  - every summary page includes the exact @anaHr credit string;
  - all playlists map to a known topic;
  - generated battle answers are valid for many seeds and every focus: 5–7
    unique problems, exactly one correct MCQ option, non-empty accepted typed
    answers, valid answer keys.
- Unit tests cover generator validity, scoring, speed bonus, heart/timeout
  helpers, and progress integration.
- E2E covers hub/lesson/battle flow, score card, retry, timeout/heart loss,
  quick mix, review queue and Maryam moods, desktop + mobile.

## Remaining work after approval

1. Fetch ordered per-video metadata for playlists 2–16 and review captions where
   available.
2. Curate original summaries/terms for each video; keep unverified entries
   conservative.
3. Add Physics conceptual/formula/numeric generator, CS Playground battles and
   Linux Terminal Lab battles.
4. Add all playlist lesson routes, sitemap entries and validation coverage.
5. Only then mark the full track complete; the pilot completion is not approval
   for the remaining playlists.
