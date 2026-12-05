import type { FreecodecampCourse } from "./types.ts";

/**
 * Six freeCodeCamp.org courses that build an engineering path from electronics
 * to the Linux kernel. Titles and video ids are real public metadata; the
 * Arabic descriptions are original ETM writing.
 */
export const FREECODECAMP_COURSES: FreecodecampCourse[] = [
  {
    id: "electronics",
    number: 1,
    title: "الإلكترونيات والهندسة الكهربائية",
    titleEn: "Electronics & Electrical Engineering",
    shortTitle: "الإلكترونيات",
    shortTitleEn: "Electronics",
    description:
      "ابدأ من الكهرباء نفسها: الجهد والتيار والمقاومة، ثم لوحة التجارب والحساسات والإشارات التناظرية. الدروس مبنية على دورة freeCodeCamp العملية للإلكترونيات مع Arduino.",
    descriptionEn:
      "Start from electricity itself: voltage, current and resistance, then breadboards, sensors and analog signals. The lessons follow freeCodeCamp's hands-on electronics course with Arduino.",
    youtubeId: "zJ-LqeX_fLU",
    originalTitle: "Create Your Own Electronics With Arduino – Full Course",
    duration: "PT4H",
    level: "beginner",
    color: "from-amber-400 to-orange-500",
    icon: "circuit",
  },
  {
    id: "c",
    number: 2,
    title: "لغة C من الصفر",
    titleEn: "C from Scratch",
    shortTitle: "لغة C",
    shortTitleEn: "C",
    description:
      "تعلّم لغة C كما تُستخدم فعليًا: الترجمة، الأنواع، التحكم في المسار، الدوال، المصفوفات والنصوص، ثم المؤشرات وإدارة الذاكرة. هذه هي اللغة التي تبني بها الأساس لكل ما يأتي بعدها.",
    descriptionEn:
      "Learn C the way it is actually used: compilation, types, control flow, functions, arrays and strings, then pointers and memory management. This is the language that builds the foundation for everything next.",
    youtubeId: "KJgsSFOSQv0",
    originalTitle: "C Programming Tutorial for Beginners",
    duration: "PT4H",
    level: "beginner",
    color: "from-sky-400 to-blue-600",
    icon: "c",
  },
  {
    id: "cpp",
    number: 3,
    title: "لغة C++ والبرمجة الكائنية",
    titleEn: "C++ & Object-Oriented Programming",
    shortTitle: "C++",
    shortTitleEn: "C++",
    description:
      "انتقل من C إلى C++: التدفقات، المراجع، الفئات، الوراثة، تعدد الأشكال، ثم مكتبة STL والملفات. التركيز على كتابة كود منظم قابل للصيانة وليس حفظ الصيغ.",
    descriptionEn:
      "Move from C to C++: streams, references, classes, inheritance, polymorphism, then the STL and files. The focus is on writing organized, maintainable code rather than memorizing syntax.",
    youtubeId: "vLnPwxZdW4Y",
    originalTitle: "C++ Tutorial for Beginners - Full Course",
    duration: "PT4H",
    level: "intermediate",
    color: "from-violet-400 to-fuchsia-600",
    icon: "cpp",
  },
  {
    id: "linux",
    number: 4,
    title: "لينكس للمهندسين",
    titleEn: "Linux for Engineers",
    shortTitle: "لينكس",
    shortTitleEn: "Linux",
    description:
      "افهم نظام لينكس من الداخل: عائلات التوزيعات، بدء التشغيل، الطرفية، إدارة الملفات والعمليات، النصوص، والمستخدمين. ثم انتقل إلى الشبكات وSSH استعدادًا لعمل الأنظمة المدمجة.",
    descriptionEn:
      "Understand Linux from the inside: distributions, boot, the shell, files and processes, text tools and users. Then move to networking and SSH as preparation for embedded systems work.",
    youtubeId: "sWbUDq4S6Y8",
    originalTitle: "Introduction to Linux – Full Course for Beginners",
    duration: "PT6H",
    level: "beginner",
    color: "from-emerald-400 to-teal-600",
    icon: "terminal",
  },
  {
    id: "arduino",
    number: 5,
    title: "Arduino والأنظمة المدمجة",
    titleEn: "Arduino & Embedded Systems",
    shortTitle: "Arduino",
    shortTitleEn: "Arduino",
    description:
      "حوّل المفاهيم إلى أجهزة حقيقية: المدخلات والمخرجات، الحساسات، الشاشات، المؤقتات، والمكتبات. الدورة عملية بالكامل وتنتهي بمشروع متكامل يجمع عدة مكونات.",
    descriptionEn:
      "Turn concepts into real devices: inputs and outputs, sensors, displays, timers and libraries. The course is fully hands-on and ends with an integrated project that combines several components.",
    youtubeId: "DPqiIzK97K0",
    originalTitle: "Arduino Course for Everybody",
    duration: "PT10H",
    level: "intermediate",
    color: "from-cyan-400 to-sky-600",
    icon: "cpu",
  },
  {
    id: "drivers",
    number: 6,
    title: "تعريفات أجهزة لينكس",
    titleEn: "Linux Device Drivers",
    shortTitle: "تعريفات لينكس",
    shortTitleEn: "Device Drivers",
    description:
      "ادخل إلى نواة لينكس: وحدات النواة، أجهزة الحروف، file_operations، نسخ البيانات بين النواة والمستخدم، والاختبار. هذا هو الجسر بين الإلكترونيات والبرمجيات.",
    descriptionEn:
      "Enter the Linux kernel: kernel modules, character devices, file_operations, copying data between kernel and user space, and testing. This is the bridge between electronics and software.",
    youtubeId: "iSiyDHobXHA",
    originalTitle: "Linux Device Drivers Development Course for Beginners",
    duration: "PT5H30M",
    level: "advanced",
    color: "from-rose-400 to-red-600",
    icon: "chip",
  },
];

export function findFreecodecampCourse(id: string): FreecodecampCourse | undefined {
  return FREECODECAMP_COURSES.find((course) => course.id === id);
}
