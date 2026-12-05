import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const VIDEO = "vLnPwxZdW4Y";
const ORIGINAL = "C++ Tutorial for Beginners - Full Course";

export const CPP_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-cpp-01",
    number: 1,
    courseId: "cpp",
    youtubeId: VIDEO,
    title: "البداية مع C++ والتدفقات",
    titleEn: "Getting started with C++ and streams",
    originalTitle: ORIGINAL,
    section: "البداية",
    sectionEn: "Getting started",
    summary:
      "تبدأ الدورة ببناء أول برنامج C++ وشرح دالة main ومساحة الأسماء std. وتعرّف التدفقات cin وcout وكيفية قراءة المدخلات وطباعة المخرجات بأنواع آمنة.",
    summaryEn:
      "The course starts by building a first C++ program and explaining main and the std namespace. It introduces cin and cout streams and shows how to read input and print output with type safety.",
    terms: [
      {
        term: "Stream",
        ar: "قناة متتابعة لنقل البيانات بين البرنامج والطرفية أو الملف.",
        example: {
          ar: "cout تدفق إخراج يطبع النص على الشاشة.",
          en: "cout is an output stream that prints text to the screen.",
        },
      },
      {
        term: "Namespace",
        ar: "نطاق يمنع تعارض الأسماء بين المكتبات المختلفة.",
        example: {
          ar: "std هو النطاق الذي تعيش فيه cout وcin.",
          en: "std is the namespace that contains cout and cin.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي تدفق يُستخدم لطباعة نص في C++؟",
        promptEn: "Which stream is used to print text in C++?",
        options: ["cin", "cout", "cerr", "ifstream"],
        optionsEn: ["cin", "cout", "cerr", "ifstream"],
        answer: 1,
        explanation: "cout هو تدفق الإخراج القياسي إلى الشاشة.",
        explanationEn: "cout is the standard output stream to the screen.",
      },
      {
        prompt: "ما وظيفة std::cin؟",
        promptEn: "What is std::cin used for?",
        options: ["قراءة المدخلات", "طباعة الأخطاء", "فتح ملف", "إنشاء خيط"],
        optionsEn: ["Reading input", "Printing errors", "Opening a file", "Creating a thread"],
        answer: 0,
        explanation: "cin يقرأ من الإدخال القياسي ويحوّل النص إلى نوع المتغير.",
        explanationEn: "cin reads from standard input and converts text to the variable type.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-cpp-02",
    number: 2,
    courseId: "cpp",
    youtubeId: VIDEO,
    title: "التحكم في المسار والدوال",
    titleEn: "Control flow and functions",
    originalTitle: ORIGINAL,
    section: "منطق البرنامج",
    sectionEn: "Program logic",
    summary:
      "تشرح الحلقة الشروط والحلقات في C++ مع فروقها عن C مثل النطاق والمراجع. ثم تعرض تعريف الدوال وتحميلها الزائد وكيفية تمرير القيم بالمرجع لتجنب النسخ.",
    summaryEn:
      "This chapter explains conditions and loops in C++ with differences from C such as scope and references. It then covers function definitions, overloading and passing values by reference to avoid copies.",
    terms: [
      {
        term: "Reference",
        ar: "اسم بديل لمتغير موجود، لا ينسخ قيمته.",
        example: {
          ar: "int &r = x يجعل r اسمًا آخر للمتغير x.",
          en: "int &r = x makes r another name for the variable x.",
        },
      },
      {
        term: "Overloading",
        ar: "تعريف أكثر من دالة بالاسم نفسه مع اختلاف المعاملات.",
        example: {
          ar: "دالتا print تقبلان int مرة وstring مرة أخرى.",
          en: "Two print functions accept int once and string another time.",
        },
      },
    ],
    practice: [
      {
        prompt: "لماذا نمرر المعامل الكبير بواسطة المرجع const؟",
        promptEn: "Why pass a large parameter by const reference?",
        options: [
          "لتجنب النسخ مع منع التعديل",
          "لإجبار الدالة على إرجاع void",
          "لتحويل المعامل إلى مؤشر",
          "لحذف المعامل بعد الاستدعاء",
        ],
        optionsEn: [
          "To avoid copying while preventing modification",
          "To force the function to return void",
          "To convert the parameter into a pointer",
          "To delete the parameter after the call",
        ],
        answer: 0,
        explanation: "المرجع الثابت يمنع النسخ ويضمن أن الدالة لن تعدل القيمة.",
        explanationEn: "A const reference avoids a copy and guarantees the function will not modify the value.",
      },
      {
        prompt: "ما شرط صحيح لتحميل الدوال الزائد؟",
        promptEn: "What is a valid condition for function overloading?",
        options: [
          "اختلاف عدد المعاملات أو أنواعها",
          "اختلاف نوع الإرجاع فقط",
          "استخدام الاسم نفسه مع نفس المعاملات",
          "تعريف الدالة داخل main فقط",
        ],
        optionsEn: [
          "Different number or types of parameters",
          "Only a different return type",
          "Same name with identical parameters",
          "Defining the function only inside main",
        ],
        answer: 0,
        explanation: "المترجم يفرق بين الدوال حسب قائمة المعاملات، وليس نوع الإرجاع وحده.",
        explanationEn: "The compiler distinguishes overloads by the parameter list, not the return type alone.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-cpp-03",
    number: 3,
    courseId: "cpp",
    youtubeId: VIDEO,
    title: "الفئات والبرمجة الكائنية",
    titleEn: "Classes and object-oriented programming",
    originalTitle: ORIGINAL,
    section: "البرمجة الكائنية",
    sectionEn: "Object-oriented programming",
    summary:
      "تعرّف الحلقة الفئة كقالب يجمع البيانات والدوال، والكائن كنسخة منها. وتشرح الباني والهاك والوراثة وتعدد الأشكال مع أمثلة عملية.",
    summaryEn:
      "This chapter introduces a class as a template that groups data and functions, and an object as an instance of it. It explains constructors, destructors, inheritance and polymorphism with practical examples.",
    terms: [
      {
        term: "Class",
        ar: "قالب يحدد بيانات وسلوك الكائنات التي تُنشأ منه.",
        example: {
          ar: "فئة Car تحدد اللون والسرعة ودالة التسريع.",
          en: "A Car class defines color, speed and an accelerate function.",
        },
      },
      {
        term: "Constructor",
        ar: "دالة خاصة تُنفذ تلقائيًا عند إنشاء الكائن.",
        example: {
          ar: "الباني يهيئ سرعة السيارة إلى الصفر عند إنشائها.",
          en: "The constructor initializes the car speed to zero when it is created.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما الفرق بين الفئة والكائن؟",
        promptEn: "What is the difference between a class and an object?",
        options: [
          "الفئة قالب، والكائن نسخة قابلة للاستخدام من هذا القالب",
          "الكائن قالب، والفئة نسخة منه",
          "لا يوجد فرق",
          "الفئة تعمل فقط مع المصفوفات",
        ],
        optionsEn: [
          "A class is a template, and an object is a usable instance of it",
          "An object is a template, and a class is an instance of it",
          "There is no difference",
          "A class works only with arrays",
        ],
        answer: 0,
        explanation: "الفئة وصف، والكائن شيء فعلي يُنشأ وفق هذا الوصف.",
        explanationEn: "A class is a description, and an object is an actual thing created from it.",
      },
      {
        prompt: "متى يُنفذ باني الفئة؟",
        promptEn: "When does a class constructor run?",
        options: [
          "عند إنشاء كائن من الفئة",
          "عند حذف الكائن فقط",
          "عند استدعاء أي دالة ثابتة",
          "عند ترجمة الملف",
        ],
        optionsEn: [
          "When an object of the class is created",
          "Only when the object is deleted",
          "When any static function is called",
          "When the file is compiled",
        ],
        answer: 0,
        explanation: "الباني يهيئ الكائن مباشرة عند إنشائه.",
        explanationEn: "The constructor initializes the object immediately when it is created.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-cpp-04",
    number: 4,
    courseId: "cpp",
    youtubeId: VIDEO,
    title: "STL والملفات والمشروع العملي",
    titleEn: "STL, files and a practical project",
    originalTitle: ORIGINAL,
    section: "المكتبة القياسية",
    sectionEn: "Standard library",
    summary:
      "تعرض الحلقة حاويات STL مثل vector وmap والخوارزميات الجاهزة مثل sort. ثم تشرح قراءة الملفات وكتابتها وتنظيم مشروع صغير في ملفات متعددة.",
    summaryEn:
      "This chapter presents STL containers such as vector and map and ready algorithms such as sort. It then explains reading and writing files and organizing a small project across multiple files.",
    terms: [
      {
        term: "STL",
        ar: "المكتبة القياسية لـ C++ التي توفر حاويات وخوارزميات جاهزة.",
        example: {
          ar: "vector وsort جزءان من STL ويوفران وقتًا كبيرًا.",
          en: "vector and sort are part of the STL and save a lot of time.",
        },
      },
      {
        term: "File stream",
        ar: "تدفق يربط البرنامج بملف للقراءة أو الكتابة.",
        example: {
          ar: "ifstream يفتح ملفًا للقراءة، وofstream يفتحه للكتابة.",
          en: "ifstream opens a file for reading, and ofstream opens it for writing.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي حاوية STL تناسب قائمة عناصر متغيرة الحجم؟",
        promptEn: "Which STL container suits a resizable list of elements?",
        options: ["vector", "array", "int", "void"],
        optionsEn: ["vector", "array", "int", "void"],
        answer: 0,
        explanation: "vector مصفوفة ديناميكية تتمدد وتتقلص تلقائيًا.",
        explanationEn: "vector is a dynamic array that grows and shrinks automatically.",
      },
      {
        prompt: "ما نوع التدفق المناسب لقراءة ملف في C++؟",
        promptEn: "Which stream type is appropriate for reading a file in C++?",
        options: ["ofstream", "ifstream", "cout", "cin"],
        optionsEn: ["ofstream", "ifstream", "cout", "cin"],
        answer: 1,
        explanation: "ifstream مخصص لفتح الملفات للقراءة.",
        explanationEn: "ifstream is designed to open files for reading.",
      },
    ],
    reviewed: false,
  }),
];
