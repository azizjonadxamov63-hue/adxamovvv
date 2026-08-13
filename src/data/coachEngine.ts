/* ═══════════════════════════════════════════════════════════
   IELTS Study Coach Engine
   Turns a learner profile into a realistic, personalised plan.
   Pure functions — no UI, no side effects.
   ═══════════════════════════════════════════════════════════ */

export type CoachSkill =
  | "listening" | "reading" | "writing" | "speaking"
  | "vocabulary" | "grammar" | "review";

export const coachSkills: CoachSkill[] = [
  "listening", "reading", "writing", "speaking", "vocabulary", "grammar", "review",
];

export const coachSkillLabel: Record<CoachSkill, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
  vocabulary: "Vocabulary",
  grammar: "Grammar",
  review: "Review / Mistakes",
};

export interface CoachProfile {
  currentBand: number;                 // overall self-assessed / last mock
  targetBand: number;
  testDate: string;                    // YYYY-MM-DD
  daysPerWeek: number;                 // 1-7
  minutesPerDay: number;               // 30-360
  skillBands: Record<"listening" | "reading" | "writing" | "speaking", number>;
}

export const defaultProfile = (): CoachProfile => ({
  currentBand: 6,
  targetBand: 7,
  testDate: (() => { const d = new Date(); d.setDate(d.getDate() + 56); return d.toISOString().slice(0, 10); })(),
  daysPerWeek: 5,
  minutesPerDay: 90,
  skillBands: { listening: 6, reading: 6, writing: 5.5, speaking: 6 },
});

export const bandOptions = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

/* ───────── time helpers ───────── */
export const daysUntil = (dateStr: string) => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [y, m, d] = dateStr.split("-").map(Number);
  const target = new Date(y, (m || 1) - 1, d || 1);
  return Math.max(0, Math.round((target.getTime() - today.getTime()) / 86400000));
};

/* ═════════ 1. DAILY MINUTE ALLOCATION ═════════ */

/** Base weights by target tier — productive skills matter more at high bands. */
const baseWeights = (target: number): Record<CoachSkill, number> => {
  if (target >= 8) return { listening: 14, reading: 16, writing: 22, speaking: 20, vocabulary: 10, grammar: 8, review: 10 };
  if (target >= 7.5) return { listening: 15, reading: 17, writing: 21, speaking: 18, vocabulary: 10, grammar: 9, review: 10 };
  if (target >= 7) return { listening: 16, reading: 18, writing: 19, speaking: 16, vocabulary: 11, grammar: 10, review: 10 };
  if (target >= 6.5) return { listening: 17, reading: 18, writing: 17, speaking: 15, vocabulary: 12, grammar: 12, review: 9 };
  return { listening: 18, reading: 17, writing: 15, speaking: 14, vocabulary: 14, grammar: 14, review: 8 };
};

export interface Allocation {
  skill: CoachSkill;
  minutes: number;
  share: number;      // %
  reason: string;
}

const roundTo5 = (n: number) => Math.max(0, Math.round(n / 5) * 5);

export const buildAllocation = (p: CoachProfile, intensity = 1): Allocation[] => {
  const weights = baseWeights(p.targetBand);
  const reasons: Partial<Record<CoachSkill, string>> = {};

  (["listening", "reading", "writing", "speaking"] as const).forEach(sk => {
    const gap = p.targetBand - p.skillBands[sk];
    // every 0.5 band gap adds 22% weight; already-strong skills lose weight
    const mult = 1 + gap * 0.44 - (gap < 0 ? 0.2 : 0);
    weights[sk] = weights[sk] * Math.max(0.45, mult);
    reasons[sk] =
      gap >= 1.5 ? `Biggest gap (${p.skillBands[sk]} → ${p.targetBand}) — top priority`
      : gap >= 1 ? `Clear gap (${p.skillBands[sk]} → ${p.targetBand}) — heavy focus`
      : gap >= 0.5 ? `Half-band gap (${p.skillBands[sk]} → ${p.targetBand}) — steady work`
      : `Already at ${p.skillBands[sk]} — maintenance only`;
  });

  // Language foundations scale with how low the current level is
  const foundationNeed = Math.max(0, 7 - p.currentBand); // 0 .. 3
  weights.vocabulary *= 1 + foundationNeed * 0.18;
  weights.grammar *= 1 + foundationNeed * 0.22;
  reasons.vocabulary = p.currentBand < 6
    ? "Lexical range is the main Band 6 blocker — daily word work"
    : "Topic-specific and academic collocations for higher band scores";
  reasons.grammar = p.currentBand < 6
    ? "Accuracy limits your writing and speaking — drill core tenses"
    : "Complex structures and error-free sentences for 7+";

  // Review grows as the test approaches
  weights.review *= intensity >= 1.25 ? 1.6 : intensity >= 1.1 ? 1.25 : 1;
  reasons.review = "Re-work every mistake — the fastest source of extra marks";

  const total = coachSkills.reduce((s, k) => s + weights[k], 0);
  const raw = coachSkills.map(sk => ({ sk, mins: (weights[sk] / total) * p.minutesPerDay }));

  // round to 5-minute blocks, then fix the drift on the biggest slice
  const rounded = raw.map(r => ({ ...r, mins: roundTo5(r.mins) }));
  const drift = p.minutesPerDay - rounded.reduce((s, r) => s + r.mins, 0);
  if (drift !== 0) {
    const biggest = rounded.reduce((a, b) => (b.mins > a.mins ? b : a));
    biggest.mins = Math.max(0, biggest.mins + drift);
  }

  return rounded
    .map(r => ({
      skill: r.sk,
      minutes: r.mins,
      share: Math.round((r.mins / Math.max(1, p.minutesPerDay)) * 100),
      reason: reasons[r.sk] || "",
    }))
    .sort((a, b) => b.minutes - a.minutes);
};

/* ═════════ 2. PHASES & WEEKLY PLAN ═════════ */

export interface PhaseInfo {
  name: string;
  intensity: number;
  focus: string;
  weeks: [number, number]; // inclusive week numbers
}

export interface WeekPlan {
  week: number;
  phase: string;
  intensity: number;
  restDays: number;
  minutesPerDay: number;
  goals: string[];
  milestone: string;
  allocation: Allocation[];
}

const phaseFor = (week: number, totalWeeks: number): PhaseInfo => {
  const pct = week / Math.max(1, totalWeeks);
  if (pct <= 0.4)
    return { name: "Foundation", intensity: 1, focus: "Fix accuracy, learn question types, build vocabulary base", weeks: [1, Math.ceil(totalWeeks * 0.4)] };
  if (pct <= 0.75)
    return { name: "Development", intensity: 1.12, focus: "Timed sections, strategy under pressure, essay & speaking structure", weeks: [Math.ceil(totalWeeks * 0.4) + 1, Math.ceil(totalWeeks * 0.75)] };
  return { name: "Exam Simulation", intensity: 1.3, focus: "Full mocks in exam conditions + mistake reviews only", weeks: [Math.ceil(totalWeeks * 0.75) + 1, totalWeeks] };
};

const weakestSkills = (p: CoachProfile) =>
  (["listening", "reading", "writing", "speaking"] as const)
    .map(sk => ({ sk, gap: p.targetBand - p.skillBands[sk] }))
    .sort((a, b) => b.gap - a.gap);

export const buildWeeks = (p: CoachProfile): WeekPlan[] => {
  const totalDays = daysUntil(p.testDate);
  const totalWeeks = Math.max(1, Math.min(24, Math.ceil(totalDays / 7)));
  const weak = weakestSkills(p);
  const w1 = coachSkillLabel[weak[0].sk as CoachSkill];
  const w2 = coachSkillLabel[weak[1].sk as CoachSkill];

  return Array.from({ length: totalWeeks }, (_, i) => {
    const week = i + 1;
    const ph = phaseFor(week, totalWeeks);
    const minutesPerDay = Math.round(p.minutesPerDay * ph.intensity);
    const restDays = p.daysPerWeek >= 6 ? 1 : p.daysPerWeek >= 4 ? 7 - p.daysPerWeek : 7 - p.daysPerWeek;
    const alloc = buildAllocation({ ...p, minutesPerDay }, ph.intensity);

    const goals: string[] = [];
    if (ph.name === "Foundation") {
      goals.push(`${w1}: 3 focused practice sets — study every wrong answer`);
      goals.push(`${w2}: 2 practice sets + technique notes`);
      goals.push(`Learn ${p.currentBand < 6 ? 40 : 30} new words with collocations`);
      goals.push("1 grammar topic mastered (tense or complex sentences)");
      if (p.targetBand >= 6.5) goals.push("Write 2 essays (Task 1 + Task 2) and self-check with band descriptors");
    } else if (ph.name === "Development") {
      goals.push(`${w1}: 4 timed sections at exam speed`);
      goals.push("1 full Listening + 1 full Reading test, strictly timed");
      goals.push("2 Writing tasks with AI feedback, then rewrite one of them");
      goals.push("2 Speaking mocks (Parts 1-3) recorded and reviewed");
      goals.push(`Recycle ${p.currentBand < 6 ? 30 : 25} words into speaking and writing`);
    } else {
      goals.push("1 full mock test under real exam conditions");
      goals.push("Mistake log review — repeat every question type you failed");
      goals.push("2 Speaking mocks + 2 Writing tasks with feedback");
      goals.push("Light revision day before the test — no new material");
    }
    if (week % 4 === 0) goals.push("Full progress check: re-score all four skills");

    const nextBand = Math.min(p.targetBand, p.currentBand + Math.min(1, (week / totalWeeks) * (p.targetBand - p.currentBand) + 0.5));
    const milestone =
      ph.name === "Exam Simulation"
        ? `Hold a stable Band ${p.targetBand} in mock conditions`
        : `Reach roughly Band ${Math.round(nextBand * 2) / 2} in ${w1}`;

    return { week, phase: ph.name, intensity: ph.intensity, restDays, minutesPerDay, goals, milestone, allocation: alloc };
  });
};

/* ═════════ 3. FEASIBILITY CHECK ═════════ */

export interface Feasibility {
  ok: boolean;
  severity: "good" | "tight" | "unrealistic";
  availableHours: number;
  requiredHours: number;
  message: string;
  suggestions: string[];
}

/** Widely used rule of thumb: ~100-140 study hours per half band, more at higher bands. */
const hoursPerHalfBand = (target: number) =>
  target >= 8 ? 150 : target >= 7.5 ? 130 : target >= 7 ? 110 : target >= 6.5 ? 95 : 80;

export const checkFeasibility = (p: CoachProfile): Feasibility => {
  const days = daysUntil(p.testDate);
  const weeks = Math.max(0.5, days / 7);
  const availableHours = Math.round((weeks * p.daysPerWeek * p.minutesPerDay) / 60);
  const halfBands = Math.max(0, (p.targetBand - p.currentBand) / 0.5);
  const requiredHours = Math.round(halfBands * hoursPerHalfBand(p.targetBand));

  if (requiredHours === 0)
    return {
      ok: true, severity: "good", availableHours, requiredHours,
      message: `You are already at Band ${p.currentBand}. This plan keeps your level sharp and stops score slippage before test day.`,
      suggestions: ["Run 1 full mock per week", "Keep writing and speaking active — these decay fastest"],
    };

  const ratio = availableHours / requiredHours;
  if (ratio >= 0.95)
    return {
      ok: true, severity: "good", availableHours, requiredHours,
      message: `Realistic. ${availableHours}h of study time versus roughly ${requiredHours}h typically needed for ${p.currentBand} → ${p.targetBand}. Stay consistent and the target is reachable.`,
      suggestions: ["Protect your study days — consistency beats long weekend sessions", "Re-test yourself every 4 weeks and adjust"],
    };

  const feasibleTarget = Math.max(
    p.currentBand,
    Math.round((p.currentBand + (availableHours / hoursPerHalfBand(p.targetBand)) * 0.5) * 2) / 2
  );
  const neededMinutes = Math.ceil(((requiredHours * 60) / (weeks * p.daysPerWeek)) / 5) * 5;
  const neededDays = Math.min(7, Math.ceil((requiredHours * 60) / (weeks * p.minutesPerDay)));
  const extraWeeks = Math.ceil((requiredHours - availableHours) / Math.max(1, (p.daysPerWeek * p.minutesPerDay) / 60));

  if (ratio >= 0.65)
    return {
      ok: false, severity: "tight", availableHours, requiredHours,
      message: `Tight. You have about ${availableHours}h before test day, but ${p.currentBand} → ${p.targetBand} usually needs around ${requiredHours}h. Possible, but only with near-perfect consistency.`,
      suggestions: [
        `Raise daily study to ~${neededMinutes} min, or study ${neededDays} days a week`,
        `Alternatively add about ${extraWeeks} week${extraWeeks === 1 ? "" : "s"} by choosing a later test date`,
        `A safer immediate target is Band ${feasibleTarget}, then push higher after the first attempt`,
      ],
    };

  return {
    ok: false, severity: "unrealistic", availableHours, requiredHours,
    message: `Not realistic as planned. ${availableHours}h of available study time is far below the ~${requiredHours}h normally required to move from ${p.currentBand} to ${p.targetBand}.`,
    suggestions: [
      `Set Band ${feasibleTarget} as the target for this test date`,
      `Or increase study time to ~${neededMinutes} min/day across ${neededDays} days a week`,
      `Or postpone the test by roughly ${extraWeeks} week${extraWeeks === 1 ? "" : "s"}`,
      "Prioritise your two weakest skills only — spreading thin wastes the little time you have",
    ],
  };
};

/* ═════════ 4. BAND PROGRESS ROADMAP ═════════ */

export interface BandStep {
  band: string;
  headline: string;
  listening: string;
  reading: string;
  writing: string;
  speaking: string;
  language: string;
}

export const bandRoadmap: BandStep[] = [
  {
    band: "6.0",
    headline: "Competent user — meaning is clear despite frequent errors",
    listening: "Score 23-26/40. Stop losing points on spelling, plurals and word limits.",
    reading: "Score 23-26/40. Finish all 3 passages — practise skimming so you never run out of time.",
    writing: "Answer the whole task, 4 clear paragraphs, 250+ words, simple linking that actually works.",
    speaking: "Speak for 2 minutes without long pauses; give reasons instead of one-line answers.",
    language: "Control present, past and future tenses; know 800-1000 active academic words.",
  },
  {
    band: "6.5",
    headline: "Consistent competence with fewer basic slips",
    listening: "Score 27-29/40. Master Section 3 & 4 — distractors and paraphrase are the main traps.",
    reading: "Score 27-29/40. Get True/False/Not Given and Matching Headings reliably right.",
    writing: "Clear position held throughout, developed examples, some complex sentences, few repeated errors.",
    speaking: "Extend every answer with explanation + example; use a wider range of tenses naturally.",
    language: "Reduce article, preposition and subject-verb errors; add topic-specific collocations.",
  },
  {
    band: "7.0",
    headline: "Good user — flexible language with only occasional inaccuracy",
    listening: "Score 30-32/40. Predict answers before they are spoken; accuracy under speed.",
    reading: "Score 30-32/40. Manage time: 17-18 minutes per passage, no re-reading.",
    writing: "Fully developed ideas, precise vocabulary, mostly error-free complex sentences, clear progression.",
    speaking: "Fluent with self-correction rather than hesitation; idiomatic but appropriate word choice.",
    language: "Use relative clauses, conditionals and passives accurately without slowing down.",
  },
  {
    band: "7.5",
    headline: "Strong control — errors are rare and non-systematic",
    listening: "Score 33-35/40. Only stray marks lost; review every miss for the pattern behind it.",
    reading: "Score 33-35/40. Handle paraphrase-heavy passages and abstract topics comfortably.",
    writing: "Sophisticated argument, natural cohesion (not formulaic linkers), precise lexical choice.",
    speaking: "Sustained fluency on abstract Part 3 topics with nuanced opinions and hedging.",
    language: "Range plus accuracy: less common vocabulary used correctly, near error-free grammar.",
  },
  {
    band: "8.0",
    headline: "Very good user — occasional unsystematic inaccuracies only",
    listening: "Score 35-37/40. Concentration across 30+ minutes without a single lapse.",
    reading: "Score 35-37/40. Fine distinctions between Not Given and False, at speed.",
    writing: "Well-developed response, skilful paraphrase, controlled tone, almost no grammar errors.",
    speaking: "Natural pace and rhythm, flexible vocabulary, opinions supported with depth.",
    language: "Full grammatical range used flexibly; pronunciation easy to follow throughout.",
  },
  {
    band: "8.5+",
    headline: "Expert-level performance under exam pressure",
    listening: "Score 38-40/40 consistently — accuracy becomes an attention discipline.",
    reading: "Score 38-40/40 with time left for checking.",
    writing: "Fully extended, precisely worded arguments; no repetition, no filler, no error patterns.",
    speaking: "Effortless, fully natural delivery with subtle, accurate word choice.",
    language: "Read and listen to native academic material daily — practice alone is no longer enough.",
  },
];

export const nextBandStep = (current: number): BandStep => {
  const order = [6, 6.5, 7, 7.5, 8, 8.5];
  const next = order.find(b => b > current) ?? 8.5;
  const key = next === 8.5 ? "8.5+" : next.toFixed(1);
  return bandRoadmap.find(b => b.band === key) || bandRoadmap[0];
};
