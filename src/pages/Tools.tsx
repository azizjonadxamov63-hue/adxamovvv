import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, BookOpen, Pen, Headphones, MessageCircle, Lightbulb, CheckCircle,
  Target, TrendingUp, RefreshCw, Award, Zap, BookMarked, ArrowRight, ArrowLeft,
  Check, X, Search, Flame, Timer, Shuffle, Copy, ListChecks, Brain, Sparkles,
  Repeat, Trophy, ChevronRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import StudyPlanner from "@/pages/StudyPlanner";
import { logActivity } from "@/lib/activityLog";
import {
  paraphraseTasks, vocabQuizData, bandData, quickQuizQuestions,
  quickQuizCategories, ideaTopics, type QuickQuizQuestion,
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

/* ═════════════ Paraphrasing Practice ═════════════ */
const ParaphrasingPractice = () => {
  const [order, setOrder] = useState<number[]>(() => paraphraseTasks.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState<null | { good: boolean; message: string; overlap: number }>(null);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [good, setGood] = useState(0);
  const [copied, setCopied] = useState<number | null>(null);

  const currentIdx = order[pos];
  const task = paraphraseTasks[currentIdx];
  const words = userInput.trim() ? userInput.trim().split(/\s+/).length : 0;

  const overlapRatio = useMemo(() => {
    const original = task.original.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const input = userInput.toLowerCase().split(/\s+/);
    if (!original.length || !input.length) return 0;
    const overlap = input.filter(w => original.includes(w.replace(/[^a-z]/g, ""))).length;
    return Math.min(1, overlap / original.length);
  }, [userInput, task]);

  const check = () => {
    const input = userInput.trim();
    if (input.length < 10) {
      setFeedback({ good: false, message: "Your paraphrase is too short. Write a complete sentence.", overlap: overlapRatio });
      return;
    }
    setAttempts(a => a + 1);
    if (overlapRatio > 0.6) {
      setFeedback({ good: false, message: "Too similar to the original. Change more words and restructure the sentence.", overlap: overlapRatio });
    } else if (words < 5) {
      setFeedback({ good: false, message: "Your paraphrase seems incomplete — keep the full meaning of the original.", overlap: overlapRatio });
    } else {
      setGood(g => g + 1);
      setFeedback({ good: true, message: "Strong paraphrase! Different wording, same meaning.", overlap: overlapRatio });
    }
  };

  const goTo = (nextPos: number) => {
    setPos((nextPos + order.length) % order.length);
    setUserInput("");
    setFeedback(null);
    setShowSuggestion(false);
  };

  const reshuffle = () => {
    setOrder(shuffle(paraphraseTasks.map((_, i) => i)));
    setPos(0);
    setUserInput("");
    setFeedback(null);
    setShowSuggestion(false);
  };

  const copy = (text: string, i: number) => {
    navigator.clipboard?.writeText(text);
    setCopied(i);
    window.setTimeout(() => setCopied(null), 1500);
  };

  const originalityPct = Math.round((1 - overlapRatio) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex flex-wrap gap-2">
          <StatChip icon={ListChecks} label="Sentence" value={`${pos + 1}/${order.length}`} tone="muted" />
          <StatChip icon={CheckCircle} label="Good" value={`${good}/${attempts}`} tone="emerald" />
        </div>
        <button onClick={reshuffle}
          className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted transition-colors">
          <Shuffle className="w-3.5 h-3.5" /> Shuffle
        </button>
      </div>

      <ProgressBar value={((pos + 1) / order.length) * 100} />

      {/* Original */}
      <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Original sentence</div>
        <p className="text-base font-medium leading-relaxed">{task.original}</p>
      </div>

      {/* Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold">Your paraphrase</label>
          <span className="text-[11px] text-muted-foreground">{words} words · Ctrl + Enter to check</span>
        </div>
        <textarea
          rows={3}
          value={userInput}
          onChange={(e) => { setUserInput(e.target.value); setFeedback(null); }}
          onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && userInput.trim()) check(); }}
          placeholder="Rewrite the sentence using synonyms and a different structure..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
        {/* Live originality meter */}
        {userInput.trim().length > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-muted-foreground">
              <span>Originality</span>
              <span className={originalityPct >= 60 ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-amber-600 dark:text-amber-400 font-semibold"}>
                {originalityPct}%
              </span>
            </div>
            <ProgressBar value={originalityPct} />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <button onClick={check} disabled={!userInput.trim()}
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40 inline-flex items-center gap-2">
          <Check className="w-4 h-4" /> Check
        </button>
        <button onClick={() => setShowSuggestion(v => !v)}
          className="px-5 py-2.5 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 transition-colors inline-flex items-center gap-2">
          <Lightbulb className="w-4 h-4" /> {showSuggestion ? "Hide" : "Show"} model answers
        </button>
        <div className="ml-auto flex gap-2">
          <button onClick={() => goTo(pos - 1)}
            className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Prev
          </button>
          <button onClick={() => goTo(pos + 1)}
            className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5">
            Next <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div key="fb" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`p-4 rounded-xl border ${feedback.good ? "bg-emerald-500/5 border-emerald-500/20" : "bg-destructive/5 border-destructive/20"}`}>
            <div className="flex items-start gap-2">
              {feedback.good
                ? <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                : <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />}
              <p className="text-sm">{feedback.message}</p>
            </div>
          </motion.div>
        )}

        {showSuggestion && (
          <motion.div key="sug" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
            <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Band 8 model paraphrases</div>
            <ul className="space-y-2">
              {task.acceptable.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm p-2.5 rounded-xl bg-background/70 border border-border/40">
                  <CheckCircle className="w-3.5 h-3.5 text-primary mt-1 shrink-0" />
                  <span className="flex-1">{s.charAt(0).toUpperCase() + s.slice(1)}.</span>
                  <button onClick={() => copy(s.charAt(0).toUpperCase() + s.slice(1) + ".", i)}
                    className="text-[11px] font-semibold text-primary inline-flex items-center gap-1 hover:underline shrink-0">
                    <Copy className="w-3 h-3" /> {copied === i ? "Copied" : "Copy"}
                  </button>
                </li>
              ))}
            </ul>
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

/* ═════════════ Task 2 Idea Generator ═════════════ */
const IdeaGenerator = () => {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [notes, setNotes] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setSeconds(s => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  const topic = ideaTopics[idx];
  const mmss = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  const nextTopic = (step: number) => {
    setIdx(i => (i + step + ideaTopics.length) % ideaTopics.length);
    setRevealed(false); setNotes(""); setSeconds(0); setRunning(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatChip icon={BookOpen} label="Topic" value={`${idx + 1}/${ideaTopics.length}`} tone="muted" />
        <div className="flex gap-2">
          <StatChip icon={Timer} label="Brainstorm" value={mmss} tone="primary" />
          <button onClick={() => setRunning(r => !r)}
            className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs font-semibold hover:bg-muted transition-colors">
            {running ? "Pause" : "Start timer"}
          </button>
          <button onClick={() => nextTopic(1)}
            className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted transition-colors">
            <Shuffle className="w-3.5 h-3.5" /> New topic
          </button>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">{topic.category}</span>
        <h3 className="text-lg font-heading font-bold mt-3 leading-snug">{topic.question}</h3>
      </div>

      <div>
        <label className="text-sm font-bold mb-2 block">Plan your own ideas first (2 minutes)</label>
        <textarea
          rows={4}
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Body 1 idea + example…&#10;Body 2 idea + example…"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
      </div>

      <button onClick={() => setRevealed(v => !v)}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold inline-flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" /> {revealed ? "Hide ideas" : "Reveal ideas, vocabulary & examples"}
      </button>

      <AnimatePresence>
        {revealed && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">Supporting arguments</div>
                <ul className="space-y-2">
                  {topic.for.map((f, i) => (
                    <li key={i} className="text-sm flex items-start gap-2"><Check className="w-3.5 h-3.5 mt-1 text-emerald-500 shrink-0" />{f}</li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-2xl border border-destructive/20 bg-destructive/5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-destructive mb-3">Counter-arguments / solutions</div>
                <ul className="space-y-2">
                  {topic.against.map((f, i) => (
                    <li key={i} className="text-sm flex items-start gap-2"><ArrowRight className="w-3.5 h-3.5 mt-1 text-destructive shrink-0" />{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card">
              <div className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Topic vocabulary</div>
              <div className="flex flex-wrap gap-2">
                {topic.vocabulary.map(v => (
                  <span key={v} className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold">{v}</span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">Real examples you can cite</div>
              <ul className="space-y-2">
                {topic.examples.map((e, i) => (
                  <li key={i} className="text-sm flex items-start gap-2"><Lightbulb className="w-3.5 h-3.5 mt-1 text-amber-500 shrink-0" />{e}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between">
        <button onClick={() => nextTopic(-1)} className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted inline-flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>
        <button onClick={() => nextTopic(1)} className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted inline-flex items-center gap-1.5">
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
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
];

/* ───── Main Tools Page ───── */
const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const currentTool = toolPages.find(t => t.id === activeTool);

  const filtered = toolPages.filter(t =>
    `${t.label} ${t.desc} ${t.tag}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (currentTool) {
    const Component = currentTool.component;
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <button onClick={() => setActiveTool(null)}
              className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Tools
            </button>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <currentTool.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-2xl">{currentTool.label}</h1>
                <p className="text-sm text-muted-foreground">{currentTool.desc}</p>
              </div>
            </div>
            <Component />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="IELTS Tools"
            title="Smart Tools for Smart Students"
            subtitle="Interactive tools designed to accelerate your IELTS preparation and boost your confidence."
          />

          <div className="max-w-md mx-auto mb-8 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tools…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((tool, i) => (
              <motion.div key={tool.id} {...stagger} transition={{ delay: i * 0.05 }}
                onClick={() => setActiveTool(tool.id)}
                className="group p-6 rounded-2xl border border-border bg-card hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 group-hover:from-primary/25 group-hover:to-primary/10 flex items-center justify-center transition-colors">
                    <tool.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-muted text-muted-foreground">{tool.tag}</span>
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">{tool.label}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{tool.desc}</p>
                <span className="text-xs text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Tool <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-12">No tools match "{search}".</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Tools;
