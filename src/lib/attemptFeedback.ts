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
  reason: "Skipped" | "Close spelling" | "Incorrect";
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

const isCloseSpelling = (user: string, correct: string): boolean => {
  const u = user.trim().toLowerCase();
  const c = correct.trim().toLowerCase();
  if (!u || !c || u === c) return false;
  if (c.includes("/") && c.split("/").some((alt) => isCloseSpelling(u, alt))) return true;
  if (Math.min(u.length, c.length) < 3) return false;
  const dist = levenshtein(u, c);
  return dist > 0 && dist <= 2;
};

const extractQNum = (raw: string, fallback: number): number => {
  const m = raw.match(/\d+/);
  return m ? Number(m[0]) : fallback;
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
  const keyMistakes: MistakeHighlight[] = [];

  attempt.results.forEach((r, idx) => {
    const qn = extractQNum(r.question, idx + 1);
    const bi = buckets.findIndex((b) => qn >= b.min && qn <= b.max);
    if (bi >= 0) {
      sectionTotals[bi].total += 1;
      if (r.isCorrect) sectionTotals[bi].correct += 1;
    }

    if (!r.isCorrect) {
      const userAns = (r.userAnswer || "").trim();
      const correctAns = (r.correctAnswer || "").trim();
      const skipped = !userAns || userAns === "(No answer)";
      const close = !skipped && isCloseSpelling(userAns, correctAns);
      if (skipped) skippedCount += 1;
      if (close) nearMissCount += 1;

      if (keyMistakes.length < 8) {
        keyMistakes.push({
          question: r.question || String(qn),
          userAnswer: skipped ? "(Skipped)" : userAns,
          correctAnswer: correctAns || "—",
          reason: skipped ? "Skipped" : close ? "Close spelling" : "Incorrect",
        });
      }
    }
  });

  const sections: SectionStat[] = sectionTotals
    .filter((s) => s.total > 0)
    .map((s) => ({ ...s, pct: Math.round((s.correct / s.total) * 100) }));

  // Time management note
  let timeNote: string | null = null;
  if (attempt.timeSpent && attempt.timeSpent > 0) {
    const mins = Math.round(attempt.timeSpent / 60);
    const targetMins = isListening ? 30 : 60;
    if (mins < targetMins * 0.55) {
      timeNote = `Finished quickly (${mins} min vs. ${targetMins} min exam limit). Slowing down slightly to double-check tricky questions can lift your score.`;
    } else if (mins > targetMins) {
      timeNote = `Took ${mins} min (over the ${targetMins} min limit). Practice stricter pacing to finish comfortably on exam day.`;
    } else {
      timeNote = `Good pacing (${mins} min of ${targetMins} min allowed).`;
    }
  }

  // Strengths
  const strengths: string[] = [];
  const strongSections = sections.filter((s) => s.pct >= 75);
  strongSections.forEach((s) => {
    strengths.push(`${s.label}: strong accuracy (${s.correct}/${s.total}, ${s.pct}%).`);
  });
  if (attempt.results.length > 0 && skippedCount === 0) {
    strengths.push("You attempted every recorded question without leaving blanks.");
  }
  if (estimatedBand >= 7.5) {
    strengths.push(`Solid Band ${estimatedBand} pace — ready to push for 8.0–9.0 precision.`);
  } else if (strengths.length === 0) {
    strengths.push(`Completed ${attempt.correct} of ${attempt.total} questions correctly (${attempt.percentage}%).`);
  }

  // Weaknesses
  const weaknesses: string[] = [];
  const weakSections = sections
    .filter((s) => s.pct < 65)
    .sort((a, b) => a.pct - b.pct);
  weakSections.forEach((s) => {
    weaknesses.push(`${s.label}: needs attention (${s.correct}/${s.total}, ${s.pct}%).`);
  });
  if (skippedCount > 0) {
    weaknesses.push(`${skippedCount} skipped/blank answer${skippedCount > 1 ? "s" : ""} — never leave blanks in IELTS (there is no negative marking).`);
  }
  if (nearMissCount > 0) {
    weaknesses.push(`${nearMissCount} near-miss spelling/word-form error${nearMissCount > 1 ? "s" : ""} cost avoidable marks.`);
  }
  if (weaknesses.length === 0 && attempt.incorrect > 0) {
    weaknesses.push(`${attempt.incorrect} missed question${attempt.incorrect > 1 ? "s" : ""} scattered across the test — review distractors and exact wording.`);
  }

  // Personalized summary
  const summary =
    estimatedBand >= 8
      ? `Excellent performance! You scored ${attempt.correct}/${attempt.total} (${attempt.percentage}%), approximately Band ${estimatedBand}.`
      : estimatedBand >= 6.5
      ? `Good job! You scored ${attempt.correct}/${attempt.total} (${attempt.percentage}%), approximately Band ${estimatedBand}. Focused review of your weak sections can push you higher.`
      : `You scored ${attempt.correct}/${attempt.total} (${attempt.percentage}%), approximately Band ${estimatedBand}. Target the patterns below for the fastest score jump.`;

  // Personalized actionable advice
  const advice: string[] = [];
  if (nearMissCount > 0) {
    advice.push("Always reserve 2–3 minutes to check spelling, plural '-s', and word limits on every gap-fill answer.");
  }
  if (skippedCount > 0) {
    advice.push("In the final 2 minutes, fill every blank with an educated guess based on context and grammar.");
  }
  if (weakSections.length > 0) {
    advice.push(`Prioritize timed drills on ${weakSections[0].label}, since it offers the biggest immediate band gain.`);
  }
  if (isListening) {
    advice.push("Underline keywords before each recording starts and listen carefully for distractors (self-corrections like 'actually' or 'sorry, I meant').");
    advice.push("Re-listen to the timestamps of your missed answers with the transcript to train your ear for paraphrased phrases.");
  } else {
    advice.push("For TRUE/FALSE/NOT GIVEN and Matching Headings, match exact meaning against the passage rather than isolated matching words.");
    advice.push("Follow a 17–20–23 minute split across Passages 1, 2, and 3 so Passage 3 gets enough focused time.");
  }
  if (estimatedBand < 6.5) {
    advice.push("Build core paraphrase vocabulary from every wrong answer — write the question keyword beside the passage synonym.");
  }

  return {
    sourceLabel: "Smart Performance Analysis",
    estimatedBand,
    summary,
    timeNote,
    sections,
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    keyMistakes,
    advice: advice.slice(0, 5),
    skippedCount,
    nearMissCount,
  };
};
