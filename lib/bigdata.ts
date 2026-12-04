/**
 * بالعربي Big Data track data.
 *
 * Source channel: https://www.youtube.com/@bigdata4756
 * Public channel id: UCFEnFy6vRzxYXslnY6mEweQ
 *
 * Metadata (playlist ids, playlist counts, video ids, durations and original
 * titles) is real public channel data from out/bigdata-linux/metadata.json.
 * Every video stays on YouTube and is embedded through the official player;
 * nothing is downloaded, re-hosted or transcribed.
 *
 * Summaries, terms and practice items below are ORIGINAL ETM writing inferred
 * only from the public video titles — no captions were available. They stay
 * `reviewed: false` until a human compares them with the actual videos.
 * `embeddable: true` reflects a positive oEmbed iframe signal; no YouTube API
 * key was available, so embeddability is unverified.
 */

export const BIGDATA_CHANNEL = "https://www.youtube.com/@bigdata4756";
export const BIGDATA_CHANNEL_ID = "UCFEnFy6vRzxYXslnY6mEweQ";
export const BIGDATA_CREDIT =
  "Content by بالعربي Big Data on YouTube. This platform is not affiliated with بالعربي Big Data.";

export type BigdataPlaylistStatus = "ready" | "metadata-only";

export interface BigdataPlaylist {
  /** Stable URL slug. Never derived from the Arabic title at runtime. */
  id: string;
  /** Arabic display title. */
  title: string;
  /** English display title. */
  titleEn: string;
  /** Original channel playlist title, kept verbatim. */
  originalTitle: string;
  description: string;
  descriptionEn: string;
  playlistId: string;
  playlistUrl: string;
  /** Public playlist length at audit time. */
  videoCount: number;
  status: BigdataPlaylistStatus;
  icon: "layers" | "function" | "sigma" | "cpu" | "terminal";
  color: string;
}

const playlist = (data: Omit<BigdataPlaylist, "playlistUrl">): BigdataPlaylist => ({
  ...data,
  playlistUrl: `https://www.youtube.com/playlist?list=${data.playlistId}`,
});

export const BIGDATA_PLAYLISTS: BigdataPlaylist[] = [
  playlist({
    id: "data-engineering",
    title: "هندسة البيانات",
    titleEn: "Data Engineering",
    originalTitle: "Data Engineering",
    description:
      "قائمة هندسة البيانات على القناة، وتضم ثلاث حلقات عن الحاويات وقواعد البيانات ولينكس. هذه القائمة هي التجربة الكاملة الأولى على المنصة.",
    descriptionEn:
      "The channel's data engineering playlist: three lessons on containers, databases and Linux. This is the first complete pilot on the platform.",
    playlistId: "PLrooD4hY1QqADSWBJISGAq_qEPIed550b",
    videoCount: 3,
    status: "ready",
    icon: "layers",
    color: "from-cyan-400 to-blue-500",
  }),
  playlist({
    id: "data-science",
    title: "علم البيانات",
    titleEn: "Data Science",
    originalTitle: "Data Science",
    description:
      "قائمة علم البيانات على القناة: أدوات العمل، وتحكم الإصدارات، وأساسيات بايثون، ثم التحليل الاستكشافي. كل الدروس الستة متاحة بملخصات ومصطلحات وتدريبات أصلية.",
    descriptionEn:
      "The channel's data science playlist covers working tools, version control, Python basics and exploratory analysis. All six lessons are available with original summaries, terms and practice.",
    playlistId: "PLrooD4hY1QqDjPYUvDsxjfh9np7DjBwAg",
    videoCount: 6,
    status: "ready",
    icon: "function",
    color: "from-violet-400 to-cyan-500",
  }),
  playlist({
    id: "data-analysis",
    title: "تحليل البيانات",
    titleEn: "Data Analysis",
    originalTitle: "Data Analysis",
    description:
      "قائمة تحليل البيانات على القناة. معرّف القائمة وعدد حلقاتها معروفان، وسيُضاف المحتوى التفاعلي في المرحلة التالية.",
    descriptionEn:
      "The channel's data analysis playlist. Its id and count are known; interactive material will follow in the next phase.",
    playlistId: "PLrooD4hY1QqCCAbHdQTJ-BpVFQlCu_Pg1",
    videoCount: 4,
    status: "metadata-only",
    icon: "sigma",
    color: "from-emerald-400 to-teal-500",
  }),
  playlist({
    id: "data-engineering-2",
    title: "هندسة البيانات - الجزء الثاني",
    titleEn: "Data Engineering — Part 2",
    originalTitle: "Data Engineering",
    description:
      "قائمة هندسة البيانات الثانية على القناة، وتضم إحدى عشرة حلقة. سُجلت بياناتها العامة، وسيُجهز مسارها التفاعلي لاحقًا.",
    descriptionEn:
      "The channel's second data engineering playlist holds eleven videos. Its public metadata is recorded; the interactive path will be prepared later.",
    playlistId: "PLrooD4hY1QqAK5pbBpcthLuMa-cXnXJLE",
    videoCount: 11,
    status: "metadata-only",
    icon: "cpu",
    color: "from-amber-400 to-orange-500",
  }),
];

export const BIGDATA_TOTAL_LISTED_VIDEOS = BIGDATA_PLAYLISTS.reduce(
  (sum, item) => sum + item.videoCount,
  0,
);

export interface BigdataKeyTerm {
  /** English technical term. */
  term: string;
  /** Original Arabic meaning, not a copied dictionary entry. */
  ar: string;
  example: { ar: string; en: string };
}

/** Practice items matched to a technical audience. Exactly one correct answer each. */
export type BigdataPracticeItem =
  | {
      type: "mcq";
      prompt: string;
      promptEn: string;
      options: string[];
      optionsEn: string[];
      answer: number;
      explanation: string;
      explanationEn: string;
    }
  | {
      type: "cmd";
      prompt: string;
      promptEn: string;
      answer: string;
      accept: string[];
      explanation: string;
      explanationEn: string;
    };

export type BigdataSectionId =
  | "docker"
  | "databases"
  | "linux"
  | "tools"
  | "git"
  | "python"
  | "analysis";

/** Arabic section labels for the course list; English lives on each lesson. */
export const BIGDATA_SECTION_AR: Record<BigdataSectionId, string> = {
  docker: "الحاويات والتنسيق",
  databases: "قواعد البيانات وSQL",
  linux: "لينكس للمهندسين",
  tools: "أدوات المطور",
  git: "Git وGitHub",
  python: "أساسيات بايثون",
  analysis: "التحليل الاستكشافي",
};

export interface BigdataVideo {
  /** Stable, globally unique ETM lesson id ("bd-01" … "bd-09"). */
  id: string;
  number: number;
  playlistId: string;
  youtubeId: string;
  /** Full watch URL incl. &list= for "watch on YouTube" links. */
  youtube: string;
  /** Arabic learning title. */
  title: string;
  /** English learning title. */
  titleEn: string;
  /** Original public channel title, kept verbatim. */
  originalTitle: string;
  section: BigdataSectionId;
  sectionEn: string;
  /** ISO 8601 duration from the public playlist metadata. */
  duration: string;
  /** 2–4 original Arabic sentences. */
  summary: string;
  /** 2–4 original English sentences. */
  summaryEn: string;
  terms: BigdataKeyTerm[];
  practice: BigdataPracticeItem[];
  /** False until a human compares the summary with the actual video. */
  reviewed: boolean;
  /** Positive oEmbed iframe signal; embeddability is still unverified. */
  embeddable: boolean;
}

const WATCH = "https://www.youtube.com/watch?v=";

const lesson = (data: Omit<BigdataVideo, "youtube">): BigdataVideo => ({
  ...data,
  youtube: `${WATCH}${data.youtubeId}&list=${data.playlistId}`,
});

/**
 * Nine curated lessons: the three videos of "data-engineering" followed by the
 * six videos of "data-science" (the shared Docker video appears in both lists).
 * Ids, video ids, durations and original titles are real; all learning text is
 * original and deliberately conservative (`reviewed: false`).
 */
const dataEngineeringVideos: BigdataVideo[] = [
  lesson({
    id: "bd-01",
    number: 1,
    playlistId: "data-engineering",
    youtubeId: "PrusdhS2lmo",
    title: "دوكر وكوبرنيتس: صندوق يجمع تطبيقاتك",
    titleEn: "Docker and Kubernetes: containers and orchestration",
    originalTitle: "Docker and Kubernetes | العلبة دي فيها سوعبان",
    section: "docker",
    sectionEn: "Containers & orchestration",
    duration: "PT10H20M1S",
    summary:
      "يناقش الفيديو فكرة تعبئة التطبيق داخل حاوية دوكر، ثم إدارة هذه الحاويات عند تعددها باستخدام كوبرنيتس. يربط العنوان بين الصندوق الذي يضم الأجزاء المتفرقة وبين سهولة تشغيل التطبيق في بيئات مختلفة. الملخص مستنتج من عنوان الحلقة فقط، ولم تُراجع التفاصيل داخل الفيديو.",
    summaryEn:
      "The episode introduces the idea of packaging an application into a Docker container and then managing many containers with Kubernetes. The title uses a box as an image for keeping scattered parts together so the same app can run in different environments. This summary is inferred from the public title only and was not checked against the video.",
    terms: [
      {
        term: "Container",
        ar: "حاوية: وحدة برمجية تضم التطبيق وكل ما يحتاجه للتشغيل.",
        example: {
          ar: "ننشئ حاوية للتطبيق ثم نستنسخها على خوادم أخرى.",
          en: "We build one container for the app and copy it to other servers.",
        },
      },
      {
        term: "Orchestration",
        ar: "التنسيق: إدارة تشغيل عدة حاويات وجدولتها ومراقبتها.",
        example: {
          ar: "تتولى أداة التنسيق إعادة تشغيل حاوية توقفت.",
          en: "The orchestrator restarts a container that stopped.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الغرض الأساسي من دوكر كما يوحي عنوان الفيديو؟",
        promptEn: "What is the main purpose of Docker suggested by the video title?",
        options: [
          "تعبئة التطبيق وتبعياته داخل حاوية",
          "كتابة استعلامات قاعدة بيانات",
          "إدارة المستخدمين والصلاحيات",
          "رسم مخططات التحليل",
        ],
        optionsEn: [
          "Packaging the app and its dependencies into a container",
          "Writing database queries",
          "Managing users and permissions",
          "Drawing analysis charts",
        ],
        answer: 0,
        explanation: "دوكر أداة حاويات، والعنوان يربطها بتجميع مكونات التطبيق في صندوق واحد.",
        explanationEn: "Docker is a container tool, and the title frames it as one box holding the app's parts.",
      },
      {
        type: "cmd",
        prompt: "اكتب أمرًا بإيقاف كل الحاويات الشغالة باستخدام دوكر.",
        promptEn: "Write a Docker command that stops every running container.",
        answer: "docker stop $(docker ps -q)",
        accept: ["docker stop $(docker ps -q)", "docker stop $(docker ps --quiet)"],
        explanation: "يعرض docker ps -q معرّفات الحاويات الشغالة، ثم يمررها docker stop لإيقافها.",
        explanationEn: "`docker ps -q` lists running container IDs and `docker stop` stops them.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-02",
    number: 2,
    playlistId: "data-engineering",
    youtubeId: "kb-_GbpH3sQ",
    title: "لغة SQL لتحليل البيانات: حين يصبح الفيل والدرفيل صديقين",
    titleEn: "Using SQL for data analysis",
    originalTitle: "SQL for Data Analysis | شاهد كيف أصبح الفيل والدرفيل أصدقاء",
    section: "databases",
    sectionEn: "Databases & SQL",
    duration: "PT10H20M6S",
    summary:
      "يركز الفيديو على استخدام لغة SQL في تحليل البيانات وتحويل الجداول المخزنة إلى إجابات مفيدة. يستخدم العنوان صورة الفيل والدرفيل للتعبير عن التقاء طرفين مختلفين داخل استعلام واحد. ما ورد هنا مستنتج من العنوان، ولم تُراجع الأمثلة العملية في الفيديو.",
    summaryEn:
      "The video focuses on using SQL to turn stored tables into useful analysis results. Its title uses the elephant and the dolphin as an image for two different sides meeting inside one query. Everything here is inferred from the title and the practical examples were not reviewed.",
    terms: [
      {
        term: "SQL",
        ar: "لغة استعلامات منظمة لتخزين البيانات واسترجاعها وتحليلها.",
        example: {
          ar: "نكتب استعلامًا لاستخراج المبيعات حسب الشهر.",
          en: "We write a query to pull sales by month.",
        },
      },
      {
        term: "Query",
        ar: "الاستعلام: طلب مكتوب بلغة SQL للحصول على بيانات تحقق شرطًا معينًا.",
        example: {
          ar: "الاستعلام الذي يستخدم WHERE يرجع الصفوف المحققة للشرط.",
          en: "A query with WHERE returns only the rows that match the condition.",
        },
      },
      {
        term: "Join",
        ar: "الربط: دمج صفوف من جدولين اعتمادًا على عمود مشترك.",
        example: {
          ar: "نربط جدول العملاء بجدول الطلبات عبر معرّف العميل.",
          en: "We join the customers table to the orders table on the customer id.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي عبارة SQL تختار الأعمدة المطلوبة من جدول؟",
        promptEn: "Which SQL clause selects the columns to return from a table?",
        options: ["SELECT", "WHERE", "GROUP BY", "ORDER BY"],
        optionsEn: ["SELECT", "WHERE", "GROUP BY", "ORDER BY"],
        answer: 0,
        explanation: "تحدد عبارة SELECT الأعمدة، بينما WHERE للشرط وGROUP BY للتجميع.",
        explanationEn: "SELECT chooses columns; WHERE filters rows and GROUP BY groups them.",
      },
      {
        type: "cmd",
        prompt: "اكتب استعلامًا يعرض كل الصفوف من جدول sales.",
        promptEn: "Write a query that returns every row from the sales table.",
        answer: "SELECT * FROM sales;",
        accept: ["SELECT * FROM sales;", "select * from sales;"],
        explanation: "النجمة تعني كل الأعمدة، وFROM يحدد الجدول المطلوب.",
        explanationEn: "The star means all columns and FROM names the table.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-03",
    number: 3,
    playlistId: "data-engineering",
    youtubeId: "gojeTqXdBH0",
    title: "لينكس لمهندسي البيانات: البطريق الذي يعظ",
    titleEn: "Linux for data engineers: the penguin's advice",
    originalTitle: "Linux for Data Engineers | البطريق العضاض يعظ",
    section: "linux",
    sectionEn: "Linux for engineers",
    duration: "PT11H24M48S",
    summary:
      "يقدم الفيديو لينكس من زاوية مهندس البيانات: لماذا يحتاج إلى بيئة سطر أوامر موثوقة لتشغيل الوظائف ومعالجة الملفات. يستحضر العنوان البطريق رمز لينكس في صورة ناصح يعظ المتعلمين. ما هنا مستنتج من العنوان فقط ولم تُراجع الخطوات العملية.",
    summaryEn:
      "The video presents Linux from a data engineer's point of view: why a reliable command-line environment matters for running jobs and handling files. The title plays on the penguin mascot as a figure giving advice to learners. This text comes from the title alone and the practical walkthrough was not reviewed.",
    terms: [
      {
        term: "Shell",
        ar: "الصدفة: واجهة نصية لإصدار الأوامر للنظام وتشغيل البرامج.",
        example: {
          ar: "نستخدم الصدفة لتشغيل سكربت معالجة البيانات.",
          en: "We use the shell to run a data-processing script.",
        },
      },
      {
        term: "Cron",
        ar: "مجدول مهام في لينكس ينفذ أوامر في أوقات محددة.",
        example: {
          ar: "نجدول نسخ الملفات كل ليلة عبر cron.",
          en: "We schedule a nightly file backup with cron.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي أمر لينكس يعرض محتويات مجلد؟",
        promptEn: "Which Linux command lists the contents of a folder?",
        options: ["ls", "cd", "pwd", "rm"],
        optionsEn: ["ls", "cd", "pwd", "rm"],
        answer: 0,
        explanation: "الأمر ls يعرض ملفات المجلد الحالي، بينما cd يغير المجلد وpwd يعرض المسار.",
        explanationEn: "ls lists files in the current folder, cd changes folder and pwd prints the path.",
      },
      {
        type: "cmd",
        prompt: "اكتب أمرًا لعرض قائمة الملفات في المجلد الحالي مع التفاصيل.",
        promptEn: "Write a command that lists files in the current folder with details.",
        answer: "ls -l",
        accept: ["ls -l", "ls -la"],
        explanation: "الخيار l يعرض تفاصيل مثل الصلاحيات والحجم.",
        explanationEn: "The -l option shows details such as permissions and size.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
];

const dataScienceVideos: BigdataVideo[] = [
  lesson({
    id: "bd-04",
    number: 4,
    playlistId: "data-science",
    youtubeId: "DsJOSKyxqMc",
    title: "محرر فيجوال ستوديو كود: على أي شيء نكتب الكود؟",
    titleEn: "Visual Studio Code: where do we write the code?",
    originalTitle: "Visual Studio Code | هنشخبط الكود على إيه؟",
    section: "tools",
    sectionEn: "Developer tools",
    duration: "PT57M22S",
    summary:
      "يُعرّف الفيديو بمحرر فيجوال ستوديو كود بوصفه المكان الذي يُكتب فيه الكود أثناء تعلم علم البيانات. يطرح العنوان سؤال اختيار الأداة المناسبة قبل البدء في كتابة السكربتات. المحتوى هنا مستنتج من العنوان ولم تُراجع خطوات الاستخدام داخل الفيديو.",
    summaryEn:
      "The video introduces Visual Studio Code as the place where code is written while learning data science. The title poses the practical question of choosing an editor before starting to write scripts. This text is inferred from the title and the on-screen steps were not reviewed.",
    terms: [
      {
        term: "Editor",
        ar: "محرر نصوص: برنامج لكتابة الكود وتعديله وتنظيم ملفات المشروع.",
        example: {
          ar: "نفتح ملف بايثون في المحرر قبل تشغيله.",
          en: "We open a Python file in the editor before running it.",
        },
      },
      {
        term: "Extension",
        ar: "إضافة تضيف ميزات للمحرر مثل دعم لغة أو أدوات تنسيق.",
        example: {
          ar: "نثبت إضافة دعم بايثون لتلوين الكود.",
          en: "We install the Python extension for syntax highlighting.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما وظيفة محرر الكود كما يوحي عنوان الفيديو؟",
        promptEn: "What is the role of a code editor suggested by the video title?",
        options: ["كتابة السكربتات وتعديلها", "حذف قاعدة البيانات", "إرسال البريد", "تصميم الشعار"],
        optionsEn: [
          "Writing and editing scripts",
          "Deleting a database",
          "Sending email",
          "Designing a logo",
        ],
        answer: 0,
        explanation: "المحرر بيئة كتابة الكود، لا أداة لحذف البيانات.",
        explanationEn: "An editor is where you write code, not a tool for deleting data.",
      },
      {
        type: "cmd",
        prompt: "اكتب الأمر الذي يفتح محرر فيجوال ستوديو كود من الطرفية.",
        promptEn: "Write the command that opens Visual Studio Code from the terminal.",
        answer: "code .",
        accept: ["code .", "code"],
        explanation: "الأمر code يفتح المحرر، والنقطة تفتح المجلد الحالي.",
        explanationEn: "The `code` command launches the editor and `.` opens the current folder.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-05",
    number: 5,
    playlistId: "data-science",
    youtubeId: "Q6G-J54vgKc",
    title: "جيت وجيت هاب: اكتب الكود وأنت مطمئن",
    titleEn: "Git and GitHub: writing code with confidence",
    originalTitle: "Git and GitHub | شخبط وانت متطمن",
    section: "git",
    sectionEn: "Git & GitHub",
    duration: "PT5H59M50S",
    summary:
      "يتناول الفيديو استخدام جيت وجيت هاب لحفظ مراحل العمل على الكود والعودة إلى أي نسخة عند الحاجة. يربط العنوان بين أدوات التحكم في الإصدارات والشعور بالاطمئنان أثناء التعديل. المعلومات هنا مستنتجة من العنوان ولم تُقارن بما ورد في الفيديو.",
    summaryEn:
      "The video covers Git and GitHub as a way to save code history and return to an earlier version when needed. The title connects version control with the confidence to keep changing code. This summary is inferred from the title and was not compared with the video itself.",
    terms: [
      {
        term: "Commit",
        ar: "لقطة محفوظة لتغييرات الكود في سجل الإصدارات.",
        example: {
          ar: "ننشئ لقطة بعد إتمام تعديل صغير.",
          en: "We create a commit after finishing a small change.",
        },
      },
      {
        term: "Repository",
        ar: "مستودع: مكان يحفظ ملفات المشروع وسجل تغييراته.",
        example: {
          ar: "نرفع المستودع إلى جيت هاب لمشاركته.",
          en: "We push the repository to GitHub to share it.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الغرض من أمر commit في جيت؟",
        promptEn: "What is the purpose of commit in Git?",
        options: [
          "حفظ لقطة للتغييرات",
          "حذف السجل بالكامل",
          "تغيير اسم الفرع فقط",
          "تشغيل الخادم",
        ],
        optionsEn: [
          "Saving a snapshot of the changes",
          "Deleting the whole history",
          "Only renaming the branch",
          "Starting the server",
        ],
        answer: 0,
        explanation: "commit يسجل تغييراتك في تاريخ المشروع.",
        explanationEn: "A commit records your changes in the project history.",
      },
      {
        type: "cmd",
        prompt: "اكتب أمر جيت الذي يُظهر حالة الملفات المعدّلة.",
        promptEn: "Write the Git command that shows the state of modified files.",
        answer: "git status",
        accept: ["git status", "git status -s"],
        explanation: "يعرض git status الملفات المعدّلة وغير المتعقّبة.",
        explanationEn: "git status shows modified and untracked files.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-06",
    number: 6,
    playlistId: "data-science",
    youtubeId: "XKQaCF_Om8o",
    title: "أساسيات بايثون - الجزء الأول: جحر السوعبان",
    titleEn: "Python basics — Part 1",
    originalTitle: "Python - The Basics - Part 1 | جحر السوعبان",
    section: "python",
    sectionEn: "Python basics",
    duration: "PT2H35M53S",
    summary:
      "الحلقة الأولى من سلسلة أساسيات بايثون تضع الأسس الأولى للغة التي يستخدمها عالم البيانات. يوحي العنوان بالبدء من نقطة صغيرة والبناء منها، تمامًا كما يبدأ المتعلم بأول سطر كود. لا تتضمن هذه المراجعة تفاصيل من داخل الفيديو، فهي مستنتجة من العنوان فقط.",
    summaryEn:
      "The first Python basics episode lays the groundwork of the language used by data scientists. The title suggests starting from a small beginning and building up, just as a learner writes a first line of code. These notes come only from the title and contain no details from inside the video.",
    terms: [
      {
        term: "Variable",
        ar: "متغير: اسم يخزن قيمة يمكن استخدامها لاحقًا في البرنامج.",
        example: {
          ar: "نخزن العدد خمسة في متغير ونطبعَه.",
          en: "We store the number five in a variable and print it.",
        },
      },
      {
        term: "print()",
        ar: "دالة إظهار القيمة على الشاشة.",
        example: {
          ar: "نستخدمها لعرض نتيجة الحساب.",
          en: "We use it to show the calculation result.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي سطر بايثون يطبع كلمة Hello؟",
        promptEn: "Which Python line prints the word Hello?",
        options: ["print('Hello')", "echo 'Hello'", "console.log('Hello')", "printf('Hello')"],
        optionsEn: ["print('Hello')", "echo 'Hello'", "console.log('Hello')", "printf('Hello')"],
        answer: 0,
        explanation: "الدالة print تطبع النص الموجود بين القوسين.",
        explanationEn: "The print() function displays the text inside its parentheses.",
      },
      {
        type: "cmd",
        prompt: "اكتب سطر بايثون يطبع النص Hello.",
        promptEn: "Write the Python line that prints the text Hello.",
        answer: "print('Hello')",
        accept: ["print('Hello')", 'print("Hello")'],
        explanation: "نمرر النص إلى الدالة print بين قوسين.",
        explanationEn: "Pass the text to print() inside parentheses.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-07",
    number: 7,
    playlistId: "data-science",
    youtubeId: "mlbe7Vxr7yA",
    title: "أساسيات بايثون - الجزء الثاني: السوعبان صديقي",
    titleEn: "Python basics — Part 2",
    originalTitle: "Python - The Basics - Part 2 | السوعبان صديقي",
    section: "python",
    sectionEn: "Python basics",
    duration: "PT11H3M13S",
    summary:
      "تكمل الحلقة الثانية سلسلة أساسيات بايثون بعد الجزء الأول، وتبني على ما سبقها من مفاهيم. يشير العنوان إلى أن اللغة تصبح أسهل مع التكرار والاستخدام العملي. هذه الملاحظات مستنتجة من العنوان ولم تُراجع مقابل الفيديو.",
    summaryEn:
      "The second episode continues the Python basics series after Part 1 and builds on the ideas introduced there. The title suggests the language becomes easier with practice and repeated use. These notes are inferred from the title and were not checked against the video.",
    terms: [
      {
        term: "Condition",
        ar: "شرط: تعبير يحدد أي مسار يسلكه البرنامج.",
        example: {
          ar: "إذا تحقق الشرط نطبع كلمة نعم.",
          en: "If the condition holds, we print yes.",
        },
      },
      {
        term: "Loop",
        ar: "حلقة: تكرار تنفيذ خطوة عدة مرات.",
        example: {
          ar: "نستخدم حلقة لطباعة الأعداد من واحد إلى خمسة.",
          en: "We use a loop to print the numbers from one to five.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "أي عبارة بايثون تبدأ بها حلقة تكرار؟",
        promptEn: "Which Python keyword starts a loop?",
        options: ["for", "if", "def", "import"],
        optionsEn: ["for", "if", "def", "import"],
        answer: 0,
        explanation: "تُبدأ الحلقة بـ for أو while، وif للشرط.",
        explanationEn: "A loop starts with for or while; if is for conditions.",
      },
      {
        type: "cmd",
        prompt: "اكتب سطر بايثون يطبع الأعداد من ١ إلى ٣ باستخدام حلقة.",
        promptEn: "Write a Python line that prints 1, 2 and 3 with a loop.",
        answer: "for i in range(1, 4): print(i)",
        accept: ["for i in range(1, 4): print(i)", "for i in [1,2,3]: print(i)"],
        explanation: "تنتج range(1, 4) الأعداد ١ و٢ و٣.",
        explanationEn: "range(1, 4) produces 1, 2 and 3.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-08",
    number: 8,
    playlistId: "data-science",
    youtubeId: "PrusdhS2lmo",
    title: "دوكر وكوبرنيتس في قائمة علم البيانات: حاويات التطبيق",
    titleEn: "Docker and Kubernetes in the data science playlist",
    originalTitle: "Docker and Kubernetes | العلبة دي فيها سوعبان",
    section: "docker",
    sectionEn: "Containers & orchestration",
    duration: "PT10H20M1S",
    summary:
      "تظهر حلقة دوكر وكوبرنيتس أيضًا داخل قائمة علم البيانات، لأن تشغيل نماذج البيانات يحتاج بيئة متسقة. يركز العنوان على فكرة الحاوية التي تجمع التطبيق وبيئته في صندوق واحد. ما ذكرناه هنا مستنتج من العنوان دون مراجعة محتوى الفيديو.",
    summaryEn:
      "The Docker and Kubernetes episode also appears in the data science playlist because running data models needs a consistent environment. The title focuses on the container as a box that keeps the app and its setup together. These notes are inferred from the title without reviewing the video content.",
    terms: [
      {
        term: "Image",
        ar: "صورة حاوية: قالب يحدد ما تحتاجه الحاوية للتشغيل.",
        example: {
          ar: "نبني صورة ثم ننشئ منها حاويات.",
          en: "We build an image and start containers from it.",
        },
      },
      {
        term: "Cluster",
        ar: "مجموعة آلات تعمل معًا لتشغيل الحاويات وإدارتها.",
        example: {
          ar: "يوزّع كوبرنيتس الحاويات على عقد العنقود.",
          en: "Kubernetes spreads containers across cluster nodes.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "ما الفرق بين صورة الحاوية والحاوية؟",
        promptEn: "What is the difference between a container image and a container?",
        options: [
          "الصورة قالب والحاوية نسخة تشغيلية",
          "الصورة والحاوية نفس الشيء",
          "الحاوية قالب والصورة نسخة تشغيلية",
          "لا علاقة بينهما",
        ],
        optionsEn: [
          "An image is a template and a container is a running instance",
          "They are the same thing",
          "A container is a template and an image is a running instance",
          "They are unrelated",
        ],
        answer: 0,
        explanation: "الصورة قالب ثابت، والحاوية نسخة تعمل منه.",
        explanationEn: "An image is a static template; a container is a running instance of it.",
      },
      {
        type: "cmd",
        prompt: "اكتب أمر دوكر لعرض قائمة الصور المتاحة محليًا.",
        promptEn: "Write a Docker command that lists the images available locally.",
        answer: "docker images",
        accept: ["docker images", "docker image ls"],
        explanation: "يعرض docker images الصور المخزنة على الجهاز.",
        explanationEn: "docker images lists images stored on the machine.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
  lesson({
    id: "bd-09",
    number: 9,
    playlistId: "data-science",
    youtubeId: "KeVlGtU8Zjs",
    title: "التحليل الاستكشافي للبيانات باستخدام بايثون",
    titleEn: "Exploratory data analysis with Python",
    originalTitle: "Exploratory Data Analysis using Python | تحليلات سوعبانية",
    section: "analysis",
    sectionEn: "Exploratory analysis",
    duration: "PT11H43M6S",
    summary:
      "يُخصّص الفيديو للتحليل الاستكشافي للبيانات باستخدام بايثون، أي فهم البيانات قبل بناء أي نموذج. يوحي العنوان بعرض تحليلات عملية تساعد على اكتشاف شكل البيانات ومشكلاتها. الملخص مستنتج من العنوان ولم تُراجع الأمثلة داخل الفيديو.",
    summaryEn:
      "The video is devoted to exploratory data analysis with Python, meaning understanding the data before building any model. The title points to practical analysis that reveals the shape of the data and its problems. This summary is inferred from the title and the in-video examples were not reviewed.",
    terms: [
      {
        term: "Exploratory analysis",
        ar: "تحليل استكشافي: فحص البيانات لفهم توزيعها وعلاقاتها قبل النمذجة.",
        example: {
          ar: "نبدأ بعرض أول صفوف البيانات قبل رسم الرسوم.",
          en: "We inspect the first rows before plotting charts.",
        },
      },
      {
        term: "DataFrame",
        ar: "جدول بيانات في بايثون يحفظ الصفوف والأعمدة لمعالجتها.",
        example: {
          ar: "نحفظ ملف CSV في جدول بيانات ثم نلخصه.",
          en: "We load a CSV into a DataFrame and summarize it.",
        },
      },
    ],
    practice: [
      {
        type: "mcq",
        prompt: "متى يُجرى التحليل الاستكشافي كما يوحي العنوان؟",
        promptEn: "When does exploratory analysis happen according to the title?",
        options: ["قبل بناء النموذج", "بعد نشر النموذج فقط", "بدون قراءة البيانات", "عند حذف البيانات"],
        optionsEn: [
          "Before building the model",
          "Only after publishing the model",
          "Without reading the data",
          "When deleting the data",
        ],
        answer: 0,
        explanation: "الاستكشاف يأتي أولًا لفهم البيانات قبل النمذجة.",
        explanationEn: "Exploration comes first, to understand data before modelling.",
      },
      {
        type: "cmd",
        prompt: "اكتب سطر بايثون يعرض أول خمسة صفوف من جدول df.",
        promptEn: "Write a Python line showing the first five rows of df.",
        answer: "df.head()",
        accept: ["df.head()", "df.head(5)"],
        explanation: "تعرض الدالة head أول خمسة صفوف تلقائيًا.",
        explanationEn: "head() shows the first five rows by default.",
      },
    ],
    reviewed: false,
    embeddable: true,
  }),
];

export const BIGDATA_VIDEOS: BigdataVideo[] = [...dataEngineeringVideos, ...dataScienceVideos];

export function findBigdataPlaylist(id: string | undefined): BigdataPlaylist | undefined {
  return BIGDATA_PLAYLISTS.find((item) => item.id === id);
}

export function findBigdataVideo(id: string | undefined): BigdataVideo | undefined {
  return BIGDATA_VIDEOS.find((video) => video.id === id);
}

export function bigdataVideosOfPlaylist(playlistId: string): BigdataVideo[] {
  return BIGDATA_VIDEOS.filter((video) => video.playlistId === playlistId).sort(
    (a, b) => a.number - b.number,
  );
}

/** Curated lessons in public curriculum order: playlist order, then lesson number. */
export const orderedBigdataVideos: BigdataVideo[] = BIGDATA_PLAYLISTS.flatMap((item) =>
  bigdataVideosOfPlaylist(item.id),
);

export type BigdataTopicId = "data-engineering" | "data-science" | "data-analysis";

/** Broad topic of a playlist; both engineering lists share one topic. */
export function bigdataTopicOf(playlist: BigdataPlaylist): BigdataTopicId {
  if (playlist.id === "data-science") return "data-science";
  if (playlist.id === "data-analysis") return "data-analysis";
  return "data-engineering";
}

/** Exact message every بالعربي Big Data page renders; do not paraphrase. */
export function bigdataCreditText(): string {
  return BIGDATA_CREDIT;
}
