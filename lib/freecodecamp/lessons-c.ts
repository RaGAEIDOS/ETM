import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const C_VIDEO = "KJgsSFOSQv0";
const C_ORIGINAL = "C Programming Tutorial for Beginners";
const POINTERS_VIDEO = "MIL2BK02X8A";
const POINTERS_ORIGINAL = "Pointers in C for Absolute Beginners – Full Course";

export const C_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-c-01",
    number: 1,
    courseId: "c",
    youtubeId: C_VIDEO,
    title: "أول برنامج C وتجهيز بيئة العمل",
    titleEn: "Your first C program and the toolchain",
    originalTitle: C_ORIGINAL,
    section: "البداية",
    sectionEn: "Getting started",
    summary:
      "تبدأ الدورة بتجهيز المترجم والمحرر وكتابة أول برنامج يطبع رسالة على الشاشة. وتشرح دالة main وملف الرأس stdio وكيف يتحول الكود المصدري إلى ملف تنفيذي.",
    summaryEn:
      "The course starts by setting up the compiler and editor and writing a first program that prints a message. It explains main, the stdio header and how source code becomes an executable.",
    terms: [
      {
        term: "Compiler",
        ar: "برنامج يحول كود C المصدري إلى لغة الآلة قبل التشغيل.",
        example: {
          ar: "نستخدم gcc لترجمة ملف main.c إلى ملف تنفيذي.",
          en: "We use gcc to compile main.c into an executable.",
        },
      },
      {
        term: "main function",
        ar: "نقطة البداية التي ينفذ منها برنامج C.",
        example: {
          ar: "كل برنامج C يحتاج إلى دالة main واحدة على الأقل.",
          en: "Every C program needs at least one main function.",
        },
      },
    ],
    practice: [
      {
        prompt: "من أين يبدأ تنفيذ برنامج C؟",
        promptEn: "Where does execution of a C program begin?",
        options: ["من أول سطر في الملف", "من دالة main", "من آخر دالة", "من ملف الرأس"],
        optionsEn: ["From the first line in the file", "From main", "From the last function", "From the header file"],
        answer: 1,
        explanation: "نقطة الدخول القياسية في C هي دالة main.",
        explanationEn: "The standard entry point in C is the main function.",
      },
      {
        prompt: "ما وظيفة #include <stdio.h>؟",
        promptEn: "What is the role of #include <stdio.h>?",
        options: [
          "إضافة تعريفات الإدخال والإخراج مثل printf",
          "تشغيل البرنامج تلقائيًا",
          "حذف الملفات المؤقتة",
          "تحويل C إلى C++",
        ],
        optionsEn: [
          "Add input/output declarations such as printf",
          "Run the program automatically",
          "Delete temporary files",
          "Convert C to C++",
        ],
        answer: 0,
        explanation: "stdio.h يعلن دوال الإدخال والإخراج القياسية ومنها printf.",
        explanationEn: "stdio.h declares standard input/output functions including printf.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-c-02",
    number: 2,
    courseId: "c",
    youtubeId: C_VIDEO,
    title: "المتغيرات والتحكم والدوال",
    titleEn: "Variables, control flow and functions",
    originalTitle: C_ORIGINAL,
    section: "أساسيات اللغة",
    sectionEn: "Language basics",
    summary:
      "تشرح الحلقة أنواع البيانات الأساسية مثل int وfloat وchar وكيفية تعريف المتغيرات. ثم تنتقل إلى الشروط والحلقات والدوال لبناء منطق برنامج قابل لإعادة الاستخدام.",
    summaryEn:
      "This chapter explains basic data types such as int, float and char and how to declare variables. It then moves to conditions, loops and functions to build reusable program logic.",
    terms: [
      {
        term: "Data type",
        ar: "وصف لنوع القيمة وحجمها والعمليات المسموح بها.",
        example: {
          ar: "النوع int مناسب لعدّاد صحيح، والنوع float لكسر عشري.",
          en: "int suits an integer counter, while float suits a decimal fraction.",
        },
      },
      {
        term: "Function",
        ar: "وحدة كود لها اسم ونوع إرجاع وقائمة معاملات.",
        example: {
          ar: "دالة add تستقبل عددين وتعيد مجموعهما.",
          en: "An add function takes two numbers and returns their sum.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي نوع بيانات هو الأنسب لتخزين عدد صحيح؟",
        promptEn: "Which data type is best for storing a whole number?",
        options: ["float", "int", "char", "void"],
        optionsEn: ["float", "int", "char", "void"],
        answer: 1,
        explanation: "int مخصص للأعداد الصحيحة، بينما float للكسور وchar للحرف.",
        explanationEn: "int is for whole numbers, float for fractions and char for a character.",
      },
      {
        prompt: "ماذا تعيد الدالة التي نوع إرجاعها void؟",
        promptEn: "What does a function with a void return type return?",
        options: ["صفرًا دائمًا", "لا تعيد قيمة", "تعيد عنوان ذاكرة", "تعيد نصًا"],
        optionsEn: ["Always zero", "No value", "A memory address", "A string"],
        answer: 1,
        explanation: "void تعني أن الدالة تنفذ عملًا ولا تعيد قيمة للمستدعي.",
        explanationEn: "void means the function performs work but returns no value to the caller.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-c-03",
    number: 3,
    courseId: "c",
    youtubeId: C_VIDEO,
    title: "المصفوفات والنصوص والهياكل",
    titleEn: "Arrays, strings and structures",
    originalTitle: C_ORIGINAL,
    section: "تجميع البيانات",
    sectionEn: "Structuring data",
    summary:
      "تعرّف الحلقة المصفوفة كتخزين متجاور لعناصر من النوع نفسه، وتشرح النص في C كسلسلة أحرف تنتهي بالصفر. ثم تعرض الهياكل Struct لربط حقول مختلفة في نوع واحد.",
    summaryEn:
      "This chapter introduces arrays as contiguous storage for elements of the same type and explains C strings as character sequences ending in zero. It then presents structs for grouping different fields into one type.",
    terms: [
      {
        term: "Array",
        ar: "مجموعة عناصر متجاورة في الذاكرة من النوع نفسه.",
        example: {
          ar: "int scores[5] يحجز خمس قيم صحيحة متجاورة.",
          en: "int scores[5] reserves five adjacent integer values.",
        },
      },
      {
        term: "Struct",
        ar: "نوع مخصص يجمع عدة حقول مختلفة تحت اسم واحد.",
        example: {
          ar: "struct Student يجمع الاسم والعمر والدرجة.",
          en: "struct Student groups a name, age and grade.",
        },
      },
    ],
    practice: [
      {
        prompt: "بماذا ينتهي النص في لغة C؟",
        promptEn: "How is a C string terminated?",
        options: ["بحرف مسافة", "بالبايت الصفري", "بفاصلة منقوطة", "بسطر جديد"],
        optionsEn: ["With a space", "With a null byte", "With a semicolon", "With a newline"],
        answer: 1,
        explanation: "دوال النصوص في C تعتمد على البايت الصفري لمعرفة نهاية النص.",
        explanationEn: "C string functions rely on the null byte to find the end of the string.",
      },
      {
        prompt: "ما الفرق بين المصفوفة والهيكل؟",
        promptEn: "What is the difference between an array and a struct?",
        options: [
          "المصفوفة عناصر من النوع نفسه، والهيكل حقول من أنواع مختلفة",
          "الهيكل عناصر من النوع نفسه، والمصفوفة حقول مختلفة",
          "لا يوجد فرق بينهما",
          "المصفوفة لا تحتوي ذاكرة",
        ],
        optionsEn: [
          "An array holds same-type elements, while a struct holds different-type fields",
          "A struct holds same-type elements, while an array holds different fields",
          "There is no difference",
          "An array does not use memory",
        ],
        answer: 0,
        explanation: "المصفوفة متجانسة، والهيكل يجمع حقولًا قد تختلف في النوع.",
        explanationEn: "An array is homogeneous, while a struct groups fields that may differ in type.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-c-04",
    number: 4,
    courseId: "c",
    youtubeId: POINTERS_VIDEO,
    title: "المؤشرات وإدارة الذاكرة",
    titleEn: "Pointers and memory management",
    originalTitle: POINTERS_ORIGINAL,
    section: "الذاكرة",
    sectionEn: "Memory",
    summary:
      "تشرح الحلقة المؤشر كمتغير يحفظ عنوانًا في الذاكرة، وتوضح عمليتي أخذ العنوان وإزالة المرجع. ثم تعرض حساب المؤشرات وعلاقتها بالمصفوفات وتخصيص الذاكرة الديناميكي.",
    summaryEn:
      "This chapter explains a pointer as a variable that stores a memory address and covers taking an address and dereferencing it. It then presents pointer arithmetic, its relation to arrays and dynamic memory allocation.",
    terms: [
      {
        term: "Pointer",
        ar: "متغير يحفظ عنوان موقع في الذاكرة بدلًا من قيمة مباشرة.",
        example: {
          ar: "int *p يحفظ عنوان متغير من النوع int.",
          en: "int *p stores the address of an int variable.",
        },
      },
      {
        term: "Dereference",
        ar: "الوصول إلى القيمة الموجودة في العنوان الذي يشير إليه المؤشر.",
        example: {
          ar: "الكتابة *p تعني القيمة الموجودة في العنوان p.",
          en: "Writing *p means the value stored at address p.",
        },
      },
    ],
    practice: [
      {
        prompt: "ماذا يحفظ المؤشر؟",
        promptEn: "What does a pointer store?",
        options: ["قيمة المتغير", "عنوانًا في الذاكرة", "نوع المتغير فقط", "اسم الملف"],
        optionsEn: ["The value of the variable", "A memory address", "Only the variable type", "The file name"],
        answer: 1,
        explanation: "المؤشر يحفظ عنوانًا، ويمكن الوصول للقيمة عبر إزالة المرجع.",
        explanationEn: "A pointer stores an address, and the value is reached by dereferencing.",
      },
      {
        prompt: "ما وظيفة malloc في C؟",
        promptEn: "What does malloc do in C?",
        options: [
          "تحجز ذاكرة ديناميكيًا وتعيد مؤشرًا إليها",
          "تحرر كل الذاكرة تلقائيًا",
          "تطبع النص على الشاشة",
          "تحول المؤشر إلى مصفوفة",
        ],
        optionsEn: [
          "Allocates memory dynamically and returns a pointer to it",
          "Frees all memory automatically",
          "Prints text to the screen",
          "Converts a pointer into an array",
        ],
        answer: 0,
        explanation: "malloc تحجز مساحة في الذاكرة وتعيد عنوان البداية، ويجب تحريرها لاحقًا.",
        explanationEn: "malloc reserves memory and returns its start address; it must be freed later.",
      },
    ],
    reviewed: false,
  }),
];
