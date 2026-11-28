/**
 * @anaHr math Battle Mode — pure generator and scoring.
 *
 * Everything is generated locally from seeded templates: no question is copied
 * from the channel and no network request is involved. `generateMathBattle`
 * always runs `assertBattleValid` before returning, so the UI can never show a
 * malformed problem with an ambiguous or out-of-range answer.
 */

export type BattleProblemKind = "mcq" | "numeric" | "text";

export interface BattleSkill {
  ar: string;
  en: string;
}

export interface BattleProblem {
  id: string;
  kind: BattleProblemKind;
  prompt: string;
  promptEn: string;
  /** Optional LTR expression rendered in a monospace block. */
  expression?: string;
  choices?: string[];
  choicesEn?: string[];
  /** Index for MCQ, canonical string for numeric/text. */
  answer: number | string;
  /** Accepted aliases for numeric/text answers; includes `answer`. */
  accept?: string[];
  explanation: string;
  explanationEn: string;
  skill: BattleSkill;
}

export type AnahrBattleFocus =
  | "intro"
  | "properties"
  | "identity"
  | "order"
  | "types"
  | "mixed";

export interface BattleAnswerRecord {
  problemId: string;
  correct: boolean;
  /** Whole seconds left when answered; 0 for a timeout or unanswered question. */
  secondsLeft: number;
  skill: BattleSkill;
}

export interface BattleSkillResult {
  skill: BattleSkill;
  correct: number;
  total: number;
  accuracy: number;
}

export interface BattleResult {
  correct: number;
  total: number;
  /** (correct / total) × 100, rounded. */
  baseScore: number;
  /** Up to 10 points for fast correct answers. */
  speedBonus: number;
  /** baseScore + speedBonus, capped at 100. */
  score: number;
  heartsLost: number;
  timedOut: number;
  answered: number;
  perQuestion: boolean[];
  weakSkills: BattleSkillResult[];
  skills: BattleSkillResult[];
}

const SKILL = {
  pemdas: { ar: "ترتيب العمليات", en: "Order of operations" },
  conversion: { ar: "التحويلات العددية", en: "Number conversions" },
  boolean: { ar: "المنطق البولياني", en: "Boolean logic" },
  error: { ar: "اكتشاف الخطأ", en: "Error spotting" },
  fill: { ar: "إكمال العبارة", en: "Fill in the blank" },
  classify: { ar: "تصنيف الأعداد", en: "Number classification" },
  absolute: { ar: "القيمة المطلقة", en: "Absolute value" },
} as const satisfies Record<string, BattleSkill>;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function int(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

function shuffle<T>(rng: () => number, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeMath(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[−–—]/g, "-")
    .replace(/٫/g, ".")
    .replace(/[٪%]/g, "")
    .replace(/[,\s]/g, "")
    .replace(/^\+/, "");
}

/**
 * Normalizes learner input and stored answers. Aliases that normalize to the
 * same string are intentionally treated as one answer.
 */
export function normalizeBattleAnswer(value: unknown): string {
  return normalizeMath(value);
}

function mcqProblem(
  rng: () => number,
  data: Omit<BattleProblem, "kind" | "answer" | "choices" | "choicesEn"> & {
    choices: string[];
    choicesEn: string[];
    correctIndex: number;
  },
): BattleProblem {
  if (data.choices.length !== data.choicesEn.length) {
    throw new Error(`Battle problem ${data.id}: bilingual choice lists differ in length`);
  }
  const order = shuffle(
    rng,
    data.choices.map((_, index) => index),
  );
  const answer = order.indexOf(data.correctIndex);
  return {
    id: data.id,
    kind: "mcq",
    prompt: data.prompt,
    promptEn: data.promptEn,
    ...(data.expression ? { expression: data.expression } : {}),
    choices: order.map((index) => data.choices[index]),
    choicesEn: order.map((index) => data.choicesEn[index]),
    answer,
    explanation: data.explanation,
    explanationEn: data.explanationEn,
    skill: data.skill,
  };
}

function typedProblem(
  data: Omit<BattleProblem, "kind" | "answer" | "choices" | "choicesEn"> & {
    kind: "numeric" | "text";
    answer: string;
    accept?: string[];
  },
): BattleProblem {
  const accept = Array.from(new Set([data.answer, ...(data.accept ?? [])].map(normalizeBattleAnswer))).filter(
    Boolean,
  );
  return {
    id: data.id,
    kind: data.kind,
    prompt: data.prompt,
    promptEn: data.promptEn,
    ...(data.expression ? { expression: data.expression } : {}),
    answer: data.answer,
    accept,
    explanation: data.explanation,
    explanationEn: data.explanationEn,
    skill: data.skill,
  };
}

// ---------------------------------------------------------------------------
// Individual generators
// ---------------------------------------------------------------------------

function pemdasProblem(rng: () => number): BattleProblem {
  const variant = int(rng, 0, 3);
  if (variant === 0) {
    const a = int(rng, 2, 9);
    const b = int(rng, 2, 9);
    const c = int(rng, 2, 7);
    return typedProblem({
      id: "pemdas",
      kind: "numeric",
      prompt: "احسب قيمة التعبير التالي:",
      promptEn: "Evaluate the following expression:",
      expression: `${a} + ${b} × ${c}`,
      answer: String(a + b * c),
      explanation: `نبدأ بالضرب: ${b} × ${c} = ${b * c}، ثم نجمع ${a} فنحصل على ${a + b * c}.`,
      explanationEn: `Multiply first: ${b} × ${c} = ${b * c}, then add ${a} to get ${a + b * c}.`,
      skill: SKILL.pemdas,
    });
  }
  if (variant === 1) {
    const a = int(rng, 2, 8);
    const b = int(rng, 2, 8);
    const c = int(rng, 2, 6);
    return typedProblem({
      id: "pemdas",
      kind: "numeric",
      prompt: "احسب قيمة التعبير التالي:",
      promptEn: "Evaluate the following expression:",
      expression: `(${a} + ${b}) × ${c}`,
      answer: String((a + b) * c),
      explanation: `نبدأ بما داخل الأقواس: ${a} + ${b} = ${a + b}، ثم نضرب في ${c}.`,
      explanationEn: `Start inside the brackets: ${a} + ${b} = ${a + b}, then multiply by ${c}.`,
      skill: SKILL.pemdas,
    });
  }
  if (variant === 2) {
    const a = int(rng, 2, 9);
    const b = int(rng, 2, 6);
    return typedProblem({
      id: "pemdas",
      kind: "numeric",
      prompt: "احسب قيمة التعبير التالي:",
      promptEn: "Evaluate the following expression:",
      expression: `${a} + ${b}²`,
      answer: String(a + b * b),
      explanation: `الأس قبل الجمع: ${b}² = ${b * b}، ثم ${a} + ${b * b} = ${a + b * b}.`,
      explanationEn: `Exponents come before addition: ${b}² = ${b * b}, then ${a} + ${b * b} = ${a + b * b}.`,
      skill: SKILL.pemdas,
    });
  }
  const a = int(rng, 2, 7);
  const b = int(rng, 2, 6);
  const divisor = int(rng, 2, 5);
  const quotient = int(rng, 2, 6);
  const dividend = divisor * quotient;
  return typedProblem({
    id: "pemdas",
    kind: "numeric",
    prompt: "احسب قيمة التعبير التالي:",
    promptEn: "Evaluate the following expression:",
    expression: `${a} × ${b} − ${dividend} ÷ ${divisor}`,
    answer: String(a * b - quotient),
    explanation: `ننفذ الضرب والقسمة أولًا: ${a * b} − ${quotient} = ${a * b - quotient}.`,
    explanationEn: `Do multiplication and division first: ${a * b} − ${quotient} = ${a * b - quotient}.`,
    skill: SKILL.pemdas,
  });
}

const CONVERSIONS = [
  { decimal: 0.25, percent: 25 },
  { decimal: 0.4, percent: 40 },
  { decimal: 0.5, percent: 50 },
  { decimal: 0.6, percent: 60 },
  { decimal: 0.75, percent: 75 },
  { decimal: 0.8, percent: 80 },
] as const;

const FRACTION_DECIMALS = [
  { fraction: "1/2", decimal: "0.5" },
  { fraction: "1/4", decimal: "0.25" },
  { fraction: "3/4", decimal: "0.75" },
  { fraction: "2/5", decimal: "0.4" },
  { fraction: "3/5", decimal: "0.6" },
  { fraction: "5/8", decimal: "0.625" },
] as const;

const BINARY_VALUES = [
  { binary: "101", decimal: 5 },
  { binary: "110", decimal: 6 },
  { binary: "1010", decimal: 10 },
  { binary: "1111", decimal: 15 },
] as const;

function conversionProblem(rng: () => number): BattleProblem {
  const variant = int(rng, 0, 3);
  if (variant === 0) {
    const item = pick(rng, CONVERSIONS);
    return typedProblem({
      id: "conversion",
      kind: "numeric",
      prompt: "حوّل العدد العشري إلى نسبة مئوية:",
      promptEn: "Convert the decimal to a percentage:",
      expression: String(item.decimal),
      answer: String(item.percent),
      accept: [`${item.percent}%`],
      explanation: `نضرب العدد العشري في ١٠٠: ${item.decimal} × ١٠٠ = ${item.percent}٪.`,
      explanationEn: `Multiply the decimal by 100: ${item.decimal} × 100 = ${item.percent}%.`,
      skill: SKILL.conversion,
    });
  }
  if (variant === 1) {
    const item = pick(rng, FRACTION_DECIMALS);
    return typedProblem({
      id: "conversion",
      kind: "numeric",
      prompt: "حوّل الكسر إلى عدد عشري:",
      promptEn: "Convert the fraction to a decimal:",
      expression: item.fraction,
      answer: item.decimal,
      explanation: `نقسم البسط على المقام: ${item.fraction} = ${item.decimal}.`,
      explanationEn: `Divide the numerator by the denominator: ${item.fraction} = ${item.decimal}.`,
      skill: SKILL.conversion,
    });
  }
  if (variant === 2) {
    const item = pick(rng, BINARY_VALUES);
    return typedProblem({
      id: "conversion",
      kind: "numeric",
      prompt: "حوّل العدد الثنائي إلى النظام العشري:",
      promptEn: "Convert the binary number to decimal:",
      expression: `${item.binary}₂`,
      answer: String(item.decimal),
      explanation: `كل خانة تمثل قوة للعدد ٢؛ الناتج هو ${item.decimal}.`,
      explanationEn: `Each place is a power of two; the result is ${item.decimal}.`,
      skill: SKILL.conversion,
    });
  }
  const item = pick(rng, CONVERSIONS);
  return typedProblem({
    id: "conversion",
    kind: "numeric",
    prompt: "حوّل النسبة المئوية إلى عدد عشري:",
    promptEn: "Convert the percentage to a decimal:",
    expression: `${item.percent}%`,
    answer: String(item.decimal),
    explanation: `نقسم على ١٠٠: ${item.percent} ÷ ١٠٠ = ${item.decimal}.`,
    explanationEn: `Divide by 100: ${item.percent} ÷ 100 = ${item.decimal}.`,
    skill: SKILL.conversion,
  });
}

function booleanProblem(rng: () => number): BattleProblem {
  const a = rng() < 0.5;
  const b = rng() < 0.5;
  const c = rng() < 0.5;
  const variant = int(rng, 0, 2);
  const t = (value: boolean) => (value ? "T" : "F");
  let expression: string;
  let value: boolean;
  if (variant === 0) {
    expression = `(${t(a)} ∧ ${t(b)}) ∨ ${t(c)}`;
    value = (a && b) || c;
  } else if (variant === 1) {
    expression = `¬${t(a)} ∨ (${t(b)} ∧ ${t(c)})`;
    value = !a || (b && c);
  } else {
    expression = `(${t(a)} ∨ ${t(b)}) ∧ ¬${t(c)}`;
    value = (a || b) && !c;
  }
  const choices = ["صحيح", "خطأ"];
  const choicesEn = ["True", "False"];
  return mcqProblem(rng, {
    id: "boolean",
    prompt: "ما قيمة التعبير المنطقي التالي؟ (T صحيح، F خطأ)",
    promptEn: "What is the value of this Boolean expression? (T = true, F = false)",
    expression,
    choices,
    choicesEn,
    correctIndex: value ? 0 : 1,
    explanation: "نقيّم ما داخل الأقواس أولًا، ثم نطبق النفي، وأخيرًا العطف أو الفصل.",
    explanationEn: "Evaluate the brackets first, then negation, then OR or AND.",
    skill: SKILL.boolean,
  });
}

const ERROR_SCENARIOS = [
  {
    id: "division-brackets",
    expression: "6 ÷ 2(1+2)",
    steps: [
      "6 ÷ 2(1+2)",
      "= 6 ÷ 2 × 3",
      "= 3 × 3",
      "= 3",
    ],
    wrongIndex: 3,
    explanation: "بعد 6 ÷ 2 × 3 نضرب 3 × 3 فيكون الناتج 9، وليس 3. القسمة والضرب لهما الأولوية نفسها من اليسار إلى اليمين.",
    explanationEn: "After 6 ÷ 2 × 3, multiplying gives 3 × 3 = 9, not 3. Division and multiplication share priority and run left to right.",
  },
  {
    id: "negative-square",
    expression: "−3²",
    steps: ["−3²", "= −(3²)", "= −9", "= 9"],
    wrongIndex: 3,
    explanation: "الأس يطبق على 3 قبل إشارة السالب، لذلك −3² = −9. أما (−3)² فهي 9.",
    explanationEn: "The exponent applies to 3 before the leading minus, so −3² = −9. By contrast, (−3)² is 9.",
  },
] as const;

function errorProblem(rng: () => number): BattleProblem {
  const scenario = pick(rng, ERROR_SCENARIOS);
  return mcqProblem(rng, {
    id: "error",
    prompt: "أي خطوة تحتوي الخطأ؟",
    promptEn: "Which step contains the error?",
    expression: scenario.expression,
    choices: scenario.steps.map((step, index) => `الخطوة ${index + 1}: ${step}`),
    choicesEn: scenario.steps.map((step, index) => `Step ${index + 1}: ${step}`),
    correctIndex: scenario.wrongIndex,
    explanation: scenario.explanation,
    explanationEn: scenario.explanationEn,
    skill: SKILL.error,
  });
}

const FILL_BANK: Record<
  Exclude<AnahrBattleFocus, "mixed">,
  Omit<BattleProblem, "kind" | "answer" | "choices" | "choicesEn"> & {
    answer: string;
    accept: string[];
  }
> = {
  intro: {
    id: "fill",
    prompt: "ما الفرع الذي يدرس معدل التغيّر اللحظي؟",
    promptEn: "Which branch studies the instantaneous rate of change?",
    answer: "derivative",
    accept: ["derivative", "differentiation", "المشتقة", "التفاضل"],
    explanation: "المشتقة تصف كيف تتغير الدالة عند نقطة محددة.",
    explanationEn: "The derivative describes how a function changes at a specific point.",
    skill: SKILL.fill,
  },
  properties: {
    id: "fill",
    prompt: "العبارة a+b=b+a تعبّر عن خاصية ___.",
    promptEn: "The statement a+b=b+a expresses the ___ property.",
    answer: "commutative",
    accept: ["commutative", "commutative property", "الإبدال", "خاصية الإبدال"],
    explanation: "خاصية الإبدال تسمح بتغيير ترتيب طرفي الجمع أو الضرب دون تغيير الناتج.",
    explanationEn: "Commutativity lets us swap the operands of addition or multiplication without changing the result.",
    skill: SKILL.fill,
  },
  identity: {
    id: "fill",
    prompt: "العنصر الذي لا يغيّر ناتج الضرب هو العنصر ___.",
    promptEn: "The element that does not change a product is the ___ element.",
    answer: "identity",
    accept: ["identity", "identity element", "المحايد", "العنصر المحايد"],
    explanation: "الواحد هو العنصر المحايد للضرب لأن أي عدد مضروب في ١ يبقى كما هو.",
    explanationEn: "One is the multiplicative identity because any number multiplied by 1 stays unchanged.",
    skill: SKILL.fill,
  },
  order: {
    id: "fill",
    prompt: "في التعبير 2+3×4، نبدأ بعملية ___.",
    promptEn: "In 2+3×4, the first operation to perform is ___.",
    answer: "multiplication",
    accept: ["multiplication", "multiply", "الضرب", "ضرب"],
    explanation: "الضرب يسبق الجمع في ترتيب العمليات، لذلك نحسب ٣×٤ أولًا.",
    explanationEn: "Multiplication comes before addition in the order of operations, so compute 3×4 first.",
    skill: SKILL.fill,
  },
  types: {
    id: "fill",
    prompt: "العدد √2 عدد ___ لأنه لا يمكن كتابته ككسر بسيط.",
    promptEn: "The number √2 is ___ because it cannot be written as a simple fraction.",
    answer: "irrational",
    accept: ["irrational", "irrational number", "غير نسبي", "غير النسبي"],
    explanation: "الأعداد غير النسبية لا تُكتب على صورة كسر من عددين صحيحين.",
    explanationEn: "Irrational numbers cannot be written as a fraction of two integers.",
    skill: SKILL.fill,
  },
};

function fillProblem(rng: () => number, focus: AnahrBattleFocus): BattleProblem {
  const key: Exclude<AnahrBattleFocus, "mixed"> =
    focus === "mixed"
      ? pick(rng, ["intro", "properties", "identity", "order", "types"] as const)
      : focus;
  const item = FILL_BANK[key];
  return typedProblem({
    id: "fill",
    kind: "text",
    prompt: item.prompt,
    promptEn: item.promptEn,
    answer: item.answer,
    accept: item.accept,
    explanation: item.explanation,
    explanationEn: item.explanationEn,
    skill: item.skill,
  });
}

const CLASSIFY_SCENARIOS = [
  {
    prompt: "أي الأعداد التالية غير نسبي؟",
    promptEn: "Which of these numbers is irrational?",
    choices: ["√2", "0.75", "3/4", "−7"],
    correctIndex: 0,
    explanation: "√2 لا يمكن كتابته ككسر من عددين صحيحين، أما الباقي فأعداد نسبية.",
    explanationEn: "√2 cannot be written as a fraction of two integers; the rest are rational.",
  },
  {
    prompt: "أي الأعداد التالية عدد صحيح؟",
    promptEn: "Which of these numbers is an integer?",
    choices: ["−3", "1/2", "0.25", "√3"],
    correctIndex: 0,
    explanation: "−3 عدد صحيح بلا جزء كسري. الباقي كسري أو غير نسبي.",
    explanationEn: "−3 is an integer with no fractional part. The others are fractional or irrational.",
  },
  {
    prompt: "أي الأعداد التالية عدد طبيعي؟",
    promptEn: "Which of these numbers is a natural number?",
    choices: ["7", "0", "−2", "1/2"],
    correctIndex: 0,
    explanation: "الأعداد الطبيعية المستخدمة للعد تبدأ من ١، والعدد 7 منها.",
    explanationEn: "Counting natural numbers start at 1, and 7 is one of them.",
  },
  {
    prompt: "أي الأعداد التالية عدد نسبي؟",
    promptEn: "Which of these numbers is rational?",
    choices: ["0.25", "√3", "π", "√2"],
    correctIndex: 0,
    explanation: "0.25 يساوي 1/4، فهو كسر من عددين صحيحين.",
    explanationEn: "0.25 equals 1/4, a fraction of two integers.",
  },
  {
    prompt: "أي الأعداد التالية حقيقي وليس نسبيًا؟",
    promptEn: "Which of these numbers is real but not rational?",
    choices: ["π", "−4", "0.5", "2/3"],
    correctIndex: 0,
    explanation: "π عدد حقيقي غير نسبي، أما الخيارات الأخرى فأعداد نسبية.",
    explanationEn: "π is real and irrational, while the other options are rational.",
  },
] as const;

function classificationProblem(rng: () => number): BattleProblem {
  const scenario = pick(rng, CLASSIFY_SCENARIOS);
  return mcqProblem(rng, {
    id: "classify",
    prompt: scenario.prompt,
    promptEn: scenario.promptEn,
    choices: [...scenario.choices],
    choicesEn: [...scenario.choices],
    correctIndex: scenario.correctIndex,
    explanation: scenario.explanation,
    explanationEn: scenario.explanationEn,
    skill: SKILL.classify,
  });
}

function absoluteProblem(rng: () => number): BattleProblem {
  const value = int(rng, 3, 19);
  return typedProblem({
    id: "absolute",
    kind: "numeric",
    prompt: "احسب القيمة المطلقة:",
    promptEn: "Evaluate the absolute value:",
    expression: `|−${value}|`,
    answer: String(value),
    explanation: "القيمة المطلقة هي البعد عن الصفر، لذلك نكتب العدد موجبًا.",
    explanationEn: "Absolute value is distance from zero, so the result is positive.",
    skill: SKILL.absolute,
  });
}

// ---------------------------------------------------------------------------
// Public generator + runtime guard
// ---------------------------------------------------------------------------

export interface GenerateBattleOptions {
  seed: number;
  focus?: AnahrBattleFocus;
  /** 5..7; defaults to 6 with a seeded chance of a seventh problem. */
  count?: number;
}

export function generateMathBattle(options: GenerateBattleOptions): BattleProblem[] {
  const seed = Number.isFinite(options.seed) ? Math.abs(Math.trunc(options.seed)) : 1;
  const rng = mulberry32(seed || 1);
  const focus: AnahrBattleFocus = options.focus ?? "mixed";
  const desired = Math.min(7, Math.max(5, options.count ?? (rng() < 0.35 ? 7 : 6)));
  const problems: BattleProblem[] = [
    pemdasProblem(rng),
    conversionProblem(rng),
    booleanProblem(rng),
    errorProblem(rng),
    fillProblem(rng, focus),
    classificationProblem(rng),
  ];
  if (desired === 7) problems.push(absoluteProblem(rng));
  const selected = problems.slice(0, desired);
  assertBattleValid(selected);
  return selected;
}

export function assertBattleValid(problems: BattleProblem[]): void {
  if (!Array.isArray(problems) || problems.length < 5 || problems.length > 7) {
    throw new Error(`Battle must contain 5–7 problems, received ${problems?.length ?? 0}`);
  }
  const ids = new Set<string>();
  for (const problem of problems) {
    if (!problem.id.trim()) throw new Error("Battle problem has an empty id");
    if (ids.has(problem.id)) throw new Error(`Duplicate battle problem id: ${problem.id}`);
    ids.add(problem.id);
    if (!problem.prompt.trim() || !problem.promptEn.trim()) {
      throw new Error(`Battle problem ${problem.id}: empty prompt`);
    }
    if (!problem.explanation.trim() || !problem.explanationEn.trim()) {
      throw new Error(`Battle problem ${problem.id}: empty explanation`);
    }
    if (problem.kind === "mcq") {
      const choices = problem.choices ?? [];
      const choicesEn = problem.choicesEn ?? [];
      if (choices.length < 2 || choices.length > 5) {
        throw new Error(`Battle problem ${problem.id}: MCQ needs 2–5 choices`);
      }
      if (choices.length !== choicesEn.length) {
        throw new Error(`Battle problem ${problem.id}: bilingual choices differ in length`);
      }
      if (
        !Number.isInteger(problem.answer) ||
        Number(problem.answer) < 0 ||
        Number(problem.answer) >= choices.length
      ) {
        throw new Error(`Battle problem ${problem.id}: invalid MCQ answer index`);
      }
      const trimmed = choices.map((choice) => choice.trim());
      if (trimmed.some((choice) => !choice)) {
        throw new Error(`Battle problem ${problem.id}: empty MCQ choice`);
      }
      if (new Set(trimmed.map(normalizeMath)).size !== trimmed.length) {
        throw new Error(`Battle problem ${problem.id}: duplicate MCQ choices`);
      }
    } else {
      if (typeof problem.answer !== "string" || !problem.answer.trim()) {
        throw new Error(`Battle problem ${problem.id}: empty typed answer`);
      }
      const accept = (problem.accept ?? []).map(normalizeMath).filter(Boolean);
      if (accept.length === 0) throw new Error(`Battle problem ${problem.id}: empty accept list`);
      if (!accept.includes(normalizeMath(problem.answer))) {
        throw new Error(`Battle problem ${problem.id}: canonical answer missing from accept list`);
      }
      if (new Set(accept).size !== accept.length) {
        throw new Error(`Battle problem ${problem.id}: duplicate accepted answers`);
      }
    }
  }
}

export function checkBattleAnswer(problem: BattleProblem, raw: unknown): boolean {
  if (problem.kind === "mcq") {
    return Number(raw) === Number(problem.answer);
  }
  const given = normalizeMath(raw);
  return (problem.accept ?? [])
    .map(normalizeMath)
    .some((accepted) => accepted === given);
}

export function skillBreakdown(
  records: BattleAnswerRecord[],
  totalProblems: number,
): BattleSkillResult[] {
  const groups = new Map<string, BattleSkillResult>();
  for (const record of records) {
    const key = record.skill.en;
    const current =
      groups.get(key) ?? { skill: record.skill, correct: 0, total: 0, accuracy: 0 };
    current.total += 1;
    if (record.correct) current.correct += 1;
    current.accuracy = Math.round((current.correct / current.total) * 100);
    groups.set(key, current);
  }
  // Every problem belongs to a skill, but unanswered ones are not in `records`;
  // their skill cannot be inferred here, so callers pass only answered skills.
  void totalProblems;
  return Array.from(groups.values()).sort(
    (a, b) => a.accuracy - b.accuracy || b.total - a.total,
  );
}

export function scoreBattle(
  records: BattleAnswerRecord[],
  totalProblems: number,
  heartsLost: number,
  timedOut: number,
  allProblems: BattleProblem[] = [],
): BattleResult {
  const total = Math.max(1, Math.trunc(totalProblems));
  const answered = records.length;
  const correct = records.filter((record) => record.correct).length;
  const baseScore = Math.round((correct / total) * 100);
  const remainingForCorrect = records
    .filter((record) => record.correct)
    .reduce((sum, record) => sum + Math.max(0, Math.min(90, record.secondsLeft)), 0);
  const speedBonus = Math.min(10, Math.round((remainingForCorrect / (total * 90)) * 10));
  const score = Math.min(100, baseScore + speedBonus);
  const perQuestion = allProblems.map((problem) => {
    const record = records.find((item) => item.problemId === problem.id);
    return record?.correct === true;
  });
  const skills = skillBreakdown(records, total);
  return {
    correct,
    total,
    baseScore,
    speedBonus,
    score,
    heartsLost: Math.max(0, Math.min(3, heartsLost)),
    timedOut,
    answered,
    perQuestion,
    skills,
    weakSkills: skills.filter((item) => item.accuracy < 70),
  };
}
