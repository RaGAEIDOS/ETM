import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const VIDEO = "DPqiIzK97K0";
const ORIGINAL = "Arduino Course for Everybody";

export const ARDUINO_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-ard-01",
    number: 1,
    courseId: "arduino",
    youtubeId: VIDEO,
    title: "البدء مع Arduino والكهرباء الأساسية",
    titleEn: "Getting started with Arduino and basic electronics",
    originalTitle: ORIGINAL,
    section: "البداية",
    sectionEn: "Getting started",
    summary:
      "تبدأ الدورة بالتعريف بلوحة Arduino ومنافذها وطريقة تغذيتها بأمان. ثم تشرح أول sketch وتشغيل LED مع فهم العلاقة بين الجهد والتيار والمقاومة.",
    summaryEn:
      "The course starts with the Arduino board, its pins and how to power it safely. It then explains a first sketch and blinking an LED while understanding the relationship between voltage, current and resistance.",
    terms: [
      {
        term: "Sketch",
        ar: "برنامج Arduino الذي يحتوي على setup وloop.",
        example: {
          ar: "نكتب sketch يقرأ زرًا ويشغل LED.",
          en: "We write a sketch that reads a button and turns on an LED.",
        },
      },
      {
        term: "Digital pin",
        ar: "منفذ على اللوحة يقرأ أو يكتب حالة رقمية.",
        example: {
          ar: "نضبط المنفذ 13 كمخرج لتشغيل LED.",
          en: "We set pin 13 as an output to drive an LED.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي دالة تُستخدم لضبط منفذ كمدخل أو مخرج؟",
        promptEn: "Which function configures a pin as an input or output?",
        options: ["pinMode", "digitalRead", "delay", "Serial.print"],
        optionsEn: ["pinMode", "digitalRead", "delay", "Serial.print"],
        answer: 0,
        explanation: "pinMode تحدد اتجاه المنفذ قبل استخدامه.",
        explanationEn: "pinMode sets the pin direction before it is used.",
      },
      {
        prompt: "لماذا نضع مقاومة مع LED؟",
        promptEn: "Why do we use a resistor with an LED?",
        options: [
          "لتحديد التيار وحماية LED",
          "لزيادة سرعة المتحكم",
          "لتخزين البرنامج",
          "لتحويل LED إلى حساس",
        ],
        optionsEn: [
          "To limit current and protect the LED",
          "To increase the microcontroller speed",
          "To store the program",
          "To turn the LED into a sensor",
        ],
        answer: 0,
        explanation: "المقاومة تمنع التيار الزائد الذي قد يتلف LED.",
        explanationEn: "The resistor prevents excess current that could damage the LED.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-ard-02",
    number: 2,
    courseId: "arduino",
    youtubeId: VIDEO,
    title: "المدخلات والحساسات والمنفذ التسلسلي",
    titleEn: "Inputs, sensors and the serial monitor",
    originalTitle: ORIGINAL,
    section: "المدخلات",
    sectionEn: "Inputs",
    summary:
      "تشرح الحلقة قراءة الأزرار ومقاومة السحب، ثم قراءة حساسات تناظرية مثل مقاومة متغيرة. وتعرض المنفذ التسلسلي لمراقبة القيم أثناء التشغيل.",
    summaryEn:
      "This chapter explains reading buttons and pull resistors, then reading analog sensors such as a potentiometer. It presents the serial monitor for observing values while the program runs.",
    terms: [
      {
        term: "Sensor",
        ar: "مكوّن يحول ظاهرة فيزيائية إلى إشارة كهربائية.",
        example: {
          ar: "حساس الضوء يعطي جهدًا يتغير مع شدة الإضاءة.",
          en: "A light sensor gives a voltage that changes with light intensity.",
        },
      },
      {
        term: "Serial Monitor",
        ar: "نافذة تعرض البيانات المرسلة من اللوحة عبر USB.",
        example: {
          ar: "نطبع قراءة الحساس في Serial Monitor لتشخيص السلوك.",
          en: "We print the sensor reading to the Serial Monitor to diagnose behavior.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي دالة تقرأ قيمة تناظرية من حساس؟",
        promptEn: "Which function reads an analog value from a sensor?",
        options: ["analogRead", "digitalWrite", "pinMode", "delay"],
        optionsEn: ["analogRead", "digitalWrite", "pinMode", "delay"],
        answer: 0,
        explanation: "analogRead تستخدم ADC لتحويل الجهد إلى رقم.",
        explanationEn: "analogRead uses the ADC to convert voltage into a number.",
      },
      {
        prompt: "ما فائدة Serial.begin؟",
        promptEn: "What is Serial.begin used for?",
        options: [
          "بدء الاتصال التسلسلي بمعدل محدد",
          "تشغيل محرك",
          "قراءة حساس تناظري",
          "حذف البرنامج",
        ],
        optionsEn: [
          "Starting serial communication at a given baud rate",
          "Running a motor",
          "Reading an analog sensor",
          "Deleting the program",
        ],
        answer: 0,
        explanation: "Serial.begin تهيئ الاتصال التسلسلي قبل الطباعة أو القراءة.",
        explanationEn: "Serial.begin initializes serial communication before printing or reading.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-ard-03",
    number: 3,
    courseId: "arduino",
    youtubeId: VIDEO,
    title: "الشاشات والجرس والمؤقتات",
    titleEn: "Displays, buzzers and timers",
    originalTitle: ORIGINAL,
    section: "المخرجات",
    sectionEn: "Outputs",
    summary:
      "تعرض الحلقة تشغيل الشاشات النصية والجرس وصوت التنبيه. وتشرح استخدام millis بدل delay لبناء توقيتات لا توقف بقية البرنامج.",
    summaryEn:
      "This chapter covers text displays, buzzers and alert sounds. It explains using millis instead of delay to build timing that does not block the rest of the program.",
    terms: [
      {
        term: "millis",
        ar: "دالة تعيد عدد المللي ثانية منذ بدء تشغيل اللوحة.",
        example: {
          ar: "نستخدم millis لوميض LED دون إيقاف قراءة الأزرار.",
          en: "We use millis to blink an LED without stopping button reads.",
        },
      },
      {
        term: "Buzzer",
        ar: "مكوّن يصدر صوتًا عند تطبيق إشارة كهربائية.",
        example: {
          ar: "نشغل الجرس عند تجاوز قراءة الحساس حدًا معينًا.",
          en: "We sound the buzzer when the sensor reading exceeds a threshold.",
        },
      },
    ],
    practice: [
      {
        prompt: "لماذا قد نفضل millis على delay؟",
        promptEn: "Why might we prefer millis over delay?",
        options: [
          "لأن millis لا يوقف تنفيذ بقية الكود",
          "لأن delay أدق دائمًا",
          "لأن millis يزيد الجهد",
          "لأن delay يعمل فقط مع الحساسات",
        ],
        optionsEn: [
          "Because millis does not block the rest of the code",
          "Because delay is always more accurate",
          "Because millis increases voltage",
          "Because delay works only with sensors",
        ],
        answer: 0,
        explanation: "delay يوقف البرنامج، بينما millis يسمح بفحص الوقت دون توقف.",
        explanationEn: "delay blocks the program, while millis lets you check time without blocking.",
      },
      {
        prompt: "ما وظيفة الشاشة النصية في مشروع Arduino؟",
        promptEn: "What is the role of a text display in an Arduino project?",
        options: [
          "عرض القيم والرسائل للمستخدم",
          "زيادة سرعة المعالج",
          "تخزين الكود",
          "قياس المقاومة",
        ],
        optionsEn: [
          "Showing values and messages to the user",
          "Increasing processor speed",
          "Storing the code",
          "Measuring resistance",
        ],
        answer: 0,
        explanation: "الشاشة توفر واجهة مرئية تعرض حالة المشروع والقراءات.",
        explanationEn: "The display provides a visual interface for project state and readings.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-ard-04",
    number: 4,
    courseId: "arduino",
    youtubeId: VIDEO,
    title: "مشروع متكامل وتنظيم الكود",
    titleEn: "An integrated project and code organization",
    originalTitle: ORIGINAL,
    section: "المشروع",
    sectionEn: "Project",
    summary:
      "تجمع الحلقة عدة مكونات في مشروع واحد: مدخلات وحساسات ومخرجات وشاشة. وتشرح تقسيم الكود إلى دوال وآلة حالة بسيطة لتسهيل الصيانة.",
    summaryEn:
      "This chapter combines several components into one project: inputs, sensors, outputs and a display. It explains splitting code into functions and a simple state machine to make maintenance easier.",
    terms: [
      {
        term: "Library",
        ar: "حزمة كود جاهزة تضيف دعمًا لمكوّن أو بروتوكول.",
        example: {
          ar: "مكتبة Servo تبسط التحكم في محرك servo.",
          en: "The Servo library simplifies controlling a servo motor.",
        },
      },
      {
        term: "State machine",
        ar: "تنظيم البرنامج في حالات واضحة وانتقالات بينها.",
        example: {
          ar: "حالة انتظار وحالة تشغيل وحالة إنذار في مشروع واحد.",
          en: "Idle, running and alarm states in one project.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما فائدة آلة الحالة في مشروع مدمج؟",
        promptEn: "What is the benefit of a state machine in an embedded project?",
        options: [
          "تنظيم السلوك في حالات واضحة",
          "زيادة عدد المنافذ",
          "إلغاء الحاجة إلى الحساسات",
          "تسريع الشحن",
        ],
        optionsEn: [
          "Organizing behavior into clear states",
          "Increasing the number of pins",
          "Removing the need for sensors",
          "Speeding up charging",
        ],
        answer: 0,
        explanation: "آلة الحالة تجعل الانتقالات مفهومة وتمنع تداخل الشروط.",
        explanationEn: "A state machine makes transitions understandable and prevents tangled conditions.",
      },
      {
        prompt: "متى نستخدم مكتبة خارجية؟",
        promptEn: "When do we use an external library?",
        options: [
          "عندما توفر دعمًا لمكوّن أو بروتوكول معقد",
          "دائمًا حتى لو لم نحتجها",
          "فقط عند عدم وجود متحكم",
          "لإلغاء دوال setup وloop",
        ],
        optionsEn: [
          "When it provides support for a complex component or protocol",
          "Always, even when unnecessary",
          "Only when there is no microcontroller",
          "To remove setup and loop",
        ],
        answer: 0,
        explanation: "المكتبة تختصر التعامل مع تفاصيل معقدة عندما تحتاجها فعلًا.",
        explanationEn: "A library shortens complex handling when you actually need it.",
      },
    ],
    reviewed: false,
  }),
];
