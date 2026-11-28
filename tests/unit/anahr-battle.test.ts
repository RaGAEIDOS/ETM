import { test } from "node:test";
import assert from "node:assert/strict";
import {
  assertBattleValid,
  checkBattleAnswer,
  generateMathBattle,
  normalizeBattleAnswer,
  scoreBattle,
  skillBreakdown,
  type AnahrBattleFocus,
  type BattleAnswerRecord,
  type BattleProblem,
} from "../../lib/anahr-battle.ts";

const FOCI: AnahrBattleFocus[] = [
  "intro",
  "properties",
  "identity",
  "order",
  "types",
  "mixed",
];

function record(problem: BattleProblem, correct: boolean, secondsLeft = 45): BattleAnswerRecord {
  return {
    problemId: problem.id,
    correct,
    secondsLeft,
    skill: problem.skill,
  };
}

test("generateMathBattle is deterministic for a seed and focus", () => {
  for (const focus of FOCI) {
    const a = generateMathBattle({ seed: 42, focus });
    const b = generateMathBattle({ seed: 42, focus });
    assert.deepEqual(b, a, `focus ${focus} must be reproducible`);
  }
});

test("different seeds produce different runs", () => {
  const runs = new Set(
    Array.from({ length: 20 }, (_, i) =>
      JSON.stringify(generateMathBattle({ seed: i + 1, focus: "mixed" })),
    ),
  );
  assert.ok(runs.size > 1, "seeded generator should vary across seeds");
});

test("every focus and many seeds yield 5–7 valid, uniquely identified problems", () => {
  for (const focus of FOCI) {
    for (let seed = 1; seed <= 60; seed += 1) {
      const problems = generateMathBattle({ seed, focus });
      assert.ok(problems.length >= 5 && problems.length <= 7);
      assert.doesNotThrow(() => assertBattleValid(problems));
      assert.equal(new Set(problems.map((p) => p.id)).size, problems.length);
      assert.ok(problems.some((p) => p.id === "pemdas"));
      assert.ok(problems.some((p) => p.id === "conversion"));
      assert.ok(problems.some((p) => p.id === "boolean"));
      assert.ok(problems.some((p) => p.id === "error"));
      assert.ok(problems.some((p) => p.id === "fill"));
    }
  }
});

test("explicit count is clamped to 5..7", () => {
  assert.equal(generateMathBattle({ seed: 7, focus: "order", count: 1 }).length, 5);
  assert.equal(generateMathBattle({ seed: 7, focus: "order", count: 99 }).length, 7);
  assert.equal(generateMathBattle({ seed: 7, focus: "order", count: 6 }).length, 6);
});

test("normalized answers accept Arabic-Indic digits, separators and aliases", () => {
  assert.equal(normalizeBattleAnswer(" ٧ "), "7");
  assert.equal(normalizeBattleAnswer("۷"), "7");
  assert.equal(normalizeBattleAnswer("−٣٫٥"), "-3.5");
  assert.equal(normalizeBattleAnswer("١,٢٣٤"), "1234");
  assert.equal(normalizeBattleAnswer("+٥٠٪"), "50");

  const numeric = generateMathBattle({ seed: 3 }).find((p) => p.kind === "numeric");
  assert.ok(numeric && typeof numeric.answer === "string");
  const arabicDigits = numeric.answer.replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  assert.equal(checkBattleAnswer(numeric, arabicDigits), true);
  assert.equal(checkBattleAnswer(numeric, numeric.answer), true);
  assert.equal(checkBattleAnswer(numeric, "definitely-wrong"), false);
});

test("MCQ answers are checked by index, including numeric strings", () => {
  const mcq = generateMathBattle({ seed: 9 }).find((p) => p.kind === "mcq");
  assert.ok(mcq && typeof mcq.answer === "number");
  assert.equal(checkBattleAnswer(mcq, mcq.answer), true);
  assert.equal(checkBattleAnswer(mcq, String(mcq.answer)), true);
  assert.equal(checkBattleAnswer(mcq, (mcq.answer + 1) % (mcq.choices?.length ?? 2)), false);
});

test("assertBattleValid rejects malformed battles", () => {
  const good = generateMathBattle({ seed: 1 });
  assert.doesNotThrow(() => assertBattleValid(good));

  assert.throws(() => assertBattleValid([]));
  assert.throws(() => assertBattleValid(good.slice(0, 4)));
  assert.throws(() => assertBattleValid([...good, ...good.slice(0, 1)]));

  const badIndex = structuredClone(good);
  const firstMcq = badIndex.find((p) => p.kind === "mcq");
  if (firstMcq) firstMcq.answer = 999;
  assert.throws(() => assertBattleValid(badIndex));

  const badAnswer = structuredClone(good);
  const typed = badAnswer.find((p) => p.kind !== "mcq");
  if (typed) typed.accept = ["only-a-wrong-alias"];
  assert.throws(() => assertBattleValid(badAnswer));
});

test("scoreBattle: zero correct scores zero and reports every problem as missed", () => {
  const problems = generateMathBattle({ seed: 11, focus: "order", count: 6 });
  const result = scoreBattle([], problems.length, 3, 3, problems);
  assert.equal(result.correct, 0);
  assert.equal(result.baseScore, 0);
  assert.equal(result.speedBonus, 0);
  assert.equal(result.score, 0);
  assert.equal(result.answered, 0);
  assert.deepEqual(result.perQuestion, problems.map(() => false));
});

test("scoreBattle: all correct with full time yields 100 with a speed bonus", () => {
  const problems = generateMathBattle({ seed: 12, focus: "mixed", count: 5 });
  const result = scoreBattle(
    problems.map((p) => record(p, true, 90)),
    problems.length,
    0,
    0,
    problems,
  );
  assert.equal(result.correct, problems.length);
  assert.equal(result.baseScore, 100);
  assert.equal(result.speedBonus, 10);
  assert.equal(result.score, 100);
  assert.deepEqual(result.perQuestion, problems.map(() => true));
});

test("scoreBattle: speed bonus scales with fast answers and is capped at 10", () => {
  const problems = generateMathBattle({ seed: 13, focus: "mixed", count: 5 });
  const all = (secondsLeft: number) =>
    scoreBattle(
      problems.map((p) => record(p, true, secondsLeft)),
      problems.length,
      0,
      0,
      problems,
    );
  assert.equal(all(0).speedBonus, 0);
  const mid = all(45).speedBonus;
  assert.ok(mid > 0 && mid < 10, `mid-speed bonus was ${mid}`);
  assert.equal(all(90).speedBonus, 10);
});

test("scoreBattle: formula, caps and heart/timeouts are applied", () => {
  const problems = generateMathBattle({ seed: 14, focus: "mixed", count: 6 });
  const records = [
    record(problems[0], true, 80),
    record(problems[1], true, 60),
    record(problems[2], false, 20),
    record(problems[3], true, 30),
    record(problems[4], false, 0),
    record(problems[5], true, 10),
  ];
  const result = scoreBattle(records, problems.length, 9, 1, problems);
  assert.equal(result.correct, 4);
  assert.equal(result.baseScore, 67); // 4/6
  assert.equal(result.heartsLost, 3); // clamped to available hearts
  assert.equal(result.timedOut, 1);
  assert.equal(result.score, Math.min(100, 67 + result.speedBonus));
  assert.equal(result.perQuestion.filter(Boolean).length, 4);
});

test("skillBreakdown and weak skills flag sub-70 accuracy", () => {
  const problems = generateMathBattle({ seed: 15, focus: "mixed", count: 5 });
  const records = problems.map((p, i) => record(p, i === 0, 40));
  const breakdown = skillBreakdown(records, problems.length);
  assert.equal(breakdown.reduce((sum, s) => sum + s.total, 0), records.length);
  assert.ok(breakdown.every((s) => s.accuracy === 0 || s.accuracy === 100));
  const scored = scoreBattle(records, problems.length, 4, 0, problems);
  assert.ok(scored.weakSkills.length > 0);
  assert.ok(scored.weakSkills.every((s) => s.accuracy < 70));
  assert.deepEqual(
    scored.weakSkills.map((s) => s.skill.en),
    breakdown.filter((s) => s.accuracy < 70).map((s) => s.skill.en),
  );
});
