import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { History, X, CheckCircle, XCircle, Clock, Sparkles, TrendingUp, AlertTriangle, Lightbulb, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTestAttempts, type TestAttempt } from "@/hooks/useTestAttempts";
import { generateAttemptFeedback, type AttemptFeedback } from "@/lib/attemptFeedback";

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return isNaN(d.getTime())
    ? "—"
    : d.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
};

const fmtTime = (s?: number) => {
  if (!s) return null;
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
};

const AttemptDetail = ({ attempt, onClose }: { attempt: TestAttempt; onClose: () => void }) => {
  const [feedback, setFeedback] = useState<AttemptFeedback | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleGetFeedback = () => {
    if (analyzing) return;
    setAnalyzing(true);
    window.setTimeout(() => {
      setFeedback(generateAttemptFeedback(attempt));
      setAnalyzing(false);
    }, 450);
  };

  return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
    onClick={onClose}
  >
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card text-card-foreground shadow-xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-heading font-semibold text-base truncate">{attempt.testName}</h3>
          <p className="text-xs text-muted-foreground">{fmtDate(attempt.date)}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="p-2 rounded-lg hover:bg-muted/60 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-border p-3">
            <p className="text-[11px] text-muted-foreground">Score</p>
            <p className="font-heading font-bold text-lg">
              {attempt.correct}/{attempt.total}
            </p>
          </div>
          <div className="rounded-xl border border-border p-3">
            <p className="text-[11px] text-muted-foreground">Percentage</p>
            <p className="font-heading font-bold text-lg">{attempt.percentage}%</p>
          </div>
          <div className="rounded-xl border border-emerald-500/30 p-3">
            <p className="text-[11px] text-muted-foreground">Correct</p>
            <p className="font-heading font-bold text-lg text-emerald-600 dark:text-emerald-400">
              {attempt.correct}
            </p>
          </div>
          <div className="rounded-xl border border-destructive/30 p-3">
            <p className="text-[11px] text-muted-foreground">Incorrect</p>
            <p className="font-heading font-bold text-lg text-destructive">{attempt.incorrect}</p>
          </div>
        </div>

        {/* AI Feedback CTA */}
        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-heading font-semibold text-sm flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary" /> Performance Feedback
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Analyze your strengths, weak sections, mistakes, and next steps.
              </p>
            </div>
            <button
              type="button"
              onClick={handleGetFeedback}
              disabled={analyzing}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
              {analyzing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              {analyzing ? "Analyzing..." : feedback ? "Refresh Feedback" : "Get Feedback from AI"}
            </button>
          </div>

          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 space-y-4 border-t border-primary/15 pt-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium leading-snug">{feedback.summary}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-3 py-1 text-xs font-bold">
                  Est. Band {feedback.estimatedBand}
                </span>
              </div>

              {feedback.timeNote && (
                <p className="text-xs text-muted-foreground rounded-lg bg-background/70 border border-border px-3 py-2">
                  <Clock className="w-3 h-3 inline mr-1.5 text-primary" />
                  {feedback.timeNote}
                </p>
              )}

              {feedback.sections.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {feedback.sections.map((s) => (
                    <div key={s.label} className="rounded-xl border border-border bg-background/80 p-2.5">
                      <p className="text-[10px] text-muted-foreground truncate">{s.label}</p>
                      <p className="font-heading text-sm font-bold mt-0.5">
                        {s.correct}/{s.total} <span className="text-xs font-normal text-muted-foreground">({s.pct}%)</span>
                      </p>
                      <div className="mt-1.5 h-1 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${s.pct >= 75 ? "bg-emerald-500" : s.pct >= 55 ? "bg-amber-500" : "bg-destructive"}`}
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3">
                  <h5 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-1.5">
                    <TrendingUp className="w-3.5 h-3.5" /> Strengths
                  </h5>
                  <ul className="space-y-1 text-xs text-foreground/85 list-disc pl-4">
                    {feedback.strengths.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-destructive/25 bg-destructive/5 p-3">
                  <h5 className="text-xs font-bold text-destructive flex items-center gap-1.5 mb-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Weaknesses & Mistakes
                  </h5>
                  <ul className="space-y-1 text-xs text-foreground/85 list-disc pl-4">
                    {feedback.weaknesses.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {feedback.keyMistakes.length > 0 && (
                <div className="rounded-xl border border-border bg-background/70 p-3">
                  <h5 className="text-xs font-bold mb-2">Key Mistakes to Review</h5>
                  <div className="space-y-1.5">
                    {feedback.keyMistakes.map((m, idx) => (
                      <div key={`${m.question}-${idx}`} className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-border/50 last:border-0 pb-1.5 last:pb-0">
                        <span className="font-semibold">Q{m.question}</span>
                        <span className="text-muted-foreground flex-1 min-w-[140px]">
                          <span className="text-destructive">{m.userAnswer}</span> → <span className="text-emerald-600 dark:text-emerald-400 font-medium">{m.correctAnswer}</span>
                        </span>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">{m.reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-primary/20 bg-background/80 p-3">
                <h5 className="text-xs font-bold text-primary flex items-center gap-1.5 mb-1.5">
                  <Lightbulb className="w-3.5 h-3.5" /> Personalized Improvement Plan
                </h5>
                <ul className="space-y-1 text-xs text-foreground/85 list-disc pl-4">
                  {feedback.advice.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <p className="text-[10px] text-muted-foreground text-right">
                Generated via {feedback.sourceLabel} (based on your actual attempt data)
              </p>
            </motion.div>
          )}
        </div>

        {attempt.results.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-sm">Question-by-question review</h4>
            {attempt.results.map((r, i) => (
              <div
                key={`${r.question}-${i}`}
                className={`rounded-xl border p-3 text-sm ${
                  r.isCorrect ? "border-emerald-500/30 bg-emerald-500/5" : "border-destructive/30 bg-destructive/5"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-semibold text-xs">Question {r.question}</span>
                  {r.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                      <CheckCircle className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-destructive">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect
                    </span>
                  )}
                </div>
                <p className="text-xs">
                  <span className="text-muted-foreground">Your answer: </span>
                  {r.userAnswer || "(No answer)"}
                </p>
                <p className="text-xs">
                  <span className="text-muted-foreground">Correct answer: </span>
                  {r.correctAnswer}
                </p>
                {r.explanation && (
                  <p className="text-xs mt-1.5 text-muted-foreground">{r.explanation}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  </motion.div>
  );
};

const MyAttempts = ({ type }: { type: "reading" | "listening" }) => {
  const { attempts } = useTestAttempts(type);
  const [open, setOpen] = useState<TestAttempt | null>(null);

  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg flex items-center gap-2">
          <History className="w-4 h-4" /> My Attempts
        </h3>
        <Badge variant="secondary">{attempts.length} saved</Badge>
      </div>

      {attempts.length === 0 ? (
        <p className="text-sm text-muted-foreground rounded-xl border border-dashed border-border p-4">
          No attempts yet. Finish a {type} test and check your answers — the result will be saved here
          automatically.
        </p>
      ) : (
        <div className="space-y-2">
          {attempts.map((a) => (
            <div
              key={a.id}
              className="rounded-xl border border-border bg-card px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h4 className="font-heading font-semibold text-sm truncate">{a.testName}</h4>
                <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>{fmtDate(a.date)}</span>
                  {fmtTime(a.timeSpent) && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {fmtTime(a.timeSpent)}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-semibold">
                  {a.correct}/{a.total}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400">✓ {a.correct}</span>
                <span className="text-xs text-destructive">✕ {a.incorrect}</span>
                <Badge variant="outline" className="text-[10px]">
                  {a.percentage}%
                </Badge>
                <button
                  onClick={() => setOpen(a)}
                  className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium hover:bg-muted/50 transition-colors"
                >
                  View result
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && <AttemptDetail attempt={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default MyAttempts;
