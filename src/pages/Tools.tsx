import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator, Calendar, BookOpen, Brain, Pen, BarChart3,
  Headphones, MessageCircle, Lightbulb, CheckCircle, Target, TrendingUp,
  Sparkles, ChevronDown, ChevronUp, RefreshCw, Award, Zap,
  BookMarked, Type, ArrowRight, ArrowLeft, Check, X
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

  const getBandLabel = (s: number) => {
    if (s >= 8.5) return "Expert User";
    if (s >= 7.5) return "Very Good User";
    if (s >= 6.5) return "Good User";
    if (s >= 5.5) return "Competent User";
    if (s >= 4.5) return "Modest User";
    return "Limited User";
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {(["listening", "reading", "writing", "speaking"] as const).map((skill) => {
          const icons = { listening: Headphones, reading: BookOpen, writing: Pen, speaking: MessageCircle };
          const Icon = icons[skill];
          return (
            <div key={skill} className="p-5 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <label className="text-sm font-bold capitalize">{skill}</label>
                <span className={`ml-auto text-2xl font-heading font-black ${getColor(scores[skill])}`}>{scores[skill]}</span>
              </div>
              <input type="range" min="1" max="9" step="0.5" value={scores[skill]}
                onChange={(e) => setScores({ ...scores, [skill]: parseFloat(e.target.value) })}
                className="w-full accent-primary h-2 rounded-full"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1.5">
                <span>1</span><span>3</span><span>5</span><span>7</span><span>9</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative p-10 rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent text-center border border-primary/20 shadow-lg">
        <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.1),transparent_70%)]" />
        <div className="relative">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-[0.25em] mb-3">Overall Band Score</div>
          <div className={`text-7xl font-heading font-black ${getColor(rounded)} drop-shadow-sm`}>{rounded}</div>
          <div className="mt-3 text-base text-muted-foreground font-semibold">{getBandLabel(rounded)}</div>
          <div className="mt-4 flex justify-center gap-3 flex-wrap">
            {(["listening", "reading", "writing", "speaking"] as const).map(s => (
              <span key={s} className="px-3 py-1 rounded-lg bg-muted text-xs font-medium capitalize">
                {s}: <span className="font-bold text-primary">{scores[s]}</span>
              </span>
            ))}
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

  const planItems = [
    { label: "Reading Practice", icon: BookOpen, min: Math.max(30, Math.round(120 / weeks * 2)), accent: "bg-blue-500" },
    { label: "Writing Tasks", icon: Pen, min: Math.max(20, Math.round(90 / weeks * 2)), accent: "bg-emerald-500" },
    { label: "Listening Drills", icon: Headphones, min: Math.max(20, Math.round(60 / weeks * 2)), accent: "bg-amber-500" },
    { label: "Speaking Practice", icon: MessageCircle, min: Math.max(15, Math.round(45 / weeks * 2)), accent: "bg-purple-500" },
    { label: "Vocabulary", icon: BookMarked, min: Math.max(10, Math.round(30 / weeks * 2)), accent: "bg-pink-500" },
  ];
  const totalMin = planItems.reduce((s, i) => s + i.min, 0);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <label className="text-sm font-bold flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> Weeks until exam</label>
            <span className="px-3 py-1 rounded-xl bg-primary/10 text-primary text-lg font-black">{weeks}w</span>
          </div>
          <input type="range" min="2" max="24" value={weeks} onChange={(e) => setWeeks(parseInt(e.target.value))} className="w-full accent-primary h-2 rounded-full" />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1"><span>2w</span><span>12w</span><span>24w</span></div>
        </div>
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <label className="text-sm font-bold flex items-center gap-2"><Target className="w-4 h-4 text-primary" /> Target Band</label>
            <span className="px-3 py-1 rounded-xl bg-primary/10 text-primary text-lg font-black">{target}</span>
          </div>
          <input type="range" min="5" max="9" step="0.5" value={target} onChange={(e) => setTarget(parseFloat(e.target.value))} className="w-full accent-primary h-2 rounded-full" />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1"><span>5.0</span><span>7.0</span><span>9.0</span></div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="text-base font-bold flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> Your Daily Plan</div>
          <span className="px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-sm font-bold">~{totalMin} min/day</span>
        </div>
        <div className="space-y-3">
          {planItems.map((item) => {
            const pct = Math.min(100, (item.min / 60) * 100);
            return (
              <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border/30 hover:bg-muted/80 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${item.accent} bg-opacity-20 flex items-center justify-center`}>
                  <item.icon className="w-5 h-5 text-foreground/70" />
                </div>
                <span className="text-sm font-semibold flex-1">{item.label}</span>
                <div className="w-28 h-2.5 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-full rounded-full bg-primary/60" />
                </div>
                <span className="text-sm font-black text-primary w-16 text-right">{item.min} min</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ───── Interactive Paraphrasing Practice ───── */
const paraphraseTasks = [
  { original: "Many people think that technology is beneficial.", acceptable: ["it is widely believed that technology offers significant advantages", "a large number of individuals consider technology to be advantageous", "technology is generally regarded as having positive effects"] },
  { original: "The government should spend more money on education.", acceptable: ["greater financial investment in education by authorities is essential", "governments ought to allocate more funds towards educational development", "increased government expenditure on education is necessary"] },
  { original: "Children who play sports are healthier.", acceptable: ["young people who engage in physical activities tend to enjoy better health", "children participating in sports generally have improved health outcomes", "engaging in sports contributes to better health among children"] },
  { original: "Social media has changed the way people communicate.", acceptable: ["social networking platforms have transformed interpersonal communication", "the way people interact has been altered by social media", "communication patterns have shifted due to the rise of social media"] },
  { original: "Air pollution is a major problem in big cities.", acceptable: ["urban areas suffer significantly from contaminated air", "large cities face serious issues related to air quality", "pollution of the atmosphere poses a critical challenge in metropolitan areas"] },
  { original: "Reading books improves vocabulary.", acceptable: ["engaging with literature enhances one's lexical range", "book reading contributes to the expansion of vocabulary", "one's word knowledge can be enriched through reading"] },
  { original: "Tourism brings money to local communities.", acceptable: ["the tourism industry generates significant income for local economies", "host communities receive substantial financial benefits from tourism", "local areas profit considerably from visiting tourists"] },
  { original: "Online learning has become very popular.", acceptable: ["digital education has gained widespread acceptance", "e-learning has experienced a dramatic surge in popularity", "remote study has emerged as a mainstream form of education"] },
  { original: "Working from home saves time and money.", acceptable: ["remote work offers considerable savings in both time and finances", "telecommuting reduces expenses and minimises wasted hours", "home-based employment cuts costs and conserves time"] },
  { original: "Climate change affects every country in the world.", acceptable: ["global warming has consequences for nations worldwide", "no country remains immune to the impact of climate change", "every nation on the planet is influenced by shifting climate patterns"] },
  { original: "Young people spend too much time on smartphones.", acceptable: ["adolescents devote excessive hours to mobile devices", "the youth spend a disproportionate amount of time using smartphones", "young individuals are overly attached to their mobile phones"] },
  { original: "Healthy food is often more expensive than junk food.", acceptable: ["nutritious meals frequently cost more than processed alternatives", "wholesome diets tend to be pricier than fast food options", "the cost of nutritious food often exceeds that of unhealthy fast food"] },
];

const ParaphrasingPractice = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState<null | { good: boolean; message: string }>(null);
  const [showSuggestion, setShowSuggestion] = useState(false);

  const checkParaphrase = () => {
    const input = userInput.trim().toLowerCase();
    if (input.length < 10) { setFeedback({ good: false, message: "Your paraphrase is too short. Try writing a complete sentence." }); return; }
    const originalWords = paraphraseTasks[currentIdx].original.toLowerCase().split(/\s+/);
    const inputWords = input.split(/\s+/);
    const overlap = inputWords.filter(w => originalWords.includes(w) && w.length > 3).length;
    const overlapRatio = overlap / originalWords.filter(w => w.length > 3).length;

    if (overlapRatio > 0.6) {
      setFeedback({ good: false, message: "Too similar to the original. Try using more synonyms and different sentence structures." });
    } else if (inputWords.length < 5) {
      setFeedback({ good: false, message: "Your paraphrase seems incomplete. Ensure it conveys the full meaning." });
    } else {
      setFeedback({ good: true, message: "Good paraphrase! You've used different words while keeping the meaning." });
    }
  };

  const next = () => {
    setCurrentIdx((prev) => (prev + 1) % paraphraseTasks.length);
    setUserInput("");
    setFeedback(null);
    setShowSuggestion(false);
  };

  const task = paraphraseTasks[currentIdx];
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="p-5 rounded-2xl bg-muted border border-border">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Original Sentence</div>
        <p className="text-base font-medium leading-relaxed">{task.original}</p>
      </div>

      <div>
        <label className="text-sm font-bold mb-2 block">Write your paraphrase:</label>
        <textarea
          rows={3}
          value={userInput}
          onChange={(e) => { setUserInput(e.target.value); setFeedback(null); }}
          placeholder="Rewrite the sentence using different words..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        />
      </div>

      <div className="flex gap-3">
        <button onClick={checkParaphrase} disabled={!userInput.trim()}
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40 inline-flex items-center gap-2"
        ><Check className="w-4 h-4" /> Check</button>
        <button onClick={() => setShowSuggestion(!showSuggestion)}
          className="px-5 py-2.5 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 transition-colors inline-flex items-center gap-2"
        ><Lightbulb className="w-4 h-4" /> {showSuggestion ? "Hide" : "Show"} Suggestion</button>
        <button onClick={next} className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors ml-auto inline-flex items-center gap-2">
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {feedback && (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border ${feedback.good ? "bg-primary/5 border-primary/20" : "bg-destructive/5 border-destructive/20"}`}
        >
          <div className="flex items-start gap-2">
            {feedback.good ? <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" /> : <X className="w-5 h-5 text-destructive shrink-0 mt-0.5" />}
            <p className="text-sm">{feedback.message}</p>
          </div>
        </motion.div>
      )}

      {showSuggestion && (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-primary/5 border border-primary/20"
        >
          <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Suggested Paraphrases</div>
          <ul className="space-y-1.5">
            {task.acceptable.map((s, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                {s.charAt(0).toUpperCase() + s.slice(1)}.
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      <div className="text-xs text-muted-foreground text-center">{currentIdx + 1} / {paraphraseTasks.length}</div>
    </div>
  );
};

/* ───── Vocabulary Builder (Uzbek → English) ───── */
const vocabQuizData = [
  { english: "Hypothesis", uzbek: "Gipoteza", hint: "A proposed explanation" },
  { english: "Significant", uzbek: "Muhim", hint: "Having great importance" },
  { english: "Consequence", uzbek: "Oqibat", hint: "A result or effect" },
  { english: "Contribute", uzbek: "Hissa qo'shmoq", hint: "To give something" },
  { english: "Evidence", uzbek: "Dalil", hint: "Proof or facts" },
  { english: "Perspective", uzbek: "Nuqtai nazar", hint: "A point of view" },
  { english: "Implement", uzbek: "Amalga oshirmoq", hint: "To put into effect" },
  { english: "Acquire", uzbek: "Egallash", hint: "To gain or obtain" },
  { english: "Enhance", uzbek: "Yaxshilamoq", hint: "To improve" },
  { english: "Sustain", uzbek: "Davom ettirmoq", hint: "To maintain over time" },
  { english: "Analyze", uzbek: "Tahlil qilmoq", hint: "To examine in detail" },
  { english: "Demonstrate", uzbek: "Ko'rsatmoq", hint: "To show clearly" },
  { english: "Establish", uzbek: "Tashkil etmoq", hint: "To set up or found" },
  { english: "Challenge", uzbek: "Qiyinchilik", hint: "A difficult task" },
  { english: "Environment", uzbek: "Atrof-muhit", hint: "Surroundings or conditions" },
  { english: "Economy", uzbek: "Iqtisodiyot", hint: "System of production and trade" },
  { english: "Technology", uzbek: "Texnologiya", hint: "Scientific applications" },
  { english: "Culture", uzbek: "Madaniyat", hint: "Beliefs and customs" },
  { english: "Education", uzbek: "Ta'lim", hint: "Process of learning" },
  { english: "Government", uzbek: "Hukumat", hint: "Ruling authority" },
  { english: "Achieve", uzbek: "Erishmoq", hint: "To accomplish a goal" },
  { english: "Decline", uzbek: "Pasayish", hint: "To go down or decrease" },
  { english: "Maintain", uzbek: "Saqlab qolmoq", hint: "To keep in good condition" },
  { english: "Reduce", uzbek: "Kamaytirmoq", hint: "To make smaller in size" },
  { english: "Improve", uzbek: "Yaxshilamoq", hint: "To make better" },
  { english: "Solution", uzbek: "Yechim", hint: "Answer to a problem" },
  { english: "Opportunity", uzbek: "Imkoniyat", hint: "A favorable chance" },
  { english: "Recognize", uzbek: "Tan olmoq", hint: "To identify or acknowledge" },
  { english: "Encourage", uzbek: "Rag'batlantirmoq", hint: "To give support or confidence" },
  { english: "Determine", uzbek: "Aniqlash", hint: "To decide firmly" },
  { english: "Industry", uzbek: "Sanoat", hint: "Production of goods" },
  { english: "Pollution", uzbek: "Ifloslanish", hint: "Contamination of environment" },
  { english: "Influence", uzbek: "Ta'sir", hint: "Power to affect" },
  { english: "Reliable", uzbek: "Ishonchli", hint: "Can be trusted" },
  { english: "Sufficient", uzbek: "Yetarli", hint: "Enough for a purpose" },
];

const VocabularyBuilder = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const check = () => {
    const correct = userInput.trim().toLowerCase() === vocabQuizData[currentIdx].uzbek.toLowerCase();
    setResult(correct);
    setTotal(t => t + 1);
    if (correct) setScore(s => s + 1);
  };

  const next = () => {
    setCurrentIdx((prev) => (prev + 1) % vocabQuizData.length);
    setUserInput("");
    setResult(null);
    setShowHint(false);
  };

  const item = vocabQuizData[currentIdx];
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {total > 0 && (
        <div className="flex justify-center">
          <span className="px-4 py-1.5 rounded-xl bg-primary/10 text-primary text-sm font-bold">Score: {score}/{total}</span>
        </div>
      )}

      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm text-center">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">What is the Uzbek meaning of:</div>
        <div className="text-3xl font-heading font-black text-primary mb-2">{item.english}</div>
        {showHint && <p className="text-sm text-muted-foreground italic">Hint: {item.hint}</p>}
      </div>

      <div>
        <input
          type="text"
          value={userInput}
          onChange={(e) => { setUserInput(e.target.value); setResult(null); }}
          onKeyDown={(e) => { if (e.key === "Enter" && userInput.trim()) check(); }}
          placeholder="O'zbek tilida yozing..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="flex gap-3 justify-center">
        <button onClick={check} disabled={!userInput.trim()}
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40"
        >Check</button>
        <button onClick={() => setShowHint(true)} className="px-5 py-2.5 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 transition-colors">Hint</button>
        <button onClick={next} className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-2">
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {result !== null && (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border text-center ${result ? "bg-primary/5 border-primary/20" : "bg-destructive/5 border-destructive/20"}`}
        >
          {result ? (
            <p className="text-sm font-semibold text-primary flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4" /> Correct! ✨</p>
          ) : (
            <div>
              <p className="text-sm font-semibold text-destructive flex items-center justify-center gap-2 mb-1"><X className="w-4 h-4" /> Incorrect</p>
              <p className="text-sm text-muted-foreground">Correct answer: <span className="font-bold text-foreground">{item.uzbek}</span></p>
            </div>
          )}
        </motion.div>
      )}

      <div className="text-xs text-muted-foreground text-center">{currentIdx + 1} / {vocabQuizData.length}</div>
    </div>
  );
};

/* ───── Band Score Helper ───── */
const bandData: Record<number, {
  label: string; desc: string;
  tips: string[];
  examples: { before: string; after: string; why: string }[];
  mistakes: { mistake: string; fix: string }[];
  strategies: string[];
}> = {
  5: {
    label: "Modest", desc: "Partial command of the language. You cope with overall meaning in most situations but make frequent errors.",
    tips: [
      "Focus on mastering basic tenses — present simple, past simple, present perfect",
      "Learn 10 new academic words every day with example sentences",
      "Practice writing simple, clear paragraphs with a topic sentence + 2 supporting sentences",
      "Record yourself speaking for 1 minute daily and listen back for errors",
    ],
    examples: [
      { before: "The graph show that people is more using internet.", after: "The graph shows that internet usage has increased significantly.", why: "Subject-verb agreement ('graph shows') and natural collocation ('internet usage')." },
      { before: "I think education is important because it is good.", after: "I believe education is essential because it equips individuals with critical thinking skills.", why: "Replace vague words ('good') with specific reasons and stronger vocabulary." },
    ],
    mistakes: [
      { mistake: "Using 'very' too much: 'very big', 'very important'", fix: "Use stronger adjectives: 'enormous', 'crucial', 'vital', 'significant'." },
      { mistake: "No paragraphing — writing one long block of text", fix: "Start a new paragraph for each new main idea. Use: Introduction → Body 1 → Body 2 → Conclusion." },
      { mistake: "Mixing up tenses randomly within sentences", fix: "Decide the time frame first. If describing a graph trend, stick to past simple for past data, present perfect for 'up to now'." },
    ],
    strategies: [
      "Step 1: Read the question twice — underline key words",
      "Step 2: Plan for 3–5 minutes before writing (bullet-point your ideas)",
      "Step 3: Write short, clear sentences — avoid overly complex grammar you can't control",
      "Step 4: Leave 3 minutes to check for basic errors (spelling, articles, verb forms)",
      "Speaking: Pause briefly before answering to organize your thoughts — silence is better than 'um um um'",
    ],
  },
  6: {
    label: "Competent", desc: "Generally effective command. You communicate fairly well but with noticeable errors in complex language.",
    tips: [
      "Start using complex sentences: 'Although...', 'Despite the fact that...', 'Not only... but also...'",
      "Learn topic-specific collocations: 'pose a threat', 'raise awareness', 'bridge the gap'",
      "Practice cohesion: use linking words naturally, not mechanically",
      "Work on pronunciation — focus on word stress and sentence rhythm, not just individual sounds",
    ],
    examples: [
      { before: "Firstly, education is important. Secondly, it helps people. Thirdly, it is good for the economy.", after: "Education plays a pivotal role in personal development. Furthermore, it contributes significantly to economic growth by producing a skilled workforce.", why: "Avoid mechanical listing. Develop ideas with explanations and use varied connectors." },
      { before: "The chart shows that the number of students increased. It went up a lot.", after: "The number of students rose sharply from 2,000 in 2010 to 5,500 in 2020, representing a nearly threefold increase.", why: "Add specific data, use precise verbs ('rose sharply'), and quantify changes." },
    ],
    mistakes: [
      { mistake: "Overusing 'In my opinion' and 'I think' in every sentence", fix: "Vary your expressions: 'From my perspective', 'It could be argued that', 'Evidence suggests that'." },
      { mistake: "Using memorized phrases unnaturally: 'In this day and age'", fix: "Use simpler, natural phrasing: 'Currently', 'In recent years', 'Nowadays'." },
      { mistake: "Under-developing ideas — stating a point but never explaining WHY", fix: "Use the PEE structure: Point → Explain → Example. Every main idea needs support." },
    ],
    strategies: [
      "Step 1: Analyze the task — is it an opinion essay, discussion, or problem-solution?",
      "Step 2: Brainstorm 2–3 strong ideas (not 5 weak ones)",
      "Step 3: For each idea, ask yourself 'Why?' and 'For example?' before writing",
      "Step 4: Vary your sentence lengths — mix short punchy sentences with longer complex ones",
      "Speaking: Extend answers naturally — give a reason, then an example from your experience",
    ],
  },
  7: {
    label: "Good", desc: "Operational command with occasional inaccuracies. You handle complex language well but may have difficulty with unfamiliar situations.",
    tips: [
      "Master less common vocabulary: 'exacerbate', 'mitigate', 'unprecedented', 'ubiquitous'",
      "Use a mix of simple, compound, and complex sentences with high accuracy",
      "Work on coherence at paragraph level — each paragraph should have a clear central theme",
      "In speaking, develop the skill of self-correction without losing fluency",
    ],
    examples: [
      { before: "Many people think technology is bad for children because they spend too much time on screens.", after: "There is a growing concern that excessive screen time may hinder children's cognitive development, as it often replaces activities that foster creativity and physical well-being.", why: "Use nominalisation ('growing concern'), hedging ('may hinder'), and develop the reasoning chain." },
      { before: "The percentage of people using public transport decreased.", after: "The proportion of commuters opting for public transport witnessed a gradual decline, falling from 45% to 28% over the decade.", why: "Use precise vocabulary ('proportion', 'commuters', 'gradual decline') and include specific data." },
    ],
    mistakes: [
      { mistake: "Using 'which' and 'that' incorrectly in relative clauses", fix: "'That' for defining clauses (no comma): 'The policy that was introduced...'. 'Which' for non-defining (with comma): 'The policy, which was controversial, ...'." },
      { mistake: "Inconsistent register — mixing informal and formal language", fix: "Avoid contractions (don't → do not), slang, and overly casual phrases in academic writing." },
      { mistake: "Weak conclusions that just repeat the introduction", fix: "Summarize your key arguments AND add a final thought, prediction, or recommendation." },
    ],
    strategies: [
      "Step 1: Spend 5 minutes planning — write a thesis statement before your essay",
      "Step 2: Each body paragraph: topic sentence → explanation → specific example → link back to thesis",
      "Step 3: Use referencing (this, such, the former) to avoid repetition",
      "Step 4: Proofread specifically for articles (a/an/the) — this is where Band 7 writers lose marks",
      "Speaking: Use discourse markers naturally — 'That's an interesting question', 'I suppose...', 'Having said that...'",
    ],
  },
  8: {
    label: "Very Good", desc: "Fully operational command with only occasional unsystematic inaccuracies. You handle complex arguments skillfully.",
    tips: [
      "Achieve near-perfect grammar — errors should be rare and minor",
      "Use idiomatic expressions naturally: 'a double-edged sword', 'the crux of the matter'",
      "Develop sophisticated argumentation: concession + counter-argument patterns",
      "In speaking, maintain fluency even on abstract or unfamiliar topics",
    ],
    examples: [
      { before: "Some people argue that governments should invest in renewable energy. I agree with this view.", after: "While the initial capital required for renewable energy infrastructure is substantial, the long-term environmental and economic dividends far outweigh these costs. Governments that fail to invest now risk being locked into fossil fuel dependency.", why: "Show nuance with concession ('While...'), use sophisticated vocabulary ('dividends', 'infrastructure'), and add a forward-looking argument." },
      { before: "In conclusion, I think both sides have valid points.", after: "In light of the evidence presented, it is clear that a balanced approach — one that acknowledges economic constraints while prioritising environmental sustainability — offers the most pragmatic path forward.", why: "Band 8 conclusions synthesize, not just summarize. Use conditional phrasing and demonstrate critical thinking." },
    ],
    mistakes: [
      { mistake: "Occasional article errors with abstract nouns: 'the education is important'", fix: "Abstract/uncountable nouns in general statements take no article: 'Education is important.' Use 'the' only for specific references: 'The education system in Japan...'" },
      { mistake: "Slightly unnatural collocations: 'do a significant impact'", fix: "Learn verb-noun collocations: 'have/make an impact', 'pose a challenge', 'draw a conclusion', 'raise a concern'." },
      { mistake: "Losing coherence in Part 3 speaking when ideas get complex", fix: "Use a framework: state your position → give a reason → add a specific example → conclude briefly." },
    ],
    strategies: [
      "Step 1: Master essay planning in under 4 minutes — thesis + 2 main ideas with examples",
      "Step 2: Use hedging language strategically: 'tend to', 'arguably', 'it is widely acknowledged'",
      "Step 3: Include a concession paragraph: 'Admittedly, ... However, ...'",
      "Step 4: Aim for error-free writing — at this level, even small mistakes cost marks",
      "Speaking: Practice discussing abstract topics (justice, progress, morality) with specific examples from different countries or fields",
    ],
  },
  9: {
    label: "Expert", desc: "Full operational command with complete accuracy, appropriateness, and fluency. You demonstrate complete understanding.",
    tips: [
      "Maintain flawless accuracy even in highly complex and abstract discussions",
      "Use language with full flexibility — switch between formal, semi-formal, and nuanced tones effortlessly",
      "Demonstrate complete naturalness — your writing and speech should sound like an educated native speaker",
      "Handle any topic with precision, depth, and sophistication",
    ],
    examples: [
      { before: "Technology has both advantages and disadvantages for society.", after: "The relationship between technological advancement and societal well-being is inherently paradoxical: the very innovations that streamline productivity and democratise information also engender unprecedented challenges to privacy, mental health, and equitable access.", why: "Band 9 writing shows intellectual depth, uses nominalisation ('advancement', 'well-being'), and presents complex ideas in a single, flawless sentence." },
      { before: "To solve this problem, governments should take action.", after: "Addressing this multifaceted issue demands a coordinated, multi-stakeholder approach — one in which governmental policy, corporate accountability, and grassroots advocacy converge to produce systemic change.", why: "Demonstrate breadth of vocabulary, precise word choice, and an ability to propose nuanced solutions." },
    ],
    mistakes: [
      { mistake: "Even at Band 9, watch for occasional awkward phrasing in time-pressured conditions", fix: "Practice writing full essays within 40 minutes weekly. Speed and accuracy must coexist." },
      { mistake: "Overthinking simple questions in speaking Part 1", fix: "Keep Part 1 answers natural and conversational (2–3 sentences). Save complex language for Parts 2 and 3." },
      { mistake: "Using overly complex language where simple language is more effective", fix: "Band 9 isn't about using the hardest words — it's about using the RIGHT words. Precision > complexity." },
    ],
    strategies: [
      "Step 1: Read high-quality English daily — The Economist, academic journals, quality journalism",
      "Step 2: Practice writing on unfamiliar topics without preparation to build adaptability",
      "Step 3: Record 5-minute monologues on abstract topics — review for any hesitation or inaccuracy",
      "Step 4: Get feedback from an experienced examiner — at this level, self-study alone is insufficient",
      "Mindset: Focus on consistency. Band 9 isn't a single perfect answer — it's performing at this level across ALL four skills.",
    ],
  },
};

const BandScoreHelper = () => {
  const [selectedBand, setSelectedBand] = useState(7);
  const [openSection, setOpenSection] = useState<string>("tips");
  const current = bandData[selectedBand];

  const sections = [
    { key: "tips", label: "Improvement Tips", icon: TrendingUp },
    { key: "examples", label: "Before → After Examples", icon: Lightbulb },
    { key: "mistakes", label: "Common Mistakes & Fixes", icon: Target },
    { key: "strategies", label: "Step-by-Step Strategies", icon: Zap },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Band selector */}
      <div className="flex gap-3 justify-center">
        {[5, 6, 7, 8, 9].map((b) => (
          <button key={b} onClick={() => { setSelectedBand(b); setOpenSection("tips"); }}
            className={`w-14 h-14 rounded-2xl text-base font-bold transition-all duration-200 ${selectedBand === b ? "bg-primary text-primary-foreground scale-110 shadow-lg" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >{b}</button>
        ))}
      </div>

      {/* Band overview */}
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm text-center">
        <div className="text-4xl font-heading font-black text-primary mb-2">Band {selectedBand}</div>
        <div className="text-base font-bold mb-1">{current.label} User</div>
        <p className="text-sm text-muted-foreground leading-relaxed">{current.desc}</p>
        {selectedBand < 9 && (
          <p className="text-xs text-primary font-semibold mt-3 flex items-center justify-center gap-1">
            <ArrowRight className="w-3.5 h-3.5" /> See below for how to reach Band {selectedBand + 1}
          </p>
        )}
      </div>

      {/* Section tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {sections.map(s => (
          <button key={s.key} onClick={() => setOpenSection(s.key)}
            className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${openSection === s.key ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >
            <s.icon className="w-3.5 h-3.5" /> {s.label}
          </button>
        ))}
      </div>

      {/* Tips */}
      <AnimatePresence mode="wait">
        {openSection === "tips" && (
          <motion.div key="tips" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-2xl bg-muted/50 border border-border space-y-2.5"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
              {selectedBand < 9 ? `How to move from Band ${selectedBand} → ${selectedBand + 1}` : "Maintaining Band 9 Excellence"}
            </div>
            {current.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-background/60 border border-border/30">
                <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">{i + 1}</span>
                <p className="text-sm leading-relaxed">{tip}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Examples */}
        {openSection === "examples" && (
          <motion.div key="examples" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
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
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 mb-1 flex items-center gap-1"><Lightbulb className="w-3 h-3" /> Why it's better</div>
                  <p className="text-sm text-muted-foreground">{ex.why}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Mistakes */}
        {openSection === "mistakes" && (
          <motion.div key="mistakes" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            {current.mistakes.map((m, i) => (
              <div key={i} className="p-4 rounded-2xl bg-card border border-border shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-destructive mb-1">Common Mistake</div>
                    <p className="text-sm">{m.mistake}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pl-10">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">How to Fix</div>
                    <p className="text-sm text-muted-foreground">{m.fix}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Strategies */}
        {openSection === "strategies" && (
          <motion.div key="strategies" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-2xl bg-muted/50 border border-border space-y-2"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Practical Action Plan</div>
            {current.strategies.map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-background/60 border border-border/30">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${i === current.strategies.length - 1 ? "bg-amber-500/15 text-amber-600" : "bg-primary/10 text-primary"}`}>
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

/* ───── Quick Practice Quiz ───── */
const quickQuizQuestions = [
  { q: "Choose the correct word: The results were _____ significant.", options: ["statistically", "statistical", "statistics"], answer: 0 },
  { q: "Which is a synonym for 'increase'?", options: ["decline", "surge", "diminish"], answer: 1 },
  { q: "Fill the gap: He is responsible _____ managing the team.", options: ["to", "for", "with"], answer: 1 },
  { q: "Which sentence is grammatically correct?", options: ["The data shows...", "The data show...", "Both are acceptable"], answer: 2 },
  { q: "Choose the correct word: The project had a _____ impact.", options: ["profound", "profoundly", "profounds"], answer: 0 },
  { q: "Synonym for 'difficult'?", options: ["effortless", "arduous", "simple"], answer: 1 },
  { q: "Fill the gap: She has been working here _____ 2018.", options: ["for", "since", "from"], answer: 1 },
  { q: "Which word means 'to make worse'?", options: ["alleviate", "exacerbate", "mitigate"], answer: 1 },
  { q: "Choose the correct preposition: He is good _____ mathematics.", options: ["in", "on", "at"], answer: 2 },
  { q: "Synonym for 'important'?", options: ["trivial", "crucial", "minor"], answer: 1 },
  { q: "Which sentence uses the passive voice?", options: ["She wrote the book.", "The book was written by her.", "She is writing the book."], answer: 1 },
  { q: "Fill the gap: If I _____ you, I would apologise.", options: ["am", "was", "were"], answer: 2 },
  { q: "Which word means 'long-lasting'?", options: ["temporary", "enduring", "fleeting"], answer: 1 },
  { q: "Choose the correct article: She is _____ honest person.", options: ["a", "an", "the"], answer: 1 },
  { q: "Synonym for 'reduce'?", options: ["expand", "diminish", "intensify"], answer: 1 },
  { q: "Fill the gap: By 2030, scientists _____ a cure.", options: ["will find", "will have found", "find"], answer: 1 },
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
    if (currentQ + 1 >= quickQuizQuestions.length) setFinished(true);
    else { setCurrentQ(c => c + 1); setSelected(null); }
  };

  const restart = () => { setCurrentQ(0); setSelected(null); setScore(0); setFinished(false); };

  if (finished) {
    return (
      <div className="max-w-md mx-auto text-center space-y-4 p-8 rounded-2xl bg-card border border-border shadow-sm">
        <div className="text-5xl font-heading font-black text-primary">{score}/{quickQuizQuestions.length}</div>
        <p className="text-sm text-muted-foreground">Quiz completed!</p>
        <button onClick={restart} className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Try Again</button>
      </div>
    );
  }

  const q = quickQuizQuestions[currentQ];
  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="text-xs text-muted-foreground text-center font-medium">{currentQ + 1}/{quickQuizQuestions.length}</div>
      <p className="text-base font-semibold text-center">{q.q}</p>
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let style = "bg-muted hover:bg-muted/80 text-foreground";
          if (selected !== null) {
            if (i === q.answer) style = "bg-primary/15 text-primary border-primary/30 border";
            else if (i === selected) style = "bg-destructive/10 text-destructive border-destructive/30 border";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${style}`}
            >{opt}</button>
          );
        })}
      </div>
      {selected !== null && (
        <button onClick={nextQ} className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
          {currentQ + 1 >= quickQuizQuestions.length ? "See Results" : "Next"}
        </button>
      )}
    </div>
  );
};

/* ───── Tool pages config ───── */
const toolPages = [
  { id: "planner", label: "Study Planner", icon: Calendar, desc: "Generate a personalized daily study plan", component: StudyPlanner },
  { id: "paraphrase", label: "Paraphrasing Practice", icon: RefreshCw, desc: "Practice rewriting sentences — get instant feedback", component: ParaphrasingPractice },
  { id: "vocab-builder", label: "Vocabulary Builder", icon: BookMarked, desc: "Test your Uzbek → English vocabulary knowledge", component: VocabularyBuilder },
  { id: "band-helper", label: "Band Score Helper", icon: Award, desc: "Understand band levels and get targeted tips", component: BandScoreHelper },
  { id: "quick-quiz", label: "Quick Practice", icon: Zap, desc: "Short grammar and vocabulary quizzes", component: QuickPractice },
];

/* ───── Main Tools Page ───── */
const Tools = () => {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const currentTool = toolPages.find(t => t.id === activeTool);

  if (currentTool) {
    const Component = currentTool.component;
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <button onClick={() => setActiveTool(null)}
              className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6"
            >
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {toolPages.map((tool, i) => (
              <motion.div key={tool.id} {...stagger} transition={{ delay: i * 0.05 }}
                onClick={() => setActiveTool(tool.id)}
                className="group p-6 rounded-2xl border border-border bg-card hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 group-hover:from-primary/25 group-hover:to-primary/10 flex items-center justify-center mb-4 transition-colors">
                  <tool.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">{tool.label}</h3>
                <p className="text-sm text-muted-foreground mb-3">{tool.desc}</p>
                <span className="text-xs text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Tool <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
