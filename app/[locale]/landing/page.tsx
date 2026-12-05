import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Play,
  Search,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { stages, totalLessons, totalCourses } from "@/lib/data";
import { FREECODECAMP_CREDIT } from "@/lib/freecodecamp";
import { projects } from "@/lib/projects";
import {
  findReligiousCategory,
  religiousCourses,
  religiousLessonCount,
  religiousResourcesOfCourse,
} from "@/lib/religious";
import { MASCOT_ASSETS } from "@/lib/mascot-assets";
import SiteLogo from "@/components/SiteLogo";
import SectionHeading from "@/components/landing/SectionHeading";
import { localeFromParams, pageMetadata } from "@/lib/i18n/server";
import { formatNumber, localePath, type Locale } from "@/lib/i18n/config";

type Props = {
  params: { locale: string };
};

export function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const locale = localeFromParams(params);
  const isAr = locale === "ar";
  return Promise.resolve(
    pageMetadata({
      locale,
      path: "/landing",
      title: isAr
        ? "ETM — تعلّم البرمجة من الصفر وابنِ أنظمة حقيقية"
        : "ETM — Learn programming from zero and build real systems",
      description: isAr
        ? "ETM (Education Technology Maryam) — منصة عربية مجانية لتعلم البرمجة من أول سطر كود حتى بناء محرك ألعاب ونواة نظام تشغيل. منهج OSSU، محرك C++ تفاعلي، مشاريع حقيقية، وتتبع تقدم."
        : "ETM (Education Technology Maryam) — a free Arabic-first platform that teaches programming from your first line of code to a game engine and an operating system kernel. OSSU-based curriculum, live C++ playground, real projects, and progress tracking.",
    })
  );
}

const FEATURES: { key: string; icon: typeof BookOpen }[] = [
  { key: "curriculum", icon: BookOpen },
  { key: "glossary", icon: Search },
  { key: "playground", icon: Code2 },
  { key: "projects", icon: Target },
  { key: "progress", icon: Trophy },
  { key: "career", icon: Users },
];

const FEATURES_COPY: Record<Locale, Record<string, { title: string; desc: string }>> = {
  ar: {
    curriculum: {
      title: "منهج متكامل من الصفر",
      desc: "مبني على المنهج العالمي OSSU، مكتوب بشرح عربي مبسط — من أول متغير لديك إلى نواة نظام تشغيل.",
    },
    glossary: {
      title: "شرح عربي + مصطلحات",
      desc: "كل المصطلحات الإنجليزية تشرح بالعربية وتتوفر في دليل المصطلحات — بلا حاجز لغوي.",
    },
    playground: {
      title: "محرك C++ التفاعلي",
      desc: "اكتب وشغّل C++ حقيقياً مباشرة في المتصفح، بدون تركيب. جرّب كل الأمثلة بنفسك.",
    },
    projects: {
      title: "مشاريع حقيقية",
      desc: "من آلة حاسبة بسيطة إلى لعبة Snake بمحركك ونواة نظام تشغيل يعمل فعلاً في QEMU.",
    },
    progress: {
      title: "تتبع التقدم",
      desc: "اعرف أين أنت بالضبط، وكم الدروس أكملتها، وما هو المستوى التالي — مع تشجيع من مريم.",
    },
    career: {
      title: "مسار مهني واضح",
      desc: "مصمم للسوق: مهارات حقيقية الطلب في هندسة الأنظمة وتطوير محركات الألعاب.",
    },
  },
  en: {
    curriculum: {
      title: "A complete curriculum from zero",
      desc: "Based on the famous OSSU curriculum, rewritten with simplified Arabic explanations — from your first variable to an OS kernel.",
    },
    glossary: {
      title: "Arabic explanations + glossary",
      desc: "Every English term is explained in Arabic and indexed in a dedicated glossary — no language barrier in your way.",
    },
    playground: {
      title: "Interactive C++ playground",
      desc: "Write and run real C++ right in your browser, no installs. Try every example yourself and experiment freely.",
    },
    projects: {
      title: "Real projects",
      desc: "From a simple calculator to a Snake game with your own engine and an OS kernel that actually runs in QEMU.",
    },
    progress: {
      title: "Progress tracking",
      desc: "Know exactly where you are, how many lessons you finished, and what stage comes next — with Maryam cheering you on.",
    },
    career: {
      title: "A clear career path",
      desc: "Designed for the job market: skills actually in demand in systems programming and game engineering.",
    },
  },
};

const CREDITS = [
  {
    name: "Elzero Web School",
    url: "https://www.youtube.com/@ElzeroWebSchool",
    ar: "فيديوهات ElZero ومسار الويب",
    en: "ElZero videos and the web track",
  },
  {
    name: "zAmericanEnglish",
    url: "https://www.youtube.com/@ZAmericanEnglish",
    ar: "قسم اللغة الإنجليزية",
    en: "The English section",
  },
  {
    name: "freeCodeCamp.org",
    url: "https://www.youtube.com/@freecodecamp",
    ar: "مسار الهندسة: الإلكترونيات، C، C++، لينكس، Arduino وتعريفات الأجهزة",
    en: "The engineering track: electronics, C, C++, Linux, Arduino and device drivers",
  },
  {
    name: "بالعربي Big Data",
    url: "https://www.youtube.com/@bigdata4756",
    ar: "مسار البيج داتا",
    en: "The Big Data track",
  },
  {
    name: "@anaHr",
    url: "https://www.youtube.com/@anaHr",
    ar: "مسار أنا حر",
    en: "The anaHr track",
  },
  {
    name: "CS50",
    url: "https://www.youtube.com/@cs50",
    ar: "مسار CS50x",
    en: "The CS50x track",
  },
  {
    name: "Linuxtopia",
    url: "https://www.youtube.com/@Linuxtopia",
    ar: "أساسيات لينكس",
    en: "Linux fundamentals",
  },
  {
    name: "Ahmed Eid",
    url: "https://www.youtube.com/@ahmedeidsec",
    ar: "فصول لينكس المتقدمة",
    en: "Advanced Linux chapters",
  },
  {
    name: "TechLeef",
    url: "https://www.youtube.com/@techleef-tn",
    ar: "مسار Yocto",
    en: "The Yocto track",
  },
  {
    name: "Security Jordan",
    url: "https://www.youtube.com/@securityjordan6081",
    ar: "أمن لينكس",
    en: "Linux security",
  },
  {
    name: "Sameh Elgendawey",
    url: "https://www.youtube.com/c/SamehElgendawey",
    ar: "الدراسات الإسلامية",
    en: "Islamic studies",
  },
] as const;

const FAQS: Record<Locale, { q: string; a: string }[]> = {
  ar: [
    {
      q: "ليس لدي أي خبرة في البرمجة. هل هذا مناسب لي؟",
      a: "بالتأكيد. المنهج يبدأ من الصفر المطلق: أول درس يعلّمك تركيب المترجم، والثاني يكتب أول سطر كود لك. المستوى الأول مصمم خصيصاً لأشخاص لم يكتبوا برمجياً من قبل.",
    },
    {
      q: "ليش C++ وليس لغة أبسط مثل Python؟",
      a: "C++ من أكثر اللغات قوة — وبالتالي صعبة — وذلك هو سبب قيمتها. عندما تفهم C++ بعمق، تفهم كيف يعمل الحاسوب فعلاً، وتصبح باقي اللغات سهلة. والأهم أنه اللغة الأساسية في أنظمة البرمجة وهندسة الألعاب، وأحد أكثر المهارات طلباً في السوق.",
    },
    {
      q: "ما هو OSSU؟",
      a: "OSSU (Open Source Society University) منهج مجاني معتمد يساوي درجة علمية كاملة في علوم الحاسوب، مبني من مصادر عالمية (Harvard, MIT, Stanford). أخذنا هيكله ومصادره وأعدنا كتابته كلها بالعربية مع شرح مبسط وممارسات C++.",
    },
    {
      q: "كم الوقت أحتاج كل أسبوع؟",
      a: "إذا تستطيع وضع 10 ساعات أسبوعياً، يمكنك إنهاء المستوى الأول في حوالي شهرين. المنهج كاملاً يستغرق تقريباً سنة ونصف إلى سنتين، مثل أي درجة. الاستمرارية أهم من السرعة.",
    },
    {
      q: "هل سأكون قادراً على العمل بعد إكماله؟",
      a: "الهدف النهائي هو أن تصبح مهندس برمجيات قادراً على العمل فعلياً. مشاريع المستوى الرابع (محرك ألعاب، نواة نظام تشغيل، مترجم) هي أقوى ما يمكنك إضافته لمصدري محافظك لفتح الأبواب.",
    },
  ],
  en: [
    {
      q: "I have zero programming experience. Is this for me?",
      a: "Exactly. The curriculum starts from absolute zero: the first lesson teaches you to install the compiler, and the second one writes your first line of code. Level one is designed specifically for people who have never written code before.",
    },
    {
      q: "Why C++ and not something easier like Python?",
      a: "C++ is one of the most powerful — and demanding — languages, and that is exactly why it is valuable. When you understand C++ deeply, you understand how the computer actually works, and every other language becomes easy. It is also the core language of systems programming and game engines, and one of the most in-demand skills in the market.",
    },
    {
      q: "What is OSSU?",
      a: "OSSU (Open Source Society University) is a free, accredited curriculum that equals a full computer science degree, built from world-class sources (Harvard, MIT, Stanford). We took its structure and sources and rewrote everything in Arabic, with simplified explanations and C++ exercises.",
    },
    {
      q: "How much time do I need each week?",
      a: "If you can put in 10 hours a week, you can finish the first level in about two months. The full curriculum takes roughly one and a half to two years, like any degree. Consistency matters more than speed.",
    },
    {
      q: "Will I be able to work after finishing it?",
      a: "The final goal is to make you a software engineer who can actually work. The stage four projects (a game engine, an OS kernel, a compiler) are the strongest things you can add to your portfolio to open doors.",
    },
  ],
};

const COPY = {
  ar: {
    hero: {
      status: "منصة عربية مجانية",
      curriculum: "منهج OSSU · 4 مستويات",
      stats: (lessons: string, courses: string) => `${lessons} درس · ${courses} كورس`,
      eyebrow: "ETM / تعلّم البرمجة من الصفر",
      titleA: "تعلّم البرمجة من الصفر.",
      titleB: "ابنِ أنظمة حقيقية.",
      lead: "منهج عربي كامل يبدأ من أول سطر كود ويصل إلى محرك ألعاب ونواة نظام تشغيل — بدروس تفاعلية، محرك C++ مباشر، ومشاريع حقيقية.",
      taglineAr: "منصتك لتعلّم البرمجة والذكاء الاصطناعي",
      taglineEn: "Your platform for coding & AI",
      start: "ابدأ الآن",
      about: "تعرّف على مريم",
      chips: ["مجاني إلى الأبد", "عربي أولاً", "مشاريع حقيقية", "تتبّع تقدم"],
      quoteLabel: "مريم تقول:",
      quote: "البرمجة رحلة، مش سباق. خطوة كل يوم تكفي.",
      sideLabel: "حالة المنصة",
      sideValue: "كل المسارات متاحة الآن",
      sideNote: "ابدأ من المستوى الأول، وتقدّم بالسرعة اللي تناسبك.",
    },
    stats: {
      lessons: "درس تفاعلي",
      courses: "كورس متكامل",
      projects: "مشروع حقيقي",
      levels: "مستويات",
    },
    ticker: [
      "C++",
      "LINUX",
      "ARDUINO",
      "CS50X",
      "ELZERO",
      "FREECODECAMP",
      "BIG DATA",
      "YOCTO",
      "GIT",
      "OSSU",
      "GAME ENGINES",
      "ISLAMIC STUDIES",
    ],
    tracks: {
      eyebrow: "المسارات",
      title: "أربعة مستويات. مسار واحد واضح.",
      lead: "من الأساسيات إلى هندسة الأنظمة: كل مستوى يبني على اللي قبله، وكل كورس ينتهي بمشروع حقيقي.",
      courses: "كورسات",
      lessons: "درساً",
    },
    courses: {
      eyebrow: "فهرس الكورسات",
      title: "كل كورس، في مكانه.",
      lead: (count: string) =>
        `${count} كورساً مرتبة حسب المستوى — من أول متغير إلى المترجمات والأنظمة الموزعة.`,
      lessons: "درساً",
      action: "المنهج الكامل",
      cardTitle: "شوف المنهج كامل",
      cardNote: "كل المستويات والمصادر في صفحة واحدة.",
    },
    features: {
      eyebrow: "ليش ETM",
      title: "منصة كاملة، مش فيديوهات فقط.",
      lead: "كل ما تحتاجه للتعلم في مكان واحد: دروس، أمثلة، محرك، مشاريع، وتتبع تقدم.",
    },
    religious: {
      eyebrow: "علوم شرعية",
      title: "كورسات دينية",
      lead: "مسار متكامل يجمع دورتين كاملتين في أصول الدين والوعي المعاصر — بمحاضراتهما ومددهما وملفاتهما، وبنفس تجربة التعلم والتتبع في ETM.",
      cta: "كل الكورسات الدينية",
      course: "دورة",
      lessons: "محاضرة",
      note: (lessons: string, pdfs: string) =>
        `المنهجان كاملان الآن: ${lessons} محاضرة و${pdfs} ملفات PDF ومصادر رسمية.`,
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كل ما تحتاج معرفته",
      lead: "إجابات سريعة عن أكثر الأسئلة اللي بتتكرر قبل ما تبدأ.",
    },
    credits: {
      eyebrow: "المصادر",
      title: "الفضل لأصحاب المحتوى الأصلي",
      lead: "ETM يعيد كتابة الملخصات والتمارين بالعربية، ويعرض الفيديوهات من قنواتها الرسمية على YouTube فقط. كل الشكر لهؤلاء المعلمين.",
      attribution: "إسناد مطلوب — freeCodeCamp",
      sourcesCta: "كل المصادر",
      footer:
        "نعرض الفيديوهات من القنوات الرسمية فقط. إذا كنت صاحب محتوى وتريد تعديل الإسناد،",
      contact: "تواصل معنا",
    },
    cta: {
      eyebrow: "ابدأ",
      title: "جاهز تكتب أول سطر؟",
      lead: "ساعة من الآن يمكنك أن تكتب أول سطر كود لك. بعد ذلك، السماء هي الحد.",
      primary: "ابدأ الدرس الأول — مجاناً",
      secondary: "جرّب المحرك",
      note: "مجاني إلى الأبد · عربي أولاً · بدون إعلانات",
    },
  },
  en: {
    hero: {
      status: "Free Arabic-first platform",
      curriculum: "OSSU curriculum · 4 levels",
      stats: (lessons: string, courses: string) => `${lessons} lessons · ${courses} courses`,
      eyebrow: "ETM / LEARN PROGRAMMING FROM ZERO",
      titleA: "Learn programming from zero.",
      titleB: "Build real systems.",
      lead: "A complete Arabic-first curriculum that starts at your first line of code and ends at a game engine and an OS kernel — with interactive lessons, a live C++ playground, and real projects.",
      taglineAr: "منصتك لتعلّم البرمجة والذكاء الاصطناعي",
      taglineEn: "Your platform for coding & AI",
      start: "Start Now",
      about: "Meet Maryam",
      chips: ["Free forever", "Arabic-first", "Real projects", "Progress tracking"],
      quoteLabel: "Maryam says:",
      quote: "Programming is a journey, not a race. One step a day is enough.",
      sideLabel: "Platform status",
      sideValue: "All tracks are live",
      sideNote: "Start at level one and move at the pace that suits you.",
    },
    stats: {
      lessons: "Interactive lessons",
      courses: "Complete courses",
      projects: "Real projects",
      levels: "Levels",
    },
    ticker: [
      "C++",
      "LINUX",
      "ARDUINO",
      "CS50X",
      "ELZERO",
      "FREECODECAMP",
      "BIG DATA",
      "YOCTO",
      "GIT",
      "OSSU",
      "GAME ENGINES",
      "ISLAMIC STUDIES",
    ],
    tracks: {
      eyebrow: "Tracks",
      title: "Four levels. One clear path.",
      lead: "From foundations to systems engineering: every level builds on the last, and every course ends with a real project.",
      courses: "courses",
      lessons: "lessons",
    },
    courses: {
      eyebrow: "Course index",
      title: "Every course, in its place.",
      lead: (count: string) =>
        `${count} courses ordered by level — from your first variable to compilers and distributed systems.`,
      lessons: "lessons",
      action: "Full curriculum",
      cardTitle: "See the full curriculum",
      cardNote: "Every level and source on one page.",
    },
    features: {
      eyebrow: "Why ETM",
      title: "A complete platform, not just videos.",
      lead: "Everything you need to learn in one place: lessons, examples, a playground, projects, and progress tracking.",
    },
    religious: {
      eyebrow: "Islamic studies",
      title: "Religious courses",
      lead: "A complete track with two full courses in faith foundations and contemporary awareness — lectures, durations and files included, with the same learning and progress experience as ETM.",
      cta: "All religious courses",
      course: "Course",
      lessons: "lectures",
      note: (lessons: string, pdfs: string) =>
        `Both curricula are complete: ${lessons} lectures and ${pdfs} PDF files with official sources.`,
    },
    faq: {
      eyebrow: "FAQ",
      title: "Everything you need to know",
      lead: "Quick answers to the questions learners ask before they start.",
    },
    credits: {
      eyebrow: "Credits",
      title: "Credit to the original creators",
      lead: "ETM rewrites the summaries and practice in Arabic, and embeds videos only from their official YouTube channels. All thanks to these teachers.",
      attribution: "Required attribution — freeCodeCamp",
      sourcesCta: "All sources",
      footer:
        "We only embed videos from official channels. If you own content and want the attribution changed,",
      contact: "contact us",
    },
    cta: {
      eyebrow: "Start",
      title: "Ready to write your first line?",
      lead: "One hour from now you could write your first line of code. From there, the sky is the limit.",
      primary: "Start the first lesson — free",
      secondary: "Try the playground",
      note: "Free forever · Arabic-first · No ads",
    },
  },
} as const;

const BTN_PRIMARY =
  "inline-flex min-h-[44px] items-center justify-center gap-2 border border-white bg-white px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-950 transition-colors hover:bg-cyan-300 sm:text-[11px]";
const BTN_SECONDARY =
  "inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-transparent px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5 sm:text-[11px]";

export default function LandingPage({ params }: Props) {
  const locale = localeFromParams(params);
  const isAr = locale === "ar";
  const c = COPY[locale];
  const lessonCount = totalLessons();
  const courseCount = totalCourses();
  const allCourses = stages.flatMap((stage) =>
    stage.courses.map((course) => ({ stage, course }))
  );

  const religiousLessonTotal = religiousCourses.reduce(
    (total, course) => total + religiousLessonCount(course),
    0
  );
  const religiousPdfTotal = religiousCourses.reduce(
    (total, course) =>
      total +
      religiousResourcesOfCourse(course).filter((resource) => resource.kind === "pdf").length,
    0
  );

  return (
    <div className="bg-ink-950 text-white">
      {/* ============ HERO ============ */}
      <section role="banner" className="relative overflow-hidden border-b border-white/15">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-emerald-400" aria-hidden />
              {c.hero.status}
            </span>
            <span className="hidden sm:inline">{c.hero.curriculum}</span>
            <span dir="ltr">{c.hero.stats(formatNumber(lessonCount), formatNumber(courseCount))}</span>
          </div>

          <div data-testid="hero-wordmark" className="landing-wordmark py-6 sm:py-10">
            <SiteLogo className="w-full" eager />
          </div>

          <div className="grid gap-8 border-t border-white/15 py-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.5fr)] lg:gap-12 lg:py-12">
            <div>
              <p
                data-testid="hero-accent"
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-400"
              >
                {c.hero.eyebrow}
              </p>
              <h1 className="landing-display mt-4 text-4xl text-white sm:text-6xl lg:text-7xl">
                <span className="sr-only">ETM — </span>
                {c.hero.titleA}
                <br />
                <span className="text-slate-400">{c.hero.titleB}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {c.hero.lead}
              </p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                <span>{c.hero.taglineAr}</span>
                <span className="text-slate-600" aria-hidden>
                  /
                </span>
                <span dir="ltr">{c.hero.taglineEn}</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={localePath(locale, "/curriculum")} className={BTN_PRIMARY}>
                  {c.hero.start}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={localePath(locale, "/about")} className={BTN_SECONDARY}>
                  {c.hero.about}
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {c.hero.chips.map((chip) => (
                  <li
                    key={chip}
                    className="border border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="flex flex-col gap-4 border-t border-white/15 pt-6 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
              <div className="border border-white/15 p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-testid="hero-quote-avatar"
                    src={MASCOT_ASSETS.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 border border-white/15 bg-white/[0.04] p-1"
                  />
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-400">
                    {c.hero.quoteLabel}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">“{c.hero.quote}”</p>
              </div>

              <div className="border border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  <span>{c.hero.sideLabel}</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <span className="h-1.5 w-1.5 bg-emerald-300" aria-hidden />
                    LIVE
                  </span>
                </div>
                <div className="px-4 py-4">
                  <p className="text-sm font-bold text-white">{c.hero.sideValue}</p>
                  <p className="mt-2 text-xs leading-6 text-slate-400">{c.hero.sideNote}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section
        aria-label={isAr ? "أرقام المنصة" : "Platform numbers"}
        className="border-b border-white/15"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-px bg-white/15 md:grid-cols-4">
          {[
            { value: lessonCount, label: c.stats.lessons },
            { value: courseCount, label: c.stats.courses },
            { value: projects.length, label: c.stats.projects },
            { value: stages.length, label: c.stats.levels },
          ].map((stat) => (
            <div key={stat.label} className="bg-ink-950 px-4 py-6 sm:px-6">
              <div className="landing-display text-3xl text-white sm:text-4xl" dir="ltr">
                {formatNumber(stat.value)}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ TICKER ============ */}
      <div
        aria-hidden
        dir="ltr"
        className="overflow-hidden border-b border-white/15 bg-white/[0.02] py-3"
      >
        <div className="landing-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {c.ticker.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-6 px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400"
                >
                  {item}
                  <span className="text-cyan-400">+</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ TRACKS ============ */}
      <section aria-labelledby="tracks-title" className="border-b border-white/15">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <SectionHeading
            index="01"
            label={c.tracks.eyebrow}
            title={c.tracks.title}
            lead={c.tracks.lead}
            id="tracks-title"
          />
          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => {
              const stageLessons = stage.courses.reduce(
                (total, course) => total + course.lessons.length,
                0
              );
              return (
                <Link
                  key={stage.id}
                  href={localePath(locale, `/learn/${stage.id}`)}
                  data-testid="track-card"
                  className="group flex min-h-[320px] flex-col bg-ink-950 p-5 transition-colors hover:bg-white/[0.04] sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-400">
                      LEVEL {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </div>
                  <div className="mt-10">
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400"
                      dir="ltr"
                    >
                      {stage.nameEn}
                    </p>
                    <h3 className="mt-2 text-2xl font-black text-white">{stage.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{stage.tagline}</p>
                  </div>
                  <div className="mt-auto pt-8">
                    <div className={`h-1 w-12 bg-gradient-to-r ${stage.color}`} />
                    <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      <span>
                        {formatNumber(stage.courses.length)} {c.tracks.courses}
                      </span>
                      <span>
                        {formatNumber(stageLessons)} {c.tracks.lessons}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ COURSE INDEX ============ */}
      <section aria-labelledby="courses-title" className="border-b border-white/15">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <SectionHeading
            index="02"
            label={c.courses.eyebrow}
            title={c.courses.title}
            lead={c.courses.lead(formatNumber(courseCount))}
            id="courses-title"
            action={
              <Link href={localePath(locale, "/curriculum")} className={BTN_SECONDARY}>
                {c.courses.action}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {allCourses.map(({ stage, course }, index) => (
              <Link
                key={course.id}
                href={localePath(locale, `/learn/${stage.id}/${course.id}`)}
                data-testid="course-card"
                className="group flex min-h-[190px] flex-col bg-ink-950 p-5 transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-cyan-400">L{stage.level}</span>
                </div>
                <h3 className="mt-6 line-clamp-3 text-lg font-black leading-7 text-white group-hover:text-cyan-200">
                  {isAr ? course.title : course.titleEn}
                </h3>
                <div className="mt-auto flex items-center justify-between pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  <span>
                    {formatNumber(course.lessons.length)} {c.courses.lessons}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </div>
              </Link>
            ))}
            <Link
              href={localePath(locale, "/curriculum")}
              className="group flex min-h-[190px] flex-col justify-between bg-cyan-400 p-5 text-ink-950 transition-colors hover:bg-cyan-300"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                <span>{String(allCourses.length + 1).padStart(2, "0")}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-70">
                  {c.courses.action}
                </p>
                <p className="mt-1 text-xl font-black">{c.courses.cardTitle}</p>
                <p className="mt-1 text-xs leading-5 opacity-80">{c.courses.cardNote}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section
        aria-labelledby="features-title"
        className="border-b border-white/15 bg-white/[0.02]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <SectionHeading
            index="03"
            label={c.features.eyebrow}
            title={c.features.title}
            lead={c.features.lead}
            id="features-title"
          />
          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              const copy = FEATURES_COPY[locale][feature.key];
              return (
                <div key={feature.key} className="bg-ink-950 p-6">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-cyan-400">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-black text-white">{copy.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{copy.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ RELIGIOUS COURSES ============ */}
      <section
        aria-labelledby="religious-courses-title"
        className="border-b border-white/15"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <SectionHeading
            index="04"
            label={c.religious.eyebrow}
            title={c.religious.title}
            lead={c.religious.lead}
            id="religious-courses-title"
            accent="amber"
            action={
              <Link href={localePath(locale, "/islamic-studies")} className={BTN_SECONDARY}>
                {c.religious.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />

          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
            {religiousCourses.map((course) => {
              const category = findReligiousCategory(course.category);
              const pdfCount = religiousResourcesOfCourse(course).filter(
                (resource) => resource.kind === "pdf"
              ).length;
              return (
                <Link
                  key={course.id}
                  href={localePath(locale, `/islamic-studies/course/${course.id}`)}
                  className="group grid gap-5 bg-ink-950 p-5 transition-colors hover:bg-white/[0.04] sm:grid-cols-[180px_minmax(0,1fr)] sm:p-6"
                >
                  <div className="relative aspect-[16/9] overflow-hidden border border-white/15 bg-ink-900 sm:aspect-auto sm:h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={course.cover}
                      alt={isAr ? course.coverAlt : course.coverAltEn}
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em]">
                      <span className="text-amber-300">
                        {c.religious.course} {formatNumber(course.number)}
                      </span>
                      {category ? (
                        <span className="text-slate-400">
                          / {isAr ? category.label : category.labelEn}
                        </span>
                      ) : null}
                    </div>
                    <h3
                      className="mt-3 text-xl font-black leading-8 text-white group-hover:text-amber-200"
                      dir="auto"
                    >
                      {isAr ? course.title : course.titleEn}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {isAr ? course.instructor : course.instructorEn}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden />
                        {formatNumber(religiousLessonCount(course))} {c.religious.lessons}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5" aria-hidden />
                        {formatNumber(pdfCount)} PDF
                      </span>
                      <ArrowUpRight className="ms-auto h-4 w-4 text-slate-500" aria-hidden />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
            {c.religious.note(
              formatNumber(religiousLessonTotal),
              formatNumber(religiousPdfTotal)
            )}
          </p>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section aria-labelledby="faq-title" className="border-b border-white/15 bg-white/[0.02]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-400">
                <span>05</span>
                <span className="mx-2 text-slate-500" aria-hidden>
                  /
                </span>
                {c.faq.eyebrow}
              </p>
              <h2
                id="faq-title"
                className="landing-display mt-4 text-4xl text-white sm:text-5xl lg:text-6xl"
              >
                {c.faq.title}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">{c.faq.lead}</p>
            </div>
            <div className="border-t border-white/15">
              {FAQS[locale].map((item, index) => (
                <details key={item.q} className="group border-b border-white/15 py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex gap-4">
                      <span className="font-mono text-[10px] text-cyan-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-bold leading-7 text-white">{item.q}</span>
                    </span>
                    <span
                      className="faq-plus mt-1 font-mono text-xl leading-none text-slate-400 transition-transform duration-200"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 ps-8 text-sm leading-7 text-slate-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CREDITS ============ */}
      <section aria-labelledby="credits-title" className="border-b border-white/15">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <SectionHeading
            index="06"
            label={c.credits.eyebrow}
            title={c.credits.title}
            lead={c.credits.lead}
            id="credits-title"
          />
          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {CREDITS.map((credit, index) => (
              <a
                key={credit.name}
                href={credit.url}
                target="_blank"
                rel="noreferrer"
                data-testid="credit-card"
                className="group flex min-h-[120px] flex-col bg-ink-950 p-5 transition-colors hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-colors group-hover:text-cyan-300"
                    aria-hidden
                  />
                </div>
                <p
                  className="mt-4 font-bold text-white group-hover:text-cyan-200"
                  dir="auto"
                >
                  {credit.name}
                </p>
                <p className="mt-1 text-xs leading-6 text-slate-400">
                  {isAr ? credit.ar : credit.en}
                </p>
              </a>
            ))}
            <Link
              href={localePath(locale, "/sources")}
              className="group flex min-h-[120px] flex-col justify-between bg-ink-950 p-5 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                <span>{String(CREDITS.length + 1).padStart(2, "0")}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
              <p className="mt-4 font-bold text-white group-hover:text-cyan-200">
                {c.credits.sourcesCta}
              </p>
            </Link>
          </div>

          <div className="mt-6 border border-cyan-400/30 bg-cyan-400/[0.04] p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-300">
              {c.credits.attribution}
            </p>
            <p dir="ltr" className="mt-2 text-left text-sm leading-7 text-white">
              {FREECODECAMP_CREDIT}
            </p>
          </div>

          <p className="mt-4 text-xs leading-6 text-slate-400">
            {c.credits.footer}{" "}
            <Link
              href={localePath(locale, "/sources")}
              className="font-bold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
            >
              {c.credits.contact}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section aria-labelledby="cta-title" className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
          <div className="relative overflow-hidden border border-white/15 p-6 sm:p-10 lg:p-14">
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-10 end-0 select-none font-display text-[22vw] font-black leading-none text-white/[0.03]"
            >
              ETM
            </span>
            <div className="relative max-w-4xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-400">
                <span>07</span>
                <span className="mx-2 text-slate-500" aria-hidden>
                  /
                </span>
                {c.cta.eyebrow}
              </p>
              <h2
                id="cta-title"
                className="landing-display mt-4 text-4xl text-white sm:text-6xl lg:text-7xl"
              >
                {c.cta.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {c.cta.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={localePath(locale, "/curriculum")} className={BTN_PRIMARY}>
                  <GraduationCap className="h-4 w-4" aria-hidden />
                  {c.cta.primary}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={localePath(locale, "/playground")} className={BTN_SECONDARY}>
                  <Play className="h-4 w-4" aria-hidden />
                  {c.cta.secondary}
                </Link>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                {c.cta.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
