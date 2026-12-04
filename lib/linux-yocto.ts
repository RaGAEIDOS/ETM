/**
 * TechLeef's Embedded Linux & Yocto Golden Course — 33 public playlist videos.
 *
 * The playlist id is unusually short (PLb5CM1Zkh7Z0); it was resolved through
 * the Invidious API mirror, not the YouTube Data API (no key was available).
 * Every video stays on YouTube; nothing is downloaded or transcribed. All
 * summaries, terms and practice items are original ETM writing inferred from
 * the public titles and are therefore reviewed:false. Yocto needs a real build
 * environment, so this course deliberately has no Terminal Lab challenges.
 */

import type { LinuxVideo } from "./linux-videos";

export const YOCTO_PLAYLIST_ID = "PLb5CM1Zkh7Z0";
export const YOCTO_CHANNEL = "https://www.youtube.com/@techleef-tn";
export const YOCTO_CHANNEL_ID = "UC6ATh8AUKvduPDFNE9Qib9Q";
export const YOCTO_CREDIT =
  "Content by TechLeef on YouTube. This platform is not affiliated with TechLeef.";
export const YOCTO_COURSE_ID = "linux-yocto-advanced";

export const YOCTO_COURSE = {
  id: YOCTO_COURSE_ID,
  title: "Embedded Linux & Yocto Golden Course (بالعربية الفصحى)",
  titleEn: "Embedded Linux & Yocto Golden Course",
  description:
    "دورة متقدمة لبناء أنظمة لينكس المدمجة وتوزيعات Yocto، من أساسيات Unix وGNU ومراحل الترجمة وأدوات البناء إلى النواة والوحدات وواجهات الأجهزة. المستوى متقدم ويحتاج بيئة بناء حقيقية، لذلك لا يوجد معمل طرفية محاكى ضمن الدورة.",
  playlistId: YOCTO_PLAYLIST_ID,
  playlistUrl: `https://www.youtube.com/playlist?list=${YOCTO_PLAYLIST_ID}`,
  courseUrl: `https://www.youtube.com/playlist?list=${YOCTO_PLAYLIST_ID}`,
  color: "from-violet-400 to-indigo-500",
  icon: "terminal" as const,
};

const SECTION_TITLES: Record<string, string> = {
  start: "البداية والتثبيت",
  filesystem: "نظام الملفات",
  commands: "الأوامر والطرفية",
  permissions: "الصلاحيات",
  packages: "الحزم",
  users: "المستخدمون والمجموعات",
  bash: "سكربتات باش",
  servers: "الخوادم",
};

type Row = [n: number, videoId: string, title: string, seconds: number, section: string, topicAr: string];

/** Real playlist metadata from out/bigdata-linux/metadata.json (yocto). */
const ROWS: Row[] = [
  [1, "t-7G-QPp3r4", "Embedded Linux & Yocto | S1 - Unix, POSIX, GNU, Glibc, GCC, GPL, ..", 8100, "start", "مفاهيم يونكس وPOSIX وGNU وأدوات الترجمة"],
  [2, "Yi7yNHoDRek", "Embedded Linux & Yocto | S2 - Linux Architecture in details", 7813, "start", "بنية لينكس ومكوناتها الأساسية"],
  [3, "zbPJjYCOikA", "Embedded Linux & Yocto | S3 - Shell - Part 1", 7274, "commands", "أساسيات الصدفة"],
  [4, "RG3ypafrQIw", "Embedded Linux & Yocto | S4 - Shell - Part 2", 7346, "commands", "أوامر الصدفة المتقدمة"],
  [5, "nkRfHI1v2d4", "Embedded Linux & Yocto | S5 - Shell - Part 3", 7291, "commands", "تقنيات الصدفة الإضافية"],
  [6, "OWdPRMz59q4", "Embedded Linux & Yocto | S6 - Shell - Part 4", 7172, "commands", "تكامل أوامر الصدفة"],
  [7, "noAysCQWB-U", "Embedded Linux & Yocto | S7 - Shell - Part 5 (Debian Packages)", 7114, "packages", "حزم دبيان في الصدفة"],
  [8, "_QEY54V5wNs", "Embedded Linux & Yocto | S8 - Compilation Process - Part 1", 7360, "start", "مرحلة الترجمة الأولى"],
  [9, "xxGoyvu9XAI", "Embedded Linux & Yocto | S9 - Compilation Process - Part 2", 7100, "start", "مرحلة الترجمة الثانية"],
  [10, "ZkXpJNv3Dbg", "Embedded Linux & Yocto | S10 - Compilation Process - Part 3", 7975, "start", "مرحلة الترجمة الثالثة"],
  [11, "a255fGXxlXs", "Embedded Linux & Yocto | S11 - Compilation Process - Part 4", 6612, "start", "مرحلة الترجمة الرابعة"],
  [12, "tycijkuITvY", "Embedded Linux & Yocto | S12 - Toolchains", 7077, "start", "سلاسل الأدوات"],
  [13, "Tv7NTtSSAfM", "Embedded Linux & Yocto | S13 - Make", 7286, "start", "أداة Make"],
  [14, "MpkbGMuClRk", "Embedded Linux & Yocto | S14 - Cmake", 7163, "start", "أداة Cmake"],
  [15, "a4MSg8M6bX4", "Embedded Linux & Yocto | S15 - pkgconf", 6564, "packages", "أداة pkgconf"],
  [16, "ipvwfUGlJOg", "Embedded Linux & Yocto | S16 - crosstool-ng", 6986, "start", "أداة crosstool-ng"],
  [17, "YT7_mYew-GQ", "Embedded Linux & Yocto | S17 - Kernel - Part 1", 6037, "start", "النواة الجزء الأول"],
  [18, "gyckS2khV4U", "Embedded Linux & Yocto | S18 - Kernel - Part 2", 3909, "start", "النواة الجزء الثاني"],
  [19, "XD1ermDhWhc", "Embedded Linux & Yocto | S19 - Kbuild System - Part 1", 7497, "start", "نظام Kbuild الجزء الأول"],
  [20, "OKW-C1aqs5o", "Embedded Linux & Yocto | S20 - Kbuild System - Part 2", 6475, "start", "نظام Kbuild الجزء الثاني"],
  [21, "f5w5gWSygFU", "Embedded Linux & Yocto | S21 - Kernel Modules - Part 1", 7391, "start", "وحدات النواة الجزء الأول"],
  [22, "bwAyBHUfPnQ", "Embedded Linux & Yocto | S22 - Raspberry Pi Setup", 7094, "start", "تهيئة راسبيري باي"],
  [23, "SubaolNsX3s", "Embedded Linux & Yocto | S23 - I2C - Part 1", 6853, "servers", "ناقل I2C الجزء الأول"],
  [24, "6esPV_WfDcA", "Embedded Linux & Yocto | S24 - I2C - Part 2 (I2C Subsystem)", 6810, "servers", "نظام I2C الفرعي"],
  [25, "VqWLwVksTxg", "Embedded Linux & Yocto | S25 - I2C - Part 3", 7016, "servers", "ناقل I2C الجزء الثالث"],
  [26, "8-oZ3I8nC-Y", "Embedded Linux & Yocto | S26 - I2C - Part 4", 7181, "servers", "ناقل I2C الجزء الرابع"],
  [27, "zs1RwQysDI4", "Embedded Linux & Yocto | S27 - I2C - Part 5", 4516, "servers", "ناقل I2C الجزء الخامس"],
  [28, "iWkIdwKBwvo", "Embedded Linux & Yocto | S28 - I2C - Part 6", 5420, "servers", "ناقل I2C الجزء السادس"],
  [29, "SmyOwZ7lKpI", "Embedded Linux & Yocto | S29 - SPI - Part 1.1", 1140, "servers", "ناقل SPI الجزء الأول"],
  [30, "k3RhxTAj3yo", "Embedded Linux & Yocto | S29 - SPI - Part 1.2", 5016, "servers", "ناقل SPI الجزء الثاني"],
  [31, "pA1D94lqfdM", "Embedded Linux & Yocto | S30 - SPI - Part 2", 5619, "servers", "ناقل SPI الجزء الثالث"],
  [32, "m9QqEHG1k6s", "Embedded Linux & Yocto | S31 - SPI - Part 3", 6945, "servers", "ناقل SPI الجزء الرابع"],
  [33, "oIRDiOt4hf0", "Embedded Linux & Yocto | S32 - SPI - Part 4", 6809, "servers", "ناقل SPI الجزء الخامس"],
];

function iso(seconds: number): string {
  const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s ? `${s}S` : ""}`;
}

function genericVideo([n, videoId, title, seconds, section, topicAr]: Row): LinuxVideo {
  const sectionTitle = SECTION_TITLES[section] ?? "أساسيات لينكس";
  return {
    id: `yocto-${String(n).padStart(2, "0")}`,
    number: n,
    section,
    courseId: YOCTO_COURSE_ID,
    youtubeId: videoId,
    youtube: `https://www.youtube.com/watch?v=${videoId}&list=${YOCTO_PLAYLIST_ID}`,
    title: `حلقة ${n}: ${topicAr}`,
    duration: iso(seconds),
    summary: `هذه الحلقة من دورة Yocto تتناول ${topicAr} ضمن مسار لينكس المدمج. الملخص مستنتج من عنوان الحلقة فقط، ولم يُراجع مقابل الفيديو، لذا راجعه أثناء المشاهدة.`,
    terms: [{ en: title.replace(/^Embedded Linux & Yocto \|\s*S\d+\s*-\s*/, "").slice(0, 42), ar: `${topicAr}: موضوع هذه الحلقة.`, example: "Linux, Yocto" }],
    practice: [
      {
        type: "mcq",
        prompt: "ما الموضوع الأساسي لهذه الحلقة؟",
        options: [topicAr, "إدارة المستخدمين", "شبكات الكمبيوتر", "تصميم واجهات الويب"],
        answer: 0,
        explanation: "العنوان المعلن للحلقة يشير إلى هذا الموضوع.",
      },
      {
        type: "mcq",
        prompt: "أي قسم من الدورة تندرج تحته هذه الحلقة؟",
        options: [sectionTitle, "الرياضيات", "اللغة الإنجليزية", "تاريخ العلوم"],
        answer: 0,
        explanation: `الحلقة مصنّفة ضمن قسم ${sectionTitle} في مسار الدورة.`,
      },
    ],
    reviewed: false,
  };
}

const PILOT: LinuxVideo[] = [
  {
    ...genericVideo(ROWS[0]),
    title: "مقدمة في يونكس وGNU وYocto",
    summary:
      "تفتح الحلقة الأولى الدورة بتبسيط الفروق بين يونكس و POSIX و GNU و Glibc، ثم تربط هذه الأساسيات ببيئة البناء التي يستخدمها Yocto. كما تضع تعريفا أوليا لدور GCC والتراخيص مثل GPL في سلسلة الأدوات. هذا الملخص مستنتج من عنوان الحلقة ولم يُراجع مقابل الفيديو.",
    terms: [
      { en: "POSIX", ar: "معيار يحدد واجهة متوافقة بين أنظمة يونكس.", example: "POSIX shell" },
      { en: "GNU", ar: "مشروع يوفر أدوات نظام حرة مثل Bash و GCC.", example: "GNU tools" },
      { en: "Glibc", ar: "مكتبة C التي يستخدمها لينكس للوصول إلى خدمات النظام.", example: "glibc" },
      { en: "Toolchain", ar: "مجموعة أدوات تترجم الشيفرة وتنتج ملفات قابلة للتنفيذ.", example: "GCC, binutils" },
    ],
    practice: [
      { type: "mcq", prompt: "ما الذي يعرفه معيار POSIX؟", options: ["واجهة متوافقة لأنظمة يونكس", "شكل ملفات الصور", "لغة تصميم واجهات فقط", "قواعد ترخيص الأفلام"], answer: 0, explanation: "POSIX يحدد واجهات البرمجة والأوامر المتوافقة." },
      { type: "mcq", prompt: "أي مما يلي مكتبة C لنظام لينكس؟", options: ["Glibc", "GNU Make", "Yocto", "GPL"], answer: 0, explanation: "Glibc هي مكتبة C الأساسية في لينكس." },
      { type: "mcq", prompt: "ماذا تنتج سلسلة الأدوات؟", options: ["ملفات قابلة للتنفيذ", "صورا فنية", "مقالات فقط", "ملفات صوت"], answer: 0, explanation: "سلسلة الأدوات تترجم وتربط الشيفرة لإنتاج تنفيذيات." },
    ],
  },
  {
    ...genericVideo(ROWS[1]),
    title: "بنية لينكس بالتفصيل",
    summary:
      "يركز هذا الفصل على طبقات نظام لينكس وكيف تتواصل النواة مع مساحة المستخدم والأجهزة. يربط العنوان بين المكونات النظرية والصورة العملية التي يحتاجها مطور الأنظمة المدمجة. الملخص من العنوان فقط ولم تُراجع تفاصيله داخل الفيديو.",
    terms: [
      { en: "Kernel space", ar: "مساحة النواة حيث تعمل الخدمات الأساسية للنظام.", example: "kernel space" },
      { en: "User space", ar: "مساحة التطبيقات التي تعمل خارج النواة.", example: "user space" },
      { en: "System call", ar: "واجهة يطلب عبرها التطبيق خدمة من النواة.", example: "open(), read()" },
    ],
    practice: [
      { type: "mcq", prompt: "أين تعمل خدمات النواة الأساسية؟", options: ["مساحة النواة", "متصفح الويب", "مساحة التطبيق فقط", "ملف الإعدادات"], answer: 0, explanation: "خدمات النواة تعمل في kernel space." },
      { type: "mcq", prompt: "كيف يطلب التطبيق خدمة من النواة؟", options: ["استدعاء نظام", "رسالة بريدية", "رسم بياني", "تحميل صفحة ويب"], answer: 0, explanation: "استدعاء النظام هو الواجهة الرسمية لطلب خدمة النواة." },
      { type: "mcq", prompt: "ما الفرق بين مساحة المستخدم ومساحة النواة؟", options: ["الأولى للتطبيقات والثانية للنواة", "لا فرق بينهما", "الأولى للعتاد والثانية للشبكة", "الأولى للم ترجم والثانية للمستخدم"], answer: 0, explanation: "الفصل بين المساحتين يحمي النظام وي organise الوصول." },
    ],
  },
  {
    ...genericVideo(ROWS[2]),
    title: "الصدفة الجزء الأول",
    summary:
      "يبدأ هذا الفصل في تعلّم الصدفة كواجهة للتحكم في النظام المدمج أثناء التطوير. يقدم العنوان فكرة التعامل مع الأوامر وتشغيلها في بيئة لينكس قبل الانتقال إلى الأجزاء التالية. الملخص مستنتج من العنوان ولم يُتحقق منه مقابل الفيديو.",
    terms: [
      { en: "Shell", ar: "مفسّر أوامر يقرأ ما يكتبه المستخدم وينفذه.", example: "bash" },
      { en: "Prompt", ar: "المؤشر الذي يدل على جاهزية الصدفة لاستقبال أمر.", example: "$ " },
      { en: "Command", ar: "كلمة أو برنامج يطلب من النظام تنفيذ مهمة.", example: "ls -l" },
    ],
    practice: [
      { type: "mcq", prompt: "ما وظيفة الصدفة؟", options: ["تفسير أوامر المستخدم وتنفيذها", "رسم الشعارات", "تخزين الصور فقط", "كتابة الروايات"], answer: 0, explanation: "الصدفة مفسر أوامر." },
      { type: "mcq", prompt: "ماذا يسمى مؤشر جاهزية الصدفة؟", options: ["Prompt", "Kernel", "Package", "Driver"], answer: 0, explanation: "يُسمى مؤشر الأوامر prompt." },
      { type: "mcq", prompt: "أي مما يلي أمر صدفة؟", options: ["ls -l", "https://site", "3.14", "أحمر"], answer: 0, explanation: "ls -l أمر لعرض ملفات المجلد." },
    ],
  },
  {
    ...genericVideo(ROWS[3]),
    title: "أوامر الصدفة المتقدمة",
    summary:
      "يوسّع هذا الفصل التعامل مع الصدفة إلى أوامر وخيارات أكثر تقدما في بيئة العمل. يربط العنوان بين معرفة الأوامر الأساسية وبناء سيناريوهات عملية أثناء إعداد نظام مدمج. الملخص من العنوان فقط ولم تُراجع تفاصيل الحلقة.",
    terms: [
      { en: "Option", ar: "خيار يعدل سلوك الأمر like -l أو -a.", example: "ls -a" },
      { en: "Pipe", ar: "أداة تمرير مخرج أمر إلى أمر آخر.", example: "cat file | grep text" },
      { en: "Redirection", ar: "توجيه مخرج الأمر إلى ملف بدل الشاشة.", example: "echo hi > file" },
    ],
    practice: [
      { type: "mcq", prompt: "ماذا يفعل الخيار -a مع ls؟", options: ["يعرض الملفات المخفية", "يحذف الملفات", "يغيّر المجلد", "يطبع التاريخ"], answer: 0, explanation: "الخيار -a يعرض العناصر المخفية." },
      { type: "mcq", prompt: "ما وظيفة الأنبوب pipe؟", options: ["تمرير مخرج أمر إلى آخر", "حذف ملف", "تغيير الصلاحيات", "إنشاء مستخدم"], answer: 0, explanation: "الأنبوب يربط مخرج أمر بمدخل غيره." },
      { type: "mcq", prompt: "أي رمز يوجه الإخراج إلى ملف؟", options: [">", "&", "?", "#"], answer: 0, explanation: "رمز > يعيد توجيه الإخراج القياسي." },
    ],
  },
  {
    ...genericVideo(ROWS[4]),
    title: "تقنيات الصدفة الإضافية",
    summary:
      "يختتم هذا الفصل سلسلة الصدفة بتقنيات إضافية تساعد في العمل اليومي داخل نظام لينكس المدمج. يعكس العنوان انتقالا من الأوامر المفردة إلى تركيبها في مهام عملية. الملخص مستنتج من العنوان فقط ولم يُتحقق منه مقابل الفيديو.",
    terms: [
      { en: "Glob", ar: "??? ?????? ?????? ??????? ??? ????? ?????.", example: "*.c" },
      { en: "Quoting", ar: "استخدام علامات الاقتباس للتحكم في تفسير النصوص.", example: '"a b"' },
      { en: "Exit status", ar: "رقم يدل على نجاح الأمر أو فشله.", example: "$?" },
    ],
    practice: [
      { type: "mcq", prompt: "ماذا يعني النمط *.c؟", options: ["كل ملف ينتهي بـ c", "ملف واحد فقط", "مجلد جديد", "أمر غير صالح"], answer: 0, explanation: "النجمة تطابق أي اسم قبل اللاحقة." },
      { type: "mcq", prompt: "ماذا يمثل رمز $? بعد أمر؟", options: ["حالة خروج الأمر", "عدد الملفات", "اسم المستخدم", "مساحة القرص"], answer: 0, explanation: "$? يحفظ حالة خروج آخر أمر." },
      { type: "mcq", prompt: "لماذا نستخدم علامات الاقتباس؟", options: ["لمنع تفسير المسافات والرموز", "لتسريع النظام", "لحذف الملفات", "لتغيير اللغة"], answer: 0, explanation: "الاقتباس يحمي النص من التفسير." },
    ],
  },
];

export const yoctoVideos: LinuxVideo[] = [
  ...PILOT,
  ...ROWS.slice(5).map(genericVideo),
];

export function findYoctoVideo(id: string): LinuxVideo | undefined {
  return yoctoVideos.find((v) => v.id === id);
}

export function orderedYoctoVideos(): LinuxVideo[] {
  return [...yoctoVideos].sort((a, b) => a.number - b.number);
}

export function yoctoVideosList(): LinuxVideo[] {
  return yoctoVideos;
}
