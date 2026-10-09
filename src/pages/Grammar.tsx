import { awardCoins } from "@/lib/coins";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, BookOpen, ChevronRight, RotateCcw, Sparkles, Clock, Layers, Zap, Target, Timer, TrendingUp, Trash2 } from "lucide-react";
import { grammarData, grammarCategories, GrammarQuestion } from "@/data/grammarData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { logActivity } from "@/lib/activityLog";
import { useGrammarProgress, formatDuration } from "@/hooks/useGrammarProgress";


// Tense sub-tags for questions in the "Tenses" category (derived from question content)
const tenseTags: Record<string, string> = {
  g1: "Future Perfect",
  g2: "Past Perfect",
  g16: "Present Perfect",
  g17: "Past Continuous",
  g18: "Past Perfect",
  g19: "Future Continuous",
  g45: "Present Perfect",
  g51: "Present Simple",
  g52: "Present Continuous",
  g53: "Past Simple",
  g54: "Future Simple",
  g55: "Present Simple",
  g56: "Present Perfect",
  g57: "Past Continuous",
  g58: "Future Continuous",
};

// English tenses shown as first-class practice cards
const ENGLISH_TENSES = [
  "Present Simple",
  "Present Continuous",
  "Present Perfect",
  "Past Simple",
  "Past Continuous",
  "Past Perfect",
  "Future Simple",
  "Future Continuous",
  "Future Perfect",
];

const Grammar = () => {
  const { t } = useLanguage();
  const { user, addPoints, addPracticeHistory } = useUser();
  const { stats, recordSession, resetAll } = useGrammarProgress();

  const [topic, setTopic] = useState<string>("");
  const [tense, setTense] = useState<string>("All");
  const [started, setStarted] = useState(false);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  // session timing
  const startedAtRef = useRef<number>(0);
  const savedRef = useRef<boolean>(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setElapsed(Math.round((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [started]);

  const topicKey = () => (topic === "Tenses" && tense !== "All" ? `Tenses:${tense}` : topic);


  const tenseOptions = useMemo(() => {
    if (topic !== "Tenses") return [];
    const set = new Set<string>(["All"]);
    Object.values(tenseTags).forEach(t => set.add(t));
    return Array.from(set);
  }, [topic]);

  const questions: GrammarQuestion[] = useMemo(() => {
    if (!topic) return [];
    let pool = grammarData.filter(q => q.type === "multiple_choice" && q.options && q.options.length > 0);
    pool = pool.filter(q => q.category === topic);
    if (topic === "Tenses" && tense !== "All") {
      pool = pool.filter(q => tenseTags[q.id] === tense);
    }
    return pool;
  }, [topic, tense]);

  const current = questions[index];
  const isFinished = started && questions.length > 0 && index >= questions.length;

  const start = () => {
    if (!topic || questions.length === 0) return;
    setStarted(true);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setElapsed(0);
    startedAtRef.current = Date.now();
    savedRef.current = false;
  };

  const persistSessionIfNeeded = (finalScore: number, finalAnswered: number) => {
    if (savedRef.current) return;
    if (finalAnswered === 0) return;
    savedRef.current = true;
    const timeSpent = Math.round((Date.now() - startedAtRef.current) / 1000);
    recordSession(topicKey(), { attempts: finalAnswered, correct: finalScore, timeSpent });
    logActivity("grammar:session", `Grammar drill — ${topicKey()}`, finalScore, finalAnswered);
  };

  const reset = () => {
    // Save partial progress when exiting mid-session
    persistSessionIfNeeded(score, answered);
    setStarted(false);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setElapsed(0);
  };

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    setAnswered(a => a + 1);
    if (opt === current.correctAnswer) {
      setScore(s => s + 1);
      awardCoins(`grammar:${current.id}`);
      if (user) addPoints(2);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      // finished
      if (user) addPracticeHistory({ type: "Grammar", score, total: questions.length });
      persistSessionIfNeeded(score, answered);
      setIndex(questions.length);
      setSelected(null);
      return;
    }
    setIndex(i => i + 1);
    setSelected(null);
  };


  // ---------- SELECTION SCREEN ----------
  if (!started) {
    // Precompute counts per topic and per tense
    const mcPool = grammarData.filter(q => q.type === "multiple_choice" && q.options && q.options.length > 0);
    const topicCount = (cat: string) => mcPool.filter(q => q.category === cat).length;
    const tenseCount = (tn: string) => mcPool.filter(q => q.category === "Tenses" && tenseTags[q.id] === tn).length;
    const otherTopics = grammarCategories.filter(c => c !== "All" && c !== "Tenses");

    const selectedTense = topic === "Tenses" && tense !== "All" ? tense : null;

    // Aggregate progress
    const entries = Object.entries(stats);
    const totals = entries.reduce(
      (acc, [, s]) => ({
        attempts: acc.attempts + s.attempts,
        correct: acc.correct + s.correct,
        timeSpent: acc.timeSpent + s.timeSpent,
        sessions: acc.sessions + s.sessions,
      }),
      { attempts: 0, correct: 0, timeSpent: 0, sessions: 0 }
    );
    const overallAcc = totals.attempts ? Math.round((totals.correct / totals.attempts) * 100) : 0;
    const topicsTouched = entries.length;

    // Build ordered list of all topic keys (Tenses split by sub-tense)
    const allKeys: { key: string; label: string; total: number }[] = [
      ...ENGLISH_TENSES.map(tn => ({ key: `Tenses:${tn}`, label: tn, total: tenseCount(tn) })),
      { key: "Tenses", label: "Tenses (mixed)", total: topicCount("Tenses") },
      ...otherTopics.map(cat => ({ key: cat, label: cat, total: topicCount(cat) })),
    ].filter(k => k.total > 0);

    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-5xl">
            <SectionHeading
              badge="Grammar"
              title={t("grammar.title")}
              subtitle="Pick a grammar topic or a specific English tense, then practice one question at a time with instant explanations."

            />

            {/* Progress Tracker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-5 md:p-6 rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-semibold text-lg">Your Progress</h3>
                </div>
                {totals.attempts > 0 && (
                  <button
                    onClick={() => { if (confirm("Reset all grammar progress?")) resetAll(); }}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Reset
                  </button>
                )}
              </div>

              {/* Summary tiles */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Layers className="w-3.5 h-3.5" /> Topics
                  </div>
                  <div className="text-2xl font-heading font-bold">{topicsTouched}<span className="text-sm text-muted-foreground">/{allKeys.length}</span></div>
                </div>
                <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Target className="w-3.5 h-3.5" /> Accuracy
                  </div>
                  <div className="text-2xl font-heading font-bold">{overallAcc}<span className="text-sm text-muted-foreground">%</span></div>
                </div>
                <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Answered
                  </div>
                  <div className="text-2xl font-heading font-bold">{totals.correct}<span className="text-sm text-muted-foreground">/{totals.attempts}</span></div>
                </div>
                <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Timer className="w-3.5 h-3.5" /> Time
                  </div>
                  <div className="text-2xl font-heading font-bold">{formatDuration(totals.timeSpent)}</div>
                </div>
              </div>

              {/* Per-topic breakdown */}
              {totals.attempts === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No sessions yet — pick a topic below to start tracking your progress.
                </p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {allKeys
                    .filter(k => stats[k.key])
                    .sort((a, b) => (stats[b.key]?.lastAt ?? 0) - (stats[a.key]?.lastAt ?? 0))
                    .map(k => {
                      const s = stats[k.key]!;
                      const acc = s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0;
                      const coverage = k.total ? Math.min(100, Math.round((s.attempts / k.total) * 100)) : 0;
                      return (
                        <div key={k.key} className="p-3 rounded-xl border border-border bg-background">
                          <div className="flex items-center justify-between gap-3 mb-1.5 flex-wrap">
                            <p className="font-heading font-semibold text-sm">{k.label}</p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="inline-flex items-center gap-1"><Target className="w-3 h-3" />{acc}%</span>
                              <span className="inline-flex items-center gap-1"><Timer className="w-3 h-3" />{formatDuration(s.timeSpent)}</span>
                              <span>{s.sessions} session{s.sessions === 1 ? "" : "s"}</span>
                            </div>
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${coverage}%` }} />
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-1">
                            {s.correct}/{s.attempts} correct · covered {coverage}% of {k.total} questions
                          </p>
                        </div>
                      );
                    })}
                </div>
              )}
            </motion.div>


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="font-heading font-semibold text-lg">English Tenses</h3>
                <span className="text-xs text-muted-foreground ml-1">Present · Past · Future · Perfect · Continuous</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
                <button
                  onClick={() => { setTopic("Tenses"); setTense("All"); }}
                  className={`text-left p-4 rounded-2xl border-2 transition-all ${
                    topic === "Tenses" && tense === "All"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-primary" />
                    <span className="font-heading font-semibold">All Tenses</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Mixed drill · {topicCount("Tenses")} questions</p>
                </button>
                {ENGLISH_TENSES.map(tn => {
                  const count = tenseCount(tn);
                  const active = selectedTense === tn;
                  return (
                    <button
                      key={tn}
                      onClick={() => { setTopic("Tenses"); setTense(tn); }}
                      disabled={count === 0}
                      className={`text-left p-4 rounded-2xl border-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                        active
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <div className="font-heading font-semibold mb-1">{tn}</div>
                      <p className="text-xs text-muted-foreground">
                        {count} question{count === 1 ? "" : "s"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Grammar Topics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Grammar Topics</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {otherTopics.map(cat => {
                  const count = topicCount(cat);
                  const active = topic === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => { setTopic(cat); setTense("All"); }}
                      disabled={count === 0}
                      className={`text-left p-4 rounded-2xl border-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                        active
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <div className="font-heading font-semibold mb-1">{cat}</div>
                      <p className="text-xs text-muted-foreground">
                        {count} question{count === 1 ? "" : "s"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Start bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky bottom-4 flex items-center justify-between flex-wrap gap-3 p-4 rounded-2xl border border-border bg-card/95 backdrop-blur shadow-lg"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Selection</p>
                <p className="font-heading font-semibold">
                  {topic
                    ? `${topic}${selectedTense ? ` · ${selectedTense}` : ""} — ${questions.length} question${questions.length === 1 ? "" : "s"}`
                    : "Pick a topic or tense to begin"}
                </p>
              </div>
              <button
                onClick={start}
                disabled={!topic || questions.length === 0}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4" /> Start Practice
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }


  // ---------- FINISHED SCREEN ----------
  if (isFinished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-3xl border border-border bg-card text-center shadow-sm"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-heading font-bold mb-2">Session Complete</h2>
              <p className="text-muted-foreground mb-6">{topic}{topic === "Tenses" && tense !== "All" ? ` · ${tense}` : ""}</p>
              <div className="text-6xl font-heading font-bold text-primary mb-2">{score}/{questions.length}</div>
              <p className="text-sm text-muted-foreground mb-2">{pct}% correct</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
                <Timer className="w-3.5 h-3.5" /> Time spent: {formatDuration(elapsed)}
              </p>

              <div className="flex gap-3 justify-center flex-wrap">
                <button onClick={() => { setStarted(false); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">
                  Change Topic
                </button>
                <button onClick={start} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                  <RotateCcw className="w-4 h-4" /> Practice Again
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  // ---------- QUESTION SCREEN ----------
  const correct = selected === current.correctAnswer;
  const progress = ((index) / questions.length) * 100;

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-primary">{topic}{topic === "Tenses" && tense !== "All" ? ` · ${tense}` : ""}</p>
              <p className="text-sm text-muted-foreground">Question {index + 1} of {questions.length}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
                <Timer className="w-4 h-4" /> {formatDuration(elapsed)}
              </div>
              <div className="text-sm font-medium">
                Score: <span className="text-primary font-bold">{score}</span>/{answered}
              </div>

              <button onClick={reset} className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" title="Exit">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress */}
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mb-6">
            <motion.div
              className="h-full bg-primary"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-6 md:p-8 rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="flex items-start gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg md:text-xl font-medium leading-relaxed">{current.question}</p>
              </div>

              <div className="space-y-2.5">
                {current.options?.map(opt => {
                  const isSel = selected === opt;
                  const isRight = !!selected && opt === current.correctAnswer;
                  const isWrong = isSel && opt !== current.correctAnswer;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(opt)}
                      disabled={!!selected}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm md:text-base font-medium border-2 transition-all flex items-center gap-3
                        ${isRight ? "border-green-500 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400" : ""}
                        ${isWrong ? "border-destructive bg-destructive/10 text-destructive" : ""}
                        ${!selected ? "border-border hover:border-primary/40 hover:bg-muted" : ""}
                        ${selected && !isRight && !isWrong ? "border-border opacity-50" : ""}
                      `}
                    >
                      {isRight && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      {isWrong && <XCircle className="w-5 h-5 shrink-0" />}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {selected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-5 overflow-hidden"
                  >
                    <div className={`p-4 rounded-2xl border ${correct ? "bg-green-50 dark:bg-green-500/10 border-green-500/30" : "bg-destructive/5 border-destructive/30"}`}>
                      <div className="flex items-center gap-2 mb-2">
                        {correct ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                            <p className="font-heading font-semibold text-green-700 dark:text-green-400">Correct!</p>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-destructive" />
                            <p className="font-heading font-semibold text-destructive">
                              Correct answer: <span className="underline">{current.correctAnswer}</span>
                            </p>
                          </>
                        )}
                      </div>
                      <div className="flex items-start gap-2 text-sm text-muted-foreground">
                        <BookOpen className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                        <p className="leading-relaxed">{current.explanation}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <button
                        onClick={next}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                      >
                        {index + 1 >= questions.length ? "Finish" : "Next Question"}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default Grammar;
