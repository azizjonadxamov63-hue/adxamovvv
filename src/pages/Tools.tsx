import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator, Calendar, BookOpen, Timer, Brain, Pen, BarChart3,
  Headphones, MessageCircle, Lightbulb, CheckCircle, Target, TrendingUp,
  Sparkles, ChevronDown, ChevronUp, Search, RefreshCw, Award, Zap,
  BookMarked, Type, ArrowRight
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

/* ───── Score Calculator ───── */
const ScoreCalculator = () => {
  const [scores, setScores] = useState({ listening: 7, reading: 7, writing: 7, speaking: 7 });
  const overall = (scores.listening + scores.reading + scores.writing + scores.speaking) / 4;
  const rounded = Math.round(overall * 2) / 2;

  const getColor = (score: number) => {
    if (score >= 8) return "text-emerald-500";
    if (score >= 6.5) return "text-primary";
    if (score >= 5) return "text-amber-500";
    return "text-destructive";
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg hover:shadow-xl transition-all duration-500">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-primary/60 to-primary/30" />
      <div className="p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-inner">
            <Calculator className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl">IELTS Score Calculator</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Adjust each skill to estimate your overall band</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          {(["listening", "reading", "writing", "speaking"] as const).map((skill) => {
            const icons = { listening: Headphones, reading: BookOpen, writing: Pen, speaking: MessageCircle };
            const Icon = icons[skill];
            return (
              <div key={skill} className="p-4 rounded-xl bg-muted/50 border border-border/50">
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4 text-primary" />
                  <label className="text-sm font-semibold capitalize">{skill}</label>
                  <span className={`ml-auto text-lg font-heading font-bold ${getColor(scores[skill])}`}>{scores[skill]}</span>
                </div>
                <input type="range" min="1" max="9" step="0.5" value={scores[skill]}
                  onChange={(e) => setScores({ ...scores, [skill]: parseFloat(e.target.value) })}
                  className="w-full accent-primary h-2 rounded-full"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>1</span><span>5</span><span>9</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent text-center border border-primary/15">
          <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.08),transparent_70%)]" />
          <div className="relative">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-2">Overall Band Score</div>
            <div className={`text-6xl font-heading font-black ${getColor(rounded)} drop-shadow-sm`}>{rounded}</div>
            <div className="mt-2 text-sm text-muted-foreground font-medium">
              {rounded >= 8 ? "Expert User" : rounded >= 7 ? "Good User" : rounded >= 6 ? "Competent User" : rounded >= 5 ? "Modest User" : "Limited User"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───── Study Planner ───── */
const StudyPlanner = () => {
  const [weeks, setWeeks] = useState(8);
  const [target, setTarget] = useState(7);
  const [hoursPerDay, setHoursPerDay] = useState(3);

  const planItems = [
    { label: "Reading Practice", icon: BookOpen, min: Math.max(30, Math.round(120 / weeks * 2)), color: "from-blue-500/20 to-blue-500/5" },
    { label: "Writing Tasks", icon: Pen, min: Math.max(20, Math.round(90 / weeks * 2)), color: "from-emerald-500/20 to-emerald-500/5" },
    { label: "Listening Drills", icon: Headphones, min: Math.max(20, Math.round(60 / weeks * 2)), color: "from-amber-500/20 to-amber-500/5" },
    { label: "Speaking Practice", icon: MessageCircle, min: Math.max(15, Math.round(45 / weeks * 2)), color: "from-purple-500/20 to-purple-500/5" },
    { label: "Vocabulary", icon: BookMarked, min: Math.max(10, Math.round(30 / weeks * 2)), color: "from-pink-500/20 to-pink-500/5" },
  ];
  const totalMin = planItems.reduce((s, i) => s + i.min, 0);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg hover:shadow-xl transition-all duration-500">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />
      <div className="p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-inner">
            <Calendar className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl">Study Plan Generator</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Personalized daily schedule based on your goals</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-primary" /> Weeks until exam</label>
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-sm font-bold">{weeks}w</span>
            </div>
            <input type="range" min="2" max="24" value={weeks} onChange={(e) => setWeeks(parseInt(e.target.value))} className="w-full accent-primary h-2 rounded-full" />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1"><span>2w</span><span>12w</span><span>24w</span></div>
          </div>
          <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold flex items-center gap-2"><Target className="w-3.5 h-3.5 text-primary" /> Target Band</label>
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-sm font-bold">{target}</span>
            </div>
            <input type="range" min="5" max="9" step="0.5" value={target} onChange={(e) => setTarget(parseFloat(e.target.value))} className="w-full accent-primary h-2 rounded-full" />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1"><span>5.0</span><span>7.0</span><span>9.0</span></div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-muted/30 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> Daily Study Plan
            </div>
            <span className="text-xs text-muted-foreground font-medium">~{totalMin} min/day</span>
          </div>
          <div className="space-y-2.5">
            {planItems.map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-background to-muted/50 border border-border/30">
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                  <item.icon className="w-4 h-4 text-foreground/70" />
                </div>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-primary/60" style={{ width: `${Math.min(100, (item.min / 60) * 100)}%` }} />
                  </div>
                  <span className="text-sm font-bold text-primary w-14 text-right">{item.min} min</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───── Essay Idea Generator ───── */
const essayTopics = [
  {
    topic: "Some people think that governments should invest more in public transport. Do you agree or disagree?",
    ideas: ["Reduces traffic congestion and pollution", "More affordable for low-income citizens", "Encourages economic growth in suburban areas", "Counter: personal cars offer flexibility"],
    vocabulary: ["infrastructure", "commuters", "subsidize", "congestion", "sustainable", "public expenditure"],
  },
  {
    topic: "The rise of technology has made face-to-face communication less common. Is this a positive or negative development?",
    ideas: ["Enables global connectivity instantly", "Weakens interpersonal skills over time", "Social media creates shallow relationships", "Video calls partially bridge the gap"],
    vocabulary: ["interpersonal", "digital literacy", "social cohesion", "virtual interaction", "isolation", "screen time"],
  },
  {
    topic: "In many countries, children are becoming overweight. What are the causes and solutions?",
    ideas: ["Sedentary lifestyles and screen addiction", "Junk food marketing targets children", "Schools should include physical education", "Parents need nutritional awareness"],
    vocabulary: ["obesity epidemic", "sedentary", "nutritional value", "processed food", "physical activity", "dietary habits"],
  },
];

const EssayIdeaGenerator = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Pen className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Essay Idea Generator</h3>
      </div>
      <div className="space-y-3">
        {essayTopics.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setSelected(selected === i ? null : i)}
              className="w-full text-left p-4 rounded-xl bg-muted text-sm leading-relaxed hover:bg-muted/80 transition-all duration-200 flex items-start gap-3"
            >
              <span className="shrink-0 w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary mt-0.5">{i + 1}</span>
              <span className="flex-1">{item.topic}</span>
              {selected === i ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />}
            </button>
            <AnimatePresence>
              {selected === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-2 p-4 rounded-xl border border-border bg-card space-y-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Key Ideas</div>
                      <ul className="space-y-1.5">
                        {item.ideas.map((idea, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Useful Vocabulary</div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.vocabulary.map((word, j) => (
                          <span key={j} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">{word}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ───── Vocabulary Builder Tool ───── */
const vocabSets = [
  { category: "Academic", words: [
    { word: "Hypothesis", meaning: "A proposed explanation for a phenomenon", example: "The scientist tested her hypothesis through experiments." },
    { word: "Empirical", meaning: "Based on observation or experience", example: "Empirical evidence supports this theory." },
    { word: "Paradigm", meaning: "A typical example or pattern", example: "This discovery shifted the scientific paradigm." },
    { word: "Substantiate", meaning: "To provide evidence to support", example: "The data substantiates the claim made in the report." },
  ]},
  { category: "Environment", words: [
    { word: "Sustainability", meaning: "Meeting present needs without compromising future", example: "Sustainability is key to modern urban planning." },
    { word: "Biodiversity", meaning: "Variety of life in a habitat", example: "Deforestation threatens biodiversity." },
    { word: "Carbon footprint", meaning: "Total greenhouse gases produced", example: "Reducing your carbon footprint helps combat climate change." },
    { word: "Ecosystem", meaning: "A community of interacting organisms", example: "Coral reefs are fragile ecosystems." },
  ]},
  { category: "Technology", words: [
    { word: "Innovation", meaning: "Introduction of something new", example: "Technological innovation drives economic growth." },
    { word: "Automation", meaning: "Use of machines to perform tasks", example: "Automation has transformed manufacturing industries." },
    { word: "Digital literacy", meaning: "Ability to use digital technology", example: "Digital literacy is essential in the modern workplace." },
    { word: "Obsolete", meaning: "No longer in use or outdated", example: "Many traditional skills have become obsolete." },
  ]},
];

const VocabularyTool = () => {
  const [activeSet, setActiveSet] = useState(0);
  const [revealedWords, setRevealedWords] = useState<Set<number>>(new Set());

  const toggleReveal = (idx: number) => {
    setRevealedWords(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <BookMarked className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Vocabulary Builder</h3>
      </div>
      <div className="flex gap-2 mb-4 flex-wrap">
        {vocabSets.map((set, i) => (
          <button key={i} onClick={() => { setActiveSet(i); setRevealedWords(new Set()); }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${activeSet === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >{set.category}</button>
        ))}
      </div>
      <div className="space-y-2.5">
        {vocabSets[activeSet].words.map((w, i) => (
          <div key={i} onClick={() => toggleReveal(i)}
            className="p-3.5 rounded-xl bg-muted hover:bg-muted/80 cursor-pointer transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm">{w.word}</span>
              <span className="text-xs text-primary font-medium">{revealedWords.has(i) ? "Hide" : "Tap to reveal"}</span>
            </div>
            {revealedWords.has(i) && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-2 space-y-1">
                <p className="text-sm text-muted-foreground">{w.meaning}</p>
                <p className="text-xs text-muted-foreground italic">"{w.example}"</p>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ───── Paraphrasing Tool ───── */
const paraphraseExamples = [
  { original: "Many people think that technology is beneficial.", paraphrased: "It is widely believed that technology offers significant advantages." },
  { original: "The government should spend more money on education.", paraphrased: "Greater financial investment in education by the authorities is essential." },
  { original: "Children who play sports are healthier.", paraphrased: "Young people who engage in physical activities tend to enjoy better health." },
  { original: "Social media has changed the way people communicate.", paraphrased: "The advent of social networking platforms has transformed interpersonal communication." },
];

const ParaphrasingTool = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showParaphrase, setShowParaphrase] = useState(false);

  const next = () => {
    setCurrentIdx((prev) => (prev + 1) % paraphraseExamples.length);
    setShowParaphrase(false);
  };

  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <RefreshCw className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Paraphrasing Practice</h3>
      </div>
      <div className="p-4 rounded-xl bg-muted mb-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Original Sentence</div>
        <p className="text-sm font-medium leading-relaxed">{paraphraseExamples[currentIdx].original}</p>
      </div>
      {showParaphrase ? (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-primary/5 border border-primary/20 mb-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Paraphrased Version</div>
          <p className="text-sm text-muted-foreground leading-relaxed">{paraphraseExamples[currentIdx].paraphrased}</p>
        </motion.div>
      ) : (
        <button onClick={() => setShowParaphrase(true)} className="w-full py-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/15 transition-colors mb-4">
          Show Paraphrased Version
        </button>
      )}
      <button onClick={next} className="w-full py-2.5 rounded-xl bg-muted text-sm font-medium text-muted-foreground hover:bg-muted/80 transition-colors flex items-center justify-center gap-2">
        Next Example <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

/* ───── Band Score Helper ───── */
const bandDescriptors = [
  { band: 9, label: "Expert", desc: "Full operational command with complete accuracy and fluency." },
  { band: 8, label: "Very Good", desc: "Fully operational command with occasional inaccuracies." },
  { band: 7, label: "Good", desc: "Operational command with occasional inaccuracies and misunderstandings." },
  { band: 6, label: "Competent", desc: "Generally effective command despite some inaccuracies." },
  { band: 5, label: "Modest", desc: "Partial command, coping with overall meaning in most situations." },
];

const BandScoreHelper = () => {
  const [selectedBand, setSelectedBand] = useState(7);
  const current = bandDescriptors.find(b => b.band === selectedBand)!;

  const tips: Record<number, string[]> = {
    9: ["Maintain accuracy across all topics", "Use idiomatic language naturally", "Demonstrate complete flexibility"],
    8: ["Reduce minor errors in complex structures", "Expand topic-specific vocabulary", "Improve coherence in longer responses"],
    7: ["Work on less common vocabulary", "Practice complex sentence structures", "Develop ideas more fully in writing"],
    6: ["Focus on grammar accuracy", "Learn collocations and phrases", "Practice organizing ideas clearly"],
    5: ["Build core vocabulary", "Study basic grammar rules", "Practice everyday communication"],
  };

  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Award className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Band Score Helper</h3>
      </div>
      <div className="flex gap-2 mb-4 justify-center">
        {bandDescriptors.map((b) => (
          <button key={b.band} onClick={() => setSelectedBand(b.band)}
            className={`w-10 h-10 rounded-xl text-sm font-bold transition-all duration-200 ${selectedBand === b.band ? "bg-primary text-primary-foreground scale-110 shadow-md" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >{b.band}</button>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-muted mb-4 text-center">
        <div className="text-2xl font-heading font-bold text-primary mb-1">Band {current.band}</div>
        <div className="text-sm font-semibold">{current.label} User</div>
        <p className="text-xs text-muted-foreground mt-1">{current.desc}</p>
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Tips to reach Band {current.band}</div>
        <ul className="space-y-1.5">
          {tips[selectedBand]?.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Zap className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ───── Quick Practice ───── */
const quickQuizQuestions = [
  { q: "Choose the correct word: The results were _____ significant.", options: ["statistically", "statistical", "statistics"], answer: 0 },
  { q: "Which is a synonym for 'increase'?", options: ["decline", "surge", "diminish"], answer: 1 },
  { q: "Fill the gap: He is responsible _____ managing the team.", options: ["to", "for", "with"], answer: 1 },
  { q: "Which sentence is grammatically correct?", options: ["The data shows...", "The data show...", "Both are acceptable"], answer: 2 },
];

const QuickPractice = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === quickQuizQuestions[currentQ].answer) setScore(s => s + 1);
  };

  const nextQ = () => {
    if (currentQ + 1 >= quickQuizQuestions.length) {
      setFinished(true);
    } else {
      setCurrentQ(c => c + 1);
      setSelected(null);
    }
  };

  const restart = () => { setCurrentQ(0); setSelected(null); setScore(0); setFinished(false); };

  if (finished) {
    return (
      <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 text-center">
        <div className="flex items-center gap-3 mb-5 justify-center">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-lg">Quick Practice</h3>
        </div>
        <div className="text-4xl font-heading font-bold text-primary mb-2">{score}/{quickQuizQuestions.length}</div>
        <p className="text-sm text-muted-foreground mb-4">Quiz completed!</p>
        <button onClick={restart} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Try Again</button>
      </div>
    );
  }

  const q = quickQuizQuestions[currentQ];
  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Zap className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Quick Practice</h3>
        <span className="ml-auto text-xs text-muted-foreground font-medium">{currentQ + 1}/{quickQuizQuestions.length}</span>
      </div>
      <p className="text-sm font-medium mb-4">{q.q}</p>
      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let style = "bg-muted hover:bg-muted/80 text-foreground";
          if (selected !== null) {
            if (i === q.answer) style = "bg-primary/15 text-primary border-primary/30 border";
            else if (i === selected) style = "bg-destructive/10 text-destructive border-destructive/30 border";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${style}`}
            >{opt}</button>
          );
        })}
      </div>
      {selected !== null && (
        <button onClick={nextQ} className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          {currentQ + 1 >= quickQuizQuestions.length ? "See Results" : "Next Question"}
        </button>
      )}
    </div>
  );
};

/* ───── Grammar Checker ───── */
const grammarExercises = [
  { sentence: "She don't like to travel alone.", corrected: "She doesn't like to travel alone.", rule: "Subject-verb agreement: third person singular requires 'doesn't'." },
  { sentence: "The informations are very useful.", corrected: "The information is very useful.", rule: "'Information' is an uncountable noun — no plural form." },
  { sentence: "I am agree with this opinion.", corrected: "I agree with this opinion.", rule: "'Agree' is a verb, not an adjective — don't use 'am' before it." },
  { sentence: "He suggested me to apply for the job.", corrected: "He suggested that I apply for the job.", rule: "'Suggest' takes a that-clause, not an object + infinitive." },
];

const GrammarChecker = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const next = () => {
    setCurrentIdx((prev) => (prev + 1) % grammarExercises.length);
    setShowAnswer(false);
  };

  const ex = grammarExercises[currentIdx];
  return (
    <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Type className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg">Grammar Checker</h3>
        <span className="ml-auto text-xs text-muted-foreground font-medium">{currentIdx + 1}/{grammarExercises.length}</span>
      </div>
      <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20 mb-4">
        <div className="text-xs font-semibold text-destructive uppercase tracking-wider mb-1">Find the error</div>
        <p className="text-sm font-medium">{ex.sentence}</p>
      </div>
      {showAnswer ? (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 mb-4">
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Corrected</div>
            <p className="text-sm font-medium">{ex.corrected}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <p className="text-xs text-muted-foreground"><span className="font-semibold">Rule:</span> {ex.rule}</p>
          </div>
        </motion.div>
      ) : (
        <button onClick={() => setShowAnswer(true)} className="w-full py-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/15 transition-colors mb-4">
          Show Correction
        </button>
      )}
      <button onClick={next} className="w-full py-2.5 rounded-xl bg-muted text-sm font-medium text-muted-foreground hover:bg-muted/80 transition-colors flex items-center justify-center gap-2">
        Next Exercise <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

/* ───── Main Tools Page ───── */
const Tools = () => {
  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="IELTS Tools"
            title="Smart Tools for Smart Students"
            subtitle="Interactive tools designed to accelerate your IELTS preparation and boost your confidence."
          />

          {/* Primary interactive tools */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <motion.div {...stagger}><ScoreCalculator /></motion.div>
            <motion.div {...stagger} transition={{ delay: 0.1 }}><StudyPlanner /></motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <motion.div {...stagger} transition={{ delay: 0.15 }}><VocabularyTool /></motion.div>
            <motion.div {...stagger} transition={{ delay: 0.2 }}><ParaphrasingTool /></motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <motion.div {...stagger} transition={{ delay: 0.25 }}><GrammarChecker /></motion.div>
            <motion.div {...stagger} transition={{ delay: 0.3 }}><BandScoreHelper /></motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            <motion.div {...stagger} transition={{ delay: 0.35 }}><QuickPractice /></motion.div>
            <motion.div {...stagger} transition={{ delay: 0.4 }}><EssayIdeaGenerator /></motion.div>
          </div>

          {/* Tool cards grid */}
          <SectionHeading badge="More Tools" title="Complete Toolkit" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Timer, title: "Practice Timer", desc: "Simulate real exam time pressure with customizable countdown timers." },
              { icon: TrendingUp, title: "Band Score Estimator", desc: "Estimate your band score based on practice test performance." },
              { icon: BarChart3, title: "Progress Dashboard", desc: "Track your improvement across all four skills over time." },
              { icon: Headphones, title: "Listening Strategy", desc: "Learn prediction, note-taking, and answer-matching techniques." },
              { icon: MessageCircle, title: "Speaking Cue Cards", desc: "Practice with real Part 2 cue card topics and 2-minute timer." },
              { icon: Brain, title: "Grammar Tips", desc: "Master the grammar structures that boost your Writing and Speaking." },
              { icon: Lightbulb, title: "Reading Manager", desc: "Time management strategies for the 60-minute reading test." },
              { icon: Target, title: "Mock Test Checker", desc: "Evaluate your readiness for the real IELTS exam." },
              { icon: Sparkles, title: "Writing Checker", desc: "Get feedback concepts on your Task 1 and Task 2 essays." },
            ].map((tool, i) => (
              <motion.div key={tool.title} {...stagger} transition={{ delay: i * 0.05 }}
                className="group p-5 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center mb-3 transition-colors">
                  <tool.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-heading font-semibold mb-1">{tool.title}</h4>
                <p className="text-sm text-muted-foreground">{tool.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
