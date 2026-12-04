/**
 * Ahmed Eid's "دورة تعلم لينكس كاملة باللغة العربية للجميع في 6 ساعات" — one long
 * YouTube video cut into 33 timed chapters.
 *
 * Metadata (video id, chapter starts, titles, order) is REAL, taken from
 * out/bigdata-linux/metadata.json (ahmedEid section). Every chapter is embedded
 * through YouTube's official player with a &t=<start>s link; nothing is
 * downloaded or re-hosted. All summaries, terms and practice are ORIGINAL
 * Arabic text written from the chapter titles only — no captions were checked,
 * so every chapter is reviewed:false. Credit + non-affiliation line is required
 * wherever this track is shown.
 */

import type { LinuxVideo } from "./linux-videos";

export const AHMED_EID_VIDEO_ID = "8f2Zsb89uoM";
export const AHMED_EID_CHANNEL = "https://www.youtube.com/@ahmedeidsec";
export const AHMED_EID_CHANNEL_ID = "UCMhONEmMSM6yiwxDPhfgR4g";
export const AHMED_EID_CREDIT =
  "Content by Ahmed Eid on YouTube. This platform is not affiliated with Ahmed Eid.";
export const AHMED_EID_COURSE_ID = "linux-ahmed-eid-6h";

const WATCH_URL = "https://www.youtube.com/watch?v=8f2Zsb89uoM";

/** Single-video course: playlistId is intentionally empty; URLs point at the watch page. */
export const AHMED_EID_COURSE = {
  id: AHMED_EID_COURSE_ID,
  title: "دورة تعلم لينكس كاملة باللغة العربية للجميع في 6 ساعات",
  titleEn: "Complete Arabic Linux Course in 6 Hours",
  description:
    "دورة عربية شاملة لتعلم لينكس من الصفر إلى الاحتراف في حوالي ست ساعات، من مفاهيم أنظمة التشغيل والافتراضية إلى نظام الملفات والأوامر والصلاحيات والحزم والسكربتات. الفيديو واحد مقسّم إلى 33 فصلا زمنيا يمكنك الانتقال بينها مباشرة.",
  playlistId: "",
  playlistUrl: WATCH_URL,
  courseUrl: WATCH_URL,
  color: "from-emerald-400 to-cyan-600",
  icon: "terminal" as const,
};

const chapterUrl = (start: number): string =>
  `https://www.youtube.com/watch?v=${AHMED_EID_VIDEO_ID}&t=${start}s`;

/**
 * 33 timed chapters in the order published in the video.
 * The original English chapter title is preserved in the first term's `en`
 * field; `title` is an Arabic translation written for this platform.
 */
export const ahmedEidChapters: LinuxVideo[] = [
  // ---------- PILOT 1-5: original summaries, 2-4 terms, 3 practice items ----------
  {
    id: "aed-01",
    number: 1,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(0),
    start: 0,
    end: 1200,
    chapter: 1,
    title: "مقدمة في أنظمة التشغيل",
    summary:
      "هذا الفصل يفتح الدورة بمفهوم نظام التشغيل ودوره كوسيط بين المستخدم وعتاد الجهاز. نتعرف على فكرة أن النظام يدير الموارد ويوفر بيئة تشغيل للتطبيقات. التركيز في هذه المرحلة على الصورة العامة قبل الدخول في تفاصيل لينكس.",
    terms: [
      { en: "Introduction to Operating Systems", ar: "مقدمة في أنظمة التشغيل: الفصل الأول الذي يؤسس لفهم دور النظام." },
      { en: "Operating System", ar: "برنامج النظام الذي يدير عتاد الجهاز ويوفر خدمات للتطبيقات والمستخدمين." },
      { en: "Hardware", ar: "المكونات المادية للجهاز مثل المعالج والذاكرة والقرص.", example: "CPU, RAM, disk" },
      { en: "User", ar: "الشخص أو البرنامج الذي يستخدم النظام من خلال واجهة أو أوامر." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الدور الأساسي لنظام التشغيل؟",
        options: ["إدارة العتاد وتوفير بيئة للتطبيقات", "كتابة نصوص برمجية فقط", "تصميم واجهات مواقع الويب", "تخزين الصور فقط"],
        answer: 0,
        explanation: "النظام وسيط بين العتاد والمستخدم والتطبيقات.",
      },
      {
        type: "mcq",
        prompt: "أي مما يلي يُعد عتادا (Hardware)؟",
        options: ["المعالج", "نظام لينكس", "متصفح الويب", "ملف الإعدادات"],
        answer: 0,
        explanation: "المعالج مكون مادي، والباقي برمجيات.",
      },
      {
        type: "mcq",
        prompt: "ماذا يوفر نظام التشغيل للتطبيقات؟",
        options: ["بيئة تشغيل وخدمات مثل الملفات والذاكرة", "إعلانات تجارية", "اتصالا بالإنترنت فقط", "محرر نصوص فقط"],
        answer: 0,
        explanation: "التطبيقات تعتمد على خدمات النظام مثل إدارة الملفات والذاكرة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-02",
    number: 2,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(1200),
    start: 1200,
    end: 1800,
    chapter: 2,
    title: "مكونات نظام التشغيل",
    summary:
      "يتناول هذا الفصل مكونات نظام التشغيل الرئيسية وكيف تتعاون معا. ننظر إلى أجزاء مثل النواة وواجهة المستخدم وإدارة الملفات والعمليات كصورة مكتملة. الهدف أن نعرف مكان كل جزء قبل التعمق في لينكس.",
    terms: [
      { en: "Operating System Components", ar: "مكونات نظام التشغيل: الأجزاء التي يتألف منها النظام." },
      { en: "Kernel", ar: "الجزء المركزي الذي يدير الموارد والعمليات." },
      { en: "User Interface", ar: "الوسيلة التي يتفاعل عبرها المستخدم مع النظام: رسومية أو طرفية." },
      { en: "File System", ar: "الجزء المسؤول عن تنظيم الملفات وتخزينها واسترجاعها." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي مكوّن يُعد الجزء المركزي الذي يدير الموارد؟",
        options: ["النواة Kernel", "المتصفح", "ملف نصي", "الطابعة"],
        answer: 0,
        explanation: "النواة هي جوهر النظام.",
      },
      {
        type: "mcq",
        prompt: "ما واجهة المستخدم التي تعتمد على كتابة الأوامر؟",
        options: ["الواجهة الرسومية", "الطرفية Terminal", "شاشة اللمس فقط", "الصوت فقط"],
        answer: 1,
        explanation: "الطرفية تستقبل أوامر مكتوبة من المستخدم.",
      },
      {
        type: "mcq",
        prompt: "أي جزء يتولى تنظيم الملفات وتخزينها؟",
        options: ["نظام الملفات", "النواة فقط", "المعالج", "الشبكة"],
        answer: 0,
        explanation: "نظام الملفات مسؤول عن تنظيم التخزين.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-03",
    number: 3,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(1800),
    start: 1800,
    end: 2400,
    chapter: 3,
    title: "نواة لينكس",
    summary:
      "يفرد هذا الفصل الحديث عن نواة لينكس بوصفها جوهر النظام. النواة تتولى إدارة المعالج والذاكرة والأجهزة وتوفير خدمات أساسية للتطبيقات. فهم دورها يساعد على تفسير سبب اختلاف لينكس عن غيره من الأنظمة.",
    terms: [
      { en: "The Linux Kernel", ar: "نواة لينكس: جوهر النظام المسؤول عن إدارة الموارد." },
      { en: "Kernel", ar: "برنامج مركزي يتحكم في موارد الجهاز ويوفر واجهات للتطبيقات." },
      { en: "Device Driver", ar: "جزء من النواة يتعامل مع جهاز معين مثل القرص أو البطاقة.", example: "driver" },
      { en: "Process", ar: "برنامج قيد التنفيذ تديره النواة." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الذي تديره نواة لينكس؟",
        options: ["الموارد والعمليات والأجهزة", "محتوى المواقع فقط", "الإعلانات", "الصور فقط"],
        answer: 0,
        explanation: "النواة تدير موارد النظام والعمليات والأجهزة.",
      },
      {
        type: "mcq",
        prompt: "ما اسم البرنامج الذي يتيح للنواة التعامل مع جهاز معين؟",
        options: ["محرر النصوص", "مشغّل الجهاز Driver", "المتصفح", "الصندوق البريدي"],
        answer: 1,
        explanation: "مشغّل الجهاز هو حلقة الوصل بين النواة والعتاد.",
      },
      {
        type: "mcq",
        prompt: "ماذا يسمى برنامج قيد التنفيذ تديره النواة؟",
        options: ["عملية Process", "ملف مخفي", "مستودع حزم", "مجلد فارغ"],
        answer: 0,
        explanation: "العملية هي وحدة التنفيذ التي تشرف عليها النواة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-04",
    number: 4,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(2400),
    start: 2400,
    end: 3000,
    chapter: 4,
    title: "التعامل مع النواة",
    summary:
      "يشرح هذا الفصل كيف يتفاعل المستخدم مع النواة بشكل غير مباشر من خلال أوامر وبرامج وسيطة. الطرفية والشيل تمثلان الواجهة التي يكتب فيها المستخدم أوامره قبل ترجمتها إلى طلبات للنواة. هذه الفكرة تمهد لفهم الأوامر في الفصول التالية.",
    terms: [
      { en: "Interacting with the Kernel", ar: "التعامل مع النواة: الوصول إلى خدماتها عبر وسيط." },
      { en: "Shell", ar: "مفسّر الأوامر الذي يستقبل ما يكتبه المستخدم ويمرره إلى النظام.", example: "bash" },
      { en: "System Call", ar: "طلب رسمي من برنامج إلى النواة لتنفيذ عملية.", example: "read, write" },
      { en: "Terminal", ar: "نافذة تُكتب فيها الأوامر وتعرض مخرجاتها." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الوسيط الذي يستخدمه المستخدم لإرسال الأوامر إلى النظام؟",
        options: ["الشيل Shell", "القرص الصلب", "النواة مباشرة دون وسيط", "المعالج"],
        answer: 0,
        explanation: "الشيل يقرأ الأوامر وينفذها عبر النظام.",
      },
      {
        type: "mcq",
        prompt: "ماذا يسمى طلب البرنامج من النواة لتنفيذ عملية؟",
        options: ["استدعاء نظام System Call", "ملف مخفي", "مستودع حزم", "شاشة سطح المكتب"],
        answer: 0,
        explanation: "استدعاء النظام هو الواجهة البرمجية لطلب خدمة من النواة.",
      },
      {
        type: "mcq",
        prompt: "أين تظهر مخرجات الأمر الذي كُتب في الطرفية؟",
        options: ["في نافذة الطرفية نفسها", "في سجل النظام فقط", "في المتصفح فقط", "في النواة مباشرة"],
        answer: 0,
        explanation: "الطرفية تعرض نتائج الأوامر للمستخدم.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-05",
    number: 5,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(3000),
    start: 3000,
    end: 3300,
    chapter: 5,
    title: "لماذا نتعلم لينكس؟",
    summary:
      "يخصص هذا الفصل مساحة للدوافع وراء تعلم لينكس. نستعرض أسبابا عملية مثل الاعتماد عليه في الخوادم وأدوات التطوير، وكونه نظاما مفتوح المصدر. الهدف أن يتضح للمتعلم ما الذي سيكتسبه من بقية الدورة.",
    terms: [
      { en: "Why Learn Linux?", ar: "لماذا نتعلم لينكس؟: دوافع دراسة النظام." },
      { en: "Open Source", ar: "نموذج يتيح الاطلاع على الشيفرة وتعديلها وإعادة توزيعها.", example: "GPL" },
      { en: "Server", ar: "جهاز أو برنامج يقدم خدمات لأجهزة أخرى عبر الشبكة." },
      { en: "Development Tools", ar: "أدوات برمجية يوفرها النظام للمطورين." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي مما يلي سبب شائع لتعلم لينكس؟",
        options: ["استخدامه الواسع في الخوادم وأدوات التطوير", "حظره للمطورين", "عدم وجود مجتمع له", "أنه يعمل على جهاز واحد فقط"],
        answer: 0,
        explanation: "لينكس شائع في الخوادم وأدوات التطوير.",
      },
      {
        type: "mcq",
        prompt: "ما المقصود بأن لينكس مفتوح المصدر؟",
        options: ["إمكانية الاطلاع على الشيفرة وتعديلها", "أنه مجاني بلا شيفرة", "أنه مقتصر على الشركات", "أنه لا يحتاج تحديثات"],
        answer: 0,
        explanation: "المصدر المفتوح يعني توفر الشيفرة وحرية تعديلها.",
      },
      {
        type: "mcq",
        prompt: "أي مجال يعتمد فيه لينكس اعتمادا واسعا؟",
        options: ["الخوادم والبنية التحتية", "الألعاب فقط", "الطباعة فقط", "الموسيقى فقط"],
        answer: 0,
        explanation: "الخوادم من أبرز مجالات استخدام لينكس.",
      },
    ],
    reviewed: false,
  },

  // ---------- 6-33: conservative summaries from titles only, 1 term, 2 practice items ----------
  {
    id: "aed-06",
    number: 6,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(3300),
    start: 3300,
    end: 4800,
    chapter: 6,
    title: "الافتراضية في لينكس والآلات الافتراضية",
    summary:
      "يعرّف هذا الفصل فكرة الافتراضية والآلة الافتراضية كبيئة معزولة تعمل داخل جهاز فعلي. يوضح أن لينكس يُستخدم كنظام مضيف أو كنظام ضيف داخل هذه البيئة. الهدف فهم العلاقة بين الجهاز الحقيقي والنسخة الافتراضية قبل التثبيت.",
    terms: [
      { en: "Linux Virtualization & Virtual Machines", ar: "الافتراضية والآلات الافتراضية: تشغيل نظام داخل بيئة معزولة على جهاز فعلي.", example: "VirtualBox" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما المقصود بالآلة الافتراضية؟",
        options: ["نظام يعمل داخل بيئة معزولة على جهاز فعلي", "قرص صلب إضافي", "برنامج مضاد للفيروسات", "ملف نصي"],
        answer: 0,
        explanation: "الآلة الافتراضية تحاكي جهازا كاملا داخل النظام المضيف.",
      },
      {
        type: "mcq",
        prompt: "أي برنامج يُستخدم عادة لإنشاء آلة افتراضية؟",
        options: ["VirtualBox", "محرر نصوص", "متصفح", "مشغّل وسائط"],
        answer: 0,
        explanation: "من أدوات الافتراضية المعروفة VirtualBox و VMware.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-07",
    number: 7,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(4800),
    start: 4800,
    end: 5040,
    chapter: 7,
    title: "نظام المضيف مقابل نظام الضيف",
    summary:
      "يقارن هذا الفصل بين نظام المضيف الذي يعمل مباشرة على العتاد ونظام الضيف الذي يعمل داخل آلة افتراضية. يبرز الفرق في مكان تشغيل كل منهما وفي الموارد التي يستخدمها. هذا التمييز أساسي لفهم ما يحدث عند إنشاء آلة افتراضية.",
    terms: [
      { en: "Host OS vs. Guest OS", ar: "المضيف هو النظام المثبت على الجهاز، والضيف هو النظام الذي يعمل داخل الآلة الافتراضية." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أين يعمل نظام الضيف؟",
        options: ["داخل آلة افتراضية", "مباشرة على العتاد دائما", "على الهاتف فقط", "داخل المتصفح فقط"],
        answer: 0,
        explanation: "الضيف يعمل داخل بيئة يوفرها النظام المضيف.",
      },
      {
        type: "mcq",
        prompt: "ما النظام الذي يعمل مباشرة على جهازك الفعلي؟",
        options: ["نظام المضيف", "نظام الضيف", "نواة الضيف", "الآلة الافتراضية"],
        answer: 0,
        explanation: "المضيف هو النظام الأساسي الذي يدير العتاد.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-08",
    number: 8,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(5040),
    start: 5040,
    end: 6000,
    chapter: 8,
    title: "إعداد آلة لينكس افتراضية",
    summary:
      "يستعرض هذا الفصل خطوات تجهيز آلة افتراضية لتثبيت لينكس عليها. يشمل ذلك تجهيز صورة النظام وتخصيص موارد مثل الذاكرة ومساحة القرص. الهدف الحصول على بيئة آمنة للتجربة دون تغيير النظام الأساسي.",
    terms: [
      { en: "Setting Up a Linux Virtual Machine", ar: "إعداد آلة لينكس افتراضية: تجهيز بيئة معزولة لتثبيت النظام.", example: "ISO, RAM, disk" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الذي يحتاجه تثبيت لينكس داخل آلة افتراضية؟",
        options: ["صورة نظام وموارد مخصصة للآلة", "كابل شبكة فقط", "حساب بريد إلكتروني", "طابعة"],
        answer: 0,
        explanation: "تحتاج صورة تثبيت وموارد مثل الذاكرة والقرص.",
      },
      {
        type: "mcq",
        prompt: "لماذا تُفضّل الآلة الافتراضية للتجربة؟",
        options: ["لأنها تعزل التجربة عن النظام الأساسي", "لأنها أسرع من كل شيء", "لأنها لا تحتاج نظاما مضيفا", "لأنها تُلغي الحاجة إلى التثبيت"],
        answer: 0,
        explanation: "العزل يجعل التجربة قابلة للتراجع دون المساس بالجهاز.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-09",
    number: 9,
    section: "start",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(6000),
    start: 6000,
    end: 6600,
    chapter: 9,
    title: "سطح مكتب أوبونتو والتطبيقات",
    summary:
      "يأخذ هذا الفصل نظرة على سطح مكتب أوبونتو والتطبيقات التي تأتي معه. نتعرف على عناصر الواجهة الرسومية وكيف تُفتح التطبيقات وتُدار. الغرض بناء ألفة أولى مع البيئة قبل الانتقال إلى الطرفية.",
    terms: [
      { en: "Ubuntu Desktop & Applications", ar: "سطح مكتب أوبونتو وتطبيقاته: الواجهة الرسومية والبرامج المثبتة." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما المقصود بسطح المكتب في هذا السياق؟",
        options: ["الواجهة الرسومية التي تظهر بعد تسجيل الدخول", "القرص الصلب", "نواة النظام", "مجلد المستندات فقط"],
        answer: 0,
        explanation: "سطح المكتب هو بيئة العمل الرسومية للمستخدم.",
      },
      {
        type: "mcq",
        prompt: "أين تُفتح التطبيقات في بيئة سطح المكتب؟",
        options: ["من قائمة التطبيقات أو الاختصارات", "من النواة مباشرة", "من ملفات النظام فقط", "من الطرفية فقط"],
        answer: 0,
        explanation: "الواجهة توفر قائمة تطبيقات واختصارات لإطلاق البرامج.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-10",
    number: 10,
    section: "filesystem",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(6600),
    start: 6600,
    end: 7200,
    chapter: 10,
    title: "مقدمة في نظام ملفات لينكس",
    summary:
      "يدخل هذا الفصل في عالم نظام ملفات لينكس من الباب العام. يقدم فكرة الشجرة التي تبدأ من جذر واحد وتتفرع إلى مجلدات وملفات. فهم هذه الفكرة يسهل التنقل لاحقا بين الدلائل والمسارات.",
    terms: [
      { en: "Introduction to the Linux File System", ar: "مقدمة في نظام ملفات لينكس: تنظيم الملفات في شجرة تبدأ من الجذر.", example: "ls /" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "من أين تبدأ شجرة ملفات لينكس؟",
        options: ["من الجذر /", "من مجلد المستخدم فقط", "من القرص الثاني", "من الطرفية"],
        answer: 0,
        explanation: "كل المسارات المطلقة تبدأ من الجذر /.",
      },
      {
        type: "mcq",
        prompt: "ما الذي يعنيه المسار المطلق؟",
        options: ["مسار يبدأ من الجذر /", "مسار يبدأ من المجلد الحالي", "اسم ملف بلا مجلد", "رابط إنترنت"],
        answer: 0,
        explanation: "المطلق يبدأ من الجذر، والنسبي يبدأ من المجلد الحالي.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-11",
    number: 11,
    section: "filesystem",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(7200),
    start: 7200,
    end: 7500,
    chapter: 11,
    title: "بنية نظام ملفات لينكس",
    summary:
      "يفصّل هذا الفصل بنية نظام ملفات لينكس وتوزيع الأدوار بين مجلداتها الرئيسية. يوضح أن لكل منطقة وظيفة معروفة داخل الشجرة. الهدف أن يصبح بإمكانك توقع مكان وجود نوع معين من الملفات.",
    terms: [
      { en: "Linux File System Structure", ar: "بنية نظام ملفات لينكس: ترتيب المجلدات والأدوار داخل الشجرة." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "لماذا توجد بنية قياسية نظام الملفات؟",
        options: ["لتكون وظائف المجلدات متوقعة ومنظمة", "لزيادة حجم القرص", "لمنع استخدام الطرفية", "لإخفاء الملفات"],
        answer: 0,
        explanation: "البنية القياسية تجعل التنقل والصيانة أسهل.",
      },
      {
        type: "mcq",
        prompt: "أي عبارة صحيحة حول مجلدات لينكس؟",
        options: ["لكل مجلد رئيسي وظيفة معروفة غالبا", "كل المجلدات متطابقة بلا وظيفة محددة", "لا توجد مجلدات في لينكس", "المجلدات تُستخدم للحفظ فقط"],
        answer: 0,
        explanation: "التنظيم بحسب الوظيفة هو جوهر البنية.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-12",
    number: 12,
    section: "filesystem",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(7500),
    start: 7500,
    end: 9300,
    chapter: 12,
    title: "الدلائل الأساسية في لينكس",
    summary:
      "يستعرض هذا الفصل الدلائل الأساسية التي يتكرر استخدامها في لينكس. ينظر إلى أدوار مثل حفظ ملفات المستخدمين والإعدادات والبرامج. معرفة هذه الأدوار تقلل الضياع عند التنقل في الشجرة.",
    terms: [
      { en: "Essential Linux Directories", ar: "الدلائل الأساسية: المجلدات التي يكثر استخدامها في النظام.", example: "/home, /etc, /usr" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أين تُحفظ ملفات المستخدمين عادة؟",
        options: ["في /home", "في /proc", "في /boot", "في /dev"],
        answer: 0,
        explanation: "كل مستخدم له مجلد تحت /home.",
      },
      {
        type: "mcq",
        prompt: "أي دليل يُعرف بإعدادات النظام؟",
        options: ["/etc", "/tmp", "/media", "/run"],
        answer: 0,
        explanation: "etc هو المكان المعتاد لملفات الإعدادات.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-13",
    number: 13,
    section: "filesystem",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(9300),
    start: 9300,
    end: 10200,
    chapter: 13,
    title: "الدلائل etc و var و tmp والملفات المخفية",
    summary:
      "يتناول هذا الفصل أدلة شائعة مثل etc و var و tmp إضافة إلى الملفات المخفية. يوضح أن هذه الأماكن تخدم أغراضا مختلفة: الإعدادات والبيانات المتغيرة والملفات المؤقتة. كما يلفت النظر إلى أن اسم الملف المخفي يبدأ بنقطة.",
    terms: [
      { en: "/etc, /var, /tmp & Hidden Files", ar: "دلائل الإعدادات والبيانات المتغيرة والملفات المؤقتة والملفات التي تبدأ أسماؤها بنقطة." },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "كيف يُعرف الملف المخفي في لينكس؟",
        options: ["يبدأ اسمه بنقطة", "يبدأ اسمه بشرطة", "لاحقته txt فقط", "يوجد في /tmp دائما"],
        answer: 0,
        explanation: "النقطة في بداية الاسم تجعل الملف مخفيا في العرض العادي.",
      },
      {
        type: "mcq",
        prompt: "أي دليل يُستخدم غالبا للملفات المؤقتة؟",
        options: ["/tmp", "/etc", "/usr", "/home"],
        answer: 0,
        explanation: "tmp مخصص للملفات المؤقتة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-14",
    number: 14,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(10200),
    start: 10200,
    end: 10800,
    chapter: 14,
    labSection: "commands",
    title: "العمل في طرفية لينكس",
    summary:
      "يبدأ هذا الفصل العمل العملي داخل طرفية لينكس. يتعرف المتعلم على شكل الموجه وكيف تُكتب الأوامر وتُقرأ مخرجاتها. التركيز على بناء عادة صحيحة في كتابة الأوامر وتجربتها.",
    terms: [
      { en: "Working with the Linux Terminal", ar: "العمل في الطرفية: كتابة الأوامر وقراءة نتائجها.", example: "ls, pwd" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما وظيفة موجه الطرفية (prompt)؟",
        options: ["يُظهر مكانك ويستقبل أمرك", "يحذف الملفات", "يعرض الصور", "يغلق النظام"],
        answer: 0,
        explanation: "الموجه يعرض معلومات الجلسة وينتظر إدخال الأمر.",
      },
      {
        type: "mcq",
        prompt: "ماذا يحدث بعد كتابة أمر والضغط على Enter؟",
        options: ["ينفّذ الأمر وتظهر مخرجاته", "يُلغى الأمر دائما", "يُحفظ الأمر كملف فقط", "يُعاد تشغيل النظام"],
        answer: 0,
        explanation: "Enter يُرسل الأمر إلى الشيل لتنفيذه.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-15",
    number: 15,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(10800),
    start: 10800,
    end: 12000,
    chapter: 15,
    labSection: "commands",
    title: "أوامر لينكس الأساسية",
    summary:
      "يجمع هذا الفصل أوامر لينكس الأساسية التي يستخدمها المتعلم باستمرار. يوضح وظيفة كل أمر من خلال أمثلة بسيطة على التنقل وعرض المحتوى. الهدف بناء مجموعة أدوات أساسية يمكن الاعتماد عليها يوميا.",
    terms: [
      { en: "Essential Linux Commands", ar: "الأوامر الأساسية: أوامر التنقل وعرض المحتوى والتعامل مع الملفات.", example: "ls, cd, cat" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي أمر يعرض محتويات المجلد الحالي؟",
        options: ["ls", "rm", "sudo", "halt"],
        answer: 0,
        explanation: "ls تعرض قائمة الملفات والمجلدات.",
      },
      {
        type: "mcq",
        prompt: "أي أمر يطبع مسار المجلد الحالي؟",
        options: ["pwd", "who", "date", "clear"],
        answer: 0,
        explanation: "pwd اختصار print working directory.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-16",
    number: 16,
    section: "filesystem",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(12000),
    start: 12000,
    end: 12600,
    chapter: 16,
    labSection: "filesystem",
    title: "إنشاء الملفات وإعادة تسميتها وإدارتها",
    summary:
      "يتناول هذا الفصل التعامل اليومي مع الملفات: إنشاؤها وإعادة تسميتها ونسخها ونقلها. يشرح الفرق بين النسخ والنقل وبين إعادة التسمية. هذه العمليات هي الأساس لأي عمل داخل الطرفية.",
    terms: [
      { en: "Creating, Renaming & Managing Files", ar: "إنشاء الملفات وإدارتها: touch و mv و cp.", example: "touch a.txt, mv a.txt b.txt" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي أمر ينشئ ملفا فارغا؟",
        options: ["touch", "cat", "rm", "ls"],
        answer: 0,
        explanation: "touch ينشئ ملفا فارغا أو يحدث وقت تعديله.",
      },
      {
        type: "mcq",
        prompt: "أي أمر ينسخ ملفا إلى مكان آخر؟",
        options: ["cp", "mv", "rm", "mkdir"],
        answer: 0,
        explanation: "cp اختصار copy، بينما mv تنقل أو تعيد تسمية.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-17",
    number: 17,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(12600),
    start: 12600,
    end: 13200,
    chapter: 17,
    labSection: "commands",
    title: "الرموز البديلة والعمل مع ملفات متعددة",
    summary:
      "يشرح هذا الفصل الرموز البديلة التي تسمح بتطبيق أمر واحد على عدة ملفات دفعة واحدة. يوضح معنى النجمة وعلامة الاستفهام داخل النمط. استخدامها يحفظ وقتا ويقلل الأخطاء عند التعامل مع مجموعات ملفات.",
    terms: [
      { en: "Wildcards & Working with Multiple Files", ar: "الرموز البديلة: أنماط يوسعها الشيل إلى أسماء ملفات مطابقة.", example: "*.txt" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ماذا تطابق النجمة * في نمط ملف؟",
        options: ["أي عدد من الأحرف", "حرفا واحدا فقط", "رقما واحدا فقط", "لا شيء أبدا"],
        answer: 0,
        explanation: "النجمة تطابق صفرا أو أكثر من الأحرف.",
      },
      {
        type: "mcq",
        prompt: "أي نمط يطابق file1.txt و file2.txt؟",
        options: ["file?.txt", "file*.md", "*.doc", "file[ab].txt"],
        answer: 0,
        explanation: "علامة الاستفهام تطابق حرفا واحدا، هنا الرقم.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-18",
    number: 18,
    section: "permissions",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(13200),
    start: 13200,
    end: 13500,
    chapter: 18,
    title: "sudo والامتيازات الفائقة",
    summary:
      "يقدم هذا الفصل أمر sudo وفكرة الامتيازات الفائقة في لينكس. يوضح لماذا تحتاج بعض العمليات صلاحيات أعلى وكيف يُمنح ذلك مؤقتا. الفصل يركز على الفكرة العامة دون الدخول في إعدادات متقدمة.",
    terms: [
      { en: "sudo & Superuser Privileges", ar: "sudo والامتيازات الفائقة: تنفيذ عملية بصلاحيات مستخدم الجذر.", example: "sudo apt update" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ماذا يفعل أمر sudo؟",
        options: ["ينفّذ أمرا بصلاحيات أعلى", "يحذف كل الملفات", "يغلق الطرفية", "ينشئ مستخدما جديدا دائما"],
        answer: 0,
        explanation: "sudo يمنح صلاحية الجذر لأمر واحد بعد التحقق.",
      },
      {
        type: "mcq",
        prompt: "لماذا يُستخدم sudo بدل العمل الدائم كجذر؟",
        options: ["لأنه يمنح الصلاحية عند الحاجة فقط", "لأن الجذر ممنوع في لينكس", "لأنه أسرع دائما", "لأنه يلغي كلمات المرور"],
        answer: 0,
        explanation: "مبدأ الأقل صلاحية يقلل خطر الخطأ.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-19",
    number: 19,
    section: "packages",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(13500),
    start: 13500,
    end: 14400,
    chapter: 19,
    title: "إدارة حزم لينكس",
    summary:
      "يعرّف هذا الفصل إدارة الحزم في لينكس كطريقة لتثبيت البرامج وتحديثها وإزالتها. يوضح أن النظام يتعامل مع حزم بدل ملفات تثبيت متفرقة. الفكرة تمهد لفهم أوامر الحزم في التوزيعات المختلفة.",
    terms: [
      { en: "Linux Package Management", ar: "إدارة الحزم: تثبيت البرامج وتحديثها وإزالتها عبر مدير الحزم.", example: "apt, dnf, pacman" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما المقصود بحزمة برمجية؟",
        options: ["وحدة تثبيت تحتوي البرنامج وملفاته", "ملف صورة فقط", "مجلد فارغ", "كلمة مرور"],
        answer: 0,
        explanation: "الحزمة تجمع البرنامج مع بيانات التثبيت والتبعيات.",
      },
      {
        type: "mcq",
        prompt: "أي عملية لا تُعد ضمن إدارة الحزم؟",
        options: ["تغيير لون سطح المكتب", "تثبيت برنامج", "تحديث برنامج", "إزالة برنامج"],
        answer: 0,
        explanation: "الإدارة تعني التثبيت والتحديث والإزالة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-20",
    number: 20,
    section: "packages",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(14400),
    start: 14400,
    end: 15000,
    chapter: 20,
    title: "المستودعات ومصادر الحزم",
    summary:
      "يشرح هذا الفصل ما المستودع وكيف يُستخدم كمصدر للحزم. يوضح أن النظام يبحث في مصادر مُهيأة قبل تنزيل الحزمة وتثبيتها. الفصل يربط بين فكرة الحزمة والمكان الذي تُجلب منه.",
    terms: [
      { en: "Repositories & Package Sources", ar: "المستودعات ومصادر الحزم: الأماكن التي يُجلب منها البرنامج.", example: "apt sources" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما المستودع في سياق الحزم؟",
        options: ["مصدر تُجلب منه الحزم", "مجلد للصور", "برنامج مضاد للفيروسات", "نوع من الملفات المخفية"],
        answer: 0,
        explanation: "المستودع قائمة بمصادر الحزم المتاحة.",
      },
      {
        type: "mcq",
        prompt: "ماذا يحدث إذا كان المصدر غير متاح؟",
        options: ["قد لا يتمكن النظام من جلب الحزمة", "يتوقف الجهاز عن العمل", "تُحذف كل الحزم", "يتغير اسم المستخدم"],
        answer: 0,
        explanation: "جلب الحزمة يعتمد على توفر مصدرها.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-21",
    number: 21,
    section: "packages",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(15000),
    start: 15000,
    end: 15600,
    chapter: 21,
    title: "تثبيت التطبيقات باستخدام Snap",
    summary:
      "يتناول هذا الفصل تثبيت التطبيقات عبر Snap كأحد طرق التثبيت على لينكس. يوضح فكرة الحزمة المحتوية على التطبيق وتبعياته. الهدف التعرف على طريقة تثبيت بديلة إلى جانب مدير حزم التوزيعة.",
    terms: [
      { en: "Installing Applications with Snap", ar: "التثبيت باستخدام Snap: حزم تحتوي التطبيق وتبعياته.", example: "snap install" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما فكرة حزمة Snap؟",
        options: ["تضم التطبيق وتبعياته في وحدة واحدة", "تقتصر على ملفات النصوص", "تستبدل النواة", "تُلغي الحاجة إلى النظام"],
        answer: 0,
        explanation: "Snap تحمل التطبيق مع ما يحتاجه من تبعيات.",
      },
      {
        type: "mcq",
        prompt: "أي أمر يُستخدم غالبا لتثبيت حزمة Snap؟",
        options: ["snap install", "rm -rf", "shutdown", "passwd"],
        answer: 0,
        explanation: "snap install هو أمر التثبيت الأساسي في Snap.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-22",
    number: 22,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(15600),
    start: 15600,
    end: 16200,
    chapter: 22,
    title: "طلب المساعدة والبحث عن المعلومات",
    summary:
      "يوضح هذا الفصل كيف يطلب المتعلم المساعدة أثناء عمله في لينكس. يشير إلى مصادر مدمجة مثل صفحات الدليل ومساعدة الأوامر. تنمية هذه العادة أهم من حفظ كل أمر عن ظهر قلب.",
    terms: [
      { en: "Finding Help & Searching for Information", ar: "طلب المساعدة: استخدام مراجع النظام مثل man و --help.", example: "man ls" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي أمر يفتح صفحة دليل مفصلة لأمر ما؟",
        options: ["man", "rm", "pwd", "whoami"],
        answer: 0,
        explanation: "man يعرض صفحة الدليل الخاصة بالأمر.",
      },
      {
        type: "mcq",
        prompt: "ما الخيار الذي يطلب مساعدة مختصرة من الأمر نفسه؟",
        options: ["--help", "--delete", "--silent", "--root"],
        answer: 0,
        explanation: "--help يطبع ملخصا للخيارات.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-23",
    number: 23,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(16200),
    start: 16200,
    end: 17700,
    chapter: 23,
    title: "أساسيات محرر Vim",
    summary:
      "يقدم هذا الفصل أساسيات محرر Vim داخل الطرفية. يشرح فكرة وجود أوضاع للتحرير وأوامر للحركة والحفظ. الهدف تمكين المتعلم من فتح ملف وتعديله وحفظه دون خوف من الأوامر.",
    terms: [
      { en: "Vim Editor Basics", ar: "أساسيات Vim: محرر طرفية يعتمد على أوضاع التحرير والأوامر.", example: "vim file.txt" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الذي يميز Vim عن محرر بسيط؟",
        options: ["يمتلك Vim أوضاعا وأوامر للتحرير", "عدم قدرته على حفظ الملفات", "عمله بدون طرفية", "منع الكتابة فيه"],
        answer: 0,
        explanation: "يمتلك Vim وضعا عاديا ووضع إدخال وأوامر للحركة.",
      },
      {
        type: "mcq",
        prompt: "بماذا تخرج من وضع الإدخال إلى الوضع العادي في Vim؟",
        options: ["Esc", "Ctrl+Alt+Delete", "F5", "Enter"],
        answer: 0,
        explanation: "Esc يعيدك إلى الوضع العادي.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-24",
    number: 24,
    section: "servers",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(17700),
    start: 17700,
    end: 18000,
    chapter: 24,
    title: "الخدمات وحسابات الخدمة",
    summary:
      "يتناول هذا الفصل مفهوم الخدمات التي تعمل في الخلفية وحسابات الخدمة المرتبطة بها. يوضح أن بعض البرامج يحتاج هوية مستقلة لتشغيله بأمان. الفصل يعرّف المفاهيم دون التعمق في إعداد خدمة معينة.",
    terms: [
      { en: "Services & Service Accounts", ar: "الخدمات وحسابات الخدمة: برامج تعمل في الخلفية بهوية مخصصة.", example: "systemd" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الخدمة في لينكس؟",
        options: ["برنامج يعمل في الخلفية لتقديم وظيفة", "ملف مخفي", "نوع من الصلاحيات", "مجلد مؤقت"],
        answer: 0,
        explanation: "الخدمات تعمل دون تفاعل مستمر من المستخدم.",
      },
      {
        type: "mcq",
        prompt: "لماذا تحتاج بعض الخدمات حسابا خاصا؟",
        options: ["لتعمل بصلاحيات محددة وبعيدا عن حساب المستخدم", "لزيادة سرعة الجهاز", "لإخفاء اسمها", "لإلغاء كلمات المرور"],
        answer: 0,
        explanation: "حساب الخدمة يحدد الصلاحيات والموارد المتاحة لها.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-25",
    number: 25,
    section: "users",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(18000),
    start: 18000,
    end: 19500,
    chapter: 25,
    title: "المستخدمون والمجموعات في لينكس",
    summary:
      "يشرح هذا الفصل نظام المستخدمين والمجموعات في لينكس. يوضح أن كل حساب له هوية ومجموعات تنتمي إليها، وأن ذلك يحدد الوصول إلى الموارد. الفصل يؤسس لفصل الصلاحيات الذي يليه.",
    terms: [
      { en: "Linux Users & Groups", ar: "المستخدمون والمجموعات: هويات الحسابات وتجميعها لإدارة الوصول.", example: "useradd, usermod" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما فائدة المجموعات في لينكس؟",
        options: ["تجميع مستخدمين لمشاركة الصلاحيات", "تسريع الإنترنت", "تغيير اسم الجهاز", "حذف الملفات تلقائيا"],
        answer: 0,
        explanation: "المجموعة تمنح صلاحيات لعدة مستخدمين دفعة واحدة.",
      },
      {
        type: "mcq",
        prompt: "أي أمر يُستخدم لإضافة مستخدم؟",
        options: ["useradd", "rm", "ls", "cat"],
        answer: 0,
        explanation: "useradd يضيف حسابا جديدا، و usermod يعدله.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-26",
    number: 26,
    section: "permissions",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(19500),
    start: 19500,
    end: 20400,
    chapter: 26,
    title: "ملكية الملفات والصلاحيات",
    summary:
      "يتناول هذا الفصل ملكية الملفات والصلاحيات المرتبطة بها في لينكس. يوضح أن لكل ملف مالكا ومجموعة، وأن الصلاحيات تُقرأ لكل من المالك والمجموعة والآخرين. هذا الفهم ضروري قبل تعديل الصلاحيات.",
    terms: [
      { en: "File Ownership & Permissions", ar: "ملكية الملفات والصلاحيات: مالك ومجموعة وحقوق قراءة وكتابة وتنفيذ.", example: "ls -l" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "كم فئة صلاحيات يظهرها سطر تفاصيل الملف في لينكس؟",
        options: ["ثلاث: المالك، المجموعة، الآخرون", "واحدة فقط", "أربع", "اثنتان"],
        answer: 0,
        explanation: "الصلاحيات تُعرض لثلاث فئات.",
      },
      {
        type: "mcq",
        prompt: "ماذا تعني صلاحية القراءة لملف؟",
        options: ["إمكانية فتح محتواه وقراءته", "حذفه فقط", "تغيير مالكه", "تشغيله كبرنامج دائما"],
        answer: 0,
        explanation: "القراءة تسمح بفتح الملف وعرض محتواه.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-27",
    number: 27,
    section: "permissions",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(20400),
    start: 20400,
    end: 21000,
    chapter: 27,
    title: "فهم صلاحيات لينكس",
    summary:
      "يُعمّق هذا الفصل فهم صلاحيات لينكس في ثلاث فئات وثلاث عمليات. يشرح معنى القراءة والكتابة والتنفيذ وكيف تُجمع هذه القيم. الهدف قراءة سلسلة الصلاحيات بثقة قبل تغييرها.",
    terms: [
      { en: "Understanding Linux Permissions", ar: "فهم الصلاحيات: قراءة وكتابة وتنفيذ لكل من المالك والمجموعة والآخرين.", example: "rwxr-xr-x" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي قيمة رقمية تقابل صلاحية القراءة وحدها؟",
        options: ["4", "2", "1", "0"],
        answer: 0,
        explanation: "القراءة=4 والكتابة=2 والتنفيذ=1.",
      },
      {
        type: "mcq",
        prompt: "ماذا تعني rwx للمالك؟",
        options: ["قراءة وكتابة وتنفيذ", "قراءة فقط", "تنفيذ فقط", "لا صلاحيات"],
        answer: 0,
        explanation: "الحروف الثلاثة تعني القراءة والكتابة والتنفيذ معا.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-28",
    number: 28,
    section: "permissions",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(21000),
    start: 21000,
    end: 21900,
    chapter: 28,
    labSection: "permissions",
    title: "chmod: الوضع الرمزي والرقمي",
    summary:
      "يشرح هذا الفصل أمر chmod وطريقتين لتحديد الصلاحيات: الوضع الرمزي والوضع الرقمي. يقارن بين صيغ مثل u+x و 755 ويبين متى تستخدم كل صيغة. التركيز على التطبيق العملي مع أمثلة قصيرة.",
    terms: [
      { en: "chmod: Symbolic & Numeric Modes", ar: "chmod: تغيير الصلاحيات بالرموز أو بالأرقام.", example: "chmod 755 script.sh" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي صيغة رقمية تعني rwxr-xr-x؟",
        options: ["755", "644", "777", "700"],
        answer: 0,
        explanation: "rwx=7 و r-x=5 لكل من المجموعة والآخرين.",
      },
      {
        type: "mcq",
        prompt: "ماذا تعني u+x في الوضع الرمزي؟",
        options: ["إضافة صلاحية التنفيذ للمالك", "إزالة القراءة من الجميع", "تغيير المجموعة", "حذف الملف"],
        answer: 0,
        explanation: "u تعني المستخدم المالك و +x تعني إضافة التنفيذ.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-29",
    number: 29,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(21900),
    start: 21900,
    end: 22500,
    chapter: 29,
    title: "الأنابيب وربط الأوامر",
    summary:
      "يتناول هذا الفصل الأنابيب وربط الأوامر معا في سطر واحد. يوضح كيف يُمرّر ناتج أمر إلى أمر آخر عبر الرمز |. كما يشير إلى فصل الأوامر بفاصلة منقوطة عند الحاجة.",
    terms: [
      { en: "Pipes & Command Chaining", ar: "الأنابيب وربط الأوامر: تمرير مخرجات أمر إلى آخر.", example: "ls | grep txt" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما وظيفة الرمز | بين أمرين؟",
        options: ["يمرّر مخرج الأول إلى الثاني", "يوقف النظام", "يحذف الملفات", "يغير الصلاحيات"],
        answer: 0,
        explanation: "الأنبوب يربط مخرجات أمر بمدخلات آخر.",
      },
      {
        type: "mcq",
        prompt: "أي أداة تُستخدم غالبا لتصفية النصوص داخل أنبوب؟",
        options: ["grep", "mkdir", "touch", "sudo"],
        answer: 0,
        explanation: "grep يبحث في النص ويطبع الأسطر المطابقة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-30",
    number: 30,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(22500),
    start: 22500,
    end: 22800,
    chapter: 30,
    labSection: "commands",
    title: "الأوامر history و grep",
    summary:
      "يجمع هذا الفصل بين أمرين عمليين: history لمراجعة الأوامر السابقة و grep للبحث داخل النصوص. يوضح كيف تساعد مراجعة السجل على تكرار عمل سابق بسرعة. والبحث باستخدام grep يختصر وقت قراءة ملفات طويلة.",
    terms: [
      { en: "history & grep", ar: "history لعرض الأوامر السابقة و grep للبحث في النصوص.", example: "history, grep -i word file" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي أمر يعرض قائمة الأوامر التي نفذتها سابقا؟",
        options: ["history", "grep", "clear", "pwd"],
        answer: 0,
        explanation: "history يعرض سجل الأوامر في الجلسة.",
      },
      {
        type: "mcq",
        prompt: "ماذا يفعل grep في ملف نصي؟",
        options: ["يطبع الأسطر التي تطابق نمطا", "يحذف الملف", "ينشئ مستخدما", "يغلق الطرفية"],
        answer: 0,
        explanation: "grep يبحث عن نمط ويطبع الأسطر المطابقة.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-31",
    number: 31,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(22800),
    start: 22800,
    end: 23100,
    chapter: 31,
    title: "إعادة توجيه المخرجات",
    summary:
      "يشرح هذا الفصل إعادة توجيه مخرجات الأوامر إلى ملف بدل عرضها على الشاشة. يوضح الرمز > للكتابة و >> للإضافة في نهاية الملف. الفكرة تستخدم لحفظ النتائج والسجلات بسهولة.",
    terms: [
      { en: "Output Redirection", ar: "إعادة توجيه المخرجات: حفظ ناتج الأمر في ملف.", example: "ls > out.txt" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ماذا يفعل الرمز > مع أمر؟",
        options: ["يكتب مخرج الأمر في ملف", "يقرأ ملفا فقط", "يلغي الأمر", "يغير المالك"],
        answer: 0,
        explanation: "> يعيد توجيه الإخراج القياسي إلى ملف.",
      },
      {
        type: "mcq",
        prompt: "ما الفرق بين > و >>؟",
        options: ["الأول يستبدل محتوى الملف والثاني يضيف إليه", "لا فرق بينهما", "الأول للقراءة والثاني للكتابة", "الأول للأوامر والثاني للملفات"],
        answer: 0,
        explanation: ">> يضيف في نهاية الملف بينما > يبدأ من الصفر.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-32",
    number: 32,
    section: "commands",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(23100),
    start: 23100,
    end: 23280,
    chapter: 32,
    title: "الخطأ القياسي وتشغيل أوامر متعددة",
    summary:
      "يتناول هذا الفصل التمييز بين الإخراج القياسي والخطأ القياسي، ثم تشغيل أكثر من أمر في سطر واحد. يوضح أن الأخطاء تُعرض في قناة منفصلة يمكن التعامل معها. ربط الأوامر بفواصل منقوطة يتيح تنفيذها بالتسلسل.",
    terms: [
      { en: "Standard Error & Running Multiple Commands", ar: "الخطأ القياسي وتشغيل عدة أوامر: قنوات الإخراج وتسلسل الأوامر.", example: "2>, ;" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما القناة التي تُعرض عليها رسائل الخطأ؟",
        options: ["الخطأ القياسي", "الإخراج القياسي فقط", "المدخل القياسي", "الشاشة الرئيسية فقط"],
        answer: 0,
        explanation: "stderr قناة منفصلة عن stdout.",
      },
      {
        type: "mcq",
        prompt: "أي رمز يفصل بين أمرين لتنفيذهما بالتسلسل؟",
        options: ["الفاصلة المنقوطة ;", "النقطة .", "الشرطة -", "النجمة *"],
        answer: 0,
        explanation: "الفاصلة المنقوطة تفصل الأوامر في سطر واحد.",
      },
    ],
    reviewed: false,
  },
  {
    id: "aed-33",
    number: 33,
    section: "bash",
    courseId: AHMED_EID_COURSE_ID,
    youtubeId: AHMED_EID_VIDEO_ID,
    youtube: chapterUrl(23280),
    start: 23280,
    chapter: 33,
    title: "ما التالي؟ سكربتات شيل لينكس",
    summary:
      "يختتم هذا الفصل الدورة بإشارة إلى الخطوة التالية: سكربتات شيل لينكس. يوضح أن الأوامر التي تعلمتها يمكن جمعها في ملف واحد لتنفيذ مهام متكررة. الفصل توجيهي ويفتح الباب لتعلم السكربتات لاحقا.",
    terms: [
      { en: "What's Next? Linux Shell Scripting", ar: "الخطوة التالية: كتابة سكربتات الشيل لأتمتة المهام.", example: "script.sh" },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما المقصود بسكربت الشيل؟",
        options: ["ملف يحتوي أوامر تُنفذ معا", "نوع من الصلاحيات", "محرر صور", "مستودع حزم"],
        answer: 0,
        explanation: "السكربت يجمع أوامر في ملف لتنفيذها تلقائيا.",
      },
      {
        type: "mcq",
        prompt: "ما فائدة السكربتات بعد تعلم الأوامر؟",
        options: ["أتمتة المهام المتكررة", "إلغاء الحاجة إلى الطرفية", "زيادة حجم القرص", "تغيير اسم النظام"],
        answer: 0,
        explanation: "السكربتات توفر الوقت وتقلل تكرار الكتابة.",
      },
    ],
    reviewed: false,
  },
];

export function findAhmedEidChapter(id: string): LinuxVideo | undefined {
  return ahmedEidChapters.find((chapter) => chapter.id === id);
}

export function ahmedEidVideos(): LinuxVideo[] {
  return ahmedEidChapters;
}

export function ahmedEidChaptersInOrder(): LinuxVideo[] {
  return [...ahmedEidChapters].sort((a, b) => a.number - b.number);
}

/** Hooks for the shared Linux route integration. */
export const ALL_ADDED_LINUX_COURSES = [AHMED_EID_COURSE];
export const allAddedLinuxVideos = ahmedEidChapters;
