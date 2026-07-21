import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, BookOpen, ChevronRight, RotateCcw, Sparkles, Clock, Layers, Zap } from "lucide-react";
import { grammarData, grammarCategories, GrammarQuestion } from "@/data/grammarData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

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

  const [topic, setTopic] = useState<string>("");
  const [tense, setTense] = useState<string>("All");
  const [started, setStarted] = useState(false);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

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
  };

  const reset = () => {
    setStarted(false);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
  };

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    setAnswered(a => a + 1);
    if (opt === current.correctAnswer) {
      setScore(s => s + 1);
      if (user) addPoints(2);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      // finished
      if (user) addPracticeHistory({ type: "Grammar", score, total: questions.length });
      setIndex(questions.length);
      setSelected(null);
      return;
    }
    setIndex(i => i + 1);
    setSelected(null);
  };

  // ---------- SELECTION SCREEN ----------
  if (!started) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-3xl">
            <SectionHeading
              badge="Grammar"
              title={t("grammar.title")}
              subtitle="Pick a topic and tense, then practice one question at a time with instant explanations."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 md:p-8 rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="font-heading font-semibold text-lg">Choose your focus</h3>
              </div>

              {/* Topic */}
              <div className="mb-6">
                <label className="text-sm font-medium text-muted-foreground mb-3 block">Grammar Topic</label>
                <div className="flex flex-wrap gap-2">
                  {grammarCategories.filter(c => c !== "All").map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setTopic(cat); setTense("All"); }}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                        topic === cat
                          ? "bg-primary text-primary-foreground border-primary shadow-md"
                          : "bg-background border-border hover:border-primary/40 hover:bg-muted"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tense (only when Tenses topic) */}
              {topic === "Tenses" && (
                <div className="mb-6">
                  <label className="text-sm font-medium text-muted-foreground mb-3 block">Specific Tense</label>
                  <div className="flex flex-wrap gap-2">
                    {tenseOptions.map(tn => (
                      <button
                        key={tn}
                        onClick={() => setTense(tn)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          tense === tn
                            ? "bg-primary/10 text-primary border-primary"
                            : "bg-background border-border text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {tn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  {topic
                    ? `${questions.length} question${questions.length === 1 ? "" : "s"} ready`
                    : "Select a topic to begin"}
                </p>
                <button
                  onClick={start}
                  disabled={!topic || questions.length === 0}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4" /> Start Practice
                </button>
              </div>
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
              <p className="text-sm text-muted-foreground mb-6">{pct}% correct</p>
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
