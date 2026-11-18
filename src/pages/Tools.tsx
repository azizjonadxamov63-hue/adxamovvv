import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, BookOpen, Pen, Headphones, MessageCircle, Lightbulb, CheckCircle,
  Target, TrendingUp, RefreshCw, Award, Zap, BookMarked, ArrowRight, ArrowLeft,
  Check, X, Search, Flame, Timer, Shuffle, Copy, ListChecks, Brain, Sparkles,
  Repeat, Trophy, ChevronRight, Image as ImageIcon,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import StudyPlanner from "@/pages/StudyPlanner";
import { logActivity } from "@/lib/activityLog";
import { supabase } from "@/integrations/supabase/client";
import {
  vocabQuizData, bandData, quickQuizQuestions,
  quickQuizCategories, type QuickQuizQuestion,
} from "@/data/toolsData";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ───────── Shared UI bits ───────── */
const ProgressBar = ({ value }: { value: number }) => (
  <div className="h-2 rounded-full bg-muted overflow-hidden">
    <motion.div
      initial={false}
      animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      transition={{ duration: 0.4 }}
      className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60"
    />
  </div>
);

const StatChip = ({ icon: Icon, label, value, tone = "primary" }: any) => {
  const tones: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    muted: "bg-muted text-muted-foreground",
  };
  return (
    <div className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${tones[tone]}`}>
      <Icon className="w-3.5 h-3.5" /> {label}: {value}
    </div>
  );
};

/* ═════════════ Paraphrasing Practice (AI, any Task 2 topic) ═════════════ */
type ParaphraseResult = {
  overallVerdict: "excellent" | "good" | "needs_work";
  summary: string;
  scores: { meaning: number; grammar: number; vocabulary: number; structure: number };
  criteria: { name: string; verdict: "good" | "weak" | "poor"; feedback: string }[];
  corrections: { incorrect: string; corrected: string; explanation: string }[];
  betterVocabulary: { instead_of: string; use: string }[];
  modelParaphrase: string;
};

const verdictTone: Record<string, string> = {
  good: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  excellent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  weak: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  needs_work: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  poor: "bg-destructive/10 text-destructive border-destructive/20",
  not_relevant: "bg-destructive/10 text-destructive border-destructive/20",
};

const callWritingTool = async (body: Record<string, string>) => {
  const { data, error } = await supabase.functions.invoke("writing-tools", { body });
  if (error) {
    let msg = "AI request failed. Please try again.";
    try {
      const ctx: any = (error as any).context;
      const parsed = ctx && typeof ctx.json === "function" ? await ctx.json() : null;
      if (parsed?.error) msg = parsed.error;
    } catch { /* keep default */ }
    throw new Error(msg);
  }
  if ((data as any)?.error) throw new Error((data as any).error);
  return (data as any)?.result;
};

const ParaphrasingPractice = () => {
  const [topic, setTopic] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ParaphraseResult | null>(null);

  const words = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  const check = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await callWritingTool({ action: "paraphrase", topic, text: answer });
      setResult(res);
      logActivity("writing:paraphrase", "Paraphrasing Practice checked by AI");
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold">Enter your Task 2 topic</label>
        <textarea
          rows={3}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Some people believe that university education should be free for everyone. To what extent do you agree or disagree?"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold">Write your paraphrase</label>
          <span className="text-[11px] text-muted-foreground">{words} words</span>
        </div>
        <textarea
          rows={4}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Rewrite the topic in your own words — change the vocabulary and the sentence structure, keep the exact meaning..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
      </div>

      <button onClick={check} disabled={loading || !topic.trim() || !answer.trim()}
        className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40 inline-flex items-center gap-2">
        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
        {loading ? "Checking…" : "Check Paraphrase"}
      </button>

      {error && (
        <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-sm flex items-start gap-2">
          <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className={`p-5 rounded-2xl border ${verdictTone[result.overallVerdict] || verdictTone.weak}`}>
              <div className="text-[11px] font-bold uppercase tracking-wider mb-2">
                {result.overallVerdict.replace("_", " ")}
              </div>
              <p className="text-sm text-foreground">{result.summary}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {([["Meaning", result.scores.meaning], ["Grammar", result.scores.grammar], ["Vocabulary", result.scores.vocabulary], ["Structure", result.scores.structure]] as const).map(([label, val]) => (
                <div key={label} className="p-4 rounded-2xl border border-border bg-card text-center">
                  <div className="text-2xl font-heading font-bold text-primary">{val}<span className="text-sm text-muted-foreground">/10</span></div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {result.criteria.map((c, i) => (
                <div key={i} className={`p-4 rounded-xl border ${verdictTone[c.verdict] || verdictTone.weak}`}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1">{c.name} · {c.verdict}</div>
                  <p className="text-sm text-foreground">{c.feedback}</p>
                </div>
              ))}
            </div>

            {result.corrections.length > 0 && (
              <div className="p-5 rounded-2xl border border-border bg-card">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Corrections</div>
                <ul className="space-y-3">
                  {result.corrections.map((c, i) => (
                    <li key={i} className="text-sm">
                      <span className="line-through text-destructive">{c.incorrect}</span>{" → "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">{c.corrected}</span>
                      <p className="text-muted-foreground text-[13px] mt-0.5">{c.explanation}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.betterVocabulary.length > 0 && (
              <div className="p-5 rounded-2xl border border-border bg-card">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Better word choices</div>
                <div className="flex flex-wrap gap-2">
                  {result.betterVocabulary.map((v, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold">{v.instead_of} → {v.use}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
              <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">Band 8+ model paraphrase</div>
              <p className="text-sm leading-relaxed">{result.modelParaphrase}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


/* ═════════════ Vocabulary Builder ═════════════ */
type VocabMode = "type-uz" | "choose-en";
const ROUND_SIZE = 10;

const VocabularyBuilder = () => {
  const [mode, setMode] = useState<VocabMode>("type-uz");
  const [round, setRound] = useState(() => shuffle(vocabQuizData).slice(0, ROUND_SIZE));
  const [idx, setIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<null | boolean>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [missed, setMissed] = useState<typeof vocabQuizData>([]);

  const item = round[idx];
  const done = idx >= round.length;

  const options = useMemo(() => {
    if (!item) return [] as string[];
    const distractors = shuffle(vocabQuizData.filter(v => v.english !== item.english)).slice(0, 3).map(v => v.english);
    return shuffle([item.english, ...distractors]);
  }, [item, mode]);

  const register = (correct: boolean) => {
    setResult(correct);
    if (correct) {
      setScore(s => s + 1);
      setStreak(s => { const n = s + 1; setBest(b => Math.max(b, n)); return n; });
    } else {
      setStreak(0);
      setMissed(m => [...m, item]);
    }
  };

  const check = () => {
    if (result !== null || !item) return;
    register(userInput.trim().toLowerCase() === item.uzbek.toLowerCase());
  };

  const pick = (opt: string) => {
    if (result !== null || !item) return;
    setPicked(opt);
    register(opt === item.english);
  };

  const next = () => {
    setIdx(i => i + 1);
    setUserInput("");
    setPicked(null);
    setResult(null);
    setShowHint(false);
  };

  const startRound = (source = vocabQuizData) => {
    setRound(shuffle(source).slice(0, Math.min(ROUND_SIZE, source.length)));
    setIdx(0); setUserInput(""); setPicked(null); setResult(null);
    setShowHint(false); setScore(0); setStreak(0); setMissed([]);
  };

  useEffect(() => {
    if (done && round.length > 0) {
      logActivity("tools:vocabulary", "Vocabulary Builder round", score, round.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (done) {
    const pct = Math.round((score / round.length) * 100);
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="p-8 rounded-3xl bg-card border border-border shadow-sm text-center">
          <Trophy className="w-10 h-10 mx-auto mb-3 text-primary" />
          <div className="text-5xl font-heading font-black text-primary">{score}/{round.length}</div>
          <p className="text-sm text-muted-foreground mt-2">{pct}% correct · best streak {best}</p>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <button onClick={() => startRound()} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> New round
            </button>
            {missed.length > 0 && (
              <button onClick={() => startRound(missed)} className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold inline-flex items-center gap-2 hover:bg-muted">
                <Repeat className="w-4 h-4" /> Practise {missed.length} missed
              </button>
            )}
          </div>
        </div>

        {missed.length > 0 && (
          <div className="p-5 rounded-2xl border border-border bg-card">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Words to review</div>
            <div className="space-y-2">
              {missed.map(m => (
                <div key={m.english} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-muted/60">
                  <span className="text-sm font-semibold">{m.english}</span>
                  <span className="text-sm text-muted-foreground">{m.uzbek}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Mode switch + stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-border bg-card p-1">
          {([["type-uz", "EN → UZ (type)"], ["choose-en", "UZ → EN (choose)"]] as [VocabMode, string][]).map(([m, label]) => (
            <button key={m} onClick={() => { setMode(m); startRound(); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${mode === m ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <StatChip icon={CheckCircle} label="Score" value={`${score}/${idx}`} tone="emerald" />
          <StatChip icon={Flame} label="Streak" value={streak} tone="amber" />
        </div>
      </div>

      <ProgressBar value={(idx / round.length) * 100} />

      {/* Prompt */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm text-center">
        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
          {mode === "type-uz" ? "Translate into Uzbek" : "Choose the English word"}
        </div>
        <div className="text-3xl font-heading font-black text-primary mb-2">
          {mode === "type-uz" ? item.english : item.uzbek}
        </div>
        {showHint && <p className="text-sm text-muted-foreground italic">Hint: {item.hint}</p>}
      </div>

      {/* Answer area */}
      {mode === "type-uz" ? (
        <input
          type="text"
          value={userInput}
          autoFocus
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { result === null ? check() : next(); } }}
          placeholder="O'zbek tilida yozing..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options.map(opt => {
            let style = "bg-muted hover:bg-muted/80 text-foreground border border-transparent";
            if (result !== null) {
              if (opt === item.english) style = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30";
              else if (opt === picked) style = "bg-destructive/10 text-destructive border border-destructive/30";
            }
            return (
              <button key={opt} onClick={() => pick(opt)}
                className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${style}`}>
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap gap-2 justify-center">
        {mode === "type-uz" && result === null && (
          <button onClick={check} disabled={!userInput.trim()}
            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-40">
            Check
          </button>
        )}
        <button onClick={() => setShowHint(true)} className="px-5 py-2.5 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 inline-flex items-center gap-2">
          <Lightbulb className="w-4 h-4" /> Hint
        </button>
        <button onClick={next} className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted inline-flex items-center gap-2">
          {result === null ? "Skip" : "Next"} <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {result !== null && (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border text-center ${result ? "bg-emerald-500/5 border-emerald-500/20" : "bg-destructive/5 border-destructive/20"}`}>
          {result ? (
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Correct!
            </p>
          ) : (
            <div>
              <p className="text-sm font-semibold text-destructive inline-flex items-center gap-2 mb-1"><X className="w-4 h-4" /> Incorrect</p>
              <p className="text-sm text-muted-foreground">
                {item.english} — <span className="font-bold text-foreground">{item.uzbek}</span>
              </p>
            </div>
          )}
        </motion.div>
      )}

      <div className="text-xs text-muted-foreground text-center">{idx + 1} / {round.length}</div>
    </div>
  );
};

/* ═════════════ Band Score Helper ═════════════ */
const BandScoreHelper = () => {
  const [selectedBand, setSelectedBand] = useState(7);
  const [targetBand, setTargetBand] = useState(8);
  const [openSection, setOpenSection] = useState<string>("tips");
  const current = bandData[selectedBand];

  const sections = [
    { key: "tips", label: "Improvement Tips", icon: TrendingUp },
    { key: "examples", label: "Before → After", icon: Lightbulb },
    { key: "mistakes", label: "Mistakes & Fixes", icon: Target },
    { key: "strategies", label: "Strategies", icon: Zap },
  ];

  const roadmap = useMemo(() => {
    const from = Math.min(selectedBand, targetBand);
    const to = Math.max(selectedBand, targetBand);
    const steps: number[] = [];
    for (let b = from; b <= to; b++) steps.push(b);
    return steps;
  }, [selectedBand, targetBand]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {([["Current band", selectedBand, setSelectedBand], ["Target band", targetBand, setTargetBand]] as const).map(([label, value, setter]) => (
          <div key={label} className="p-4 rounded-2xl border border-border bg-card">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">{label}</div>
            <div className="flex gap-2">
              {[5, 6, 7, 8, 9].map(b => (
                <button key={b} onClick={() => { (setter as any)(b); if (label === "Current band") setOpenSection("tips"); }}
                  className={`flex-1 h-11 rounded-xl text-sm font-bold transition-all ${value === b ? "bg-primary text-primary-foreground shadow-lg scale-105" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Roadmap */}
      <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Your band roadmap</div>
        <div className="flex items-center gap-2 flex-wrap">
          {roadmap.map((b, i) => (
            <div key={b} className="flex items-center gap-2">
              <button onClick={() => setSelectedBand(b)}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${b === selectedBand ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:border-primary/40"}`}>
                Band {b} · {bandData[b].label}
              </button>
              {i < roadmap.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          {targetBand > selectedBand
            ? `You need ${(targetBand - selectedBand).toFixed(0)} band level${targetBand - selectedBand > 1 ? "s" : ""} of improvement. Work through each level below in order.`
            : "Select a higher target band to see your improvement path."}
        </p>
      </div>

      {/* Band overview */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm text-center">
        <div className="text-4xl font-heading font-black text-primary mb-2">Band {selectedBand}</div>
        <div className="text-base font-bold mb-1">{current.label} User</div>
        <p className="text-sm text-muted-foreground leading-relaxed">{current.desc}</p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {sections.map(s => (
          <button key={s.key} onClick={() => setOpenSection(s.key)}
            className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${openSection === s.key ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
            <s.icon className="w-3.5 h-3.5" /> {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {openSection === "tips" && (
          <motion.div key="tips" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-2xl bg-muted/50 border border-border space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
              {selectedBand < 9 ? `How to move from Band ${selectedBand} → ${selectedBand + 1}` : "Maintaining Band 9 excellence"}
            </div>
            {current.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-background/60 border border-border/30">
                <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">{i + 1}</span>
                <p className="text-sm leading-relaxed">{tip}</p>
              </div>
            ))}
          </motion.div>
        )}

        {openSection === "examples" && (
          <motion.div key="examples" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
            {current.examples.map((ex, i) => (
              <div key={i} className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/15">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-destructive mb-1.5 flex items-center gap-1"><X className="w-3 h-3" /> Before (Band {selectedBand})</div>
                  <p className="text-sm italic text-muted-foreground">"{ex.before}"</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/15">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1.5 flex items-center gap-1"><Check className="w-3 h-3" /> After (Band {selectedBand < 9 ? selectedBand + 1 : 9}+)</div>
                  <p className="text-sm font-medium">"{ex.after}"</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/15">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1 flex items-center gap-1"><Lightbulb className="w-3 h-3" /> Why it's better</div>
                  <p className="text-sm text-muted-foreground">{ex.why}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {openSection === "mistakes" && (
          <motion.div key="mistakes" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3">
            {current.mistakes.map((m, i) => (
              <div key={i} className="p-4 rounded-2xl bg-card border border-border shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-destructive mb-1">Common mistake</div>
                    <p className="text-sm">{m.mistake}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pl-10">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">How to fix</div>
                    <p className="text-sm text-muted-foreground">{m.fix}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {openSection === "strategies" && (
          <motion.div key="strategies" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-2xl bg-muted/50 border border-border space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Practical action plan</div>
            {current.strategies.map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-background/60 border border-border/30">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${i === current.strategies.length - 1 ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-primary/10 text-primary"}`}>
                  {i === current.strategies.length - 1 ? "★" : i + 1}
                </div>
                <p className="text-sm leading-relaxed">{s}</p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ═════════════ Quick Practice ═════════════ */
type QuizLength = 10 | 20 | 0; // 0 = all
const QuickPractice = () => {
  const [category, setCategory] = useState<(typeof quickQuizCategories)[number]>("all");
  const [length, setLength] = useState<QuizLength>(10);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<QuickQuizQuestion[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState<{ q: QuickQuizQuestion; picked: number }[]>([]);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!started || finished) return;
    const t = window.setInterval(() => setElapsed(e => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [started, finished]);

  useEffect(() => {
    if (finished && questions.length) {
      logActivity("tools:quiz", "Quick Practice quiz", score, questions.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const pool = useMemo(
    () => quickQuizQuestions.filter(q => category === "all" || q.category === category),
    [category]
  );

  const start = (custom?: QuickQuizQuestion[]) => {
    const base = custom ?? shuffle(pool);
    const list = custom ? base : (length === 0 ? base : base.slice(0, length));
    setQuestions(list);
    setCurrentQ(0); setSelected(null); setScore(0); setWrong([]); setFinished(false); setElapsed(0);
    setStarted(true);
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const q = questions[currentQ];
    if (optIdx === q.answer) setScore(s => s + 1);
    else setWrong(w => [...w, { q, picked: optIdx }]);
  };

  const nextQ = () => {
    if (currentQ + 1 >= questions.length) setFinished(true);
    else { setCurrentQ(c => c + 1); setSelected(null); }
  };

  const mmss = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;

  /* Setup screen */
  if (!started) {
    return (
      <div className="max-w-xl mx-auto space-y-5">
        <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Topic</div>
            <div className="flex flex-wrap gap-2">
              {quickQuizCategories.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${category === c ? "bg-primary text-primary-foreground shadow" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Questions</div>
            <div className="flex flex-wrap gap-2">
              {([10, 20, 0] as QuizLength[]).map(l => (
                <button key={l} onClick={() => setLength(l)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${length === l ? "bg-primary text-primary-foreground shadow" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                  {l === 0 ? `All (${pool.length})` : l}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {pool.length} questions available in this topic. Every answer comes with an explanation, and you can retry only the ones you got wrong.
          </p>
          <button onClick={() => start()} className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold inline-flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" /> Start practice
          </button>
        </div>
      </div>
    );
  }

  /* Results screen */
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="p-8 rounded-3xl bg-card border border-border shadow-sm text-center">
          <Trophy className="w-10 h-10 mx-auto mb-3 text-primary" />
          <div className="text-5xl font-heading font-black text-primary">{score}/{questions.length}</div>
          <p className="text-sm text-muted-foreground mt-2">{pct}% correct · {mmss} spent</p>
          <div className="mt-5"><ProgressBar value={pct} /></div>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <button onClick={() => start()} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> New quiz
            </button>
            {wrong.length > 0 && (
              <button onClick={() => start(wrong.map(w => w.q))} className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold inline-flex items-center gap-2 hover:bg-muted">
                <Repeat className="w-4 h-4" /> Retry {wrong.length} missed
              </button>
            )}
            <button onClick={() => setStarted(false)} className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-muted">
              Change topic
            </button>
          </div>
        </div>

        {wrong.length > 0 && (
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Mistake review</div>
            {wrong.map((w, i) => (
              <div key={i} className="p-4 rounded-2xl border border-border bg-card space-y-2">
                <p className="text-sm font-semibold">{w.q.q}</p>
                <p className="text-xs text-destructive">Your answer: {w.q.options[w.picked]}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">Correct: {w.q.options[w.q.answer]}</p>
                {w.q.explanation && <p className="text-xs text-muted-foreground">{w.q.explanation}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* Question screen */
  const q = questions[currentQ];
  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2">
        <StatChip icon={ListChecks} label="Question" value={`${currentQ + 1}/${questions.length}`} tone="muted" />
        <div className="flex gap-2">
          <StatChip icon={CheckCircle} label="Score" value={score} tone="emerald" />
          <StatChip icon={Timer} label="Time" value={mmss} tone="primary" />
        </div>
      </div>
      <ProgressBar value={(currentQ / questions.length) * 100} />

      <div className="p-5 rounded-2xl border border-border bg-card">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">{q.category}</span>
        <p className="text-base font-semibold mt-3">{q.q}</p>
      </div>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let style = "bg-muted hover:bg-muted/80 text-foreground border border-transparent";
          if (selected !== null) {
            if (i === q.answer) style = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30";
            else if (i === selected) style = "bg-destructive/10 text-destructive border border-destructive/30";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${style}`}>
              {opt}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            {q.explanation && (
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">{q.explanation}</p>
              </div>
            )}
            <button onClick={nextQ} className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
              {currentQ + 1 >= questions.length ? "See results" : "Next question"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ═════════════ Task 2 Idea Generator (AI, any topic) ═════════════ */
type OwnIdeasResult = {
  questionType: string;
  summary: string;
  ideas: { idea: string; rating: "good" | "weak" | "not_relevant"; why: string; improved: string }[];
  organisation: { step: string; content: string }[];
  advice: string[];
};

type GeneratedIdeasResult = {
  questionType: string;
  structureNote: string;
  ideas: { label: string; mainIdea: string; explanation: string; example: string; result: string }[];
  vocabulary: string[];
  outline: string[];
};

const TopicField = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold">Enter your Task 2 topic</label>
    <textarea
      rows={3}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Paste the exact IELTS Writing Task 2 question here..."
      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
    />
  </div>
);

const OwnIdeasTab = () => {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OwnIdeasResult | null>(null);

  const run = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await callWritingTool({ action: "check-ideas", topic, text: notes });
      setResult(res);
      logActivity("writing:ideas", "Task 2 ideas checked by AI");
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <TopicField value={topic} onChange={setTopic} />

      <div className="space-y-2">
        <label className="text-sm font-bold">Write your own ideas</label>
        <textarea
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Idea 1: …&#10;Idea 2: …&#10;Idea 3: …"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
      </div>

      <button onClick={run} disabled={loading || !topic.trim() || !notes.trim()}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40">
        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
        {loading ? "Checking…" : "Check My Ideas"}
      </button>

      {error && (
        <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-sm flex items-start gap-2">
          <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="p-5 rounded-2xl border border-border bg-card">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">{result.questionType}</span>
              <p className="text-sm mt-3">{result.summary}</p>
            </div>

            <div className="space-y-3">
              {result.ideas.map((it, i) => (
                <div key={i} className={`p-4 rounded-xl border ${verdictTone[it.rating] || verdictTone.weak}`}>
                  <div className="text-[11px] font-bold uppercase tracking-wider mb-1">{it.rating.replace("_", " ")}</div>
                  <p className="text-sm font-semibold text-foreground">{it.idea}</p>
                  <p className="text-sm text-foreground/80 mt-1">{it.why}</p>
                  <p className="text-[13px] mt-2 text-foreground"><span className="font-semibold">Improved: </span>{it.improved}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">How to organise your ideas</div>
              <ol className="space-y-2">
                {result.organisation.map((o, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 mt-1 text-primary shrink-0" />
                    <span><span className="font-semibold">{o.step}:</span> {o.content}</span>
                  </li>
                ))}
              </ol>
            </div>

            {result.advice.length > 0 && (
              <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">Advice</div>
                <ul className="space-y-2">
                  {result.advice.map((a, i) => (
                    <li key={i} className="text-sm flex items-start gap-2"><Lightbulb className="w-3.5 h-3.5 mt-1 text-amber-500 shrink-0" />{a}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AiIdeasTab = () => {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedIdeasResult | null>(null);

  const run = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await callWritingTool({ action: "generate-ideas", topic });
      setResult(res);
      logActivity("writing:ideas", "AI generated Task 2 ideas");
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <TopicField value={topic} onChange={setTopic} />

      <button onClick={run} disabled={loading || !topic.trim()}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40">
        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        {loading ? "Generating…" : "Generate Ideas"}
      </button>

      {error && (
        <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-sm flex items-start gap-2">
          <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="p-5 rounded-2xl border border-border bg-card">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">{result.questionType}</span>
              <p className="text-sm mt-3">{result.structureNote}</p>
            </div>

            {result.ideas.map((it, i) => (
              <div key={i} className="p-5 rounded-2xl border border-border bg-card space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary">{it.label}</div>
                <p className="text-sm"><span className="font-semibold">Main idea → </span>{it.mainIdea}</p>
                <p className="text-sm"><span className="font-semibold">Explanation → </span>{it.explanation}</p>
                <p className="text-sm"><span className="font-semibold">Example → </span>{it.example}</p>
                <p className="text-sm"><span className="font-semibold">Result → </span>{it.result}</p>
              </div>
            ))}

            {result.vocabulary.length > 0 && (
              <div className="p-5 rounded-2xl border border-border bg-card">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Topic vocabulary</div>
                <div className="flex flex-wrap gap-2">
                  {result.vocabulary.map((v, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold">{v}</span>
                  ))}
                </div>
              </div>
            )}

            {result.outline.length > 0 && (
              <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">Essay outline</div>
                <ol className="space-y-2">
                  {result.outline.map((o, i) => (
                    <li key={i} className="text-sm flex items-start gap-2"><Check className="w-3.5 h-3.5 mt-1 text-emerald-500 shrink-0" />{o}</li>
                  ))}
                </ol>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IdeaGenerator = () => {
  const [tab, setTab] = useState<"own" | "ai">("own");

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap gap-2">
        {([["own", "Own Idea", Brain], ["ai", "AI Generated Ideas", Sparkles]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border transition-colors ${
              tab === id ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-muted"
            }`}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {tab === "own" ? <OwnIdeasTab /> : <AiIdeasTab />}
    </div>
  );
};

/* ═════════════ Task 1 Analyzer (AI image analysis) ═════════════ */
type Task1Result = {
  taskType: string;
  taskTypeConfidence: "high" | "medium" | "low";
  questionText: string;
  whatItShows: string;
  mainFeatures: string[];
  keyData: { label: string; value: string; note: string }[];
  comparisons: string[];
  similarities: string[];
  trends: string[];
  significantFeatures: { feature: string; whyImportant: string; attention: "high" | "medium" | "low" }[];
  overview: { include: string[]; exclude: string[]; modelOverview: string };
  paragraphPlan: { paragraph: string; content: string }[];
  vocabulary: { word: string; use: string }[];
  usefulPhrases: string[];
  grammar: { structure: string; example: string }[];
  bandBoosters: string[];
  mistakesToAvoid: string[];
};

const Panel = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
  <div className="p-5 rounded-2xl border border-border bg-card">
    <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3 inline-flex items-center gap-2">
      <Icon className="w-3.5 h-3.5" /> {title}
    </div>
    {children}
  </div>
);

const Bullets = ({ items, tone = "default" }: { items: string[]; tone?: "default" | "good" | "bad" }) => (
  <ul className="space-y-2">
    {items.map((t, i) => (
      <li key={i} className="text-sm flex items-start gap-2">
        {tone === "good" ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
          : tone === "bad" ? <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
          : <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />}
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

const readAsCompressedDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const src = String(reader.result);
      const img = new Image();
      img.onerror = () => resolve(src);
      img.onload = () => {
        const max = 1500;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        if (scale === 1 && src.length < 1_500_000) return resolve(src);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(src);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });

const attentionTone: Record<string, string> = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  low: "bg-muted text-muted-foreground border-border",
};

const Task1Analyzer = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Task1Result | null>(null);

  const pick = async (file?: File | null) => {
    if (!file) return;
    setError(null); setResult(null);
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG or a screenshot).");
      return;
    }
    try {
      setPreview(await readAsCompressedDataUrl(file));
    } catch (e: any) {
      setError(e.message || "Could not read that file.");
    }
  };

  const analyse = async () => {
    if (!preview) return;
    setLoading(true); setError(null); setResult(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke("analyze-task1", {
        body: { image: preview },
      });
      if (fnError) {
        let msg = "AI request failed. Please try again.";
        try {
          const ctx: any = (fnError as any).context;
          const parsed = ctx && typeof ctx.json === "function" ? await ctx.json() : null;
          if (parsed?.error) msg = parsed.error;
        } catch { /* keep default */ }
        throw new Error(msg);
      }
      if ((data as any)?.error) throw new Error((data as any).error);
      setResult((data as any).result as Task1Result);
      logActivity("writing:task1-analysis", "Task 1 question analysed by AI");
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-3">
        <label className="text-sm font-bold">Upload the Task 1 question</label>
        <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-border hover:border-primary/40 bg-card p-6 text-center transition-colors">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => pick(e.target.files?.[0])}
          />
          {preview ? (
            <img src={preview} alt="Uploaded IELTS Writing Task 1 question" className="mx-auto max-h-72 rounded-xl border border-border" />
          ) : (
            <div className="space-y-2">
              <ImageIcon className="w-8 h-8 text-primary mx-auto" />
              <p className="text-sm font-semibold">Tap to upload a photo or screenshot</p>
              <p className="text-xs text-muted-foreground">Bar chart, line graph, table, pie chart, map or process — JPG or PNG</p>
            </div>
          )}
        </label>
        {preview && (
          <p className="text-xs text-muted-foreground text-center">Tap the image again to choose a different one.</p>
        )}
      </div>

      <button onClick={analyse} disabled={loading || !preview}
        className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40 inline-flex items-center gap-2">
        {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        {loading ? "Analysing…" : "Analyse Task 1"}
      </button>

      {error && (
        <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-sm flex items-start gap-2">
          <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" /> {error}
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">{result.taskType}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  confidence: {result.taskTypeConfidence}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{result.whatItShows}</p>
              {result.questionText && (
                <p className="mt-3 text-[13px] italic text-muted-foreground border-l-2 border-primary/30 pl-3">{result.questionText}</p>
              )}
            </div>

            {result.mainFeatures?.length > 0 && (
              <Panel title="Main features you must mention" icon={ListChecks}>
                <Bullets items={result.mainFeatures} />
              </Panel>
            )}

            {result.keyData?.length > 0 && (
              <Panel title="Important numbers & data" icon={TrendingUp}>
                <div className="space-y-2">
                  {result.keyData.map((d, i) => (
                    <div key={i} className="p-3 rounded-xl bg-muted/60 flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-bold">{d.label}</span>
                      <span className="text-sm font-semibold text-primary">{d.value}</span>
                      {d.note && <span className="text-[13px] text-muted-foreground w-full">{d.note}</span>}
                    </div>
                  ))}
                </div>
              </Panel>
            )}

            {(result.trends?.length > 0 || result.comparisons?.length > 0 || result.similarities?.length > 0) && (
              <div className="grid gap-4 md:grid-cols-2">
                {result.trends?.length > 0 && (
                  <Panel title="Trends & changes" icon={TrendingUp}><Bullets items={result.trends} /></Panel>
                )}
                {result.comparisons?.length > 0 && (
                  <Panel title="Key comparisons & differences" icon={Shuffle}><Bullets items={result.comparisons} /></Panel>
                )}
                {result.similarities?.length > 0 && (
                  <Panel title="Similarities" icon={Repeat}><Bullets items={result.similarities} /></Panel>
                )}
              </div>
            )}

            {result.significantFeatures?.length > 0 && (
              <Panel title="What deserves the most attention" icon={Target}>
                <div className="space-y-2">
                  {result.significantFeatures.map((f, i) => (
                    <div key={i} className={`p-3 rounded-xl border ${attentionTone[f.attention] || attentionTone.low}`}>
                      <div className="text-xs font-bold uppercase tracking-wider mb-1">{f.attention} priority</div>
                      <p className="text-sm font-semibold text-foreground">{f.feature}</p>
                      <p className="text-[13px] text-muted-foreground mt-0.5">{f.whyImportant}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <Panel title="Overview — include" icon={Check}><Bullets items={result.overview?.include || []} tone="good" /></Panel>
              <Panel title="Overview — do NOT include" icon={X}><Bullets items={result.overview?.exclude || []} tone="bad" /></Panel>
            </div>

            {result.overview?.modelOverview && (
              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">Model overview sentence</div>
                <p className="text-sm leading-relaxed">{result.overview.modelOverview}</p>
              </div>
            )}

            {result.paragraphPlan?.length > 0 && (
              <Panel title="Suggested paragraph plan" icon={Pen}>
                <ol className="space-y-3">
                  {result.paragraphPlan.map((p, i) => (
                    <li key={i} className="text-sm">
                      <span className="font-bold text-primary">{i + 1}. {p.paragraph}</span>
                      <p className="text-muted-foreground text-[13px] mt-0.5">{p.content}</p>
                    </li>
                  ))}
                </ol>
              </Panel>
            )}

            {result.vocabulary?.length > 0 && (
              <Panel title="Key vocabulary for this task" icon={BookMarked}>
                <div className="space-y-2">
                  {result.vocabulary.map((v, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-semibold">{v.word}</span>
                      <span className="text-muted-foreground text-[13px]"> — {v.use}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            )}

            {result.usefulPhrases?.length > 0 && (
              <Panel title="Useful phrases" icon={MessageCircle}>
                <div className="flex flex-wrap gap-2">
                  {result.usefulPhrases.map((p, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold">{p}</span>
                  ))}
                </div>
              </Panel>
            )}

            {result.grammar?.length > 0 && (
              <Panel title="Grammar & structures for describing the data" icon={Brain}>
                <div className="space-y-3">
                  {result.grammar.map((g, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-semibold">{g.structure}</span>
                      <p className="text-muted-foreground text-[13px] italic mt-0.5">{g.example}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            )}

            {result.bandBoosters?.length > 0 && (
              <Panel title="Small details that raise your band" icon={Award}>
                <Bullets items={result.bandBoosters} tone="good" />
              </Panel>
            )}

            {result.mistakesToAvoid?.length > 0 && (
              <Panel title="Mistakes to avoid" icon={X}>
                <Bullets items={result.mistakesToAvoid} tone="bad" />
              </Panel>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};




/* ───── Tool pages config ───── */
const toolPages = [
  { id: "planner", label: "Study Planner", icon: Calendar, desc: "Generate a personalized daily study plan", tag: "Planning", component: StudyPlanner, full: true },
  { id: "paraphrase", label: "Paraphrasing Practice", icon: RefreshCw, desc: "Rewrite sentences with a live originality meter and Band 8 models", tag: "Writing", component: ParaphrasingPractice },
  { id: "vocab-builder", label: "Vocabulary Builder", icon: BookMarked, desc: "Two quiz modes, streaks and a review list of missed words", tag: "Vocabulary", component: VocabularyBuilder },
  { id: "band-helper", label: "Band Score Helper", icon: Award, desc: "Current → target band roadmap with tips, fixes and strategies", tag: "Guidance", component: BandScoreHelper },
  { id: "quick-quiz", label: "Quick Practice", icon: Zap, desc: "Timed grammar, vocabulary and collocation quizzes with explanations", tag: "Grammar", component: QuickPractice },
  { id: "idea-generator", label: "Task 2 Idea Generator", icon: Brain, desc: "Brainstorm essay arguments, topic vocabulary and real examples", tag: "Writing", component: IdeaGenerator },
  { id: "task1-analyzer", label: "Task 1 Analyzer", icon: ImageIcon, desc: "Upload any Task 1 question image — AI identifies the type and plans your answer", tag: "Writing", component: Task1Analyzer },

];

/* ───── Main Tools Page ───── */
const toolCategories = ["All", ...Array.from(new Set(toolPages.map(t => t.tag)))];
const aiTools = new Set(["paraphrase", "idea-generator", "task1-analyzer"]);

const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const currentTool = toolPages.find(t => t.id === activeTool);
  const open = (id: string) => { setActiveTool(id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const filtered = toolPages.filter(t =>
    (category === "All" || t.tag === category) &&
    `${t.label} ${t.desc} ${t.tag}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (currentTool) {
    const Component = currentTool.component;
    return (
      <div className="min-h-screen pt-16 bg-background">
        <div className="border-b border-border bg-card/60">
          <div className="container mx-auto px-5 py-6">
            <button onClick={() => setActiveTool(null)}
              className="text-sm text-muted-foreground hover:text-primary font-medium inline-flex items-center gap-1.5 mb-4">
              <ArrowLeft className="w-4 h-4" /> All tools
            </button>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                <currentTool.icon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary">{currentTool.tag}{aiTools.has(currentTool.id) && " · AI powered"}</p>
                <h1 className="font-heading font-bold text-2xl md:text-3xl">{currentTool.label}</h1>
                <p className="text-sm text-muted-foreground">{currentTool.desc}</p>
              </div>
            </div>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {toolPages.map(t => (
                <button key={t.id} onClick={() => open(t.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${t.id === currentTool.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:text-foreground"}`}>
                  <t.icon className="w-3.5 h-3.5" />{t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <section className="container mx-auto px-5 py-8">
          <Component />
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-5 py-10 md:py-14 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />IELTS Tools</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight">Smart tools for<br />smart students</h1>
            <p className="mt-4 max-w-md text-muted-foreground">Plan your study, check your writing with AI and practise the skills that move your band score.</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[[toolPages.length, "Tools"], [aiTools.size, "AI powered"], ["Free", "For everyone"]].map(([v, l]) => (
              <div key={l as string} className="rounded-xl border border-border bg-card p-4">
                <p className="text-2xl font-bold">{v}</p><p className="text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="container mx-auto px-5 py-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {toolCategories.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${category === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{c}</button>
            ))}
          </div>
          <div className="relative md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tools…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tool, i) => (
            <motion.button type="button" key={tool.id} {...stagger} transition={{ delay: i * 0.04 }}
              onClick={() => open(tool.id)}
              className={`group relative text-left p-6 rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg flex flex-col ${tool.full ? "sm:col-span-2 lg:col-span-2 border-primary/40" : "border-border"}`}>
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground text-primary flex items-center justify-center transition-colors">
                  <tool.icon className="w-6 h-6" />
                </div>
                <div className="flex gap-1.5">
                  {aiTools.has(tool.id) && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-primary/10 text-primary">AI</span>}
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-muted text-muted-foreground">{tool.tag}</span>
                </div>
              </div>
              <span className="absolute right-6 bottom-6 font-heading text-4xl font-bold text-muted/80 select-none">{String(toolPages.indexOf(tool) + 1).padStart(2, "0")}</span>
              <h3 className="font-heading font-bold text-lg mb-1">{tool.label}</h3>
              <p className="text-sm text-muted-foreground mb-5 flex-1 max-w-md pr-12">{tool.desc}</p>
              <span className="text-sm text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Open tool <ArrowRight className="w-4 h-4" />
              </span>
            </motion.button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-12">No tools match your search.</p>
        )}
      </section>
    </div>
  );
};

export default Tools;
