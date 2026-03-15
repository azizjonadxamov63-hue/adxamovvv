import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, BookOpen, ChevronRight } from "lucide-react";
import { grammarData, grammarCategories, GrammarQuestion } from "@/data/grammarData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const Grammar = () => {
  const { t } = useLanguage();
  const { user, addPoints, addPracticeHistory } = useUser();
  const [category, setCategory] = useState("All");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [transformInputs, setTransformInputs] = useState<Record<string, string>>({});

  const filtered = grammarData.filter(q => category === "All" || q.category === category);

  const handleSubmit = () => {
    setSubmitted(true);
    if (user) {
      const correct = filtered.filter(q => {
        if (q.type === "transformation") return transformInputs[q.id]?.trim().toLowerCase() === q.correctAnswer.toLowerCase();
        return answers[q.id] === q.correctAnswer;
      }).length;
      addPoints(correct * 5);
      addPracticeHistory({ type: "Grammar", score: correct, total: filtered.length });
    }
  };

  const handleReset = () => {
    setAnswers({});
    setTransformInputs({});
    setSubmitted(false);
  };

  const getScore = () => {
    return filtered.filter(q => {
      if (q.type === "transformation") return transformInputs[q.id]?.trim().toLowerCase() === q.correctAnswer.toLowerCase();
      return answers[q.id] === q.correctAnswer;
    }).length;
  };

  const isCorrect = (q: GrammarQuestion) => {
    if (q.type === "transformation") return transformInputs[q.id]?.trim().toLowerCase() === q.correctAnswer.toLowerCase();
    return answers[q.id] === q.correctAnswer;
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading badge="Grammar" title={t("grammar.title")} subtitle="Master IELTS grammar with interactive exercises" />

          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {grammarCategories.map(cat => (
              <button key={cat} onClick={() => { setCategory(cat); handleReset(); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${category === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >{cat}</button>
            ))}
          </div>

          {submitted && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 rounded-xl bg-primary/10 text-center">
              <p className="text-sm text-muted-foreground">Your Score</p>
              <p className="text-3xl font-heading font-bold text-primary">{getScore()} / {filtered.length}</p>
              <button onClick={handleReset} className="mt-3 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                Try Again
              </button>
            </motion.div>
          )}

          <div className="space-y-4">
            {filtered.map((q, i) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl border border-border bg-card"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                  <div className="flex-1">
                    <span className="text-xs text-muted-foreground font-medium">{q.category} • {q.type === "error_correction" ? "Error Correction" : q.type === "transformation" ? "Transformation" : "Multiple Choice"}</span>
                    <p className="font-medium mt-1">{q.question}</p>
                  </div>
                </div>

                {q.type === "transformation" ? (
                  <div className="ml-10">
                    <input
                      type="text"
                      value={transformInputs[q.id] || ""}
                      onChange={e => setTransformInputs({ ...transformInputs, [q.id]: e.target.value })}
                      disabled={submitted}
                      placeholder="Type your answer..."
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
                    />
                  </div>
                ) : q.type === "error_correction" ? (
                  <div className="ml-10">
                    <input
                      type="text"
                      value={transformInputs[q.id] || ""}
                      onChange={e => setTransformInputs({ ...transformInputs, [q.id]: e.target.value })}
                      disabled={submitted}
                      placeholder="Type the corrected sentence..."
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
                    />
                  </div>
                ) : (
                  <div className="ml-10 space-y-2">
                    {q.options?.map(opt => {
                      const selected = answers[q.id] === opt;
                      const correct = submitted && opt === q.correctAnswer;
                      const wrong = submitted && selected && opt !== q.correctAnswer;
                      return (
                        <button
                          key={opt}
                          onClick={() => !submitted && setAnswers({ ...answers, [q.id]: opt })}
                          disabled={submitted}
                          className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors flex items-center gap-2
                            ${correct ? "border-green-500 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400" : ""}
                            ${wrong ? "border-destructive bg-destructive/10 text-destructive" : ""}
                            ${!submitted && selected ? "border-primary bg-primary/10" : ""}
                            ${!submitted && !selected ? "border-border hover:bg-muted" : ""}
                            ${submitted && !correct && !wrong ? "border-border opacity-60" : ""}
                          `}
                        >
                          {correct && <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />}
                          {wrong && <XCircle className="w-4 h-4 text-destructive shrink-0" />}
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {submitted && (
                  <div className={`ml-10 mt-3 p-3 rounded-lg text-sm ${isCorrect(q) ? "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400" : "bg-destructive/10 text-destructive"}`}>
                    {!isCorrect(q) && <p className="font-medium mb-1">Correct: {q.correctAnswer}</p>}
                    <p>{q.explanation}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {!submitted && filtered.length > 0 && (
            <div className="mt-6 text-center">
              <button onClick={handleSubmit} className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                {t("common.submit")} Answers
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Grammar;
