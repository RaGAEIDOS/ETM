import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const VIDEO = "iSiyDHobXHA";
const ORIGINAL = "Linux Device Drivers Development Course for Beginners";

export const DRIVERS_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-drv-01",
    number: 1,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "مقدمة وتهيئة بيئة تطوير النواة",
    titleEn: "Introduction and preparing the kernel development environment",
    originalTitle: ORIGINAL,
    section: "البداية",
    sectionEn: "Getting started",
    start: 89,
    end: 4511,
    summary:
      "تبدأ الدورة بشرح مكان تعريفات الأجهزة في نواة لينكس والفرق بين مساحة النواة ومساحة المستخدم. ثم تجهز جهازًا افتراضيًا أو بيئة مناسبة لبناء الوحدات واختبارها.",
    summaryEn:
      "The course starts by explaining where device drivers sit in the Linux kernel and the difference between kernel space and user space. It then prepares a virtual machine or suitable environment for building and testing modules.",
    terms: [
      {
        term: "Kernel space",
        ar: "المساحة التي يعمل فيها كود النواة بصلاحيات كاملة.",
        example: {
          ar: "خطأ في كود مساحة النواة قد يسقط النظام كله.",
          en: "A bug in kernel-space code can crash the entire system.",
        },
      },
      {
        term: "Device driver",
        ar: "كود يربط بين النواة وجهاز عتاد محدد.",
        example: {
          ar: "تعريف لوحة الشبكة يعرّف النواة بكيفية إرسال الحزم.",
          en: "A network card driver teaches the kernel how to send packets.",
        },
      },
    ],
    practice: [
      {
        prompt: "لماذا يكون خطأ تعريف الجهاز أخطر من خطأ برنامج عادي؟",
        promptEn: "Why is a device-driver bug more dangerous than a normal program bug?",
        options: [
          "لأنه يعمل داخل مساحة النواة بصلاحيات كاملة",
          "لأنه لا يُترجم أبدًا",
          "لأنه يعمل فقط على Windows",
          "لأنه لا يستطيع الوصول إلى العتاد",
        ],
        optionsEn: [
          "Because it runs in kernel space with full privileges",
          "Because it is never compiled",
          "Because it works only on Windows",
          "Because it cannot access hardware",
        ],
        answer: 0,
        explanation: "كود النواة يستطيع الوصول لكل الذاكرة والعتاد، لذا الخطأ فيه قد يعطل النظام.",
        explanationEn: "Kernel code can access all memory and hardware, so a bug can bring down the system.",
      },
      {
        prompt: "ما الفرق بين مساحة النواة ومساحة المستخدم؟",
        promptEn: "What is the difference between kernel space and user space?",
        options: [
          "النواة بصلاحيات كاملة، والمستخدم معزول عنها",
          "المستخدم بصلاحيات كاملة، والنواة معزولة",
          "لا يوجد فرق",
          "مساحة المستخدم أسرع دائمًا",
        ],
        optionsEn: [
          "The kernel has full privileges, while user space is isolated from it",
          "User space has full privileges, while the kernel is isolated",
          "There is no difference",
          "User space is always faster",
        ],
        answer: 0,
        explanation: "العزل يحمي النظام من أخطاء التطبيقات، والنواة تحتاج صلاحيات للتحكم في العتاد.",
        explanationEn: "Isolation protects the system from application bugs, while the kernel needs privileges to control hardware.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-drv-02",
    number: 2,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "أول وحدة نواة وMakefile",
    titleEn: "Your first kernel module and Makefile",
    originalTitle: ORIGINAL,
    section: "وحدات النواة",
    sectionEn: "Kernel modules",
    start: 4511,
    end: 8884,
    summary:
      "تشرح الحلقة بنية وحدة نواة بسيطة ودالتي التهيئة والإزالة. ثم تعرض Makefile الذي يستدعي بناء النواة لإنتاج ملف الوحدة القابل للتحميل.",
    summaryEn:
      "This chapter explains the structure of a simple kernel module and its init and exit functions. It then presents the Makefile that invokes the kernel build to produce a loadable module file.",
    terms: [
      {
        term: "Kernel module",
        ar: "كود يمكن تحميله وإزالته من النواة أثناء التشغيل.",
        example: {
          ar: "نحمّل وحدة hello.ko لاختبار دالة التهيئة.",
          en: "We load hello.ko to test the initialization function.",
        },
      },
      {
        term: "Makefile",
        ar: "ملف يحدد قواعد البناء والملفات الناتجة.",
        example: {
          ar: "Makefile يستدعي نظام بناء النواة لإنتاج ملف ko.",
          en: "The Makefile invokes the kernel build system to produce a ko file.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما الدالة التي تُنفذ عند تحميل وحدة النواة؟",
        promptEn: "Which function runs when a kernel module is loaded?",
        options: ["module_init", "module_exit", "main", "printf"],
        optionsEn: ["module_init", "module_exit", "main", "printf"],
        answer: 0,
        explanation: "module_init تحدد دالة التهيئة التي تستدعيها النواة عند التحميل.",
        explanationEn: "module_init specifies the initialization function the kernel calls on load.",
      },
      {
        prompt: "لماذا لا نستخدم printf العادية داخل وحدة النواة؟",
        promptEn: "Why not use ordinary printf inside a kernel module?",
        options: [
          "لأنها من مكتبة مساحة المستخدم",
          "لأنها بطيئة جدًا فقط",
          "لأنها لا تدعم النصوص",
          "لأنها تحذف الوحدة",
        ],
        optionsEn: [
          "Because it belongs to the user-space library",
          "Because it is only very slow",
          "Because it does not support strings",
          "Because it deletes the module",
        ],
        answer: 0,
        explanation: "النواة لا ترتبط بمكتبة C القياسية، وتستخدم بدلًا منها دوال مثل printk.",
        explanationEn: "The kernel is not linked to the standard C library and uses functions such as printk instead.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-drv-03",
    number: 3,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "تحميل الوحدات وفحصها",
    titleEn: "Loading and inspecting kernel modules",
    originalTitle: ORIGINAL,
    section: "أدوات الوحدات",
    sectionEn: "Module tools",
    start: 8884,
    end: 11809,
    summary:
      "تعرض الحلقة أوامر إدارة الوحدات مثل insmod وrmmod وlsmod وmodinfo. وتوضح كيف تقرأ معلومات الوحدة وتتحقق من نجاح التحميل أو سبب الفشل.",
    summaryEn:
      "This chapter presents module-management commands such as insmod, rmmod, lsmod and modinfo. It shows how to read module information and check whether loading succeeded or why it failed.",
    terms: [
      {
        term: "lsmod",
        ar: "أمر يعرض وحدات النواة المحملة حاليًا.",
        example: {
          ar: "بعد insmod نستخدم lsmod للتأكد من ظهور الوحدة.",
          en: "After insmod we use lsmod to confirm the module appears.",
        },
      },
      {
        term: "modinfo",
        ar: "أمر يعرض بيانات وصفية عن ملف وحدة.",
        example: {
          ar: "modinfo hello.ko يعرض الوصف والمؤلف والترخيص.",
          en: "modinfo hello.ko shows the description, author and license.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي أمر يحمّل وحدة نواة؟",
        promptEn: "Which command loads a kernel module?",
        options: ["insmod", "lsmod", "rmmod", "modinfo"],
        optionsEn: ["insmod", "lsmod", "rmmod", "modinfo"],
        answer: 0,
        explanation: "insmod يحمّل ملف الوحدة، بينما lsmod يعرض المحمّل منها.",
        explanationEn: "insmod loads a module file, while lsmod lists loaded modules.",
      },
      {
        prompt: "ما وظيفة rmmod؟",
        promptEn: "What does rmmod do?",
        options: ["إزالة وحدة من النواة", "عرض بيانات الوحدة", "بناء الوحدة", "تشغيل الاختبارات"],
        optionsEn: ["Remove a module from the kernel", "Show module metadata", "Build the module", "Run tests"],
        answer: 0,
        explanation: "rmmod يطلب من النواة إزالة وحدة محمّلة إذا لم تكن قيد الاستخدام.",
        explanationEn: "rmmod asks the kernel to remove a loaded module if it is not in use.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-drv-04",
    number: 4,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "أجهزة الحروف وقراءة البيانات",
    titleEn: "Character devices and reading data",
    originalTitle: ORIGINAL,
    section: "أجهزة الحروف",
    sectionEn: "Character devices",
    start: 11809,
    end: 14860,
    summary:
      "تشرح الحلقة جهاز الحرف وكيفية ربطه برقم رئيسي ورقم فرعي. ثم تعرض file_operations ودالة القراءة التي تنقل البيانات من النواة إلى تطبيق المستخدم.",
    summaryEn:
      "This chapter explains a character device and how it is tied to a major and minor number. It then presents file_operations and the read function that moves data from the kernel to a user application.",
    terms: [
      {
        term: "Major number",
        ar: "رقم يحدد تعريف الجهاز المسؤول عن مجموعة أجهزة.",
        example: {
          ar: "كل جهاز حرف له رقم رئيسي ورقم فرعي.",
          en: "Each character device has a major and a minor number.",
        },
      },
      {
        term: "file_operations",
        ar: "بنية تربط عمليات الملف بدوال تعريف الجهاز.",
        example: {
          ar: "نضع مؤشر دالة read داخل file_operations.",
          en: "We place the read function pointer inside file_operations.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما وظيفة رقم الجهاز الرئيسي؟",
        promptEn: "What is the role of a device major number?",
        options: [
          "تحديد تعريف الجهاز المسؤول",
          "تحديد سرعة المعالج",
          "حفظ اسم الملف",
          "تشفير البيانات",
        ],
        optionsEn: [
          "Identifying the responsible device driver",
          "Setting the processor speed",
          "Storing the file name",
          "Encrypting data",
        ],
        answer: 0,
        explanation: "النواة تستخدم الرقم الرئيسي للوصول إلى تعريف الجهاز المناسب.",
        explanationEn: "The kernel uses the major number to reach the appropriate device driver.",
      },
      {
        prompt: "أين نضع دوال القراءة والكتابة لجهاز حرف؟",
        promptEn: "Where do we place the read and write functions for a character device?",
        options: ["في file_operations", "في main", "في Makefile", "في /etc/passwd"],
        optionsEn: ["In file_operations", "In main", "In the Makefile", "In /etc/passwd"],
        answer: 0,
        explanation: "file_operations هي الواجهة التي تستدعيها النواة عند فتح الملف وقراءته.",
        explanationEn: "file_operations is the interface the kernel calls when opening and reading the file.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-drv-05",
    number: 5,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "نسخ البيانات بين النواة والمستخدم",
    titleEn: "Copying data between kernel and user space",
    originalTitle: ORIGINAL,
    section: "نقل البيانات",
    sectionEn: "Data transfer",
    start: 14860,
    end: 17710,
    summary:
      "تشرح الحلقة لماذا لا يجوز الوصول المباشر إلى مؤشرات مساحة المستخدم من النواة. ثم تعرض دوال النسخ الآمن مثل copy_to_user وcopy_from_user.",
    summaryEn:
      "This chapter explains why the kernel must not directly access user-space pointers. It then presents safe copy functions such as copy_to_user and copy_from_user.",
    terms: [
      {
        term: "copy_to_user",
        ar: "دالة تنسخ بيانات من النواة إلى ذاكرة تطبيق المستخدم بأمان.",
        example: {
          ar: "دالة read تستخدم copy_to_user لإرجاع النص.",
          en: "The read function uses copy_to_user to return the text.",
        },
      },
      {
        term: "User pointer",
        ar: "عنوان في مساحة المستخدم لا يمكن الوثوق به داخل النواة.",
        example: {
          ar: "يجب التحقق من مؤشر المستخدم قبل نسخ البيانات منه.",
          en: "A user pointer must be validated before copying data from it.",
        },
      },
    ],
    practice: [
      {
        prompt: "لماذا لا تصل النواة مباشرة إلى مؤشر من مساحة المستخدم؟",
        promptEn: "Why does the kernel not directly access a user-space pointer?",
        options: [
          "لأنه قد يكون غير صالح أو ضارًا",
          "لأن العناوين أطول",
          "لأن النواة لا تعرف القراءة",
          "لأن المستخدم يمنع النسخ دائمًا",
        ],
        optionsEn: [
          "Because it may be invalid or malicious",
          "Because the addresses are longer",
          "Because the kernel cannot read",
          "Because user space always blocks copying",
        ],
        answer: 0,
        explanation: "الوصول المباشر قد يسبب خطأ في النواة، لذا نستخدم دوال نسخ آمنة.",
        explanationEn: "Direct access can fault the kernel, so safe copy helpers are used.",
      },
      {
        prompt: "أي دالة تنسخ من النواة إلى المستخدم؟",
        promptEn: "Which function copies from kernel space to user space?",
        options: ["copy_to_user", "copy_from_user", "memcpy", "printf"],
        optionsEn: ["copy_to_user", "copy_from_user", "memcpy", "printf"],
        answer: 0,
        explanation: "copy_to_user تنقل البيانات من النواة إلى ذاكرة المستخدم.",
        explanationEn: "copy_to_user moves data from the kernel to user memory.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-drv-06",
    number: 6,
    courseId: "drivers",
    youtubeId: VIDEO,
    title: "تطبيق المستخدم والاختبار",
    titleEn: "The user application and testing",
    originalTitle: ORIGINAL,
    section: "الاختبار",
    sectionEn: "Testing",
    start: 17710,
    summary:
      "تجمع الحلقة ما سبق في تطبيق مستخدم صغير يفتح جهاز الحرف ويقرأ منه ويكتب إليه. وتوضح كيفية اختبار السلوك وتشخيص الأخطاء قبل الانتقال إلى تعريفات أكثر تعقيدًا.",
    summaryEn:
      "This chapter combines the previous material into a small user application that opens, reads from and writes to a character device. It shows how to test behavior and diagnose errors before moving to more complex drivers.",
    terms: [
      {
        term: "ioctl",
        ar: "عملية تسمح للتطبيق بإرسال أوامر خاصة إلى تعريف الجهاز.",
        example: {
          ar: "يمكن استخدام ioctl لضبط إعداد خاص بالجهاز.",
          en: "ioctl can be used to set a device-specific option.",
        },
      },
      {
        term: "dmesg",
        ar: "أمر يعرض سجل رسائل النواة لتشخيص الأخطاء.",
        example: {
          ar: "بعد فشل تحميل الوحدة نفحص dmesg لمعرفة السبب.",
          en: "After a module fails to load we inspect dmesg for the reason.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما فائدة dmesg عند تطوير تعريف جهاز؟",
        promptEn: "What is dmesg useful for when developing a device driver?",
        options: [
          "عرض رسائل النواة وتشخيص الأخطاء",
          "بناء ملف الوحدة",
          "تحميل الوحدة تلقائيًا",
          "تغيير صلاحيات الملف",
        ],
        optionsEn: [
          "Showing kernel messages and diagnosing errors",
          "Building the module file",
          "Loading the module automatically",
          "Changing file permissions",
        ],
        answer: 0,
        explanation: "رسائل النواة تكشف أخطاء التحميل والوصول إلى العتاد.",
        explanationEn: "Kernel messages reveal loading and hardware-access errors.",
      },
      {
        prompt: "ما وظيفة تطبيق المستخدم في اختبار تعريف الجهاز؟",
        promptEn: "What is the role of a user application when testing a device driver?",
        options: [
          "فتح الجهاز وتنفيذ عمليات قراءة وكتابة",
          "بناء النواة من الصفر",
          "استبدال ملف Makefile",
          "إيقاف النظام",
        ],
        optionsEn: [
          "Opening the device and performing read and write operations",
          "Building the kernel from scratch",
          "Replacing the Makefile",
          "Shutting down the system",
        ],
        answer: 0,
        explanation: "التطبيق يختبر واجهة الجهاز كما سيستخدمها برنامج حقيقي.",
        explanationEn: "The application tests the device interface the way a real program would use it.",
      },
    ],
    reviewed: false,
  }),
];
