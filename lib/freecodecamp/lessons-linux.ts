import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const VIDEO = "sWbUDq4S6Y8";
const ORIGINAL = "Introduction to Linux – Full Course for Beginners";

export const LINUX_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-linux-01",
    number: 1,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "مقدمة لينكس وعائلات التوزيعات",
    titleEn: "Linux introduction and distribution families",
    originalTitle: ORIGINAL,
    section: "مقدمة لينكس",
    sectionEn: "Linux introduction",
    start: 98,
    end: 997,
    summary:
      "تعرّف الدورة لينكس وتاريخه وفلسفة البرمجيات الحرة والمفتوحة. ثم تشرح عائلات التوزيعات المختلفة وكيف يختار المبتدئ توزيعة مناسبة.",
    summaryEn:
      "The course introduces Linux, its history and the free and open-source software philosophy. It then explains the different distribution families and how a beginner can choose a suitable one.",
    terms: [
      {
        term: "Distribution",
        ar: "حزمة تجمع نواة لينكس وأدوات النظام ومدير الحزم.",
        example: {
          ar: "Ubuntu وFedora توزيعتان مختلفتان تستخدمان نواة لينكس.",
          en: "Ubuntu and Fedora are different distributions that use the Linux kernel.",
        },
      },
      {
        term: "Open source",
        ar: "برمجيات يمكن قراءة كودها المصدر وتعديله وإعادة توزيعه.",
        example: {
          ar: "نواة لينكس مفتوحة المصدر ويمكن لأي شخص دراستها.",
          en: "The Linux kernel is open source and anyone can study it.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما الذي يجمع بين معظم توزيعات لينكس؟",
        promptEn: "What do most Linux distributions have in common?",
        options: ["نواة لينكس", "واجهة سطح المكتب نفسها", "مدير الحزم نفسه", "الشعار نفسه"],
        optionsEn: ["The Linux kernel", "The same desktop environment", "The same package manager", "The same logo"],
        answer: 0,
        explanation: "التوزيعات تختلف في الأدوات والواجهات لكنها تشترك في نواة لينكس.",
        explanationEn: "Distributions differ in tools and interfaces but share the Linux kernel.",
      },
      {
        prompt: "ماذا تعني البرمجيات مفتوحة المصدر؟",
        promptEn: "What does open-source software mean?",
        options: [
          "الكود المصدري متاح للقراءة والتعديل",
          "البرنامج مجاني دائمًا بلا شروط",
          "البرنامج يعمل فقط على لينكس",
          "لا يمكن بيع البرنامج",
        ],
        optionsEn: [
          "The source code is available to read and modify",
          "The program is always free with no conditions",
          "The program works only on Linux",
          "The program cannot be sold",
        ],
        answer: 0,
        explanation: "الانفتاح يتعلق بتوفر الكود المصدري وحقوق استخدامه، وليس بالسعر وحده.",
        explanationEn: "Openness is about source availability and usage rights, not price alone.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-02",
    number: 2,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "أساسيات لينكس وبدء التشغيل",
    titleEn: "Linux basics and system startup",
    originalTitle: ORIGINAL,
    section: "بدء التشغيل",
    sectionEn: "System startup",
    start: 997,
    end: 3936,
    summary:
      "تشرح الحلقة رحلة تشغيل النظام من محمل الإقلاع إلى نواة لينكس ثم خدمات النظام. وتوضح نظام الملفات والمسارات الأساسية وأدوات الطرفية الأولى.",
    summaryEn:
      "This chapter explains the boot journey from the bootloader to the Linux kernel and system services. It covers the filesystem, essential paths and the first terminal tools.",
    terms: [
      {
        term: "Bootloader",
        ar: "برنامج صغير يحمّل النواة ويبدأ تشغيل النظام.",
        example: {
          ar: "GRUB محمل إقلاع شائع في توزيعات لينكس.",
          en: "GRUB is a common bootloader in Linux distributions.",
        },
      },
      {
        term: "Kernel",
        ar: "قلب النظام الذي يدير العتاد والذاكرة والعمليات.",
        example: {
          ar: "النواة تمنح البرامج وصولًا منظمًا إلى القرص والشبكة.",
          en: "The kernel gives programs organized access to disk and network.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما وظيفة محمل الإقلاع؟",
        promptEn: "What is the role of a bootloader?",
        options: [
          "تحميل النواة وبدء تشغيل النظام",
          "تثبيت الحزم تلقائيًا",
          "إدارة كلمات المرور",
          "ضغط الملفات",
        ],
        optionsEn: [
          "Load the kernel and start the system",
          "Install packages automatically",
          "Manage passwords",
          "Compress files",
        ],
        answer: 0,
        explanation: "محمل الإقلاع ينقل التحكم إلى النواة بعد تهيئة العتاد الأساسي.",
        explanationEn: "The bootloader hands control to the kernel after basic hardware initialization.",
      },
      {
        prompt: "أي مسار يمثل جذر نظام الملفات في لينكس؟",
        promptEn: "Which path represents the root of the Linux filesystem?",
        options: ["/", "/home", "/root", "C:\\"],
        optionsEn: ["/", "/home", "/root", "C:\\"],
        answer: 0,
        explanation: "الشرطة المائلة / هي أعلى شجرة نظام الملفات.",
        explanationEn: "The forward slash / is the top of the filesystem tree.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-03",
    number: 3,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "الواجهة الرسومية وإعداد النظام",
    titleEn: "Graphical interface and system configuration",
    originalTitle: ORIGINAL,
    section: "سطح المكتب",
    sectionEn: "Desktop",
    start: 3936,
    end: 7467,
    summary:
      "تستعرض الحلقة بيئات سطح المكتب في لينكس وكيفية إدارة الشبكة والطابعات والمستخدمين من الواجهة الرسومية. وتوضح متى يكون استخدام الطرفية أسرع وأدق.",
    summaryEn:
      "This chapter surveys Linux desktop environments and shows how to manage networking, printers and users from the graphical interface. It explains when the terminal is faster and more precise.",
    terms: [
      {
        term: "Desktop environment",
        ar: "حزمة واجهة رسومية تشمل النوافذ والقوائم وأدوات الإعداد.",
        example: {
          ar: "GNOME وKDE بيئتا سطح مكتب مختلفتان.",
          en: "GNOME and KDE are different desktop environments.",
        },
      },
      {
        term: "Display server",
        ar: "برنامج يدير الرسم والنوافذ وإدخال لوحة المفاتيح والفأرة.",
        example: {
          ar: "Wayland وX11 يلعبان دور خادم العرض.",
          en: "Wayland and X11 play the role of the display server.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما المقصود ببيئة سطح المكتب؟",
        promptEn: "What is a desktop environment?",
        options: [
          "حزمة واجهة رسومية وأدوات إعداد",
          "نواة النظام",
          "مدير الحزم فقط",
          "ملف إعداد الشبكة",
        ],
        optionsEn: [
          "A graphical interface package and configuration tools",
          "The system kernel",
          "Only the package manager",
          "The network configuration file",
        ],
        answer: 0,
        explanation: "بيئة سطح المكتب تجمع النوافذ والقوائم والتطبيقات الرسومية.",
        explanationEn: "A desktop environment combines windows, menus and graphical applications.",
      },
      {
        prompt: "أي أداة رسومية قد تستخدمها لتغيير إعدادات الشبكة؟",
        promptEn: "Which graphical tool might you use to change network settings?",
        options: ["إعدادات النظام", "محرر النصوص vim", "الأمر rm", "مترجم gcc"],
        optionsEn: ["System Settings", "The vim text editor", "The rm command", "The gcc compiler"],
        answer: 0,
        explanation: "إعدادات النظام توفر واجهة رسومية لإدارة الشبكة والطابعات والمستخدمين.",
        explanationEn: "System Settings provides a graphical interface for networking, printers and users.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-04",
    number: 4,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "التطبيقات وأوامر الطرفية",
    titleEn: "Common applications and command-line operations",
    originalTitle: ORIGINAL,
    section: "الطرفية",
    sectionEn: "The shell",
    start: 7467,
    end: 12350,
    summary:
      "تنتقل الحلقة إلى الطرفية وأوامر الملفات الأساسية مثل ls وcd وcp وmv. وتشرح بنية الأمر والخيارات والمسارات النسبية والمطلقة.",
    summaryEn:
      "This chapter moves to the terminal and basic file commands such as ls, cd, cp and mv. It explains command structure, options, and relative versus absolute paths.",
    terms: [
      {
        term: "Shell",
        ar: "برنامج يقرأ أوامرك ويرسلها إلى النظام.",
        example: {
          ar: "Bash هو shell شائع في توزيعات لينكس.",
          en: "Bash is a common shell in Linux distributions.",
        },
      },
      {
        term: "Absolute path",
        ar: "مسار يبدأ من جذر نظام الملفات /.",
        example: {
          ar: "/home/user/docs مسار مطلق لمجلد المستندات.",
          en: "/home/user/docs is an absolute path to the documents folder.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي أمر يعرض محتويات المجلد الحالي؟",
        promptEn: "Which command lists the contents of the current directory?",
        options: ["ls", "cd", "pwd", "rm"],
        optionsEn: ["ls", "cd", "pwd", "rm"],
        answer: 0,
        explanation: "ls يسرد الملفات والمجلدات، بينما pwd يعرض المسار الحالي.",
        explanationEn: "ls lists files and folders, while pwd prints the current path.",
      },
      {
        prompt: "ما الفرق بين المسار المطلق والنسبي؟",
        promptEn: "What is the difference between an absolute and a relative path?",
        options: [
          "المطلق يبدأ من /، والنسبي يبدأ من المجلد الحالي",
          "النسبي يبدأ من /، والمطلق من المجلد الحالي",
          "لا يوجد فرق",
          "المطلق يعمل فقط مع الأوامر الإدارية",
        ],
        optionsEn: [
          "An absolute path starts from /, while a relative path starts from the current directory",
          "A relative path starts from /, while an absolute path starts from the current directory",
          "There is no difference",
          "An absolute path works only with administrative commands",
        ],
        answer: 0,
        explanation: "المسار المطلق كامل من الجذر، والنسبي يعتمد على موقعك الحالي.",
        explanationEn: "An absolute path is complete from the root, while a relative path depends on your current location.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-05",
    number: 5,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "التوثيق وإدارة العمليات",
    titleEn: "Documentation and process management",
    originalTitle: ORIGINAL,
    section: "النظام والعمليات",
    sectionEn: "System and processes",
    start: 12350,
    end: 14873,
    summary:
      "تشرح الحلقة كيف تجد توثيق الأوامر عبر man وinfo وhelp. ثم تعرض العمليات وكيفية متابعتها وإنهائها باستخدام ps وtop وkill.",
    summaryEn:
      "This chapter explains how to find command documentation through man, info and help. It then covers processes and how to inspect and terminate them with ps, top and kill.",
    terms: [
      {
        term: "Process",
        ar: "برنامج قيد التشغيل له معرّف وحالة وموارد.",
        example: {
          ar: "كل نافذة طرفية تشغل عملية shell مستقلة.",
          en: "Each terminal window runs a separate shell process.",
        },
      },
      {
        term: "PID",
        ar: "معرّف رقمي فريد يُستخدم للإشارة إلى عملية.",
        example: {
          ar: "نستخدم PID مع الأمر kill لإنهاء عملية محددة.",
          en: "We use the PID with the kill command to terminate a specific process.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي أمر يعرض دليل استخدام أمر آخر؟",
        promptEn: "Which command displays the manual for another command?",
        options: ["man", "ls", "cp", "kill"],
        optionsEn: ["man", "ls", "cp", "kill"],
        answer: 0,
        explanation: "man يفتح صفحة الدليل الخاصة بالأمر.",
        explanationEn: "man opens the manual page for the command.",
      },
      {
        prompt: "ما وظيفة PID في إدارة العمليات؟",
        promptEn: "What is the role of a PID in process management?",
        options: [
          "معرّف فريد للعملية",
          "اسم ملف الإعداد",
          "نوع نظام الملفات",
          "عنوان الشبكة",
        ],
        optionsEn: [
          "A unique identifier for the process",
          "The name of the configuration file",
          "The filesystem type",
          "The network address",
        ],
        answer: 0,
        explanation: "PID يميز العملية عن غيرها عند المتابعة أو الإنهاء.",
        explanationEn: "The PID distinguishes the process from others when monitoring or terminating it.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-06",
    number: 6,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "عمليات الملفات ومحررات النصوص",
    titleEn: "File operations and text editors",
    originalTitle: ORIGINAL,
    section: "الملفات والنصوص",
    sectionEn: "Files and text",
    start: 14873,
    end: 17365,
    summary:
      "تشرح الحلقة إنشاء الملفات ونقلها ونسخها وتغيير صلاحياتها. ثم تعرض محررات النصوص في الطرفية مثل vim وnano وطرق الحفظ والخروج.",
    summaryEn:
      "This chapter covers creating, moving and copying files and changing permissions. It then presents terminal text editors such as vim and nano and how to save and exit.",
    terms: [
      {
        term: "Permission",
        ar: "حق يحدد من يمكنه قراءة ملف أو تعديله أو تنفيذه.",
        example: {
          ar: "chmod +x يمنح الملف صلاحية التنفيذ.",
          en: "chmod +x gives the file execute permission.",
        },
      },
      {
        term: "vim",
        ar: "محرر نصوص قوي يعمل داخل الطرفية بأوضاع متعددة.",
        example: {
          ar: "نضغط i للدخول إلى وضع الإدراج في vim.",
          en: "We press i to enter insert mode in vim.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي أمر يغير صلاحيات ملف؟",
        promptEn: "Which command changes a file's permissions?",
        options: ["chmod", "chown", "mkdir", "grep"],
        optionsEn: ["chmod", "chown", "mkdir", "grep"],
        answer: 0,
        explanation: "chmod يعدل صلاحيات القراءة والكتابة والتنفيذ.",
        explanationEn: "chmod changes read, write and execute permissions.",
      },
      {
        prompt: "ما وظيفة الأمر mkdir؟",
        promptEn: "What does the mkdir command do?",
        options: ["إنشاء مجلد جديد", "حذف ملف", "عرض الملفات", "تغيير كلمة المرور"],
        optionsEn: ["Create a new directory", "Delete a file", "List files", "Change a password"],
        answer: 0,
        explanation: "mkdir اختصار make directory وتنشئ مجلدًا جديدًا.",
        explanationEn: "mkdir stands for make directory and creates a new folder.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-07",
    number: 7,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "بيئة المستخدم ومعالجة النصوص",
    titleEn: "User environment and text processing",
    originalTitle: ORIGINAL,
    section: "المستخدم والنصوص",
    sectionEn: "Users and text",
    start: 17365,
    end: 20404,
    summary:
      "تشرح الحلقة متغيرات البيئة وملفات الإعداد مثل bashrc وكيفية تخصيص الطرفية. ثم تعرض أدوات معالجة النصوص مثل grep وsed وawk.",
    summaryEn:
      "This chapter explains environment variables and configuration files such as bashrc and how to customize the shell. It then presents text-processing tools such as grep, sed and awk.",
    terms: [
      {
        term: "Environment variable",
        ar: "قيمة يقرأها النظام والبرامج لتحديد سلوكها.",
        example: {
          ar: "متغير PATH يحدد المجلدات التي يبحث فيها shell عن الأوامر.",
          en: "The PATH variable lists the folders the shell searches for commands.",
        },
      },
      {
        term: "grep",
        ar: "أداة تبحث عن نمط نصي داخل الملفات أو المخرجات.",
        example: {
          ar: "grep error log.txt يعرض الأسطر التي تحتوي على كلمة error.",
          en: "grep error log.txt shows lines containing the word error.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما وظيفة متغير PATH؟",
        promptEn: "What is the role of the PATH variable?",
        options: [
          "تحديد مجلدات البحث عن الأوامر",
          "حفظ كلمة مرور المستخدم",
          "تحديد عنوان IP",
          "ضغط الملفات تلقائيًا",
        ],
        optionsEn: [
          "Specifying the folders searched for commands",
          "Storing the user password",
          "Setting the IP address",
          "Compressing files automatically",
        ],
        answer: 0,
        explanation: "عند كتابة أمر، يبحث shell في المجلدات المذكورة في PATH.",
        explanationEn: "When you type a command, the shell searches the folders listed in PATH.",
      },
      {
        prompt: "أي أداة مناسبة للبحث عن نص داخل ملف؟",
        promptEn: "Which tool is suitable for searching text inside a file?",
        options: ["grep", "mkdir", "chmod", "ps"],
        optionsEn: ["grep", "mkdir", "chmod", "ps"],
        answer: 0,
        explanation: "grep يطابق نمطًا نصيًا ويعرض الأسطر المطابقة.",
        explanationEn: "grep matches a text pattern and prints the matching lines.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-linux-08",
    number: 8,
    courseId: "linux",
    youtubeId: VIDEO,
    title: "عمليات الشبكة وSSH",
    titleEn: "Network operations and SSH",
    originalTitle: ORIGINAL,
    section: "الشبكات",
    sectionEn: "Networking",
    start: 20404,
    summary:
      "تشرح الحلقة أساسيات شبكات لينكس: عناوين IP والمسارات وأدوات الفحص. ثم تعرض SSH للاتصال الآمن بخادم بعيد ونقل الملفات.",
    summaryEn:
      "This chapter explains Linux networking basics: IP addresses, routes and inspection tools. It then presents SSH for secure remote server access and file transfer.",
    terms: [
      {
        term: "IP address",
        ar: "عنوان رقمي يعرّف جهازًا على الشبكة.",
        example: {
          ar: "نستخدم عنوان IP للاتصال بخادم بعيد عبر SSH.",
          en: "We use an IP address to connect to a remote server over SSH.",
        },
      },
      {
        term: "SSH",
        ar: "بروتوكول اتصال مشفر بالطرفية مع جهاز بعيد.",
        example: {
          ar: "ssh user@server يفتح جلسة آمنة على الخادم.",
          en: "ssh user@server opens a secure session on the server.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما فائدة SSH؟",
        promptEn: "What is SSH used for?",
        options: [
          "اتصال مشفر بجهاز بعيد",
          "ضغط الملفات",
          "إدارة صلاحيات الملفات",
          "تثبيت التعريفات",
        ],
        optionsEn: [
          "An encrypted connection to a remote machine",
          "Compressing files",
          "Managing file permissions",
          "Installing drivers",
        ],
        answer: 0,
        explanation: "SSH يوفر جلسة طرفية آمنة عبر الشبكة.",
        explanationEn: "SSH provides a secure terminal session over the network.",
      },
      {
        prompt: "أي أداة قد تستخدمها لفحص اتصال الشبكة؟",
        promptEn: "Which tool might you use to inspect network connectivity?",
        options: ["ping", "chmod", "vim", "mkdir"],
        optionsEn: ["ping", "chmod", "vim", "mkdir"],
        answer: 0,
        explanation: "ping يرسل حزم اختبار ويقيس استجابة المضيف.",
        explanationEn: "ping sends test packets and measures the host response.",
      },
    ],
    reviewed: false,
  }),
];
