/**
 * Security Jordan's single-video Linux course, split into timed chapters.
 *
 * Chapter starts/titles and the real video duration come from the public video
 * description (snapshot: out/bigdata-linux/metadata.json). Every lesson embeds
 * the same official YouTube video with start/end parameters. All learning text
 * is original ETM writing from chapter titles only — no captions were checked.
 */

import type { LinuxVideo } from "./linux-videos";

export const SECURITY_VIDEO_ID = "JBGnzEtimmg";
export const SECURITY_CHANNEL = "https://www.youtube.com/@securityjordan6081";
export const SECURITY_CHANNEL_ID = "UCL7vsfZFdjN585oC0qSBxpg";
export const SECURITY_CREDIT =
  "Content by Security Jordan on YouTube. This platform is not affiliated with Security Jordan.";
export const SECURITY_COURSE_ID = "linux-security-beginner";
export const SECURITY_VIDEO_DURATION = 36124;

const WATCH = `https://www.youtube.com/watch?v=${SECURITY_VIDEO_ID}`;

export const SECURITY_COURSE = {
  id: SECURITY_COURSE_ID,
  title: "تعلم Linux من الصفر إلى الاحتراف في 20 ساعة | دورة Linux كاملة بالعربي",
  titleEn: "Learn Linux from Zero to Professional in 20 Hours",
  description:
    "دورة عربية شاملة تبدأ من مفاهيم Kali Linux والافتراضية، ثم تأخذك في نظام الملفات والصدفة والأوامر والصلاحيات والمستخدمين والبحث وإعادة التوجيه، مع نظرة على العمليات وجدولة المهام. الفيديو واحد مقسّم إلى فصول زمنية مستقلة.",
  playlistId: "",
  playlistUrl: WATCH,
  courseUrl: WATCH,
  color: "from-sky-400 to-emerald-500",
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

type Row = [n: number, start: number, title: string, section: string, topicAr: string, lab?: string];

/** Real chapter starts and titles from the published video description. */
const ROWS: Row[] = [
  [1, 0, "What is Kali Linux?", "start", "ما هو كالي لينكس"],
  [2, 222, "What is Virtualization?", "start", "ما هي الافتراضية"],
  [3, 373, "What is OVA?", "start", "ما هو ملف OVA"],
  [4, 450, "Download Kali Linux & VirtualBox", "start", "تنزيل كالي لينكس و VirtualBox"],
  [5, 539, "Install Kali Linux", "start", "تثبيت كالي لينكس"],
  [6, 1088, "Kali Documentation", "start", "وثائق كالي لينكس"],
  [7, 1133, "Kali Undercover", "start", "وضع كالي المخفي"],
  [8, 1268, "Kali Documentation", "start", "وثائق كالي لينكس مرة أخرى"],
  [9, 1324, "Types of Files in Linux", "filesystem", "أنواع الملفات في لينكس"],
  [10, 1860, "Linux File System", "filesystem", "نظام ملفات لينكس"],
  [11, 2802, "Shell Prompt", "commands", "مؤشر الصدفة"],
  [12, 3134, "TTY", "commands", "الطرفيات الافتراضية TTY"],
  [13, 3420, "Types of Shells", "commands", "أنواع الصدف"],
  [14, 3461, "Basic Linux Commands", "commands", "أوامر لينكس الأساسية", "commands"],
  [15, 5722, "help & man & info", "commands", "مساعدة الأوامر", "commands"],
  [16, 6355, "Users & Groups", "users", "المستخدمون والمجموعات"],
  [17, 9718, "Manage Users & Groups", "users", "إدارة المستخدمين والمجموعات"],
  [18, 12808, "Shadow File & Password Aging", "users", "ملف الظل وعمر كلمة المرور"],
  [19, 16345, "Linux File System Permissions", "permissions", "صلاحيات نظام الملفات", "permissions"],
  [20, 20013, "Special Permissions (suid, sgid, stickybit, umask)", "permissions", "الصلاحيات الخاصة"],
  [21, 22735, "Searching in Linux", "commands", "البحث في لينكس", "commands"],
  [22, 24570, "Redirection", "commands", "إعادة توجيه الإخراج", "commands"],
  [23, 25955, "VIM", "commands", "محرر VIM"],
  [24, 27655, "Compression & Archiving", "commands", "الضغط والأرشفة"],
  [25, 29895, "nodes & Links", "filesystem", "العقد والروابط"],
  [26, 31120, "Linux Process Management", "servers", "إدارة العمليات"],
  [27, 34125, "Linux Task Scheduling", "servers", "جدولة المهام"],
];

function chapterVideo(
  n: number,
  start: number,
  end: number | undefined,
  title: string,
  section: string,
  topicAr: string,
  lab: string | undefined,
  arabicTitle: string,
  rich?: {
    summary: string;
    terms: { en: string; ar: string; example?: string }[];
    practice: LinuxVideo["practice"];
  },
): LinuxVideo {
  const sectionTitle = SECTION_TITLES[section] ?? "أساسيات لينكس";
  return {
    id: `sec-${String(n).padStart(2, "0")}`,
    number: n,
    chapter: n,
    section,
    courseId: SECURITY_COURSE_ID,
    youtubeId: SECURITY_VIDEO_ID,
    youtube: `${WATCH}&t=${start}s`,
    title: arabicTitle,
    start,
    ...(end !== undefined ? { end } : {}),
    ...(lab ? { labSection: lab } : {}),
    summary:
      rich?.summary ??
      `هذا الفصل يتناول ${topicAr} ضمن دورة لينكس العربية. يعكس عنوان الفصل موضوعه فقط، ولم يُراجع الملخص مقابل الفيديو، لذا اقرأه مع المشاهدة.`,
    terms:
      rich?.terms ??
      [{ en: title.slice(0, 42), ar: `${topicAr}: موضوع هذا الفصل.`, example: "Linux" }],
    practice:
      rich?.practice ??
      [
        {
          type: "mcq",
          prompt: "ما موضوع هذا الفصل؟",
          options: [topicAr, "الرياضيات", "اللغة الإنجليزية", "تاريخ الفن"],
          answer: 0,
          explanation: "عنوان الفصل يشير إلى هذا الموضوع مباشرة.",
        },
        {
          type: "mcq",
          prompt: "أي قسم يندرج تحته هذا الفصل؟",
          options: [sectionTitle, "الموسيقى", "الرسم", "الرياضة"],
          answer: 0,
          explanation: `الفصل مصنّف ضمن ${sectionTitle} في مسار الدورة.`,
        },
      ],
    reviewed: false,
  };
}

const RICH: Record<number, { title: string; summary: string; terms: { en: string; ar: string; example?: string }[]; practice: LinuxVideo["practice"] }> = {
  1: {
    title: "ما هو كالي لينكس؟",
    summary:
      "يفتتح الفصل الدورة بالتعريف بـ Kali Linux بوصفه توزيعة مخصصة للأمن السيبراني واختبار الاختراق. يربط العنوان بين فهم لينكس العام واستخدام أدوات الأمن فوقه. الملخص مستنتج من العنوان فقط ولم تُراجع تفاصيله داخل الفيديو.",
    terms: [
      { en: "Kali Linux", ar: "توزيعة لينكس مخصصة لأعمال الأمن واختبار الاختراق.", example: "Kali Linux" },
      { en: "Penetration testing", ar: "اختبار أمان نظام بمحاكاة هجوم مصرح به.", example: "pentest" },
      { en: "Distribution", ar: "حزمة نظام تشغيل تجمع النواة والأدوات والتطبيقات.", example: "Debian, Kali" },
    ],
    practice: [
      { type: "mcq", prompt: "ما الغرض الأساسي من كالي لينكس؟", options: ["أعمال الأمن واختبار الاختراق", "تحرير الفيديو فقط", "تصميم الشعارات", "mercial transactions"], answer: 0, explanation: "كالي توزيعة موجهة للأمن السيبراني." },
      { type: "mcq", prompt: "ماذا تعني توزيعة لينكس؟", options: ["نظام يجمع النواة والأدوات والتطبيقات", "ملف صورة واحد", "موقع ويب", "لغة برمجة"], answer: 0, explanation: "التوزيعة حزمة نظام تشغيل كاملة." },
      { type: "mcq", prompt: "أي نشاط يرتبط بكالي لينكس؟", options: ["اختبار الاختراق المصرح به", "الرسم الرقمي", "كتابة الروايات", "التصوير الفوتوغرافي"], answer: 0, explanation: "اختبار الاختراق من أهم استخدامات كالي." },
    ],
  },
  2: {
    title: "ما هي الافتراضية؟",
    summary:
      "يشرح هذا الفصل فكرة تشغيل نظام داخل نظام آخر عبر الافتراضية، وهي خطوة عملية قبل تثبيت كالي لينكس. يوضح العنوان الحاجة إلى عزل بيئة الاختبار عن الجهاز المضيف. الملخص من العنوان فقط ولم يُتحقق منه مقابل الفيديو.",
    terms: [
      { en: "Virtualization", ar: "تشغيل أنظمة أو موارد افتراضية فوق عتاد حقيقي.", example: "VirtualBox" },
      { en: "Virtual machine", ar: "بيئة نظام مستقلة تعمل داخل برنامج محاكاة.", example: "VM" },
      { en: "Host", ar: "النظام أو الجهاز الذي يستضيف الآلة الافتراضية.", example: "host OS" },
    ],
    practice: [
      { type: "mcq", prompt: "ما فائدة الافتراضية في هذا الفصل؟", options: ["عزل بيئة الاختبار عن الجهاز المضيف", "زيادة سرعة الإنترنت", "تغيير لغة النظام", "حذف الملفات"], answer: 0, explanation: "الافتراضية توفر بيئة معزولة وآمنة للتجربة." },
      { type: "mcq", prompt: "ماذا يسمى النظام الذي يستضيف الآلة الافتراضية؟", options: ["Host", "Guest", "Kernel", "Shell"], answer: 0, explanation: "النظام المضيف يُسمى host." },
      { type: "mcq", prompt: "ما الآلة الافتراضية؟", options: ["نظام مستقل يعمل داخل برنامج", "ملف نصي", "مفتاح اختصار", "بطاقة شبكة فقط"], answer: 0, explanation: "الآلة الافتراضية تحاكي جهازا كاملا." },
    ],
  },
  3: {
    title: "ما هو ملف OVA؟",
    summary:
      "يتعرف الفصل على صيغة OVA كطريقة لتوزيع آلة افتراضية جاهزة يمكن استيرادها إلى برنامج مثل VirtualBox. يربط العنوان بين ملف التوزيع وسهولة تجهيز بيئة كالي لينكس. الملخص مستنتج من العنوان فقط.",
    terms: [
      { en: "OVA", ar: "صيغة أرشيف تحمل آلة افتراضية جاهزة للاستيراد.", example: "kali.ova" },
      { en: "Import", ar: "إدخال ملف أو آلة افتراضية إلى برنامج الاستضافة.", example: "Import appliance" },
      { en: "Appliance", ar: "آلة افتراضية معدة مسبقا بصيغة قابلة للنقل.", example: "virtual appliance" },
    ],
    practice: [
      { type: "mcq", prompt: "ما ملف OVA؟", options: ["أرشيف لآلة افتراضية جاهزة", "ملف صور فقط", "ملف صلاحيات", "أمر صدفة"], answer: 0, explanation: "OVA يوزع آلة افتراضية كاملة." },
      { type: "mcq", prompt: "ماذا يعني استيراد الجهاز الافتراضي؟", options: ["إدخاله إلى برنامج الاستضافة", "حذفه", "تعديل اسمه فقط", "نسخه إلى الهاتف"], answer: 0, explanation: "الاستيراد يجعل الجهاز جاهزا للتشغيل." },
      { type: "mcq", prompt: "أي برنامج يستخدم عادة مع ملف OVA؟", options: ["VirtualBox", "Microsoft Word", "Excel", "Photoshop"], answer: 0, explanation: "VirtualBox يستقبل أجهزة OVA." },
    ],
  },
  4: {
    title: "تنزيل كالي لينكس و VirtualBox",
    summary:
      "يتناول الفصل تجهيز الأدوات اللازمة قبل التثبيت: الحصول على صورة كالي لينكس وتنزيل برنامج VirtualBox. يوضح العنوان ترتيب العمليات العملية في بيئة تجريبية. الملخص مستنتج من العنوان فقط ولم تُراجع الخطوات داخل الفيديو.",
    terms: [
      { en: "Download", ar: "تنزيل ملف من مصدره الأصلي إلى الجهاز.", example: "ISO image" },
      { en: "VirtualBox", ar: "برنامج إنشاء وتشغيل الآلات الافتراضية.", example: "VirtualBox" },
      { en: "ISO image", ar: "ملف صورة يحتوي على نظام تثبيت قابل للإقلاع.", example: "kali.iso" },
    ],
    practice: [
      { type: "mcq", prompt: "ما الذي يجب تنزيله قبل تثبيت كالي داخل آلة افتراضية؟", options: ["صورة كالي و VirtualBox", "ملف نصي فقط", "صوت الموسيقى", "صفحة ويب"], answer: 0, explanation: "تحتاج صورة النظام وبرنامج الافتراضية." },
      { type: "mcq", prompt: "ما وظيفة VirtualBox؟", options: ["تشغيل الآلات الافتراضية", "تحرير النصوص", "إرسال البريد", "ضغط الصور"], answer: 0, explanation: "VirtualBox برنامج افتراضية." },
      { type: "mcq", prompt: "ما المقصود بملف ISO؟", options: ["صورة نظام قابلة للإقلاع", "لاحقة صوت", "ملف قاعدة بيانات", "مجلد فارغ"], answer: 0, explanation: "ISO صورة نظام تثبيت قابلة للإقلاع." },
    ],
  },
  5: {
    title: "تثبيت كالي لينكس",
    summary:
      "يغطي هذا الفصل خطوات تثبيت كالي لينكس داخل بيئة افتراضية بعد تجهيز الصورة والبرنامج. يربط العنوان بين مرحلة التحضير és التشغيل الفعلي للنظام. الملخص مستنتج من العنوان فقط ولم يُتحقق منه مقابل الفيديو.",
    terms: [
      { en: "Installation", ar: "إعداد النظام ونسخ ملفاته إلى موقع دائم.", example: "Install Kali" },
      { en: "Boot", ar: "إقلاع النظام وتحميله في الذاكرة.", example: "boot from ISO" },
      { en: "Disk partitioning", ar: "تقسيم القرص إلى أقسام لتنظيم النظام والبيانات.", example: "/, /home" },
    ],
    practice: [
      { type: "mcq", prompt: "ماذا يعني تثبيت النظام؟", options: ["إعداده ونسخ ملفاته إلى موقع دائم", "تنزيل صورة فقط", "تغيير لغة الواجهة", "إغلاق الجهاز"], answer: 0, explanation: "التثبيت يجعل النظام جاهزا للاستخدام الدائم." },
      { type: "mcq", prompt: "ما المقصود بالإقلاع؟", options: ["تحميل النظام عند بدء التشغيل", "حذف النظام", "نسخ ملف واحد", "تغيير كلمة المرور"], answer: 0, explanation: "الإقلاع هو تحميل النظام أول التشغيل." },
      { type: "mcq", prompt: "لماذا نقسم القرص؟", options: ["لتنظيم النظام والبيانات", "لتسريع الإنترنت", "لتغيير اللون", "لزيادة عدد المستخدمين"], answer: 0, explanation: "التقسيم يفصل النظام عن بيانات المستخدم." },
    ],
  },
};

export const securityChapters: LinuxVideo[] = ROWS.map(([n, start, title, section, topicAr, lab], index) => {
  const end = index < ROWS.length - 1 ? ROWS[index + 1][1] : SECURITY_VIDEO_DURATION;
  const rich = RICH[n];
  return chapterVideo(
    n,
    start,
    end,
    title,
    section,
    topicAr,
    lab,
    rich?.title ?? `الفصل ${n}: ${topicAr}`,
    rich,
  );
});

// The video continues past the last published chapter; add one explicit lesson.
securityChapters.push(
  chapterVideo(
    28,
    SECURITY_VIDEO_DURATION,
    undefined,
    "Remaining content",
    "start",
    "المحتوى المتبقي بعد آخر فصل معلن",
    undefined,
    "المحتوى المتبقي",
  ),
);

export function findSecurityChapter(id: string): LinuxVideo | undefined {
  return securityChapters.find((v) => v.id === id);
}

export function orderedSecurityChapters(): LinuxVideo[] {
  return [...securityChapters].sort((a, b) => (a.start ?? 0) - (b.start ?? 0));
}

export function securityChaptersList(): LinuxVideo[] {
  return securityChapters;
}
