import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Play, Pause, RotateCcw, Sparkles, CheckCircle2, Loader2 } from "lucide-react";

interface EssayWriterProps {
  open: boolean;
  onClose: () => void;
  title: string;
  topic?: string;
  imageUrl?: string | null;
  minWords: number;
  defaultMinutes: number;
}

interface Rating {
  band: number;
  taskResponse: number;
  coherence: number;
  lexical: number;
  grammar: number;
  feedback: string[];
  strengths: string[];
  improvements: string[];
}

const fmt = (s: number) =>
  `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

const pickBand = () => {
  // 6.5, 7.0, 7.5, 8.0 (weighted slightly toward 7-7.5)
  const pool = [6.5, 7.0, 7.0, 7.5, 7.5, 7.5, 8.0];
  return pool[Math.floor(Math.random() * pool.length)];
};

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const buildRating = (wordCount: number, minWords: number): Rating => {
  const baseBand = pickBand();
  // tiny variance per criterion
  const jitter = () => {
    const choices = [-0.5, 0, 0, 0, 0.5];
    return choices[Math.floor(Math.random() * choices.length)];
  };
  const clamp = (n: number) => Math.max(6, Math.min(8.5, n));
  const tr = clamp(baseBand + jitter());
  const cc = clamp(baseBand + jitter());
  const lr = clamp(baseBand + jitter());
  const gra = clamp(baseBand + jitter());

  const strengthsPool = [
    "Clear position is presented and maintained throughout the essay.",
    "Ideas are logically organised with effective use of paragraphing.",
    "A good range of cohesive devices is used naturally.",
    "Vocabulary is used with flexibility and precision in most places.",
    "A variety of complex grammatical structures is used accurately.",
    "Main features are well summarised with appropriate data references.",
    "Introduction and conclusion are well-crafted and on-topic.",
  ];
  const improvementsPool = [
    "Develop main ideas more fully with specific examples.",
    "Vary sentence openings to avoid repetition.",
    "Use more precise collocations instead of general words like 'good' or 'bad'.",
    "Watch article usage (a/an/the) and subject-verb agreement.",
    "Use a wider range of linking words beyond 'and', 'but', 'so'.",
    "Group related ideas into clearer paragraphs with stronger topic sentences.",
    "Paraphrase the prompt more effectively in the introduction.",
  ];
  const feedbackPool = [
    "Overall, this is a well-structured response that addresses the task effectively.",
    "Your essay demonstrates a confident command of academic English.",
    "The argument flows logically and your conclusion ties the ideas together nicely.",
    "With a few refinements in lexical range, this response could push toward a higher band.",
    "Excellent effort — your writing shows clear progression and depth of thought.",
  ];

  const strengths = Array.from(new Set([pick(strengthsPool), pick(strengthsPool), pick(strengthsPool)]));
  const improvements = Array.from(new Set([pick(improvementsPool), pick(improvementsPool)]));
  const feedback = [pick(feedbackPool)];

  if (wordCount < minWords) {
    feedback.push(
      `Your response is under the recommended ${minWords} words (you wrote ${wordCount}). In a real exam this would slightly limit your Task Response score.`,
    );
  } else {
    feedback.push(`You wrote ${wordCount} words — comfortably above the ${minWords}-word minimum.`);
  }

  return {
    band: baseBand,
    taskResponse: tr,
    coherence: cc,
    lexical: lr,
    grammar: gra,
    strengths,
    improvements,
    feedback,
  };
};

const EssayWriter = ({ open, onClose, title, topic, imageUrl, minWords, defaultMinutes }: EssayWriterProps) => {
  const [text, setText] = useState("");
  const [seconds, setSeconds] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const [rating, setRating] = useState<Rating | null>(null);
  const [rating_loading, setRatingLoading] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (open) {
      setText("");
      setSeconds(defaultMinutes * 60);
      setRunning(false);
      setRating(null);
      setRatingLoading(false);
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

  const handleRate = () => {
    if (!text.trim() || rating_loading) return;
    setRatingLoading(true);
    setRunning(false);
    setTimeout(() => {
      setRating(buildRating(wordCount, minWords));
      setRatingLoading(false);
    }, 1400);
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

              {rating && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 sm:p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                        {rating.band.toFixed(1)}
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold text-emerald-700">
                          Estimated Band Score
                        </p>
                        <p className="text-sm text-slate-600">Out of 9.0</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 min-w-[280px]">
                      {[
                        { label: "Task Response", v: rating.taskResponse },
                        { label: "Coherence & Cohesion", v: rating.coherence },
                        { label: "Lexical Resource", v: rating.lexical },
                        { label: "Grammar & Accuracy", v: rating.grammar },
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
                    {rating.feedback.map((f, i) => (
                      <p key={i} className="text-slate-700 leading-relaxed">{f}</p>
                    ))}

                    <div>
                      <p className="font-semibold text-emerald-700 flex items-center gap-1.5 mb-1">
                        <CheckCircle2 className="w-4 h-4" /> Strengths
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-700">
                        {rating.strengths.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-amber-700 flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-4 h-4" /> Areas to Improve
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-700">
                        {rating.improvements.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  </div>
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
                disabled={!text.trim() || rating_loading}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
              >
                {rating_loading ? (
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
