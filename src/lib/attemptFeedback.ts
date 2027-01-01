import { getListeningBand, getReadingBand } from "@/data/bandCalculators";
import type { TestAttempt } from "@/hooks/useTestAttempts";

export interface SectionStat {
  label: string;
  correct: number;
  total: number;
  pct: number;
}

export interface MistakeHighlight {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  reason: "Skipped" | "Plural / form" | "Close spelling" | "TFNG / YNNG" | "Incorrect";
}

export interface AttemptFeedback {
  sourceLabel: string;
  estimatedBand: number;
  summary: string;
  timeNote: string | null;
  sections: SectionStat[];
  strengths: string[];
  weaknesses: string[];
  keyMistakes: MistakeHighlight[];
  advice: string[];
  skippedCount: number;
  nearMissCount: number;
  wordFormCount: number;
  tfngCount: number;
}

const levenshtein = (a: string, b: string): number => {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[m][n];
};

const norm = (s: string) => s.trim().toLowerCase().replace(/^the\s+|^a\s+|^an\s+/i, "");

const isWordFormMiss = (user: string, correct: string): boolean => {
  const u = norm(user);
  const c = norm(correct);
  if (!u || !c || u === c) return false;
  if (c.includes("/") && c.split("/").some((alt) => isWordFormMiss(user, alt))) return true;
  return `${u}s` === c || `${c}s` === u || `${u}es` === c || `${c}es` === u || u.replace(/ies$/, "y") === c || c.replace(/ies$/, "y") === u;
};

const isCloseSpelling = (user: string, correct: string): boolean => {
  const u = user.trim().toLowerCase();
  const c = correct.trim().toLowerCase();
  if (!u || !c || u === c) return false;
  if (c.includes("/") && c.split("/").some((alt) => isCloseSpelling(u, alt))) return true;
  if (Math.min(u.length, c.length) < 3) return false;
  const dist = levenshtein(u, c);
  return dist > 0 && dist <= 2;
};

const TFNG_SET = new Set(["true", "false", "not given", "yes", "no"]);
const isTfng = (user: string, correct: string): boolean =>
  TFNG_SET.has(correct.trim().toLowerCase()) || TFNG_SET.has(user.trim().toLowerCase());

const extractQNum = (raw: string, fallback: number): number => {
  const m = raw.match(/\d+/);
  return m ? Number(m[0]) : fallback;
};

const detectLongestMissStreak = (wrongNums: number[]): { start: number; end: number; length: number } | null => {
  if (wrongNums.length < 3) return null;
  const sorted = [...wrongNums].sort((a, b) => a - b);
  let best = { start: sorted[0], end: sorted[0], length: 1 };
  let curStart = sorted[0];
  let curLen = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1] + 1) {
      curLen += 1;
      if (curLen > best.length) {
        best = { start: curStart, end: sorted[i], length: curLen };
      }
    } else if (sorted[i] !== sorted[i - 1]) {
      curStart = sorted[i];
      curLen = 1;
    }
  }
  return best.length >= 3 ? best : null;
};

export const generateAttemptFeedback = (attempt: TestAttempt): AttemptFeedback => {
  const isListening = attempt.type === "listening";
  const normalizedScore = attempt.total > 0 ? Math.round((attempt.correct / attempt.total) * 40) : 0;
  const estimatedBand = isListening ? getListeningBand(normalizedScore) : getReadingBand(normalizedScore);

  const buckets = isListening
    ? [
        { label: "Section 1 (Q1–10)", min: 1, max: 10 },
        { label: "Section 2 (Q11–20)", min: 11, max: 20 },
        { label: "Section 3 (Q21–30)", min: 21, max: 30 },
        { label: "Section 4 (Q31–40)", min: 31, max: 40 },
      ]
    : [
        { label: "Passage 1 (Q1–13)", min: 1, max: 13 },
        { label: "Passage 2 (Q14–26)", min: 14, max: 26 },
        { label: "Passage 3 (Q27–40)", min: 27, max: 40 },
      ];

  const sectionTotals = buckets.map((b) => ({ label: b.label, correct: 0, total: 0 }));
  let skippedCount = 0;
  let nearMissCount = 0;
  let wordFormCount = 0;
  let tfngCount = 0;
  const wrongNums: number[] = [];
  const keyMistakes: MistakeHighlight[] = [];

  attempt.results.forEach((r, idx) => {
    const qn = extractQNum(r.question, idx + 1);
    const bi = buckets.findIndex((b) => qn >= b.min && qn <= b.max);
    if (bi >= 0) {
      sectionTotals[bi].total += 1;
      if (r.isCorrect) sectionTotals[bi].correct += 1;
    }

    if (!r.isCorrect) {
      wrongNums.push(qn);
      const userAns = (r.userAnswer || "").trim();
      const correctAns = (r.correctAnswer || "").trim();
      const skipped = !userAns || userAns === "(No answer)";
      const wordForm = !skipped && isWordFormMiss(userAns, correctAns);
      const close = !skipped && !wordForm && isCloseSpelling(userAns, correctAns);
      const tfng = !skipped && isTfng(userAns, correctAns);

      if (skipped) skippedCount += 1;
      if (wordForm) wordFormCount += 1;
      if (close) nearMissCount += 1;
      if (tfng) tfngCount += 1;

      const reason: MistakeHighlight["reason"] = skipped
        ? "Skipped"
        : wordForm
        ? "Plural / form"
        : close
        ? "Close spelling"
        : tfng
        ? "TFNG / YNNG"
        : "Incorrect";

      if (keyMistakes.length < 10) {
        keyMistakes.push({
          question: r.question || String(qn),
          userAnswer: skipped ? "(Skipped)" : userAns,
          correctAnswer: correctAns || "—",
          reason,
        });
      }
    }
  });

  const sections: SectionStat[] = sectionTotals
    .filter((s) => s.total > 0)
    .map((s) => ({ ...s, pct: Math.round((s.correct / s.total) * 100) }));

  const missStreak = detectLongestMissStreak(wrongNums);
  const weakSections = sections.filter((s) => s.pct < 65).sort((a, b) => a.pct - b.pct);
  const strongSections = sections.filter((s) => s.pct >= 75).sort((a, b) => b.pct - a.pct);

  // Time management analysis
  let timeNote: string | null = null;
  if (attempt.timeSpent && attempt.timeSpent > 0) {
    const mins = Math.round(attempt.timeSpent / 60);
    const targetMins = isListening ? 30 : 60;
    if (mins < targetMins * 0.55) {
      timeNote = `You finished in ${mins} min (limit: ${targetMins} min). Using extra time to double-check answers could recover lost points.`;
    } else if (mins > targetMins) {
      timeNote = `You took ${mins} min (${mins - targetMins} min over the ${targetMins} min exam limit). Tighten pacing on the hardest passage/section.`;
    } else {
      timeNote = `Solid pacing: ${mins} min out of ${targetMins} min allowed.`;
    }
  }

  // Strengths
  const strengths: string[] = [];
  strongSections.forEach((s) => {
    strengths.push(`${s.label}: strong accuracy (${s.correct}/${s.total}, ${s.pct}%).`);
  });
  if (attempt.results.length > 0 && skippedCount === 0) {
    strengths.push("Zero blank answers — great exam discipline.");
  }
  if (wordFormCount === 0 && nearMissCount === 0 && attempt.incorrect > 0 && attempt.results.length > 0) {
    strengths.push("Clean spelling and word forms across your attempted answers.");
  }
  if (estimatedBand >= 7.5) {
    strengths.push(`Operating at ~Band ${estimatedBand} level — focus on small error patterns to hit Band 8.0+.`);
  } else if (strengths.length === 0) {
    strengths.push(`Answered ${attempt.correct} of ${attempt.total} correctly (${attempt.percentage}%).`);
  }

  // Weaknesses & exact mistake patterns
  const weaknesses: string[] = [];
  weakSections.forEach((s) => {
    weaknesses.push(`${s.label}: lowest score (${s.correct}/${s.total}, ${s.pct}%).`);
  });
  if (missStreak) {
    weaknesses.push(
      isListening
        ? `Lost focus streak on Q${missStreak.start}–Q${missStreak.end} (${missStreak.length} consecutive misses) — likely lost place in the audio.`
        : `Cluster of ${missStreak.length} consecutive misses on Q${missStreak.start}–Q${missStreak.end} — likely time pressure or misunderstanding one paragraph.`,
    );
  }
  if (wordFormCount > 0) {
    weaknesses.push(`${wordFormCount} plural/article/word-form miss${wordFormCount > 1 ? "es" : ""} — easily recoverable with grammar checks.`);
  }
  if (nearMissCount > 0) {
    weaknesses.push(`${nearMissCount} close spelling error${nearMissCount > 1 ? "s" : ""} lost avoidable points.`);
  }
  if (tfngCount > 0) {
    weaknesses.push(`${tfngCount} TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN mistake${tfngCount > 1 ? "s" : ""} detected.`);
  }
  if (skippedCount > 0) {
    weaknesses.push(`${skippedCount} skipped question${skippedCount > 1 ? "s" : ""} — IELTS has no negative marking, so never leave blanks.`);
  }
  if (weaknesses.length === 0 && attempt.incorrect > 0) {
    weaknesses.push(`${attempt.incorrect} isolated miss${attempt.incorrect > 1 ? "es" : ""} — review distractors on those specific questions.`);
  }

  // Tailored summary
  const nextBand = Math.min(9, estimatedBand + 0.5);
  const summary =
    estimatedBand >= 8.5
      ? `Outstanding ${attempt.testName}: ${attempt.correct}/${attempt.total} (${attempt.percentage}%), ~Band ${estimatedBand}. Only minor precision tweaks remain.`
      : `${attempt.testName}: ${attempt.correct}/${attempt.total} (${attempt.percentage}%), ~Band ${estimatedBand}. ${
          weakSections[0]
            ? `Improving ${weakSections[0].label} (${weakSections[0].pct}%) is your fastest path toward Band ${nextBand}.`
            : `Reviewing your ${attempt.incorrect} missed question${attempt.incorrect === 1 ? "" : "s"} can lift you toward Band ${nextBand}.`
        }`;

  // Specific, actionable next-practice plan
  const advice: string[] = [];
  if (weakSections.length > 0) {
    advice.push(
      `Next drill: redo ${weakSections[0].label} untimed first, writing down the exact keyword/paraphrase pair for every wrong answer.`,
    );
  }
  if (wordFormCount > 0 || nearMissCount > 0) {
    advice.push(
      `Check grammar fit (singular/plural, article) and spelling in the final 2–3 minutes — this alone can recover up to ${wordFormCount + nearMissCount} mark${wordFormCount + nearMissCount > 1 ? "s" : ""}.`,
    );
  }
  if (tfngCount > 0) {
    advice.push(
      "For TRUE/FALSE/NOT GIVEN: verify every word of the statement. If it contradicts the text → FALSE; if one detail is missing/unconfirmed → NOT GIVEN.",
    );
  }
  if (missStreak) {
    advice.push(
      isListening
        ? `When you miss a question (like Q${missStreak.start}), immediately move your eyes to the next question so you don't lose a chain of answers.`
        : `Avoid getting stuck on one hard block (like Q${missStreak.start}–Q${missStreak.end}); mark it and return with fresh eyes.`,
    );
  }
  if (skippedCount > 0) {
    advice.push("Always submit an educated guess for any blank question before time runs out.");
  }
  if (advice.length < 3) {
    advice.push(
      isListening
        ? "Re-listen to your missed questions with the transcript and notice self-corrections and synonym traps."
        : "Use the 17–20–23 min timing split across Passages 1, 2, and 3 and verify exact wording from the passage.",
    );
  }

  return {
    sourceLabel: "Smart Performance Analysis",
    estimatedBand,
    summary,
    timeNote,
    sections,
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 5),
    keyMistakes,
    advice: advice.slice(0, 5),
    skippedCount,
    nearMissCount,
    wordFormCount,
    tfngCount,
  };
};
