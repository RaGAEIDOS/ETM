import { lesson } from "./types.ts";
import type { FreecodecampLesson } from "./types.ts";

const VIDEO = "zJ-LqeX_fLU";
const ORIGINAL = "Create Your Own Electronics With Arduino – Full Course";

export const ELECTRONICS_LESSONS: FreecodecampLesson[] = [
  lesson({
    id: "fcc-el-01",
    number: 1,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "الجهد والتيار والمقاومة",
    titleEn: "Voltage, current and resistance",
    originalTitle: ORIGINAL,
    section: "أساسيات الكهرباء",
    sectionEn: "Electricity basics",
    start: 96,
    end: 1706,
    summary:
      "تبدأ الدورة من معنى الكهرباء وكيف تنتقل الشحنات داخل الدائرة. تشرح الجهد والتيار والمقاومة، ثم تربط بينها بقانون أوم وتوضح كيفية قياسها بأمان.",
    summaryEn:
      "The course starts with what electricity is and how charge moves through a circuit. It explains voltage, current and resistance, connects them with Ohm's law, and shows how to measure them safely.",
    terms: [
      {
        term: "Voltage",
        ar: "فرق الجهد الكهربائي بين نقطتين، ويُقاس بالفولت.",
        example: {
          ar: "بطارية 9 فولت تدفع الشحنات عبر الدائرة.",
          en: "A 9-volt battery pushes charge through the circuit.",
        },
      },
      {
        term: "Current",
        ar: "معدل تدفق الشحنات الكهربائية في الدائرة، ويُقاس بالأمبير.",
        example: {
          ar: "كلما زادت المقاومة قل التيار عند ثبات الجهد.",
          en: "For a fixed voltage, more resistance means less current.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما العلاقة الصحيحة بين الجهد والتيار والمقاومة؟",
        promptEn: "Which relationship between voltage, current and resistance is correct?",
        options: [
          "الجهد يساوي التيار مضروبًا في المقاومة",
          "التيار يساوي الجهد مضروبًا في المقاومة",
          "المقاومة تساوي التيار مقسومًا على الجهد",
          "الجهد لا يتأثر بالمقاومة",
        ],
        optionsEn: [
          "Voltage equals current times resistance",
          "Current equals voltage times resistance",
          "Resistance equals current divided by voltage",
          "Voltage is unaffected by resistance",
        ],
        answer: 0,
        explanation: "قانون أوم ينص على أن الجهد = التيار × المقاومة.",
        explanationEn: "Ohm's law states that voltage = current × resistance.",
      },
      {
        prompt: "لماذا نضع مقاومة على التوالي مع مؤشر LED؟",
        promptEn: "Why do we place a resistor in series with an LED?",
        options: [
          "لزيادة الجهد الواصل إلى LED",
          "لتحديد التيار وحماية LED من الاحتراق",
          "لتخزين الشحنات داخل LED",
          "لتحويل الضوء إلى صوت",
        ],
        optionsEn: [
          "To increase the voltage reaching the LED",
          "To limit current and protect the LED from burning out",
          "To store charge inside the LED",
          "To convert light into sound",
        ],
        answer: 1,
        explanation: "المقاومة تحد من التيار، وبدونها قد يسحب LED تيارًا كبيرًا يتلفه.",
        explanationEn: "The resistor limits current; without it an LED can draw too much current and be damaged.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-02",
    number: 2,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "المتحكم الدقيق ولوحة Arduino",
    titleEn: "The microcontroller and the Arduino board",
    originalTitle: ORIGINAL,
    section: "المتحكمات",
    sectionEn: "Microcontrollers",
    start: 1726,
    end: 2824,
    summary:
      "تعرّف هذه الحلقة المتحكم الدقيق بوصفه حاسوبًا صغيرًا يقرأ المدخلات ويتحكم في المخارج. تشرح أجزاء لوحة Arduino وأرقام المنافذ، ثم تفتح بيئة التطوير وتكتب أول برنامج.",
    summaryEn:
      "This chapter introduces the microcontroller as a tiny computer that reads inputs and controls outputs. It explains the Arduino board parts and pin numbers, then opens the IDE and writes a first program.",
    terms: [
      {
        term: "Microcontroller",
        ar: "شريحة تجمع معالجًا وذاكرة ومنافذ إدخال وإخراج في وحدة واحدة.",
        example: {
          ar: "متحكم Arduino يقرأ زرًا ويشغل مصباحًا.",
          en: "An Arduino microcontroller reads a button and turns on a lamp.",
        },
      },
      {
        term: "GPIO",
        ar: "منفذ عام يمكن ضبطه كمدخل أو مخرج رقمي.",
        example: {
          ar: "نضبط المنفذ 13 كمخرج لتشغيل LED المدمج.",
          en: "We set pin 13 as an output to drive the built-in LED.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما الفرق الأساسي بين منفذ الإدخال ومنفذ الإخراج؟",
        promptEn: "What is the basic difference between an input pin and an output pin?",
        options: [
          "الإدخال يقرأ إشارة من الخارج، والإخراج يرسل إشارة إلى الخارج",
          "الإدخال يرسل طاقة، والإخراج يقرأ طاقة",
          "لا يوجد فرق، كلاهما يعمل بنفس الطريقة",
          "الإخراج يعمل فقط مع الحساسات",
        ],
        optionsEn: [
          "An input reads a signal from outside, while an output sends a signal out",
          "An input sends power, while an output reads power",
          "There is no difference; both work the same way",
          "An output works only with sensors",
        ],
        answer: 0,
        explanation: "المدخل يستقبل حالة من العالم الخارجي، والمخرج يؤثر في العالم الخارجي.",
        explanationEn: "An input receives a state from the outside world, and an output affects the outside world.",
      },
      {
        prompt: "ما وظيفة بيئة تطوير Arduino IDE؟",
        promptEn: "What is the role of the Arduino IDE?",
        options: [
          "كتابة الكود وترجمته ورفعه إلى اللوحة",
          "قياس الجهد الكهربائي مباشرة",
          "استبدال المتحكم الدقيق",
          "تزويد اللوحة بالطاقة الشمسية",
        ],
        optionsEn: [
          "Write code, compile it and upload it to the board",
          "Measure voltage directly",
          "Replace the microcontroller",
          "Supply the board with solar power",
        ],
        answer: 0,
        explanation: "بيئة التطوير تجمع المحرر والمترجم وأداة الرفع إلى اللوحة.",
        explanationEn: "The IDE combines the editor, compiler and upload tool for the board.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-03",
    number: 3,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "لوحة التجارب والدوائر الأساسية",
    titleEn: "Breadboards and basic circuits",
    originalTitle: ORIGINAL,
    section: "الدوائر العملية",
    sectionEn: "Hands-on circuits",
    start: 2824,
    end: 4127,
    summary:
      "تشرح الحلقة لوحة التجارب وكيف تتصل صفوفها وأعمدتها الكهربائية. ثم تبني دوائر LED والزر والمقاومة، وتوضح متى نحتاج مقاومة سحب لأسفل.",
    summaryEn:
      "This chapter explains the breadboard and how its rows and power rails are connected. It then builds LED, button and resistor circuits and explains when a pull-down resistor is needed.",
    terms: [
      {
        term: "Breadboard",
        ar: "لوحة تجارب بلا لحام تُستخدم لتوصيل الدوائر مؤقتًا.",
        example: {
          ar: "نضع المقاومة بين صفين مختلفين على لوحة التجارب.",
          en: "We place the resistor between two different rows on the breadboard.",
        },
      },
      {
        term: "Pull-down resistor",
        ar: "مقاومة تربط المدخل بالأرضي لضمان قراءة منخفضة عند عدم الضغط.",
        example: {
          ar: "تمنع مقاومة السحب لأسفل المدخل من قراءة قيم عشوائية.",
          en: "A pull-down resistor keeps the input from reading random values.",
        },
      },
    ],
    practice: [
      {
        prompt: "كيف تتصل الفتحات في منتصف لوحة التجارب عادةً؟",
        promptEn: "How are the holes in the middle of a breadboard usually connected?",
        options: [
          "كل صف أفقي متصل داخليًا",
          "كل عمود رأسي متصل داخليًا",
          "كل الفتحات متصلة ببعضها",
          "لا توجد أي اتصالات داخلية",
        ],
        optionsEn: [
          "Each horizontal row is connected internally",
          "Each vertical column is connected internally",
          "All holes are connected together",
          "There are no internal connections",
        ],
        answer: 0,
        explanation: "صفوف لوحة التجارب الأفقية متصلة، بينما خطوط الطاقة تمتد طوليًا.",
        explanationEn: "The horizontal rows of a breadboard are connected, while power rails run lengthwise.",
      },
      {
        prompt: "ماذا يحدث لمدخل رقمي غير موصول بمقاومة سحب؟",
        promptEn: "What happens to a digital input with no pull resistor?",
        options: [
          "يقرأ دائمًا قيمة مرتفعة",
          "قد يقرأ قيمًا عشوائية بسبب الضوضاء",
          "يتوقف عن العمل تمامًا",
          "يتحول تلقائيًا إلى مخرج",
        ],
        optionsEn: [
          "It always reads high",
          "It may read random values because of noise",
          "It stops working completely",
          "It automatically becomes an output",
        ],
        answer: 1,
        explanation: "المدخل غير المثبت قد يلتقط ضوضاء ويظهر حالات غير متوقعة.",
        explanationEn: "An unanchored input can pick up noise and show unpredictable states.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-04",
    number: 4,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "الإشارات الرقمية والتناظرية",
    titleEn: "Digital and analog signals",
    originalTitle: ORIGINAL,
    section: "الإشارات",
    sectionEn: "Signals",
    start: 4127,
    end: 4586,
    summary:
      "تفرّق الحلقة بين الإشارة الرقمية ذات الحالتين والإشارة التناظرية المتغيرة باستمرار. وتوضح كيف يقرأ المتحكم قيمة جهد متغيرة من حساس ويحوّلها إلى رقم.",
    summaryEn:
      "This chapter distinguishes a two-state digital signal from a continuously varying analog signal. It shows how a microcontroller reads a changing voltage from a sensor and converts it into a number.",
    terms: [
      {
        term: "Digital signal",
        ar: "إشارة لها حالتان واضحتان: مرتفعة أو منخفضة.",
        example: {
          ar: "الزر يعطي إشارة رقمية عندما يُضغط.",
          en: "A button gives a digital signal when it is pressed.",
        },
      },
      {
        term: "Analog signal",
        ar: "إشارة يمكن أن تأخذ مدى واسعًا من القيم المتصلة.",
        example: {
          ar: "مقاومة متغيرة تعطي جهدًا تناظريًا يتغير مع دورانها.",
          en: "A potentiometer gives an analog voltage that changes as it turns.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي مما يلي مثال على إشارة رقمية؟",
        promptEn: "Which of the following is an example of a digital signal?",
        options: [
          "قراءة درجة حرارة متغيرة باستمرار",
          "حالة زر: مضغوط أو غير مضغوط",
          "جهد بطارية ينخفض تدريجيًا",
          "صوت ميكروفون متصل",
        ],
        optionsEn: [
          "A continuously changing temperature reading",
          "A button state: pressed or not pressed",
          "A battery voltage that slowly drops",
          "A continuous microphone sound",
        ],
        answer: 1,
        explanation: "حالة الزر حالتان فقط، وهذا مثال رقمي واضح.",
        explanationEn: "A button has only two states, which is a clear digital example.",
      },
      {
        prompt: "لماذا يحتاج المتحكم إلى محول ADC لقراءة حساس تناظري؟",
        promptEn: "Why does a microcontroller need an ADC to read an analog sensor?",
        options: [
          "لأن المتحكم يفهم الأرقام فقط",
          "لأن الحساس لا يعمل بدون مقاومة",
          "لأن ADC يزيد جهد الحساس",
          "لأن الإشارة التناظرية أسرع دائمًا",
        ],
        optionsEn: [
          "Because the microcontroller understands only numbers",
          "Because the sensor does not work without a resistor",
          "Because the ADC increases the sensor voltage",
          "Because analog signals are always faster",
        ],
        answer: 0,
        explanation: "ADC يحول الجهد التناظري إلى قيمة رقمية يستطيع المعالج التعامل معها.",
        explanationEn: "The ADC converts an analog voltage into a digital value the processor can handle.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-05",
    number: 5,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "البرمجة والمتغيرات والتحكم",
    titleEn: "Programming, variables and control flow",
    originalTitle: ORIGINAL,
    section: "برمجة Arduino",
    sectionEn: "Arduino programming",
    start: 4586,
    end: 7996,
    summary:
      "تنتقل الحلقة إلى بنية برنامج Arduino: الدالة setup والدالة loop. وتشرح المتغيرات والشروط والحلقات، ثم تطبقها على تشغيل وإطفاء المكونات حسب قراءة المدخلات.",
    summaryEn:
      "This chapter moves to the structure of an Arduino program: setup and loop. It explains variables, conditions and loops, then applies them to switching components based on input readings.",
    terms: [
      {
        term: "Sketch",
        ar: "اسم برنامج Arduino، ويُحفظ عادةً بامتداد ino.",
        example: {
          ar: "نرفع الـ sketch إلى اللوحة بعد التأكد من نجاح الترجمة.",
          en: "We upload the sketch to the board after a successful compile.",
        },
      },
      {
        term: "Variable",
        ar: "اسم يحفظ قيمة يمكن تغييرها أثناء تشغيل البرنامج.",
        example: {
          ar: "متغير brightness يحفظ شدة الإضاءة المطلوبة.",
          en: "A brightness variable stores the requested light level.",
        },
      },
    ],
    practice: [
      {
        prompt: "أي دالة تعمل مرة واحدة عند بدء تشغيل Arduino؟",
        promptEn: "Which function runs once when the Arduino starts?",
        options: ["loop", "setup", "main", "serial"],
        optionsEn: ["loop", "setup", "main", "serial"],
        answer: 1,
        explanation: "setup تُنفذ مرة واحدة لتهيئة المنافذ والإعدادات.",
        explanationEn: "setup runs once to initialize pins and settings.",
      },
      {
        prompt: "ما وظيفة حلقة loop في برنامج Arduino؟",
        promptEn: "What is the role of the loop function in an Arduino program?",
        options: [
          "تتكرار باستمرار بعد انتهاء setup",
          "تعمل مرة واحدة فقط",
          "توقف البرنامج نهائيًا",
          "تستخدم لترجمة الكود",
        ],
        optionsEn: [
          "It repeats continuously after setup finishes",
          "It runs only once",
          "It stops the program permanently",
          "It is used to compile the code",
        ],
        answer: 0,
        explanation: "loop هي الحلقة الرئيسية التي يكررها المتحكم طوال التشغيل.",
        explanationEn: "loop is the main cycle the microcontroller repeats while running.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-06",
    number: 6,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "المصفوفات والدوال وتنظيم الكود",
    titleEn: "Arrays, functions and code organization",
    originalTitle: ORIGINAL,
    section: "تنظيم البرنامج",
    sectionEn: "Program structure",
    start: 7996,
    end: 10890,
    summary:
      "تشرح الحلقة كيف تخزن عدة قيم في مصفوفة وتصل إليها بالفهرس. ثم تعرّف الدوال كوحدات قابلة لإعادة الاستخدام وتوضح كيف تقسم المشروع إلى أجزاء أصغر.",
    summaryEn:
      "This chapter explains how to store several values in an array and access them by index. It then introduces functions as reusable units and shows how to split a project into smaller parts.",
    terms: [
      {
        term: "Array",
        ar: "مجموعة عناصر من النوع نفسه تُخزن تحت اسم واحد.",
        example: {
          ar: "مصفوفة ألوان تحفظ قيم RGB لعدة حالات.",
          en: "A colors array stores RGB values for several states.",
        },
      },
      {
        term: "Function",
        ar: "كتلة كود لها اسم ومدخلات ومخرج، تُستدعى عند الحاجة.",
        example: {
          ar: "دالة blink تشغل LED ثم تطفئه بعد تأخير.",
          en: "A blink function turns an LED on, then off after a delay.",
        },
      },
    ],
    practice: [
      {
        prompt: "إذا كانت المصفوفة colors = [red, green, blue]، فما قيمة colors[1]؟",
        promptEn: "If colors = [red, green, blue], what is colors[1]?",
        options: ["red", "green", "blue", "لا توجد قيمة"],
        optionsEn: ["red", "green", "blue", "No value"],
        answer: 1,
        explanation: "فهرسة المصفوفة تبدأ من صفر، لذا الفهرس 1 هو العنصر الثاني.",
        explanationEn: "Array indexing starts at zero, so index 1 is the second element.",
      },
      {
        prompt: "ما الفائدة الأساسية من تقسيم الكود إلى دوال؟",
        promptEn: "What is the main benefit of splitting code into functions?",
        options: [
          "إعادة الاستخدام وتسهيل القراءة والاختبار",
          "زيادة حجم الملف دائمًا",
          "منع استخدام المتغيرات",
          "إلغاء الحاجة إلى المتحكم",
        ],
        optionsEn: [
          "Reuse, easier reading and easier testing",
          "Always increasing the file size",
          "Preventing the use of variables",
          "Removing the need for a microcontroller",
        ],
        answer: 0,
        explanation: "الدوال تعزل المسؤوليات وتجعل تعديل جزء لا يؤثر على كل البرنامج.",
        explanationEn: "Functions isolate responsibilities so changing one part does not affect the whole program.",
      },
    ],
    reviewed: false,
  }),
  lesson({
    id: "fcc-el-07",
    number: 7,
    courseId: "electronics",
    youtubeId: VIDEO,
    title: "ADC وPWM والمكتبات",
    titleEn: "ADC, PWM and libraries",
    originalTitle: ORIGINAL,
    section: "المكونات المتقدمة",
    sectionEn: "Advanced components",
    start: 13309,
    end: 14185,
    summary:
      "توضح الحلقة كيف يحول ADC جهدًا تناظريًا إلى رقم، وكيف يستخدم PWM لتغيير شدة الإضاءة أو سرعة محرك. ثم تعرض إضافة مكتبة جاهزة للتحكم في مكون مثل servo.",
    summaryEn:
      "This chapter shows how an ADC turns an analog voltage into a number and how PWM changes LED brightness or motor speed. It then demonstrates adding a ready-made library to control a servo.",
    terms: [
      {
        term: "PWM",
        ar: "تعديل عرض النبضة، طريقة رقمية لمحاكاة خرج تناظري.",
        example: {
          ar: "نستخدم PWM لتخفيف إضاءة LED بدل إطفائه فجأة.",
          en: "We use PWM to dim an LED instead of switching it off abruptly.",
        },
      },
      {
        term: "ADC",
        ar: "محول تناظري إلى رقمي يحول الجهد إلى قيمة رقمية.",
        example: {
          ar: "ADC في Arduino يعطي رقمًا بين 0 و1023 لجهد المدخل.",
          en: "The Arduino ADC gives a number between 0 and 1023 for the input voltage.",
        },
      },
    ],
    practice: [
      {
        prompt: "ما وظيفة analogRead في Arduino؟",
        promptEn: "What does analogRead do on an Arduino?",
        options: [
          "يقرأ جهدًا تناظريًا ويحوله إلى رقم",
          "يشغل LED رقميًا",
          "يرفع الكود إلى اللوحة",
          "يحذف المكتبات القديمة",
        ],
        optionsEn: [
          "Reads an analog voltage and converts it to a number",
          "Turns a digital LED on",
          "Uploads code to the board",
          "Deletes old libraries",
        ],
        answer: 0,
        explanation: "analogRead تستخدم ADC لتحويل جهد المدخل إلى قيمة رقمية.",
        explanationEn: "analogRead uses the ADC to convert the input voltage into a digital value.",
      },
      {
        prompt: "لماذا نستخدم مكتبة جاهزة مثل Servo؟",
        promptEn: "Why use a ready-made library such as Servo?",
        options: [
          "لتجنب كتابة تفاصيل التحكم بالمؤقت من الصفر",
          "لأن المكتبة تزيد جهد اللوحة",
          "لأنها تلغي الحاجة إلى الكود",
          "لأنها تحول Arduino إلى حاسوب",
        ],
        optionsEn: [
          "To avoid writing timer-control details from scratch",
          "Because the library increases the board voltage",
          "Because it removes the need for code",
          "Because it turns Arduino into a computer",
        ],
        answer: 0,
        explanation: "المكتبة تغلف التعامل المعقد مع المؤقتات وتوفر واجهة بسيطة.",
        explanationEn: "The library wraps complex timer handling and provides a simple interface.",
      },
    ],
    reviewed: false,
  }),
];
