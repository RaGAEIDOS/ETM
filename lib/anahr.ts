/**
 * @anaHr track data.
 *
 * Source channel: https://www.youtube.com/@anaHr
 * Public channel id: UCLIvNqBJtlcw9ymmRhyAacw
 *
 * Every video stays on YouTube and is embedded through the official player.
 * Nothing is downloaded, re-hosted, mirrored or transcribed. All summaries,
 * terms, examples and battle material below are original ETM writing.
 *
 * Metadata policy: playlist ids, counts, video ids, durations and original
 * titles are real public channel metadata. The pilot summaries are
 * conservative and flagged `reviewed: false` because no caption review was
 * possible. Never invent a missing id or duration.
 */

export const ANAHR_CHANNEL = "https://www.youtube.com/@anaHr";
export const ANAHR_CHANNEL_ID = "UCLIvNqBJtlcw9ymmRhyAacw";
export const ANAHR_CREDIT =
  "Content by @anaHr on YouTube. This platform is not affiliated with this channel.";

export type AnahrTopicId = "math" | "physics" | "cs" | "linux" | "other";

export interface AnahrTopic {
  id: AnahrTopicId;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
}

export const ANAHR_TOPICS: AnahrTopic[] = [
  {
    id: "math",
    title: "الرياضيات",
    titleEn: "Math",
    description: "الحساب والكسور والتفاضل والتكامل، مرتبة كما نشرتها القناة.",
    descriptionEn: "Arithmetic, fractions and calculus, kept in the channel's own order.",
  },
  {
    id: "physics",
    title: "الفيزياء",
    titleEn: "Physics",
    description: "ميكانيكا كلاسيكية ونظرية، بالعربية والإنجليزية.",
    descriptionEn: "Classical and theoretical mechanics, in Arabic and English.",
  },
  {
    id: "cs",
    title: "علوم الحاسوب والبرمجة",
    titleEn: "Computer Science & Programming",
    description: "أساسيات الحاسوب والتفكير الحسابي.",
    descriptionEn: "Computer fundamentals and computational thinking.",
  },
  {
    id: "linux",
    title: "لينكس والمصادر المفتوحة",
    titleEn: "Linux & Open Source",
    description: "نظام لينكس وأدوات المصادر المفتوحة في سلسلة عملية.",
    descriptionEn: "Linux and open-source tools in a practical series.",
  },
  {
    id: "other",
    title: "موضوعات أخرى",
    titleEn: "Other",
    description: "مساحة جاهزة لأي قائمة عامة تُضاف لاحقًا إلى القناة.",
    descriptionEn: "Ready for any public playlist added to the channel later.",
  },
];

export type AnahrPlaylistStatus = "ready" | "metadata-only";

export interface AnahrPlaylist {
  /** Stable URL slug. Never derived from the Arabic title at runtime. */
  id: string;
  topic: AnahrTopicId;
  /** Arabic display title. */
  title: string;
  /** English display title. */
  titleEn: string;
  /** Original channel title, kept verbatim. */
  originalTitle: string;
  description: string;
  descriptionEn: string;
  playlistId: string;
  playlistUrl: string;
  /** Public playlist length at audit time. */
  videoCount: number;
  color: string;
  icon: "sigma" | "function" | "infinity" | "trend" | "integral" | "wave" | "history" | "atom" | "cpu" | "terminal" | "layers";
  status: AnahrPlaylistStatus;
}

const playlist = (
  data: Omit<AnahrPlaylist, "playlistUrl" | "status"> & { status?: AnahrPlaylistStatus },
): AnahrPlaylist => ({
  ...data,
  playlistUrl: `https://www.youtube.com/playlist?list=${data.playlistId}`,
  status: data.status ?? "metadata-only",
});

export const ANAHR_PLAYLISTS: AnahrPlaylist[] = [
  playlist({
    id: "numbers",
    topic: "math",
    title: "التفاضل والتكامل: الأعداد",
    titleEn: "Calculus — Numbers",
    originalTitle: "1-Calculus - Numbers | الأعداد",
    description:
      "الحلقة الأولى في السلسلة: مقدمة التفاضل والتكامل، ثم خصائص الأعداد وأنواعها. هذه القائمة هي التجربة الكاملة الأولى على المنصة.",
    descriptionEn:
      "The first series: a calculus introduction followed by number properties and types. This is the first complete ETM pilot playlist.",
    playlistId: "PL8pYI62gCNsUIR42KUAH7QoUWyYgdCk1J",
    videoCount: 5,
    color: "from-cyan-400 to-emerald-500",
    icon: "sigma",
    status: "ready",
  }),
  playlist({
    id: "functions",
    topic: "math",
    title: "التفاضل والتكامل: الدوال",
    titleEn: "Calculus — Functions",
    originalTitle: "2-Calculus - Functions | الدوال",
    description:
      "قائمة كاملة على قناة @anaHr. سيُستورد كل درس بمحتوى أصلي بعد اعتماد التجربة الأولى.",
    descriptionEn:
      "The full playlist on @anaHr. Each lesson will receive original ETM material after the first pilot is approved.",
    playlistId: "PL8pYI62gCNsVpDO6OZZgix7N4A7i2sH8_",
    videoCount: 13,
    color: "from-cyan-400 to-blue-500",
    icon: "function",
  }),
  playlist({
    id: "limits",
    topic: "math",
    title: "التفاضل والتكامل: النهايات",
    titleEn: "Calculus — Limits",
    originalTitle: "3-Calculus - Limits | النهايات",
    description:
      "قائمة النهايات على القناة. المسار والمحتوى التفاعلي قيد الإعداد.",
    descriptionEn:
      "The channel's limits playlist. The interactive path is being prepared.",
    playlistId: "PL8pYI62gCNsXVvv1jWd-t3O8_l45Vj65x",
    videoCount: 14,
    color: "from-violet-400 to-cyan-500",
    icon: "infinity",
  }),
  playlist({
    id: "continuity",
    topic: "math",
    title: "التفاضل والتكامل: الاتصال",
    titleEn: "Calculus — Continuity",
    originalTitle: "4-Calculus - Continuity | الإتصال",
    description:
      "قائمة الاتصال على القناة. المسار والمحتوى التفاعلي قيد الإعداد.",
    descriptionEn:
      "The channel's continuity playlist. The interactive path is being prepared.",
    playlistId: "PL8pYI62gCNsVzaLoGkHrmM8g-qjtEDv_4",
    videoCount: 14,
    color: "from-emerald-400 to-teal-500",
    icon: "wave",
  }),
  playlist({
    id: "derivatives",
    topic: "math",
    title: "التفاضل والتكامل: المشتقات",
    titleEn: "Calculus — Derivatives",
    originalTitle: "5-Calculus - Derivatives | التفاضل",
    description:
      "قائمة المشتقات على القناة. المسار والمحتوى التفاعلي قيد الإعداد.",
    descriptionEn:
      "The channel's derivatives playlist. The interactive path is being prepared.",
    playlistId: "PL8pYI62gCNsUJvxHc6uzWINUfvdoWSWia",
    videoCount: 21,
    color: "from-cyan-400 to-violet-500",
    icon: "trend",
  }),
  playlist({
    id: "integrals",
    topic: "math",
    title: "التفاضل والتكامل: التكامل",
    titleEn: "Calculus — Integrals",
    originalTitle: "6-Calculus - Integrals | التكامل",
    description:
      "قائمة التكامل على القناة. المسار والمحتوى التفاعلي قيد الإعداد.",
    descriptionEn:
      "The channel's integrals playlist. The interactive path is being prepared.",
    playlistId: "PL8pYI62gCNsW2tmaDJHuqC_U7muWUCdEf",
    videoCount: 13,
    color: "from-violet-400 to-fuchsia-500",
    icon: "integral",
  }),
  playlist({
    id: "trig-equations",
    topic: "math",
    title: "التفاضل والتكامل: المعادلات المثلثية",
    titleEn: "Calculus — Trigonometric Equations",
    originalTitle: "7-Calculus - TrigFunctions | المعادلات المثلثية",
    description:
      "قائمة مختصرة عن الدوال والمعادلات المثلثية. المحتوى قيد الإعداد.",
    descriptionEn:
      "A short playlist on trigonometric functions and equations. Content is being prepared.",
    playlistId: "PL8pYI62gCNsWUhiXetyAEFeJNW4ChNCfH",
    videoCount: 3,
    color: "from-amber-400 to-orange-500",
    icon: "wave",
  }),
  playlist({
    id: "exp-log",
    topic: "math",
    title: "التفاضل والتكامل: الدوال الأسية واللوغاريتمية",
    titleEn: "Calculus — Exponential & Logarithmic Functions",
    originalTitle: "8-Calculus - Exp/Log | الدوال الأسية و اللوغارتمية",
    description:
      "قائمة مختصرة عن الدوال الأسية واللوغاريتمية. المحتوى قيد الإعداد.",
    descriptionEn:
      "A short playlist on exponential and logarithmic functions. Content is being prepared.",
    playlistId: "PL8pYI62gCNsX_vrnlEOR_9fki_gRBTAGd",
    videoCount: 3,
    color: "from-rose-400 to-amber-400",
    icon: "trend",
  }),
  playlist({
    id: "arithmetic",
    topic: "math",
    title: "الحساب",
    titleEn: "Arithmetic",
    originalTitle: "Arithmetic | الحساب",
    description:
      "سلسلة الحساب الأساسي على القناة. المحتوى التفاعلي سيُضاف في المرحلة التالية.",
    descriptionEn:
      "The channel's arithmetic series. Interactive material follows in the next phase.",
    playlistId: "PL8pYI62gCNsWsSWnO7PX5oiGSfAJ9OcDx",
    videoCount: 19,
    color: "from-cyan-400 to-teal-500",
    icon: "sigma",
  }),
  playlist({
    id: "fractions",
    topic: "math",
    title: "الكسور",
    titleEn: "Fractions",
    originalTitle: "Fractions | الكسور",
    description:
      "سلسلة الكسور على القناة. المحتوى التفاعلي سيُضاف بعد اعتماد التجربة.",
    descriptionEn:
      "The channel's fractions series. Interactive material follows after pilot approval.",
    playlistId: "PL8pYI62gCNsXfVcwXprTbJEWxQg3qlUur",
    videoCount: 8,
    color: "from-violet-400 to-pink-500",
    icon: "layers",
  }),
  playlist({
    id: "history-of-numbers",
    topic: "math",
    title: "تاريخ الأعداد",
    titleEn: "History of Numbers",
    originalTitle: "History of Numbers | تاريخ الأعداد",
    description:
      "رحلة في تاريخ الأعداد. المحتوى التفاعلي سيُضاف في المرحلة التالية.",
    descriptionEn:
      "A journey through the history of numbers. Interactive material follows in the next phase.",
    playlistId: "PL8pYI62gCNsVzDRYZw5VvKQplFWCZa4_W",
    videoCount: 9,
    color: "from-amber-400 to-rose-500",
    icon: "history",
  }),
  playlist({
    id: "theoretical-mechanics",
    topic: "physics",
    title: "الفيزياء النظرية: الميكانيكا",
    titleEn: "Theoretical Physics — Mechanics",
    originalTitle: "Theoretical Physics - Mechanics",
    description:
      "قائمة الميكانيكا النظرية. ستحتاج معارك فيزيائية بمطابقة القوانين وإجابات رقمية بتفاوت ٥٪.",
    descriptionEn:
      "The theoretical mechanics playlist. Its battle mode will use formula matching and numeric answers with ±5% tolerance.",
    playlistId: "PL8pYI62gCNsWWFCWDXO0Bm8BpC7VwB78t",
    videoCount: 15,
    color: "from-blue-400 to-violet-500",
    icon: "atom",
  }),
  playlist({
    id: "newtonian-mechanics",
    topic: "physics",
    title: "الميكانيكا النيوتنية",
    titleEn: "Newtonian Mechanics",
    originalTitle: "Newtonian Mechanics | عربي",
    description:
      "قائمة الميكانيكا النيوتنية بالعربية. المحتوى والواجهة التفاعلية قيد الإعداد.",
    descriptionEn:
      "The Arabic Newtonian mechanics playlist. Content and interactive layer are being prepared.",
    playlistId: "PL8pYI62gCNsXyl6qNmOBlYdVQy6RLNItO",
    videoCount: 19,
    color: "from-cyan-400 to-blue-500",
    icon: "atom",
  }),
  playlist({
    id: "computer",
    topic: "cs",
    title: "الحاسوب",
    titleEn: "Computer",
    originalTitle: "Computer",
    description:
      "قائمة أساسيات الحاسوب. ستستخدم معارك توقّع المخرجات وإصلاح الأخطاء.",
    descriptionEn:
      "The computer fundamentals playlist. Its battles will use output prediction and bug fixing.",
    playlistId: "PL8pYI62gCNsWZeum5ynEDd3PtD-C6K4s3",
    videoCount: 7,
    color: "from-emerald-400 to-cyan-500",
    icon: "cpu",
  }),
  playlist({
    id: "linux-system",
    topic: "linux",
    title: "نظام لينكس",
    titleEn: "Linux System",
    originalTitle: "Linux System",
    description:
      "قائمة لينكس العملية. ستعتمد معاركها على مهام في معمل طرفية مُحاكى.",
    descriptionEn:
      "The practical Linux playlist. Its battles will run inside the simulated Terminal Lab.",
    playlistId: "PL8pYI62gCNsWTppELEUCpforC4avEiLox",
    videoCount: 12,
    color: "from-amber-400 to-orange-500",
    icon: "terminal",
  }),
  playlist({
    id: "vim-latex-zathura",
    topic: "linux",
    title: "vim و LaTeX و Zathura",
    titleEn: "vim, LaTeX & Zathura",
    originalTitle: "vim-LaTeX-Zathura",
    description:
      "سلسلة أدوات المصادر المفتوحة لتحرير النصوص وكتابة المستندات. المحتوى قيد الإعداد.",
    descriptionEn:
      "Open-source writing and document tools. Content is being prepared.",
    playlistId: "PL8pYI62gCNsVQcrZ46jXlNePNMJBRVssc",
    videoCount: 6,
    color: "from-teal-400 to-emerald-500",
    icon: "terminal",
  }),
];

export const ANAHR_TOTAL_LISTED_VIDEOS = ANAHR_PLAYLISTS.reduce(
  (sum, item) => sum + item.videoCount,
  0,
);

export type AnahrBattleFocus =
  | "intro"
  | "properties"
  | "identity"
  | "order"
  | "types";

export interface AnahrKeyTerm {
  /** English/mathematical term. */
  term: string;
  /** Original Arabic meaning, not a copied dictionary entry. */
  ar: string;
  example: { ar: string; en: string };
}

export interface AnahrBattleSpec {
  generator: "math";
  focus: AnahrBattleFocus;
  skills: { ar: string; en: string }[];
}

export interface AnahrVideo {
  /** Stable, globally unique ETM lesson id. */
  id: string;
  number: number;
  playlistId: string;
  youtubeId: string;
  /** Arabic learning title. */
  title: string;
  /** English learning title. */
  titleEn: string;
  /** Original public channel title. */
  originalTitle: string;
  section: string;
  sectionEn: string;
  youtube: string;
  /** ISO 8601 duration from the public playlist metadata. */
  duration: string;
  /** 2–4 original Arabic sentences. */
  summary: string;
  /** 2–4 original English sentences. */
  summaryEn: string;
  terms: AnahrKeyTerm[];
  battle: AnahrBattleSpec;
  /** False until a human compares the summary with the actual video. */
  reviewed: boolean;
}

const NUMBERS_LIST = "PL8pYI62gCNsUIR42KUAH7QoUWyYgdCk1J";
const WATCH = "https://www.youtube.com/watch?v=";
const PUBLIC_LESSON_SKILLS = [
  { ar: "ترتيب العمليات", en: "Order of operations" },
  { ar: "التحويلات العددية", en: "Number conversions" },
  { ar: "المنطق البولياني", en: "Boolean logic" },
  { ar: "اكتشاف الخطأ", en: "Error spotting" },
  { ar: "إكمال العبارة", en: "Fill in the blank" },
  { ar: "تصنيف الأعداد", en: "Number classification" },
];

const lesson = (
  data: Omit<AnahrVideo, "youtube" | "battle"> & {
    battleFocus: AnahrBattleFocus;
    battleSkills?: { ar: string; en: string }[];
  },
): AnahrVideo => ({
  ...data,
  youtube: `${WATCH}${data.youtubeId}&list=${NUMBERS_LIST}`,
  battle: {
    generator: "math",
    focus: data.battleFocus,
    skills: data.battleSkills ?? PUBLIC_LESSON_SKILLS,
  },
});

/**
 * Pilot playlist — Calculus: Numbers.
 * Video ids/durations/titles are real. Summaries and terms are original and
 * deliberately conservative (`reviewed: false`) until caption review.
 */
const numbersVideos: AnahrVideo[] = [
  lesson({
    id: "numbers-01",
    number: 1,
    playlistId: "numbers",
    youtubeId: "pqZvxYKSMnc",
    title: "مقدمة التفاضل والتكامل: لماذا ندرس التغيّر؟",
    titleEn: "Calculus introduction: why study change?",
    originalTitle: "Calculus (01) - Intro | التفاضل و التكامل - مقدمة",
    section: "مقدمة السلسلة",
    sectionEn: "Series introduction",
    duration: "PT32M23S",
    summary:
      "حلقة تمهيدية تشرح أن التفاضل والتكامل يدرسان التغيّر والتراكم، لا الأعداد الثابتة وحدها. تعرّفك إلى الأسئلة التي يعالجها كل فرع، مثل السرعة اللحظية والمساحة تحت منحنى، ثم تمهد لخصائص الأعداد التي تبني عليها السلسلة. الملخص مستنتج من عنوان الحلقة، فراجعه مع الفيديو.",
    summaryEn:
      "An introductory episode that frames calculus as the study of change and accumulation, not isolated numbers. It presents the kinds of questions each branch answers, such as instantaneous speed and area under a curve, then prepares the number properties used later in the series. This summary is based on the episode title, so review it alongside the video.",
    terms: [
      {
        term: "Calculus",
        ar: "حساب التفاضل والتكامل؛ دراسة التغيّر والتراكم رياضيًا.",
        example: {
          ar: "يساعدنا التفاضل والتكامل على الانتقال من المتوسط إلى المعدل اللحظي.",
          en: "Calculus moves us from an average rate to an instantaneous rate.",
        },
      },
      {
        term: "Derivative",
        ar: "المشتقة؛ معدل التغيّر اللحظي لدالة عند نقطة.",
        example: {
          ar: "مشتقة الموقع بالنسبة للزمن تعطي السرعة.",
          en: "The derivative of position with respect to time gives velocity.",
        },
      },
      {
        term: "Integral",
        ar: "التكامل؛ تجميع كميات صغيرة متصلة للحصول على كل.",
        example: {
          ar: "التكامل يجمع مساحات صغيرة تحت المنحنى.",
          en: "The integral adds tiny areas under a curve.",
        },
      },
      {
        term: "Function",
        ar: "الدالة؛ قاعدة تربط كل مدخل بمخرج واحد.",
        example: {
          ar: "الدالة f(x)=x² تربط كل عدد بمربعه.",
          en: "The function f(x)=x² maps each number to its square.",
        },
      },
      {
        term: "Rate of change",
        ar: "معدل التغيّر؛ مقدار تغيّر كمية مقابل تغيّر كمية أخرى.",
        example: {
          ar: "السرعة هي معدل تغيّر المسافة بالنسبة للزمن.",
          en: "Speed is the rate of change of distance with respect to time.",
        },
      },
    ],
    battleFocus: "intro",
    reviewed: false,
  }),
  lesson({
    id: "numbers-02",
    number: 2,
    playlistId: "numbers",
    youtubeId: "mTLr374CB8U",
    title: "خصائص الأعداد (١): الإغلاق والإبدال والتجميع",
    titleEn: "Number properties 1: closure, commutativity and associativity",
    originalTitle:
      "Calculus (02) - properties of numbers 1 | 1 التفاضل و التكامل - خصائص الأعداد",
    section: "خصائص الأعداد",
    sectionEn: "Number properties",
    duration: "PT22M16S",
    summary:
      "تبدأ الحلقة سلسلة خصائص الأعداد بثلاث أفكار أساسية: بقاء الناتج داخل المجموعة نفسها، وتغيير ترتيب الحدود، وتغيير طريقة تجميعها. توضح بأمثلة متى يظل الناتج كما هو ومتى تنهار القاعدة، خصوصًا عند الطرح والقسمة. الملخص مبني على عنوان الحلقة ولا يغطي كل الأمثلة.",
    summaryEn:
      "The first number-properties episode introduces three core ideas: staying inside the same number set, changing the order of operands, and changing how operands are grouped. Examples show when the result stays the same and when the rule fails, especially with subtraction and division. The summary is based on the episode title and does not cover every example.",
    terms: [
      {
        term: "Closure",
        ar: "الإغلاق؛ أن يبقى ناتج العملية داخل المجموعة نفسها.",
        example: {
          ar: "جمع عددين صحيحين يعطي عددًا صحيحًا دائمًا.",
          en: "Adding two integers always gives an integer.",
        },
      },
      {
        term: "Commutative property",
        ar: "خاصية الإبدال؛ تغيير ترتيب الطرفين دون تغيير الناتج.",
        example: {
          ar: "في الجمع: ٣+٥ تساوي ٥+٣.",
          en: "For addition, 3+5 equals 5+3.",
        },
      },
      {
        term: "Associative property",
        ar: "خاصية التجميع؛ تغيير الأقواس دون تغيير الناتج.",
        example: {
          ar: "في الجمع: (٢+٣)+٤ تساوي ٢+(٣+٤).",
          en: "For addition, (2+3)+4 equals 2+(3+4).",
        },
      },
      {
        term: "Set",
        ar: "المجموعة؛ تجميع لعناصر محددة تجمعها خاصية مشتركة.",
        example: {
          ar: "مجموعة الأعداد الطبيعية تبدأ عادة من ١.",
          en: "The set of natural numbers usually starts at 1.",
        },
      },
    ],
    battleFocus: "properties",
    reviewed: false,
  }),
  lesson({
    id: "numbers-03",
    number: 3,
    playlistId: "numbers",
    youtubeId: "Vd_O5-0Eexg",
    title: "خصائص الأعداد (٢): المحايد والنظير والمعكوس",
    titleEn: "Number properties 2: identity, inverses and opposites",
    originalTitle:
      "Calculus (03) - properties of numbers 2 | التفاضل و التكامل - خصائص الأعداد 2",
    section: "خصائص الأعداد",
    sectionEn: "Number properties",
    duration: "PT24M5S",
    summary:
      "تنتقل الحلقة إلى العناصر التي تترك العدد دون تغيير، وإلى الأعداد التي تلغي أثره عند الجمع أو الضرب. تفرّق بين النظير الجمعي والمعكوس الضربي، وتشرح لماذا لا يوجد معكوس ضربي للصفر. المحتوى مبني على العنوان فقط وينتظر مراجعة بشرية.",
    summaryEn:
      "This episode moves to the elements that leave a number unchanged and the values that cancel its effect under addition or multiplication. It distinguishes the additive inverse from the multiplicative inverse and explains why zero has no multiplicative inverse. The material is title-based and awaits human review.",
    terms: [
      {
        term: "Identity element",
        ar: "العنصر المحايد؛ عنصر لا يغيّر ناتج العملية.",
        example: {
          ar: "الصفر محايد للجمع، والواحد محايد للضرب.",
          en: "Zero is the additive identity and one is the multiplicative identity.",
        },
      },
      {
        term: "Additive inverse",
        ar: "النظير الجمعي؛ العدد الذي مجموعه مع عدد آخر يساوي صفرًا.",
        example: {
          ar: "النظير الجمعي للعدد ٧ هو −٧.",
          en: "The additive inverse of 7 is −7.",
        },
      },
      {
        term: "Multiplicative inverse",
        ar: "النظير الضربي؛ العدد الذي حاصل ضربه في عدد آخر يساوي واحدًا.",
        example: {
          ar: "النظير الضربي للعدد ٤ هو ١/٤.",
          en: "The multiplicative inverse of 4 is 1/4.",
        },
      },
      {
        term: "Equation",
        ar: "المعادلة؛ عبارة رياضية تساوي بين طرفين.",
        example: {
          ar: "المعادلة x+3=8 حلها x=5.",
          en: "The equation x+3=8 has the solution x=5.",
        },
      },
    ],
    battleFocus: "identity",
    reviewed: false,
  }),
  lesson({
    id: "numbers-04",
    number: 4,
    playlistId: "numbers",
    youtubeId: "9H33cM6t1k4",
    title: "خصائص الأعداد (٣): التوزيع والترتيب والإشارات",
    titleEn: "Number properties 3: distribution, order and signs",
    originalTitle:
      "Calculus (04) - properties of numbers 3 | التفاضل و التكامل - خصائص الأعداد 3",
    section: "خصائص الأعداد",
    sectionEn: "Number properties",
    duration: "PT21M29S",
    summary:
      "تكمل الحلقة سلسلة الخصائص بربط الضرب بالجمع من خلال خاصية التوزيع، ثم تناقش ترتيب الأعداد وأثره على المتباينات. تتناول أيضًا التعامل مع الإشارات والقيمة المطلقة عند التبسيط. الملخص مستنتج من العنوان وينتظر التحقق من الفيديو.",
    summaryEn:
      "The episode completes the properties series by connecting multiplication with addition through distribution, then discusses number order and its effect on inequalities. It also addresses signs and absolute value during simplification. The summary is inferred from the title and awaits video verification.",
    terms: [
      {
        term: "Distributive property",
        ar: "خاصية التوزيع؛ ضرب عامل خارجي في كل حد داخل الأقواس.",
        example: {
          ar: "٣(س+٢) تساوي ٣س+٦.",
          en: "3(x+2) equals 3x+6.",
        },
      },
      {
        term: "Inequality",
        ar: "المتباينة؛ علاقة ترتيب بين مقدارين مثل أصغر أو أكبر.",
        example: {
          ar: "ضرب طرفي متباينة في عدد سالب يعكس اتجاهها.",
          en: "Multiplying both sides of an inequality by a negative flips its direction.",
        },
      },
      {
        term: "Absolute value",
        ar: "القيمة المطلقة؛ بُعد العدد عن الصفر دون النظر إلى إشارته.",
        example: {
          ar: "القيمة المطلقة لسالب ٧ هي ٧.",
          en: "The absolute value of negative 7 is 7.",
        },
      },
      {
        term: "Sign",
        ar: "الإشارة؛ موجبة أو سالبة وتحدد اتجاه العدد على خط الأعداد.",
        example: {
          ar: "حاصل ضرب عددين سالبين عدد موجب.",
          en: "The product of two negative numbers is positive.",
        },
      },
    ],
    battleFocus: "order",
    reviewed: false,
  }),
  lesson({
    id: "numbers-05",
    number: 5,
    playlistId: "numbers",
    youtubeId: "olMTqw-JJr8",
    title: "أنواع الأعداد: من الطبيعي إلى الحقيقي",
    titleEn: "Types of numbers: from natural to real",
    originalTitle:
      "Calculus (05) - Types of Numbers | التفاضل و التكامل - أنواع الأعداد",
    section: "أنواع الأعداد",
    sectionEn: "Number types",
    duration: "PT22M41S",
    summary:
      "تعرّف الحلقة مجموعات الأعداد الأساسية: الطبيعية والصحيحة والنسبية وغير النسبية، وصولًا إلى الأعداد الحقيقية. توضح كيف تتداخل هذه المجموعات وكيف يساعد تصنيف العدد في اختيار العملية المناسبة. الملخص مبني على عنوان الحلقة فقط.",
    summaryEn:
      "The episode introduces the main number sets: natural, integer, rational and irrational, up to the real numbers. It shows how the sets nest and how classifying a number helps choose the right operation. The summary is based on the episode title only.",
    terms: [
      {
        term: "Natural numbers",
        ar: "الأعداد الطبيعية؛ أعداد العد مثل ١ و٢ و٣.",
        example: {
          ar: "عدد التفاحات في سلة يمكن تمثيله بعدد طبيعي.",
          en: "The number of apples in a basket can be represented by a natural number.",
        },
      },
      {
        term: "Integer",
        ar: "العدد الصحيح؛ عدد طبيعي أو سالب أو صفر بلا كسر.",
        example: {
          ar: "−٣ و٠ و٨ كلها أعداد صحيحة.",
          en: "−3, 0 and 8 are all integers.",
        },
      },
      {
        term: "Rational number",
        ar: "العدد النسبي؛ عدد يمكن كتابته ككسر من عددين صحيحين.",
        example: {
          ar: "٠٫٧٥ عدد نسبي لأنه يساوي ٣/٤.",
          en: "0.75 is rational because it equals 3/4.",
        },
      },
      {
        term: "Irrational number",
        ar: "العدد غير النسبي؛ عدد حقيقي لا يمكن كتابته ككسر بسيط.",
        example: {
          ar: "الجذر التربيعي لاثنين عدد غير نسبي.",
          en: "The square root of two is irrational.",
        },
      },
      {
        term: "Real number",
        ar: "العدد الحقيقي؛ كل عدد يقع على خط الأعداد.",
        example: {
          ar: "كل عدد نسبي هو أيضًا عدد حقيقي.",
          en: "Every rational number is also a real number.",
        },
      },
    ],
    battleFocus: "types",
    reviewed: false,
  }),
];

export const ANAHR_VIDEOS: AnahrVideo[] = numbersVideos;

export function findAnahrPlaylist(id: string | undefined): AnahrPlaylist | undefined {
  return ANAHR_PLAYLISTS.find((item) => item.id === id);
}

export function anahrVideosOfPlaylist(playlistId: string): AnahrVideo[] {
  return ANAHR_VIDEOS.filter((video) => video.playlistId === playlistId).sort(
    (a, b) => a.number - b.number,
  );
}

export function findAnahrVideo(id: string | undefined): AnahrVideo | undefined {
  return ANAHR_VIDEOS.find((video) => video.id === id);
}

/** Ready lessons in public curriculum order: playlist order, then lesson number. */
export const orderedAnahrVideos: AnahrVideo[] = ANAHR_PLAYLISTS.flatMap((item) =>
  item.status === "ready" ? anahrVideosOfPlaylist(item.id) : [],
);

export function anahrTopic(id: AnahrTopicId): AnahrTopic {
  return ANAHR_TOPICS.find((topic) => topic.id === id) ?? ANAHR_TOPICS[0];
}

/** Exact message every @anaHr page renders; do not paraphrase. */
export function anahrCreditText(): string {
  return ANAHR_CREDIT;
}
