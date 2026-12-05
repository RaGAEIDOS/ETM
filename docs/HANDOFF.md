# ETM — Handoff (current state)

**Updated**: 2026-12-05 · **Branch**: `main` · **Production**: https://etm-learning.vercel.app (auto-deploys on push to `main`).

Read in order: `docs/PROGRESS.md` (newest entry first) → this file. The sections below the historical marker are kept for context and are superseded.

## Latest completed step — editorial landing redesign (2026-12-05)

1. Scope: `/landing` and `/en/landing` now use the dark editorial structure of getartcraft.com — structure and visual language only; all copy, course data, logos and icons are original ETM material. Routes, progress, notes, themes, the freeCodeCamp track and Terminal Lab are unchanged.
2. Sections: giant `SiteLogo` wordmark hero with status bar, both taglines, start/about CTAs and a Maryam quote; platform stats; mono ticker; four track cards; a dense 19-course index plus a full-curriculum accent card; six features; an editorial religious band for both complete Islamic Studies courses; a five-item FAQ accordion; an 11-source credits grid plus an all-sources card; and a large final CTA.
3. Header/type: `SiteHeader` renders a landing-only editorial nav (Curriculum, freeCodeCamp, Religious, Sources) plus a start CTA when `bare` is true. Archivo is the Latin display face while Arabic display headings stay on Cairo 900; every colour uses the existing theme tokens, and the ticker stops under `prefers-reduced-motion`. The exact freeCodeCamp credit stays in a `dir="ltr"` callout.
4. Tests/gates: `tests/e2e/banner.spec.ts` covers the editorial hero and `tests/e2e/landing.spec.ts` covers the tracks, course index, features, FAQ, all sources, the exact FCC credit and English localization. Typecheck clean; lint pre-existing warnings only; content strict PASS; unit 181/181; build 2890 static pages; full chromium-desktop E2E 331/331; mobile 25 passed + 1 skipped; webkit banner/landing 9/9; axe `/landing` passed.
5. Deployment: `main` pushed at `06ec678`; `/landing` and `/en/landing` serve the new hero and course index with the exact FCC credit, all five freeCodeCamp routes return 200 with the credit, and `/programmingadvices` returns 404.

### Exact next action

1. Human review: watch the six freeCodeCamp videos, compare the 33 summaries and 51 questions, and flip `reviewed:true` only where correct.
2. Optional: set `YOUTUBE_API_KEY` and verify `status.embeddable`, exact duration and public state for the seven official video ids (`zJ-LqeX_fLU`, `KJgsSFOSQv0`, `MIL2BK02X8A`, `vLnPwxZdW4Y`, `sWbUDq4S6Y8`, `DPqiIzK97K0`, `iSiyDHobXHA`).

## Previous completed step — freeCodeCamp engineering track replaces Programming Advices

1. Programming Advices is permanently removed from navigation, routes, data, progress, notes, tests, sitemap, scripts and live docs. Legacy stored `programmingadvices` progress and notes are preserved but ignored: they no longer inflate C++ and are no longer exported/imported.
2. New track: 6 official freeCodeCamp.org courses / 33 lessons / 51 exam questions — electronics 7, C 4, C++ 4, Linux 8, Arduino 4, Linux device drivers 6; course exams 6×6 plus a 15-question final. Videos stay on YouTube; nothing was downloaded, re-hosted, scraped or transcribed.
3. Routes: `/freecodecamp`, `/freecodecamp/course/[course]`, `/freecodecamp/[lesson]`, `/freecodecamp/review`, `/freecodecamp/exam/[exam]`. The nested layout renders the exact credit `Content by freeCodeCamp.org on YouTube. This platform is not affiliated with freeCodeCamp.org.` on every page.
4. Notes use `etm-freecodecamp-notes-v1` and are included in export/import/delete. Dashboard review row, Maryam tips, header and footer point at the new track. The landing page has a thanks/credits section covering every source.
5. All 33 lessons and 51 questions are `reviewed:false` because captions were unavailable. Timestamps exist only for Electronics, Linux and Drivers; C, C++ and Arduino are full-video study units.
6. Gates already green: `npx tsc --noEmit`; `npm run lint` (pre-existing warnings only); `npm run test:content -- --strict`; `npm run test:unit` 181/181; `npm run build` (2890 static pages); FCC E2E 8/8 desktop + 8/8 mobile; internal-links + 404 + phase1-routes 127/127 desktop.

### freeCodeCamp live verification

1. Done (2026-12-05, `main` @ `6f30984`): the five FCC routes and `/en/freecodecamp` return 200, `/programmingadvices` returns 404, and the exact credit is live on the hub, lesson, review, exam and landing pages.

---

# Historical handoff — 2026-11-11 (superseded)

**Date**: 2026-11-11 · **Author**: this OpenCode session (you asked to carry everything to the home machine)
**Answers**: everything below is the distilled memory of the whole working session. The raw chat transcript is **not stored anywhere** — this digest is the authoritative handoff, kept in the repo so a fresh AI session at home can continue without it.

اقرأ بالترتيب: `docs/MASTER_PROMPT.md` → `docs/PROGRESS.md` → `docs/ENGLISH_SECTION.md` → هذا الملف.
التعليمات بالعربي للمستخدم، والأوامر والملفات بالإنجليزي.

---

## 1) الريبو والفروع (كلها push على GitHub)

- **`main` @ `380b475`** — الفرع الرئيسي (CI أخضر بعد run #5). Vercel بيعمل deploy تلقائي على أي push لـ main **لكن راجع §6 — الدومين المتاح حاليًا بيقدم build أقدم/أحدث من main**. **أي push لـ main = نشر فوري محتمل للمستخدمين — ممنوع بدون موافقة.**
- **`feat/phase-4-english-section` @ `c056a5d`** — الشغل الجاري: Phase 4 (قسم الإنجليزية) كاملة كبنية، **بدون فيديوهات** (CHECKPOINT 1 متحققش). **ما يندمجش لـ main لسه.**
- `feat/phase-3-progress` @ `f387e9c` · `feat/phase-2-bilingual` @ `1bd72de` · `feat/phase-1-content-review` @ `dd34720` · `feat/phase-0-recon` @ `862562d`
- `fix/ci-green` @ `380b475` (merged into main by fast-forward, user-approved)
- فروع قديمة لم تُدمج وقرار مصيرها معلق (شاور المستخدم قبل أي خطوة): `feature/english-track` · `feature/lesson-playground` · `feature/books-refresh` · `fix/qa-pass`
- **Vercel**: main → production auto. فروع/PRs → preview deploys (زر Vercel في الـ PR). ظهر الـ branch banner في صفحة الريبو لأن الـ phase-4 فرع معمولو push لكن مفيش PR لسه — افتح PR (الزر "Compare & pull request") لو عايز preview + CI أخضر من غير ما تمس البرودكشين. **⚠️ راجع §6 قبل الاعتماد على أي دومين — الفحص المتاح (2026-11-12) أثبت إن `etm-learning.vercel.app` بيقدم build الـ phase-4 مش `main`.**

## 2) هل كل اللي اتعمل منشور؟

**نعم.** كل تعديلات الجلسة اتعملها commit → push. اللي على GitHub هو أحدث نسخة. `.next/` و`node_modules/` مش متسجلة في git (تتبنى من الأوامر تحت).
اللي مش على GitHub ومش محتاجه: ملفات مؤقتة في `%TEMP%\opencode` (scanner للـ mojibake وغيره) — موجودة بس لو لزم.

## 3) حالة التشغيل المعتمدة (البيت لازم يعيد إنتاجها)

### المتطلبات
- Node.js **≥ 22.6** (محليًا: v22.23.4) — مطلوب لسبب `node --experimental-strip-types` في `test:content` و`test:unit`.
- npm (محليًا 10.x). Windows أو Linux أو macOS — الاتنين تمام. تحذيرات PowerShell عادية على Windows.
- قرص: الفرع الصغير (~10 MB + تاريخ git ~120 MB). **تحذير من الجهاز الأصلي: قرص C: فضي تمامًا (0.0 GB) — الـ builds فشلت بـ ENOSPC. اعمل أي شغل كبير على E: أو أي قرص فيه مساحة.**
- Git مع اعتماد GitHub (في البيت أول push هيسأل عن تسجيل الدخول عبر المتصفح أو Personal Access Token بـ scope `repo`).

### أوامر التشغيل من الصفر
```powershell
git clone https://github.com/RaGAEIDOS/ETM.git
cd ETM
git checkout feat/phase-4-english-section   # أو main
npm ci                                      # تثبيت بالضبط حسب package-lock.json
npm run typecheck                           # tsc --noEmit
npm run lint                                # next lint (warnings موجودة موجودة، الـ gate هو "no errors")
npm run test:content -- --strict            # الـ content validator
npm run test:unit                           # node --experimental-strip-types --test tests/unit/*.test.ts (39/39)
npm run build                               # next build
npx playwright install chromium              # مرة واحدة
npx playwright test --project=chromium-desktop   # 192/192 (الويبسايت هيتطلب من الـ webServer في الـ config تلقائيًا على :3100)
```
ملاحظة: الـ `webServer` في `playwright.config.ts` بيشغل `next start -p 3100` تلقائيًا — اعمل `npm run build` الأول.

### الـ CI (GitHub Actions — `.github/workflows/qa.yml`)
- بيشتغل على **pull requests** وعلى **push لـ main و fix/qa-pass**. push لأي فرع تاني **مش هيعيد تشغيل الـ CI** (غير لو فتحت PR).
- الـ runs الحالية: #1 (fix/qa-pass) ✓، #2/#3/#4 فاشلة (تسرّب layout font-swap)، **#5 على main نجح ✓ في 2m30s** — التفاصيل: https://github.com/RaGAEIDOS/ETM/actions
- السبب الجذري للفشل وتم إصلاحه في `380b475`: قياس `scrollWidth` أثناء `display=swap` لتبادل الخطوط. الإصلاح: هيدر بـ `px-2`/`13px` + `waitHydrated` بيستنى `document.fonts.ready`. على GitHub runners (فيها Google Fonts) النص أوسع — وكان ده بيقلب الـ overflow assertion على حافة 1280px.
- **التاريخ الأحمر للـ commit القديم مش هيتمحى — اللي يهم هو الـ status على آخر commit.**
- PR #2 (`feat/phase-1-content-review`) هيفضل فاشل لحد ما يعمل merge لـ main داخله أو rebase.

## 4) خريطة الشغل — إيه خلص وإيه لسه

### المسارات
| Phase | الحالة |
|---|---|
| 0 | ✅ done (`docs/RECON.md`) |
| 1 | ✅ done — كل ملخصات ElZero بقالها ≥ سؤالان، كل المصطلحات الـ 75 مذكورة (`docs/CURRICULUM_REVIEW.md`) |
| 2 | ✅ done — bilingualar (unprefixed) + en (`/en/...`)، بدون next-intl (`docs/I18N_GUIDE.md` إن وُجد) |
| 3 | ✅ done + مدموج على الخريطة للـ branches — progress store `lib/progress/` (v2، local-first، يدعم export/import/delete my data) |
| **4** | **بنية كاملة (infra) على `feat/phase-4-english-section` — بلا محتوى. CHECKPOINT 1 متحققش** |
| 5+ | القادم بعد CHECKPOINT 1 وفقًا لـ MASTER_PROMPT §5 |

### Phase 4 — التفاصيل اللي لازم تعرفها في البيت
- البنية على `feat/phase-4-english-section`: مسارات `/english` و`/english/[video]` و`/english/review` (ar + /en)، facade مع IFrame API على youtube-nocookie، resume position، SRS Leitner (`lib/english/srs.ts`)، practice engine مختلط (mcq/fill/dictation/order/match)، notes محلي (`etm-english-notes-v1`)، completion = watched≥80% AND practice≥70% أو تأكيد يدوي.
- **`lib/english-videos.ts` → `englishVideos` فاضي على purpose.** ممنوع اختراع youtubeIds. القرص: courses فيها playlist ids حقيقية (من وصف القناة — تُفحَّص دومًا من الـ Playlists tab).
- **CHECKPOINT 1** = أول 20 فيديو من "English from zero" (PLp22-4PivYmIFAnru_L7fnMhSV5YffLTZ) بعد ما تتحول من `out/english-courses.json` وانت تراجعها — **توقف إلزامي** ودي نقطة المردود، مش نقطة اجتياز.

### كيف تستأنف Phase 4 في البيت (أهم جزء)
البيت عنده إنترنت عادي — غالبًا الـ YouTube هيكون شغال هناك. خطوة بخطوة:

1. **الوصول لـ YouTube**: `Invoke-WebRequest https://www.youtube.com` أو `curl -sI https://www.youtube.com` (في هذا الجهاز كانت كل hosts بتفشل: youtube.com, www.youtube.com, youtube-nocookie embed كان شغال، www.googleapis.com كان آخر واحد بيرد).
2. **لو متاح**: أنشئ YouTube Data API v3 key من Google Cloud Console (enable "YouTube Data API v3").
3. شغّل:
   ```powershell
   $env:YOUTUBE_API_KEY = "AIza..."
   node scripts/fetch-playlists.mjs
   ```
   المخرجات: `out/english-courses.json` بالـ playlists كاملة (ids، الترتيب، العناوين، مدد مع embedding).
4. **لو مش متاح أو بدون key**: `yt-dlp --flat-playlist -J <playlist-url>` لكل playlist وتغذية JSON بنفس الشكل (الـ script بيدعم الوضع ده؛ راجع رأس `scripts/fetch-playlists.mjs`).
5. **Transcribe أول 20 فيديو** من English from zero في `lib/english-videos.ts`:
   - `youtubeId` = نفس لاحقة `id` من JSON (بدون تخمين).
   - `titleEn` حكاية النص كما هو، `title` ترجمة عربية.
   - ملخص 2–4 جمل عربي **بكلماتك** من العنوان+الوصف. لو لا يمكن التأكد بدون مشاهدة → `reviewed: false` وتقبل.
   - 1–5 مصطلحات `{en, ar, example?{en, ar}}` / 3–5 أسئلة practice وفق نوع الكورس (grammar→mcq/fill، vocab→mcq/fill، listening/conversation→mcq/dictation، phonetics→mcq minimal pairs) مع `explanation` سطر واحد وإجابة صحيحة واحدة فقط.
   - `youtube` = `https://youtu.be/<id>?list=<playlistId>`، والمدة من JSON.
6. `npm run test:content` (لا قيود ElZero هنا) → `npm run build` → تأكد من فيديو واحد يدويًا (facade → click → embed → resume → practice → completion).
7. **انشر التغييرات** (الفروع) ثم التقرير للمستخدم مع **CHECKPOINT 1** — ولا تتقدم لـ Phase 5 قبل موافقته.

## 5) القرارات المطروحة على المستخدم (اللي لسه معلقة)

1. دمج فروع المراحل إلى `main` (الترتيب والموافقة) — لم يُحسم. ممنوع بدون إذن صريح.
2. مصير الفروع قبل التخطيط: `feature/english-track` · `feature/lesson-playground` · `feature/books-refresh` — استخدام/إعادة بناء/تجاهل.
3. ~~Phase 3 backend~~ — محسوم: local-first + JSON export/import؛ لا backend حاليًا.
4. Phase 6: تأكيد إزالة الـ 18 كتاب الموجودين على `/books` قبل إضافة القائمة الموثقة الـ 30–40.
5. Phase 4 YouTube: عالق في هذه البيئة؛ **جرّب في البيت** (انظر §4).
6. دفع لـ `main` = نشر برودكشين فوري (Vercel) — أي merge/push لـ main يلزمه موافقة المستخدم.

## 6) اشتراطات وفيس حقائق الوفاء بالبيئة الأصلية (للـ AI في البيت)

- **Google Fonts عبر `<link>` مع `display=swap`** — أي قياس layout (scrollWidth) لازم يسبق `document.fonts.ready`.
- Wandbox (المترجم الخارجي للـ playground) بيرد HTTP 500 من هنا — اختبر في البيت.
- GitHub sign-in ما اتحققش (مفيش test token) — الـ fallback فقط موجود.
- **Deployment facts (verified 2026-11-12)**: `etm-learning.vercel.app` is live and **serves the Phase-4 build** — `/english` and `/english/review` respond with the English hub/review page (empty-videos sync notice), while `main` @ `380b475` has no English/books/progress routes at all. So this domain is NOT tracking `main`; likely a manual `vercel --prod` from the phase-4 working tree or a Production Branch override. `etm-one-ruddy.vercel.app` returns HTTP 404 (no such project/alias). **Action at home**: Vercel dashboard → project → Settings → Git → Production Branch, and confirm which domain is canonical before trusting any "production" claim.
- استعمال command `npm run test:content -- --strict` مش بدون `--strict` للتحقق الكامل من المحتوى.
- وقت الاختبار: `waitUntil: "domcontentloaded"` + seed `etm-maryam-onboarding-done=1` (الـ helper موجود في `tests/e2e/helpers/ui.ts`).
- **لا تدفع إطلاقاً لـ `main`** بدون موافقة المستخدم — main ينشر برودكشين.

## 7) أوامر Git المرجعية (في البيت)

```powershell
# مشاركة عملك مع GitHub:
git add <paths>                        # اجعلها مسارات محددة وليس -A لو الريبة مش واضح
git status                             # تأكد مما ستدفع
git commit -m "type(scope): subject"
git push                               # للفروع الحالية (push تلقائي للفرع)
git push -u origin <branch>            # أول push لفرع جديد
# مرجع: main آمن Fast-forward فقط بعد موافقة المستخدم:
git push origin fix/ci-green:main      # هيك اللي حصل — بلا force-push
```
- لا تستخدم `--force` على أي فرع. Loses commits.
- لا تعمل `git push origin main --force` أبداً.
- قبل أي commit: `node C:\Users\miami.togo\AppData\Local\Temp\opencode\mojibake-scan.js` (في الجهاز الأصلي) — ملف غير متوقع U+FFFD في النصوص ملفوفة بالعربية لازم يتوقف.

## 8) ماذا عن ZIP في هذه الجلسة؟

هتستلم ملفًا `ETM-home-handoff-2026-11-11.zip` على أحد الأقراص — يعمل `.git` + الملفات المُتبعة في git فقط، **بدون** `node_modules` (nؤخدها بـ `npm ci` في البيت)، بدون `.next`، بدون `test-results/` أو `playwright-report/`. لو فتحت في البيت واشتغل مباشرة، جاهز للشغل والـ commit/push مباشرة.

> هذا الملف موثق في الريبو نفسه (`docs/HANDOFF.md`) ومربوط ضمن `feat/phase-4-english-section`. في البيت: `git show HEAD:docs/HANDOFF.md` يعرضه.
