import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Play, Pause, RotateCcw, Sparkles, CheckCircle2, Loader2, AlertTriangle, BookOpen, PenTool, Lightbulb } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { logActivity } from "@/lib/activityLog";

interface EssayWriterProps {
  open: boolean;
  onClose: () => void;
  title: string;
  topic?: string;
  imageUrl?: string | null;
  minWords: number;
  defaultMinutes: number;
  taskType?: "task1" | "task2";
}

interface Evaluation {
  detectedTask: "task1" | "task2";
  overallBand: number;
  criteria: {
    taskAchievementOrResponse: { label: string; band: number; feedback: string };
    coherenceCohesion: { band: number; feedback: string };
    lexicalResource: { band: number; feedback: string };
    grammaticalRangeAccuracy: { band: number; feedback: string };
  };
  grammarMistakes: { incorrect: string; corrected: string; explanation: string }[];
  vocabulary: {
    strong: string[];
    weakOrRepetitive: string[];
    suggestions: { instead_of: string; use: string }[];
    collocations: string[];
  };
  improvementAdvice: string[];
  whatPreventsHigherBand: string;
  modelAnswer: string;
}

const fmt = (s: number) =>
  `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

const EssayWriter = ({ open, onClose, title, topic, imageUrl, minWords, defaultMinutes, taskType }: EssayWriterProps) => {
  const [text, setText] = useState("");
  const [seconds, setSeconds] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (open) {
      setText("");
      setSeconds(defaultMinutes * 60);
      setRunning(false);
      setEvaluation(null);
      setLoading(false);
      setError(null);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [open, defaultMinutes]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((p) => {
          if (p <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            intervalRef.current = null;
            setRunning(false);
            return 0;
          }
          return p - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [running]);

  const wordCount = text.split(/\s+/).filter(Boolean).length;

  const handleRate = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setError(null);
    setEvaluation(null);
    setRunning(false);
    try {
      const hint: "task1" | "task2" | undefined = taskType ?? (minWords <= 180 ? "task1" : "task2");
      const { data, error: fnErr } = await supabase.functions.invoke("evaluate-essay", {
        body: { essay: text, topic, taskType: hint },
      });
      if (fnErr) throw new Error(fnErr.message || "AI evaluation failed.");
      if ((data as any)?.error) throw new Error((data as any).error);
      if (!(data as any)?.evaluation) throw new Error("AI returned an invalid response.");
      setEvaluation((data as any).evaluation as Evaluation);
      logActivity(hint === "task1" ? "writing:task1" : "writing:task2", topic || "Writing practice");
    } catch (e: any) {
      setError(e?.message || "AI evaluation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white text-slate-900 flex flex-col"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-200 transition-colors text-slate-700"
                aria-label="Close writing window"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="font-semibold text-base sm:text-lg truncate">{title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-white border border-slate-300 px-3 py-1.5 rounded-lg">
                <Clock className={`w-4 h-4 ${seconds <= 60 ? "text-red-500" : "text-slate-600"}`} />
                <span className={`text-sm font-mono font-semibold ${seconds <= 60 ? "text-red-600" : "text-slate-800"}`}>
                  {fmt(seconds)}
                </span>
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="p-1 rounded hover:bg-slate-100 transition-colors text-slate-600"
                  aria-label={running ? "Pause timer" : "Start timer"}
                >
                  {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setSeconds(defaultMinutes * 60);
                  }}
                  className="p-1 rounded hover:bg-slate-100 transition-colors text-slate-600"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-auto">
            <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-4">
              {(topic || imageUrl) && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                  {topic && (
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">Topic</p>
                      <p className="text-[15px] leading-relaxed text-slate-800">{topic}</p>
                    </div>
                  )}
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Task image"
                      className="w-full max-h-[320px] object-contain rounded-lg border border-slate-200 bg-white"
                    />
                  )}
                  <p className="text-xs text-slate-500">Write at least {minWords} words.</p>
                </div>
              )}

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Start writing your essay here..."
                autoFocus
                className="w-full min-h-[55vh] p-5 sm:p-6 rounded-xl border border-slate-300 bg-white text-slate-900 text-[16px] leading-[1.75] focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-y shadow-sm"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              />

              {loading && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 flex items-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                  <div>
                    <p className="font-semibold text-blue-800">AI examiner is analyzing your essay…</p>
                    <p className="text-sm text-blue-700">This usually takes 10–25 seconds.</p>
                  </div>
                </div>
              )}

              {error && !loading && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-5 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-red-800">Evaluation failed</p>
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                      onClick={handleRate}
                      className="mt-2 px-3 py-1.5 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              )}

              {evaluation && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Overall */}
                  <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 sm:p-6 shadow-sm">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                          {evaluation.overallBand.toFixed(1)}
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider font-semibold text-emerald-700">
                            Estimated Overall Band
                          </p>
                          <p className="text-sm text-slate-600">
                            {evaluation.detectedTask === "task1" ? "Academic Task 1" : "Task 2"} • AI estimate, not an official IELTS score
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 min-w-[280px]">
                        {[
                          { label: evaluation.criteria.taskAchievementOrResponse.label, v: evaluation.criteria.taskAchievementOrResponse.band },
                          { label: "Coherence & Cohesion", v: evaluation.criteria.coherenceCohesion.band },
                          { label: "Lexical Resource", v: evaluation.criteria.lexicalResource.band },
                          { label: "Grammar & Accuracy", v: evaluation.criteria.grammaticalRangeAccuracy.band },
                        ].map((c) => (
                          <div key={c.label} className="rounded-lg bg-white border border-slate-200 p-2 text-center">
                            <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 leading-tight">
                              {c.label}
                            </p>
                            <p className="text-lg font-bold text-slate-800 mt-1">{c.v.toFixed(1)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 text-sm">
                      {[
                        { title: evaluation.criteria.taskAchievementOrResponse.label, fb: evaluation.criteria.taskAchievementOrResponse.feedback },
                        { title: "Coherence & Cohesion", fb: evaluation.criteria.coherenceCohesion.feedback },
                        { title: "Lexical Resource", fb: evaluation.criteria.lexicalResource.feedback },
                        { title: "Grammatical Range & Accuracy", fb: evaluation.criteria.grammaticalRangeAccuracy.feedback },
                      ].map((c) => (
                        <div key={c.title} className="rounded-lg bg-white border border-slate-200 p-3">
                          <p className="font-semibold text-slate-800">{c.title}</p>
                          <p className="text-slate-700 leading-relaxed mt-1">{c.fb}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Grammar */}
                  {evaluation.grammarMistakes?.length > 0 && (
                    <div className="rounded-2xl border border-rose-200 bg-white p-5 shadow-sm">
                      <p className="font-semibold text-rose-700 flex items-center gap-1.5 mb-3">
                        <AlertTriangle className="w-4 h-4" /> Grammar Analysis
                      </p>
                      <ul className="space-y-3">
                        {evaluation.grammarMistakes.map((m, i) => (
                          <li key={i} className="rounded-lg border border-slate-200 p-3 text-sm">
                            <p className="text-rose-700"><span className="font-semibold">✗ </span>{m.incorrect}</p>
                            <p className="text-emerald-700 mt-1"><span className="font-semibold">✓ </span>{m.corrected}</p>
                            <p className="text-slate-600 mt-1 italic">{m.explanation}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Vocabulary */}
                  <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm">
                    <p className="font-semibold text-indigo-700 flex items-center gap-1.5 mb-3">
                      <BookOpen className="w-4 h-4" /> Vocabulary Analysis
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="font-semibold text-emerald-700 mb-1">Strong vocabulary</p>
                        <div className="flex flex-wrap gap-1.5">
                          {evaluation.vocabulary.strong?.length
                            ? evaluation.vocabulary.strong.map((w, i) => (
                                <span key={i} className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">{w}</span>
                              ))
                            : <span className="text-slate-500 text-xs">—</span>}
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold text-amber-700 mb-1">Weak / repetitive</p>
                        <div className="flex flex-wrap gap-1.5">
                          {evaluation.vocabulary.weakOrRepetitive?.length
                            ? evaluation.vocabulary.weakOrRepetitive.map((w, i) => (
                                <span key={i} className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs">{w}</span>
                              ))
                            : <span className="text-slate-500 text-xs">—</span>}
                        </div>
                      </div>
                    </div>
                    {evaluation.vocabulary.suggestions?.length > 0 && (
                      <div className="mt-4">
                        <p className="font-semibold text-slate-800 mb-1 text-sm">Better word suggestions</p>
                        <ul className="text-sm space-y-1">
                          {evaluation.vocabulary.suggestions.map((s, i) => (
                            <li key={i} className="text-slate-700">
                              <span className="line-through text-slate-500">{s.instead_of}</span>
                              <span className="mx-2">→</span>
                              <span className="font-semibold text-indigo-700">{s.use}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {evaluation.vocabulary.collocations?.length > 0 && (
                      <div className="mt-4">
                        <p className="font-semibold text-slate-800 mb-1 text-sm">Natural collocations</p>
                        <div className="flex flex-wrap gap-1.5">
                          {evaluation.vocabulary.collocations.map((w, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs">{w}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Advice */}
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
                    <p className="font-semibold text-amber-800 flex items-center gap-1.5 mb-2">
                      <Lightbulb className="w-4 h-4" /> How to Improve
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-800 text-sm">
                      {evaluation.improvementAdvice.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                    {evaluation.whatPreventsHigherBand && (
                      <div className="mt-3 pt-3 border-t border-amber-200">
                        <p className="text-sm text-slate-700"><span className="font-semibold">What's holding back a higher band: </span>{evaluation.whatPreventsHigherBand}</p>
                      </div>
                    )}
                  </div>

                  {/* Model answer */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="font-semibold text-slate-800 flex items-center gap-1.5 mb-2">
                      <PenTool className="w-4 h-4" /> Model Answer
                    </p>
                    <div className="whitespace-pre-wrap text-slate-800 leading-relaxed text-[15px]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                      {evaluation.modelAnswer}
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 text-center pb-2">
                    ⚠️ This band score is an AI estimate for study purposes and is not an official IELTS result.
                  </p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 bg-slate-50 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 flex-wrap">
            <div className="text-sm">
              <span className={`font-semibold ${wordCount >= minWords ? "text-emerald-600" : "text-slate-600"}`}>
                {wordCount}
              </span>
              <span className="text-slate-500"> / {minWords} words</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleRate}
                disabled={!text.trim() || loading}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Rating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Rate Essay
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EssayWriter;
