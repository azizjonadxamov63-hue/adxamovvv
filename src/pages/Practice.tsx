import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Headphones, BookOpen, Pen, MessageCircle, Play, Pause, Square,
  ChevronRight, CheckCircle, Clock, Download, Mic, RotateCcw, ChevronDown,
  ArrowLeft, ImageIcon, Upload, Layers, Target, FileText
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { useTestProgress, statusLabel, type TestStatus } from "@/hooks/useTestProgress";
import EssayWriter from "@/components/EssayWriter";
import MyAttempts from "@/components/MyAttempts";

const StatusBadge = ({ status }: { status: TestStatus }) => {
  const cls =
    status === "completed"
      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
      : status === "in_progress"
      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
      : "bg-muted text-muted-foreground border-border";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-medium ${cls}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === "completed"
            ? "bg-emerald-500"
            : status === "in_progress"
            ? "bg-amber-500 animate-pulse"
            : "bg-muted-foreground/50"
        }`}
      />
      {statusLabel(status)}
    </span>
  );
};

const tabs = [
  { id: "listening", label: "Listening", icon: Headphones },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: Pen },
  { id: "speaking", label: "Speaking", icon: MessageCircle },
  { id: "mock", label: "Mock", icon: Layers },
  { id: "articles", label: "Articles", icon: FileText },
];

/* ═══════════════════ ARTICLES TAB ═══════════════════ */
const articles = [
  { title: "Modern Meditation", file: "/articles/Modern_Meditation.pdf" },
  { title: "Free from your phone", file: "/articles/Free_from_your_phone.pdf" },
  { title: "Living online life", file: "/articles/Living_online_life.pdf" },
  { title: "Why do we sleep", file: "/articles/Why_do_we_sleep.pdf" },
  { title: "Gone Without a Trace", file: "/articles/Gone_Without_a_Trace.pdf" },
];

const ArticlesTab = () => {
  const [open, setOpen] = useState<{ title: string; file: string } | null>(null);

  if (open) {
    return (
      <div>
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <button
            onClick={() => setOpen(null)}
            className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Articles
          </button>
          <div className="flex items-center gap-3">
            <h3 className="font-heading font-semibold text-sm md:text-base truncate">{open.title}</h3>
            <a
              href={open.file}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80"
            >
              Open in new tab
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-border overflow-hidden bg-card">
          <iframe
            src={open.file}
            title={open.title}
            className="w-full border-0"
            style={{ height: "80vh" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {articles.map((a) => (
        <div
          key={a.file}
          className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <span className="font-heading font-semibold text-sm truncate">{a.title}</span>
          </div>
          <button
            onClick={() => setOpen(a)}
            className="shrink-0 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Read
          </button>
        </div>
      ))}
    </div>
  );
};


/* ═══════════════════ LISTENING TAB ═══════════════════ */
const ListeningTab = () => {
  const navigate = useNavigate();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const { getStatus, setStatus } = useTestProgress();

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const startTest = (id: string, route: string) => {
    if (getStatus(id) === "not_started") setStatus(id, "in_progress");
    navigate(route);
  };

  const tests = [
    { id: "l1", name: "Real Exam Listening 1", route: "/listening-test", desc: "Academic · Section 1–4", difficulty: "Medium", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "l2", name: "Real Exam Listening 2", route: "/listening-test-2", desc: "Academic · Section 1–4", difficulty: "Medium", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "l3", name: "Real Exam Listening 3", route: "/listening-test-4", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l4", name: "Real Exam Listening 4", route: "/listening-test-5", desc: "Academic · Section 1–4", difficulty: "Medium", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "l5", name: "Real Exam Listening 5", route: "/listening-test-6", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l7", name: "Real Exam Listening 6", route: "/listening-test-7", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l8", name: "Real Exam Listening 7", route: "/listening-test-8", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l9", name: "Real Exam Listening 8", route: "/listening-test-9", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l10", name: "Real Exam Listening 9", route: "/listening-test-10", desc: "Academic · Section 1–4", difficulty: "Hard", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "l6", name: "Pre-Test Listening 1", route: "/listening-test-3", desc: "Academic · Section 1–4", difficulty: "Easy", duration: "30 min", sections: 4, type: "Academic", questions: 40, band: "5.0–6.5" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg">Listening Tests</h3>
        <Badge variant="secondary">{tests.length} Tests</Badge>
      </div>
      <div className="space-y-2">
        {tests.map((test, i) => {
          const isOpen = openItems.has(test.id);
          const status = getStatus(test.id);
          return (
            <motion.div
              key={test.id}
              initial={false}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => toggleItem(test.id)}
                className="w-full flex items-center justify-between px-4 sm:px-5 py-4 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="text-sm font-mono font-semibold text-muted-foreground shrink-0 w-12 sm:w-14">
                    Test {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-heading font-semibold text-sm truncate">{test.name}</h4>
                    <p className="text-xs text-muted-foreground">{test.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2 sm:ml-3">
                  <StatusBadge status={status} />
                  <Badge
                    variant={test.difficulty === "Easy" ? "secondary" : test.difficulty === "Medium" ? "default" : "destructive"}
                    className="text-[10px] hidden sm:inline-flex"
                  >
                    {test.difficulty}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] hidden md:inline-flex">
                    {test.questions} Q
                  </Badge>
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-5 pt-0 border-t border-border/50">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {test.duration}</span>
                        <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> {test.sections} sections</span>
                        <span className="flex items-center gap-1.5"><Headphones className="w-3.5 h-3.5" /> {test.type}</span>
                        <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> Target: {test.band}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => startTest(test.id, test.route)}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                        >
                          <Play className="w-4 h-4" /> Testni boshlash
                        </button>
                        {status !== "completed" ? (
                          <button
                            onClick={() => setStatus(test.id, "completed")}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-sm font-medium hover:bg-emerald-500/10 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" /> Mark as completed
                          </button>
                        ) : (
                          <button
                            onClick={() => setStatus(test.id, "not_started")}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" /> Reset progress
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      <MyAttempts type="listening" />
    </div>
  );
};

/* ═══════════════════ READING TAB ═══════════════════ */
const ReadingTab = () => {
  const navigate = useNavigate();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const { getStatus, setStatus } = useTestProgress();

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const startTest = (id: string, route: string) => {
    if (getStatus(id) === "not_started") setStatus(id, "in_progress");
    navigate(route);
  };

  const tests = [
    { id: "r1", name: "Real Exam Reading 1", route: "/reading-test", desc: "Academic · 3 Passages", difficulty: "Medium", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "r2", name: "Real Exam Reading 2", route: "/reading-test-2", desc: "Academic · 3 Passages", difficulty: "Medium", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "r3", name: "Real Exam Reading 3", route: "/reading-test-3", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "r4", name: "Real Exam Reading 4", route: "/reading-test-4", desc: "Academic · 3 Passages", difficulty: "Medium", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "6.5–8.0" },
    { id: "r5", name: "Real Exam Reading 5", route: "/reading-test-5", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "r6", name: "Real Exam Reading 6", route: "/reading-test-6", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "r7", name: "Real Exam Reading 7", route: "/reading-test-7", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "r8", name: "Real Exam Reading 8", route: "/reading-test-8", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
    { id: "r9", name: "Real Exam Reading 9", route: "/reading-test-9", desc: "Academic · 3 Passages", difficulty: "Hard", duration: "60 min", passages: 3, type: "Academic", questions: 40, band: "7.0–8.5" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-lg">Reading Tests</h3>
        <Badge variant="secondary">{tests.length} Tests</Badge>
      </div>
      <div className="space-y-2">
        {tests.map((test, i) => {
          const isOpen = openItems.has(test.id);
          const status = getStatus(test.id);
          return (
            <motion.div
              key={test.id}
              initial={false}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => toggleItem(test.id)}
                className="w-full flex items-center justify-between px-4 sm:px-5 py-4 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="text-sm font-mono font-semibold text-muted-foreground shrink-0 w-12 sm:w-14">
                    Test {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-heading font-semibold text-sm truncate">{test.name}</h4>
                    <p className="text-xs text-muted-foreground">{test.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2 sm:ml-3">
                  <StatusBadge status={status} />
                  <Badge
                    variant={test.difficulty === "Easy" ? "secondary" : test.difficulty === "Medium" ? "default" : "destructive"}
                    className="text-[10px] hidden sm:inline-flex"
                  >
                    {test.difficulty}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] hidden md:inline-flex">
                    {test.questions} Q
                  </Badge>
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-5 pt-0 border-t border-border/50">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {test.duration}</span>
                        <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> {test.passages} passages</span>
                        <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> {test.type}</span>
                        <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> Target: {test.band}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => startTest(test.id, test.route)}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                        >
                          <Play className="w-4 h-4" /> Testni boshlash
                        </button>
                        {status !== "completed" ? (
                          <button
                            onClick={() => setStatus(test.id, "completed")}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-sm font-medium hover:bg-emerald-500/10 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" /> Mark as completed
                          </button>
                        ) : (
                          <button
                            onClick={() => setStatus(test.id, "not_started")}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" /> Reset progress
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      <MyAttempts type="reading" />
    </div>
  );
};

/* ═══════════════════ WRITING TAB ═══════════════════ */
const writingTask1Topics = [
  { id: "t1-1", title: "The chart below shows the percentage of households with internet access in three countries.", image: "/images/task1-bar-internet.jpg", imageLabel: "Bar Chart — Internet Access by Country" },
  { id: "t1-2", title: "The graph below shows changes in the amount of fish caught in different areas.", image: "/images/task1-line-fish.jpg", imageLabel: "Line Graph — Fish Caught by Area" },
  { id: "t1-3", title: "The pie charts below show the main reasons for migration to and from the UK.", image: "/images/task1-pie-migration.jpg", imageLabel: "Pie Charts — UK Migration Reasons" },
  { id: "t1-4", title: "The table below shows the number of tourists visiting four countries over a 5-year period.", image: "/images/task1-table-tourists.jpg", imageLabel: "Table — Tourist Numbers" },
  { id: "t1-5", title: "The diagram below shows the process of recycling plastic bottles.", image: "/images/task1-process-recycling.jpg", imageLabel: "Process Diagram — Plastic Recycling" },
  { id: "t1-6", title: "The maps below show changes in a town center between 1980 and 2010.", image: "/images/task1-map-town.jpg", imageLabel: "Map Comparison — Town Center" },
  { id: "t1-7", title: "The bar chart shows the global sales of different types of digital games from 2000 to 2006.", image: "/images/task1-bar-games.jpg", imageLabel: "Bar Chart — Digital Game Sales" },
  { id: "t1-8", title: "The graph shows average carbon dioxide emissions per person in the United Kingdom, Sweden, Italy and Portugal.", image: "/images/task1-line-co2.jpg", imageLabel: "Line Graph — CO2 Emissions" },
  { id: "t1-9", title: "The charts below show the proportions of British students at one university getting first-class degrees.", image: "/images/task1-pie-degrees.jpg", imageLabel: "Pie Charts — First-Class Degrees" },
  { id: "t1-10", title: "The diagram below shows how solar panels work to generate electricity.", image: "/images/task1-process-solar.jpg", imageLabel: "Process Diagram — Solar Panels" },
];

const writingTask2Topics = [
  { id: "t2-1", title: "Some people believe that technology has made our lives more complicated. Others argue it has made life simpler. Discuss both views and give your own opinion." },
  { id: "t2-2", title: "In many countries, the gap between the rich and the poor is increasing. What problems does this cause and what solutions can you suggest?" },
  { id: "t2-3", title: "Some people think that the government should invest more money in public transport. Others think it is better to build more roads. Discuss both views." },
  { id: "t2-4", title: "Many people believe that social media has a negative impact on individuals and society. To what extent do you agree or disagree?" },
  { id: "t2-5", title: "Some people think children should begin formal education at a very early age. Others think they should not start until they are older. Discuss both views." },
  { id: "t2-6", title: "Environmental problems are too big for individual countries to address. It is therefore necessary for all countries to work together. To what extent do you agree?" },
  { id: "t2-7", title: "In the future, nobody will buy printed newspapers or books because they will be able to read everything online. Do you agree or disagree?" },
  { id: "t2-8", title: "Some people think that competitive sports have a positive effect on children's education. Others believe the opposite. Discuss both views and give your opinion." },
  { id: "t2-9", title: "The best way to solve traffic problems in cities is to provide free public transport 24 hours a day. To what extent do you agree or disagree?" },
  { id: "t2-10", title: "Some people believe that unpaid community service should be a compulsory part of education. To what extent do you agree or disagree?" },
];

const WritingTab = () => {
  const [writingSubTab, setWritingSubTab] = useState<"task1" | "task2">("task2");
  const [ownWritingMode, setOwnWritingMode] = useState(false);
  const [ownTopic, setOwnTopic] = useState("");
  const [ownTimerMinutes, setOwnTimerMinutes] = useState(40);
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [timerOn, setTimerOn] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [task1Image, setTask1Image] = useState<string | null>(null);
  const [task1Text, setTask1Text] = useState("");
  const [task1TimerOn, setTask1TimerOn] = useState(false);
  const [task1TimerSeconds, setTask1TimerSeconds] = useState(20 * 60);
  const [task1TimerRunning, setTask1TimerRunning] = useState(false);
  const task1TimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Fullscreen Essay Writer state
  const [writerOpen, setWriterOpen] = useState(false);
  const [writerConfig, setWriterConfig] = useState<{
    title: string;
    topic?: string;
    imageUrl?: string | null;
    minWords: number;
    minutes: number;
  }>({ title: "IELTS Writing", minWords: 250, minutes: 40 });

  const openWriter = (cfg: { title: string; topic?: string; imageUrl?: string | null; minWords: number; minutes: number }) => {
    setWriterConfig(cfg);
    setWriterOpen(true);
  };

  const topics = writingTask2Topics;
  const visibleTopics = showAllTopics ? topics : topics.slice(0, 1);
  const timerInit = 40 * 60;

  const selectTopic = (id: string) => {
    setSelectedTopic(id);
    setText("");
    setTimerOn(true);
    setTimerRunning(false);
    setTimerSeconds(timerInit);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const toggleTimer = () => {
    if (!timerOn) {
      setTimerOn(true);
      setTimerSeconds(timerInit);
      setTimerRunning(false);
    } else {
      setTimerOn(false);
      setTimerRunning(false);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      setTimerSeconds(timerInit);
    }
  };

  const startPauseTimer = () => {
    if (timerRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      setTimerRunning(false);
    } else {
      setTimerRunning(true);
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setTimerRunning(false);
    setTimerSeconds(timerInit);
  };

  const fmtTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const handleExportPDF = () => {
    if (!text.trim()) return;
    const doc = new jsPDF();
    const currentTopic = topics.find(t => t.id === selectedTopic);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("IELTS Writing Task 2", 105, 20, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100);
    if (currentTopic) {
      const topicLines = doc.splitTextToSize(currentTopic.title, 170);
      doc.text(topicLines, 20, 32);
    }
    doc.setDrawColor(200);
    doc.line(20, 44, 190, 44);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(30);
    const lines = doc.splitTextToSize(text, 170);
    doc.text(lines, 20, 54);
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(`Word count: ${wordCount}`, 20, 285);
    doc.text(`Exported: ${new Date().toLocaleString()}`, 190, 285, { align: "right" });
    doc.save("IELTS_Writing_Task2.pdf");
  };

  const goBack = () => {
    setSelectedTopic(null);
    setText("");
    setTimerOn(false);
    setTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setTimerSeconds(timerInit);
  };

  const currentTopic = topics.find(t => t.id === selectedTopic);

  // Own Writing mode view
  if (ownWritingMode && selectedTopic === "own") {
    return (
      <div className="space-y-6">
        <button onClick={() => { setSelectedTopic(null); setOwnWritingMode(false); setText(""); setTimerOn(false); setTimerRunning(false); if (timerRef.current) clearInterval(timerRef.current); timerRef.current = null; }} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to topics
        </button>
        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-heading font-semibold text-lg">Own Writing — Task 2</h3>
            <div className="flex items-center gap-2">
              {timerOn && (
                <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                  <Clock className={`w-4 h-4 ${timerSeconds <= 60 ? "text-destructive" : "text-primary"}`} />
                  <span className={`text-sm font-mono font-semibold ${timerSeconds <= 60 ? "text-destructive" : ""}`}>{fmtTime(timerSeconds)}</span>
                  <button onClick={startPauseTimer} className="p-1 rounded hover:bg-background transition-colors">
                    {timerRunning ? <Pause className="w-3.5 h-3.5 text-muted-foreground" /> : <Play className="w-3.5 h-3.5 text-muted-foreground" />}
                  </button>
                  <button onClick={resetTimer} className="p-1 rounded hover:bg-background transition-colors">
                    <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </div>
              )}
              <button onClick={toggleTimer}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${timerOn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                <Clock className="w-3.5 h-3.5 inline mr-1" />
                {timerOn ? "Timer On" : "Timer Off"}
              </button>
            </div>
          </div>

          {ownTopic && (
            <div className="p-4 rounded-xl bg-muted text-sm leading-relaxed mb-4">
              <p className="font-medium mb-2">Your Topic:</p>
              <p>{ownTopic}</p>
              <p className="mt-2 text-xs text-muted-foreground">Write at least 250 words.</p>
            </div>
          )}

          <textarea
            rows={14}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start writing your essay here..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-muted-foreground">Words: {text.split(/\s+/).filter(Boolean).length}</span>
            <div className="flex gap-2">
              <button onClick={() => {
                if (!text.trim()) return;
                const doc = new jsPDF();
                doc.setFontSize(16); doc.setFont("helvetica", "bold");
                doc.text("IELTS Writing Task 2 — Own Writing", 105, 20, { align: "center" });
                if (ownTopic) { doc.setFontSize(10); doc.setFont("helvetica", "italic"); doc.setTextColor(100); const tl = doc.splitTextToSize(ownTopic, 170); doc.text(tl, 20, 32); }
                doc.setDrawColor(200); doc.line(20, 44, 190, 44);
                doc.setFontSize(12); doc.setFont("helvetica", "normal"); doc.setTextColor(30);
                const lines = doc.splitTextToSize(text, 170); doc.text(lines, 20, 54);
                const wc = text.split(/\s+/).filter(Boolean).length;
                doc.setFontSize(9); doc.setTextColor(120);
                doc.text(`Word count: ${wc}`, 20, 285);
                doc.text(`Exported: ${new Date().toLocaleString()}`, 190, 285, { align: "right" });
                doc.save("IELTS_Writing_OwnTopic.pdf");
              }} disabled={!text.trim()}
                className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" /> Save as PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Writing area view
  if (selectedTopic && currentTopic) {
    return (
      <div className="space-y-6">
        <button onClick={goBack} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to topics
        </button>
        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-heading font-semibold text-lg">Writing Task 2</h3>
            <div className="flex items-center gap-2">
              {timerOn && (
                <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                  <Clock className={`w-4 h-4 ${timerSeconds <= 60 ? "text-destructive" : "text-primary"}`} />
                  <span className={`text-sm font-mono font-semibold ${timerSeconds <= 60 ? "text-destructive" : ""}`}>{fmtTime(timerSeconds)}</span>
                  <button onClick={startPauseTimer} className="p-1 rounded hover:bg-background transition-colors">
                    {timerRunning ? <Pause className="w-3.5 h-3.5 text-muted-foreground" /> : <Play className="w-3.5 h-3.5 text-muted-foreground" />}
                  </button>
                  <button onClick={resetTimer} className="p-1 rounded hover:bg-background transition-colors">
                    <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </div>
              )}
              <button onClick={toggleTimer}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${timerOn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                <Clock className="w-3.5 h-3.5 inline mr-1" />
                {timerOn ? "Timer On" : "Timer Off"}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-muted text-sm leading-relaxed mb-4">
            <p className="font-medium mb-2">Topic:</p>
            <p>{currentTopic.title}</p>
            <p className="mt-2 text-xs text-muted-foreground">Write at least 250 words.</p>
          </div>

          <textarea
            rows={12}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start writing your essay here..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-muted-foreground">Words: {text.split(/\s+/).filter(Boolean).length}</span>
            <div className="flex gap-2">
              <button onClick={handleExportPDF} disabled={!text.trim()}
                className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" /> Save as PDF
              </button>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Submit</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Topic selection view
  return (
    <div className="space-y-6">
      <EssayWriter
        open={writerOpen}
        onClose={() => setWriterOpen(false)}
        title={writerConfig.title}
        topic={writerConfig.topic}
        imageUrl={writerConfig.imageUrl}
        minWords={writerConfig.minWords}
        defaultMinutes={writerConfig.minutes}
      />
      <div className="flex gap-2 justify-center">
        <button onClick={() => { setWritingSubTab("task1"); setShowAllTopics(false); setSelectedTopic(null); }}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${writingSubTab === "task1" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
        >
          <Pen className="w-4 h-4 inline mr-1.5" /> Task 1
        </button>
        <button onClick={() => { setWritingSubTab("task2"); setShowAllTopics(false); setSelectedTopic(null); }}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${writingSubTab === "task2" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
        >
          <Pen className="w-4 h-4 inline mr-1.5" /> Task 2
        </button>
      </div>

      {writingSubTab === "task1" ? (
        <div className="space-y-4">
          {/* Task 1 Timer */}
          <div className="flex items-center justify-end gap-2">
            {task1TimerOn && (
              <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                <Clock className={`w-4 h-4 ${task1TimerSeconds <= 60 ? "text-destructive" : "text-primary"}`} />
                <span className={`text-sm font-mono font-semibold ${task1TimerSeconds <= 60 ? "text-destructive" : ""}`}>{fmtTime(task1TimerSeconds)}</span>
                <button onClick={() => {
                  if (task1TimerRunning) {
                    if (task1TimerRef.current) clearInterval(task1TimerRef.current);
                    task1TimerRef.current = null;
                    setTask1TimerRunning(false);
                  } else {
                    setTask1TimerRunning(true);
                    task1TimerRef.current = setInterval(() => {
                      setTask1TimerSeconds(p => { if (p <= 1) { if (task1TimerRef.current) clearInterval(task1TimerRef.current); task1TimerRef.current = null; setTask1TimerRunning(false); return 0; } return p - 1; });
                    }, 1000);
                  }
                }} className="p-1 rounded hover:bg-background transition-colors">
                  {task1TimerRunning ? <Pause className="w-3.5 h-3.5 text-muted-foreground" /> : <Play className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
                <button onClick={() => { if (task1TimerRef.current) clearInterval(task1TimerRef.current); task1TimerRef.current = null; setTask1TimerRunning(false); setTask1TimerSeconds(20 * 60); }} className="p-1 rounded hover:bg-background transition-colors">
                  <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
            )}
            <button onClick={() => { setTask1TimerOn(!task1TimerOn); if (task1TimerOn) { if (task1TimerRef.current) clearInterval(task1TimerRef.current); task1TimerRef.current = null; setTask1TimerRunning(false); setTask1TimerSeconds(20 * 60); } }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${task1TimerOn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              <Clock className="w-3.5 h-3.5 inline mr-1" /> 20 min Timer
            </button>
          </div>

          {/* Split Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[500px]">
            {/* Left: Image */}
            <div className="rounded-2xl border border-border bg-card p-4 flex flex-col">
              <h4 className="font-heading font-semibold text-sm mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-primary" /> Task Image
              </h4>
              <input type="file" ref={fileInputRef} accept="image/*" className="hidden" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) { const url = URL.createObjectURL(file); setTask1Image(url); }
              }} />
              {task1Image ? (
                <div className="flex-1 flex flex-col">
                  <img src={task1Image} alt="Task 1" className="w-full max-h-[400px] object-contain rounded-xl border border-border" />
                  <button onClick={() => { setTask1Image(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                    className="mt-3 text-xs text-destructive font-medium hover:underline self-center"
                  >Remove image</button>
                </div>
              ) : (
                <div onClick={() => fileInputRef.current?.click()}
                  className="flex-1 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border hover:border-primary/40 cursor-pointer transition-colors bg-muted/30"
                >
                  <Upload className="w-10 h-10 text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">Click to upload chart, graph, or diagram</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>

            {/* Right: Writing Area */}
            <div className="rounded-2xl border border-border bg-card p-4 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <h4 className="font-heading font-semibold text-sm flex items-center gap-2">
                  <Pen className="w-4 h-4 text-primary" /> Your Response
                </h4>
                <button
                  onClick={() => openWriter({
                    title: "IELTS Writing Task 1",
                    topic: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
                    imageUrl: task1Image,
                    minWords: 150,
                    minutes: 20,
                  })}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" /> Open Writing Window
                </button>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Summarise the information by selecting and reporting the main features. Write at least 150 words.</p>
              <textarea
                rows={16}
                value={task1Text}
                onChange={(e) => setTask1Text(e.target.value)}
                placeholder="Start writing your Task 1 response here..."
                className="flex-1 w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
              <div className="flex items-center justify-between mt-3">
                <span className={`text-sm font-medium ${task1Text.split(/\s+/).filter(Boolean).length >= 150 ? "text-primary" : "text-muted-foreground"}`}>
                  Words: {task1Text.split(/\s+/).filter(Boolean).length} / 150
                </span>
                <button onClick={() => {
                  if (!task1Text.trim()) return;
                  const doc = new jsPDF();
                  doc.setFontSize(16); doc.setFont("helvetica", "bold");
                  doc.text("IELTS Writing Task 1", 105, 20, { align: "center" });
                  doc.setFontSize(12); doc.setFont("helvetica", "normal"); doc.setTextColor(30);
                  const lines = doc.splitTextToSize(task1Text, 170);
                  doc.text(lines, 20, 36);
                  const wc = task1Text.split(/\s+/).filter(Boolean).length;
                  doc.setFontSize(9); doc.setTextColor(120);
                  doc.text(`Word count: ${wc}`, 20, 285);
                  doc.save("IELTS_Writing_Task1.pdf");
                }} disabled={!task1Text.trim()}
                  className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" /> Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <h3 className="font-heading font-semibold text-lg text-center">Choose a Topic</h3>

          {/* Own Writing Mode Card */}
          <div className="max-w-2xl mx-auto">
            <div className="p-5 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 hover:border-primary/50 transition-colors">
              <h4 className="font-heading font-semibold text-base mb-3 flex items-center gap-2">
                <Pen className="w-4 h-4 text-primary" /> Own Writing Mode
              </h4>
              <p className="text-sm text-muted-foreground mb-4">Set your own topic and timer, then write freely.</p>
              <div className="space-y-3">
                <input
                  type="text"
                  value={ownTopic}
                  onChange={(e) => setOwnTopic(e.target.value)}
                  placeholder="Enter your own essay topic (optional)..."
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <div className="flex items-center gap-3">
                  <label className="text-sm text-muted-foreground whitespace-nowrap">Timer:</label>
                  <select
                    value={ownTimerMinutes}
                    onChange={(e) => setOwnTimerMinutes(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value={20}>20 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={40}>40 minutes</option>
                    <option value={50}>50 minutes</option>
                    <option value={60}>60 minutes</option>
                    <option value={90}>90 minutes</option>
                  </select>
                  <button onClick={() => {
                    openWriter({
                      title: "IELTS Writing — Own Topic",
                      topic: ownTopic || undefined,
                      minWords: 250,
                      minutes: ownTimerMinutes,
                    });
                  }}
                    className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2 ml-auto"
                  >
                    <Play className="w-4 h-4" /> Start Writing
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center"><span className="bg-background px-4 text-xs text-muted-foreground">or choose a preset topic</span></div>
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            {visibleTopics.map((topic, i) => (
              <motion.div key={topic.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors cursor-pointer"
                onClick={() => openWriter({ title: "IELTS Writing Task 2", topic: topic.title, minWords: 250, minutes: 40 })}
              >
                <p className="text-sm leading-relaxed">{topic.title}</p>
                <p className="text-xs text-primary font-medium mt-2 flex items-center gap-1">
                  <Play className="w-3 h-3" /> Start writing
                </p>
              </motion.div>
            ))}
          </div>
          {!showAllTopics && (
            <div className="text-center">
              <button onClick={() => setShowAllTopics(true)}
                className="px-6 py-3 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 transition-colors inline-flex items-center gap-2"
              >
                <ChevronDown className="w-4 h-4" /> Show more topics
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

/* ═══════════════════ SPEAKING TAB ═══════════════════ */

// Categorized Speaking Data
const speakingCategories = {
  part1: [
    {
      category: "Family & Friends",
      icon: "👨‍👩‍👧‍👦",
      questions: [
        { id: "sp1-1", q: "Do you have a large family?", sample: "Yes, I come from a fairly large family with two older brothers and a younger sister. We've always been very close-knit, and despite everyone having busy schedules, we make it a priority to get together every weekend for a family meal. These gatherings are something I truly cherish because they keep our bond strong. My parents have always emphasized the importance of family unity, which is why we remain so connected even as adults. I feel very fortunate to have such a supportive and loving family around me." },
        { id: "sp1-1b", q: "How often do you see your extended family?", sample: "We usually have family gatherings during holidays and special occasions like Navruz or weddings, which happens roughly every few months. These events bring together aunts, uncles, and cousins from different cities, and it's always a joyful reunion. My grandmother's house is typically the meeting point, and she prepares an incredible spread of traditional dishes. I think these gatherings are essential because they help younger family members stay connected to their roots. Even though modern life keeps everyone busy, we always find time for these meaningful get-togethers." },
        { id: "sp1-1c", q: "Who are you closest to in your family?", sample: "I would say I'm closest to my older brother because we grew up sharing a room and spending most of our time together. He has always been my biggest supporter and someone I turn to for advice on important decisions. We share similar interests in technology and sports, which gives us plenty to talk about. Even now that we live in different cities, we video-call each other almost every day. He's not just a brother to me but also my best friend, and I'm grateful for the bond we share." },
        { id: "sp1-1d", q: "Do you prefer spending time with family or friends?", sample: "Honestly, I value both equally but in different ways. With my family, I feel a deep sense of comfort and belonging — there's no need to pretend or put on a facade. With friends, on the other hand, I enjoy the excitement of shared adventures and discovering new experiences together. I think family provides emotional security while friendships add variety and fun to life. Ideally, I try to maintain a healthy balance between the two, dedicating weekends to family and evenings to catching up with friends." },
      ],
    },
    {
      category: "Education",
      icon: "🎓",
      questions: [
        { id: "sp1-2", q: "What subject did you enjoy most at school?", sample: "I was particularly fond of English literature because it opened doors to entirely different worlds through storytelling. Each novel or poem we studied offered unique cultural perspectives and taught me to think analytically about human nature. My teacher made the lessons incredibly engaging by encouraging lively class discussions and creative writing assignments. The skills I developed — critical thinking, empathy, and articulate expression — have proven invaluable throughout my academic and professional career. Looking back, I believe English literature shaped who I am today more than any other subject." },
        { id: "sp1-2b", q: "Do you think education is important?", sample: "Absolutely, I believe education is one of the most powerful tools for personal and societal development. It goes far beyond memorizing facts — it teaches critical thinking, problem-solving, and the ability to communicate effectively with others. An educated population is better equipped to make informed decisions, contribute to economic growth, and foster social harmony. Moreover, education opens doors to opportunities that might otherwise remain inaccessible, particularly for people from disadvantaged backgrounds. I think every country should invest heavily in making quality education accessible to all citizens." },
        { id: "sp1-2c", q: "Do you prefer studying alone or in a group?", sample: "I generally prefer studying alone because I can concentrate better and work at my own pace without distractions. When I study independently, I can focus deeply on difficult concepts and take breaks whenever I need them. However, I also recognize the value of group study for subjects that require discussion and different perspectives, such as literature or social sciences. Group sessions are excellent for brainstorming ideas and clarifying doubts through peer explanations. So my approach really depends on the subject matter and the type of preparation I need." },
        { id: "sp1-2d", q: "What changes would you like to see in the education system?", sample: "I think the education system could benefit greatly from placing more emphasis on practical skills and real-world applications rather than rote memorization. Students should learn financial literacy, emotional intelligence, and digital skills alongside traditional academic subjects. Additionally, I believe there should be more flexibility for students to explore their interests through elective courses and project-based learning. The assessment system also needs reform — continuous evaluation would be far more effective than high-stakes final exams. These changes would produce more well-rounded, adaptable graduates who are better prepared for modern challenges." },
      ],
    },
    {
      category: "Technology",
      icon: "📱",
      questions: [
        { id: "sp1-3", q: "How often do you use your phone?", sample: "I use my smartphone quite frequently throughout the day, primarily for communication, navigation, and work-related tasks like checking emails and managing my schedule. In the morning, I typically check news updates and messages, and during work hours it serves as an essential productivity tool. However, I've become increasingly conscious about my screen time and try to limit recreational use, especially social media scrolling, to maintain a healthy balance. In the evenings, I make a deliberate effort to put my phone away and engage in offline activities like reading or spending time with family." },
        { id: "sp1-3b", q: "What is your favorite app?", sample: "My favorite app would have to be a language learning platform called Duolingo because it makes studying incredibly convenient and genuinely enjoyable with its gamified approach. I use it daily for about twenty minutes to practice vocabulary and grammar in Spanish, and the streak system keeps me motivated to maintain consistency. What I appreciate most is how it breaks down complex language concepts into bite-sized, manageable lessons that fit perfectly into my busy schedule. The app also uses spaced repetition, which has been scientifically proven to improve long-term retention. It's remarkable how much progress I've made just by using this single app regularly." },
        { id: "sp1-3c", q: "Do you think people spend too much time on their phones?", sample: "Yes, I definitely think excessive phone usage has become a widespread issue in modern society. Many people, myself included at times, find themselves mindlessly scrolling through social media feeds or watching short videos for hours without realizing how much time has passed. This overuse can lead to reduced face-to-face interactions, poor sleep quality, and even anxiety or depression in some cases. I've noticed that younger generations especially struggle with setting healthy boundaries around their device usage. While smartphones are incredibly useful tools, I believe we all need to be more intentional about how and when we use them." },
      ],
    },
    {
      category: "Health & Fitness",
      icon: "🏃",
      questions: [
        { id: "sp1-4", q: "Do you exercise regularly?", sample: "Yes, I make it a point to exercise at least four times a week because I've experienced firsthand how much it improves both my physical and mental well-being. I alternate between jogging in the morning, swimming on weekends, and yoga sessions in the evening, which keeps my routine varied and interesting. Regular exercise helps me manage stress, sleep better at night, and maintain my energy levels throughout the day. I started this habit about three years ago when I noticed I was feeling sluggish and unfocused at work. Since then, it has become such an integral part of my lifestyle that I genuinely feel incomplete on days when I miss a workout." },
        { id: "sp1-4b", q: "What do you do to stay healthy?", sample: "Apart from regular exercise, I focus on maintaining a balanced diet rich in fruits, vegetables, lean proteins, and whole grains while minimizing processed foods and sugary drinks. I also prioritize getting seven to eight hours of quality sleep every night, which I've found makes an enormous difference in my overall mood and productivity. Staying hydrated by drinking plenty of water throughout the day is another simple yet effective habit I follow. Additionally, I practice mindfulness meditation for about ten minutes each morning to keep my stress levels in check. I believe that good health is a holistic combination of physical activity, proper nutrition, adequate rest, and mental wellness." },
        { id: "sp1-4c", q: "How important is a healthy diet to you?", sample: "A healthy diet is extremely important to me because I've noticed a direct correlation between what I eat and how I feel both physically and mentally. When I consume nutritious, whole foods, I have significantly more energy, better concentration, and a more positive mood throughout the day. Conversely, on days when I indulge in junk food, I tend to feel lethargic and unfocused. I try to cook most of my meals at home so I have full control over the ingredients and portions. While I do allow myself occasional treats because I believe in balance rather than strict restriction, my overall dietary choices prioritize nourishment and long-term health." },
      ],
    },
    {
      category: "Food & Cooking",
      icon: "🍕",
      questions: [
        { id: "sp1-5", q: "What is your favorite type of food?", sample: "I'm quite partial to Mediterranean cuisine, particularly Italian food, because of its emphasis on fresh, high-quality ingredients and bold, comforting flavors. Dishes like homemade pasta with fresh basil, ripe tomatoes, and quality olive oil are simple yet incredibly satisfying. What I love most about Mediterranean cooking is that it manages to be both delicious and nutritious, with its focus on vegetables, whole grains, and healthy fats. I first fell in love with this cuisine during a trip to Rome, where I experienced authentic Italian cooking at a small family-run trattoria. Since then, I've been experimenting with Mediterranean recipes at home and it has become my go-to comfort food." },
        { id: "sp1-5b", q: "Do you enjoy cooking?", sample: "Yes, I find cooking to be incredibly therapeutic and one of my favorite ways to unwind after a long day at work. There's something deeply satisfying about transforming raw ingredients into a delicious meal that I can share with family and friends. I especially enjoy experimenting with new recipes on weekends, trying dishes from different cuisines around the world. The process of following a recipe, adjusting seasonings to taste, and presenting the final dish gives me a sense of accomplishment. I've also found that cooking at home is not only healthier but also more economical than eating out regularly, which is an added bonus." },
        { id: "sp1-5c", q: "Do you prefer eating at home or in restaurants?", sample: "While I appreciate the convenience and social atmosphere of restaurants, I generally prefer eating at home because I have full control over the ingredients and cooking methods. Home-cooked meals tend to be healthier, fresher, and tailored exactly to my taste preferences. That said, I do enjoy dining out on special occasions or when I want to try cuisines that are difficult to prepare at home, like sushi or Thai food. Restaurants also offer a wonderful opportunity to spend quality time with friends in a relaxed setting without worrying about cooking or cleaning. So I'd say I prefer a balanced approach — home cooking during the week and occasional restaurant visits on weekends." },
      ],
    },
    {
      category: "Travel",
      icon: "✈️",
      questions: [
        { id: "sp1-6", q: "Do you like traveling?", sample: "Absolutely, I'm an avid traveler and consider exploring new destinations one of the most enriching experiences in life. Traveling allows me to step outside my comfort zone, immerse myself in diverse cultures, taste different cuisines, and gain perspectives that I simply couldn't get from books or documentaries. Each trip teaches me something new about the world and about myself — whether it's navigating a bustling market in Istanbul or hiking through serene mountain trails in Switzerland. I try to travel at least twice a year, combining both domestic and international destinations. These experiences create lasting memories and stories that I treasure far more than any material possession." },
        { id: "sp1-6b", q: "What was the last place you visited?", sample: "The last place I visited was Istanbul, Turkey, and it was an absolutely mesmerizing experience that exceeded all my expectations. The city's unique position straddling two continents gives it an extraordinary blend of European sophistication and Asian warmth. I was particularly captivated by the stunning architecture of the Hagia Sophia and the Blue Mosque, and the Grand Bazaar was a sensory overload in the best possible way. The Turkish cuisine was exceptional — I still dream about the fresh kebabs, baklava, and strong Turkish coffee I enjoyed at local eateries. It's a city I would happily revisit because I feel there's still so much more to discover and experience there." },
        { id: "sp1-6c", q: "Do you prefer traveling alone or with others?", sample: "I enjoy both styles of travel for different reasons, but if I had to choose, I'd lean slightly toward traveling with close friends or family. Group travel brings shared laughter, collective memories, and the practical advantage of splitting costs. However, solo travel offers unmatched freedom — I can change plans spontaneously, spend as much time as I want at a particular site, and truly reflect on my experiences. I've done a few solo trips and found them incredibly empowering and eye-opening. Ultimately, the choice depends on the destination and purpose; some places feel more meaningful when shared, while others are best experienced in quiet solitude." },
      ],
    },
    {
      category: "Work",
      icon: "💼",
      questions: [
        { id: "sp1-7", q: "What do you do for a living?", sample: "I work as a software developer for a mid-sized technology company, where my primary responsibilities involve designing, building, and maintaining web applications. My typical day involves collaborating with a team of designers and fellow developers to create user-friendly digital solutions for our clients. What I find most rewarding about my job is the constant learning — technology evolves rapidly, so there's always a new framework, language, or methodology to explore. The problem-solving aspect of programming gives me a deep sense of satisfaction, especially when I manage to find elegant solutions to complex challenges. Overall, I consider myself fortunate to work in a field that I'm genuinely passionate about." },
        { id: "sp1-7b", q: "What would be your ideal job?", sample: "My ideal job would combine my technical skills with my passion for education — perhaps developing innovative educational technology that makes quality learning accessible to everyone regardless of their background or location. I'd love to work on platforms that use artificial intelligence to personalize the learning experience for each student. The role would involve creative problem-solving, collaboration with educators and designers, and the satisfaction of knowing my work directly impacts people's lives. Flexible working arrangements and opportunities for continuous professional development would also be essential components. Ultimately, I want a career that feels meaningful and allows me to contribute positively to society." },
      ],
    },
    {
      category: "Weather & Seasons",
      icon: "🌤️",
      questions: [
        { id: "sp1-8", q: "Do you prefer hot or cold weather?", sample: "I generally prefer warm weather because it allows me to spend more time outdoors engaging in activities like hiking, cycling, and picnicking in the park. There's something uplifting about sunshine and blue skies that instantly boosts my mood and energy levels. That said, I do appreciate the coziness that cold weather brings — wrapping up in a warm blanket with a cup of hot chocolate while watching snow fall outside the window has its own special charm. Each season brings unique pleasures, and I think the variety is what makes life interesting. If I had to live in one climate permanently, though, I'd choose a Mediterranean-style climate with mild winters and warm, dry summers." },
        { id: "sp1-8b", q: "What is your favorite season?", sample: "My favorite season is autumn because I find the transition from summer's intense heat to cooler, crisp temperatures absolutely refreshing and invigorating. The changing colors of the leaves — from green to brilliant shades of gold, orange, and crimson — create breathtaking scenery that I never tire of admiring. Autumn also brings a sense of new beginnings, with the start of the academic year and the anticipation of upcoming holidays. I love the seasonal foods associated with autumn, like pumpkin dishes, warm apple cider, and cinnamon-spiced desserts. There's a certain romantic and nostalgic quality to autumn evenings that makes it the most atmospheric and inspiring season for me." },
      ],
    },
    {
      category: "Hobbies & Leisure",
      icon: "🎨",
      questions: [
        { id: "sp1-9", q: "How do you usually spend your weekends?", sample: "I try to strike a balance between relaxation and productive activities during my weekends. Saturday mornings typically begin with a jog in the park followed by a healthy brunch, and then I dedicate the afternoon to hobbies like reading, painting, or learning a new recipe. Evenings are usually reserved for socializing — I might meet friends for dinner, watch a movie together, or simply have a long video call with relatives who live far away. Sundays are quieter and more reflective; I use them for meal prepping, planning the week ahead, and catching up on any personal projects. I believe having this structured yet flexible weekend routine helps me recharge and start Monday feeling refreshed and motivated." },
        { id: "sp1-10", q: "What type of music do you enjoy?", sample: "I have quite an eclectic taste in music that varies depending on my mood and what I'm doing at the time. For studying or focused work, I prefer classical music or lo-fi beats because they help me concentrate without being distracting. When I'm exercising or need an energy boost, I gravitate toward upbeat pop and hip-hop tracks that keep me motivated. Jazz and bossa nova are my go-to choices for relaxation, especially during quiet evenings at home. I also enjoy discovering music from different cultures — recently I've been exploring traditional Japanese instruments and Latin American folk music, which offer such rich and unique sonic experiences." },
        { id: "sp1-11", q: "Do you prefer indoor or outdoor activities?", sample: "I enjoy both indoor and outdoor activities, but my preference largely depends on the weather and my energy levels. On pleasant, sunny days, I'm drawn to outdoor pursuits like hiking, cycling, or simply taking long walks through the city to explore new neighborhoods and parks. These activities provide fresh air, vitamin D, and a wonderful connection with nature that I find deeply rejuvenating. On rainy or cold days, however, I'm perfectly content staying indoors — reading a good book, experimenting with new recipes in the kitchen, or playing board games with friends. I think the key to a fulfilling lifestyle is maintaining variety and not limiting yourself exclusively to one type of activity." },
      ],
    },
  ],
  part2: [
    { id: "sp2-1", prompt: "Describe a place you would like to visit in the future.", points: ["where it is", "how you know about it", "what you would like to do there", "and explain why you want to visit this place"], sample: "I've been dreaming of visiting Kyoto, Japan for several years now. I first learned about it through a documentary about Japanese culture and was immediately captivated by the stunning temples, traditional tea ceremonies, and beautiful cherry blossoms. I would love to explore the Fushimi Inari shrine with its thousands of vermillion torii gates, try authentic Japanese cuisine at local restaurants, and perhaps attend a traditional geisha performance in the Gion district. The reason I'm so drawn to Kyoto is that it represents a perfect harmony between ancient traditions and modern life, which I find absolutely fascinating and inspiring.", category: "Places" },
    { id: "sp2-2", prompt: "Describe a teacher who influenced you.", points: ["who this teacher was", "what subject they taught", "what was special about them", "and explain how they influenced you"], sample: "I'd like to talk about my high school English teacher, Mrs. Johnson, who truly transformed my approach to learning and self-expression. She taught English literature and was remarkable for her ability to make classic texts feel relevant and engaging to teenagers who might otherwise find them boring. What set her apart was her genuine passion for her subject, her patience with struggling students, and her unwavering belief that every student had untapped potential. She influenced me profoundly by encouraging me to think critically, question assumptions, and express my ideas confidently through writing and class discussions. The skills she helped me develop have proven invaluable throughout my academic and professional life.", category: "People" },
    { id: "sp2-3", prompt: "Describe a piece of technology you find useful.", points: ["what it is", "when you got it", "how often you use it", "and explain why you find it useful"], sample: "The piece of technology I find most indispensable in my daily life is my tablet, which I purchased about two years ago during a sale. I use it virtually every day for a wide variety of purposes — from reading e-books and taking notes during meetings to video-calling family members who live abroad. What makes it particularly useful is that it bridges the gap between a smartphone and a laptop; it's portable enough to carry everywhere in my bag yet has a screen large enough for productive work like editing documents and watching educational videos. The battery life is exceptional, lasting an entire day on a single charge, which means I never have to worry about running out of power during important tasks.", category: "Objects" },
    { id: "sp2-4", prompt: "Describe a festival or celebration in your country.", points: ["what the festival is", "when it takes place", "what people do during it", "and explain why it is important"], sample: "One of the most significant celebrations in my country is Navruz, which marks the arrival of spring and the new year according to the ancient solar calendar. It takes place on March 21st and is celebrated with tremendous enthusiasm and joy across the entire nation. Families prepare traditional dishes like sumalak — a sweet wheat paste cooked overnight — and gather for elaborate festive meals that bring together multiple generations. People wear new clothes, visit relatives, clean their homes thoroughly, and participate in various cultural activities including traditional music, dancing, and horse riding competitions. Navruz is profoundly important because it represents renewal, hope, and the triumph of light over darkness, connecting modern citizens to their rich cultural heritage.", category: "Events" },
    { id: "sp2-5", prompt: "Describe a book that you have recently read.", points: ["what the book was", "what it was about", "why you decided to read it", "and explain how you felt about it"], sample: "I recently finished reading 'Sapiens: A Brief History of Humankind' by Yuval Noah Harari, and it was genuinely one of the most thought-provoking books I've ever encountered. The book traces the entire history of our species from the emergence of Homo sapiens in Africa to the present day, exploring how we came to dominate the planet through cognitive, agricultural, and scientific revolutions. I decided to read it after several friends recommended it enthusiastically and I saw it consistently ranked among the best non-fiction books of the decade. What struck me most was how Harari challenges deeply held assumptions about progress, happiness, and the future of humanity with compelling arguments and accessible prose. It fundamentally changed how I view human civilization and our place in the natural world.", category: "Media" },
    { id: "sp2-6", prompt: "Describe a skill you learned as a child.", points: ["what the skill was", "who taught you", "how you learned it", "and explain how it has helped you"], sample: "As a child, I learned to play chess from my grandfather, who was a passionate player and had competed in regional tournaments during his youth. He patiently taught me the rules and basic strategies over many weekends, starting with simple piece movements and gradually introducing more complex concepts like opening theory and endgame techniques. The learning process was challenging but incredibly rewarding — each game revealed new patterns and possibilities that kept me fascinated. This skill has helped me enormously in my adult life because chess develops strategic thinking, patience, and the ability to anticipate consequences before making decisions. These qualities have transferred directly to my professional career, where thoughtful planning and analytical reasoning are essential for success.", category: "Skills" },
    { id: "sp2-7", prompt: "Describe a time you helped someone.", points: ["who you helped", "what the situation was", "what you did", "and explain how you felt afterwards"], sample: "Last year, I helped an elderly neighbor named Mrs. Karimova who had been struggling with her weekly grocery shopping after breaking her ankle in a fall. When I noticed she hadn't been outside for several days and learned about her situation from another neighbor, I immediately offered to do her grocery runs every week until she fully recovered. For about two months, I would visit her every Saturday morning, take her shopping list, and carefully select everything she needed from the local market. The experience gave me a profound sense of fulfillment and reminded me how small acts of kindness can make an enormous difference in someone's life. Mrs. Karimova was incredibly grateful and has since become almost like a grandmother figure to me.", category: "Experiences" },
  ],
  part3: [
    {
      category: "Technology & Communication",
      icon: "💻",
      questions: [
        { id: "sp3-1", q: "How has technology changed the way people communicate?", sample: "Technology has fundamentally and irreversibly transformed communication in numerous ways over the past two decades. Social media platforms, instant messaging apps, and video conferencing tools have made it possible to maintain relationships across vast distances in real-time, something that would have been unimaginable just a generation ago. However, this digital revolution has also raised legitimate concerns about the quality of face-to-face interactions, with many people now preferring to text rather than have a proper conversation. The depth of personal connections may be suffering as we accumulate hundreds of online 'friends' while potentially neglecting the relationships that truly matter. Despite these drawbacks, I believe technology has been overwhelmingly positive for communication, particularly for families separated by geography and for professional collaboration across different time zones." },
        { id: "sp3-2", q: "Do you think online education will replace traditional classrooms?", sample: "While online education has convincingly demonstrated its viability and offers remarkable flexibility that traditional classrooms simply cannot match, I believe it will ultimately complement rather than completely replace in-person learning. The social interaction, hands-on laboratory experiences, spontaneous classroom discussions, and immediate teacher feedback that physical classrooms provide are extremely difficult to replicate entirely in a virtual environment. Students learn not only from the curriculum but also from each other — the informal conversations, group projects, and playground interactions are crucial for developing social skills and emotional intelligence. That said, a hybrid model that combines the convenience of online learning with the richness of face-to-face instruction seems to be the most promising direction for the future of education." },
        { id: "sp3-2b", q: "What are the dangers of artificial intelligence?", sample: "Artificial intelligence presents several significant dangers that society must carefully address as the technology continues to advance at a breathtaking pace. Perhaps the most immediate concern is job displacement — as AI systems become increasingly capable, millions of workers in manufacturing, transportation, customer service, and even creative fields could find their roles automated. There are also serious ethical concerns about bias in AI algorithms, which can perpetuate and even amplify existing social inequalities if the training data reflects historical prejudices. Privacy is another major issue, as AI-powered surveillance and data analysis tools give governments and corporations unprecedented ability to monitor individuals. Finally, the development of autonomous weapons and the potential for AI to be used in cyberattacks represent existential-level threats that require urgent international cooperation and regulation." },
        { id: "sp3-2c", q: "Should children be limited in their use of technology?", sample: "I strongly believe that children should have reasonable limits placed on their technology usage, not to deprive them of valuable learning tools, but to ensure healthy development in all areas of their lives. Excessive screen time has been linked to sleep disruption, reduced physical activity, attention difficulties, and even social anxiety in young people. However, an outright ban would be counterproductive in today's digital world — children need digital literacy skills to succeed in modern education and future careers. The key is finding a balanced approach where parents set clear boundaries, such as no screens during meals or before bedtime, while actively engaging with their children about what they're consuming online. Teaching children to be mindful and intentional about their technology use is far more effective than imposing strict restrictions they'll likely resist." },
      ],
    },
    {
      category: "Environment",
      icon: "🌍",
      questions: [
        { id: "sp3-3", q: "What can individuals do to protect the environment?", sample: "Individuals can make a surprisingly significant impact on environmental protection through conscious, consistent daily choices that collectively create powerful change. Reducing single-use plastic consumption, opting for public transportation or cycling instead of driving, supporting sustainable and locally-sourced businesses, and being mindful of energy and water consumption at home are all practical steps anyone can take immediately. Additionally, adopting a more plant-based diet, even partially, can substantially reduce one's carbon footprint since the meat industry is one of the largest contributors to greenhouse gas emissions. Beyond personal habits, raising awareness within one's community through social media, local events, and conversations can create a ripple effect that amplifies these individual efforts significantly. The most important thing is to start somewhere, however small, because every positive action contributes to a larger movement for environmental sustainability." },
        { id: "sp3-3b", q: "Do you think governments are doing enough to combat climate change?", sample: "Frankly, I believe most governments around the world are not doing nearly enough to combat climate change with the urgency and scale that the crisis demands. While many countries have signed international agreements like the Paris Accord and announced ambitious carbon reduction targets, the actual implementation and enforcement of these commitments has been disappointingly slow and inconsistent. Political short-termism is a major obstacle — elected officials often prioritize economic growth and immediate voter concerns over long-term environmental policies whose benefits may not be visible during their term in office. The influence of fossil fuel industries on policy-making through lobbying and campaign contributions further complicates genuine progress. I think governments need to invest massively in renewable energy infrastructure, impose stricter regulations on industrial emissions, and create economic incentives that make sustainable choices the default option for businesses and consumers alike." },
        { id: "sp3-3c", q: "How can cities become more environmentally friendly?", sample: "Cities can become significantly more environmentally friendly by implementing comprehensive strategies that address transportation, energy, waste management, and urban planning simultaneously. Investing in efficient, affordable public transportation networks and creating extensive cycling infrastructure would dramatically reduce the carbon emissions from private vehicles that currently choke urban areas. Buildings should be retrofitted with energy-efficient insulation, solar panels, and smart systems that minimize electricity and heating waste. Green spaces — parks, rooftop gardens, urban forests — not only absorb carbon dioxide but also reduce the urban heat island effect and improve residents' mental health. Implementing strict recycling programs, composting initiatives, and circular economy principles for waste management would also make a tremendous difference. Ultimately, the most sustainable cities will be those designed around people rather than cars, with mixed-use neighborhoods where residents can live, work, and shop within walking distance." },
      ],
    },
    {
      category: "Health & Society",
      icon: "🏥",
      questions: [
        { id: "sp3-4", q: "Why has mental health awareness increased?", sample: "The increase in mental health awareness can be attributed to several converging factors that have shifted public perception dramatically over the past decade. Celebrity advocacy and high-profile figures speaking openly about their struggles with depression, anxiety, and other conditions have helped normalize these conversations and destigmatize seeking professional help. Social media campaigns like World Mental Health Day and platforms that share personal stories have created supportive communities where people feel safe discussing their experiences. Growing scientific research demonstrating clear links between mental and physical health has encouraged healthcare systems to adopt a more holistic approach to patient well-being. The COVID-19 pandemic also played a significant role, as lockdowns and social isolation brought mental health challenges to the forefront of public consciousness. I believe this increased awareness represents genuine progress, though there is still much work to be done in making mental health services truly accessible and affordable for everyone." },
        { id: "sp3-5", q: "Do you think remote work will become more common?", sample: "I firmly believe remote work will continue to expand significantly, particularly in knowledge-based industries like technology, finance, marketing, and creative services. The pandemic served as an unprecedented global experiment that convincingly demonstrated productivity can be maintained — and in many cases improved — outside traditional office environments. Employees overwhelmingly value the flexibility, reduced commuting time, and improved work-life balance that remote work provides, making it a crucial factor in attracting and retaining talent. However, I think a fully remote model presents challenges for team cohesion, spontaneous collaboration, and mentoring junior employees. Therefore, a hybrid model combining two or three days in the office with remote work for the remainder seems most likely to become the standard arrangement. Companies that resist this shift and insist on full-time office attendance will increasingly struggle to compete for the best talent." },
        { id: "sp3-5b", q: "What are the biggest health challenges facing young people today?", sample: "Young people today face a unique combination of health challenges that previous generations didn't encounter to the same degree, with mental health concerns sitting at the very top of the list. The constant pressure of social media comparison, academic competition, and economic uncertainty has contributed to unprecedented rates of anxiety, depression, and burnout among teenagers and young adults. Sedentary lifestyles driven by screen-based entertainment and desk-bound work have led to increasing rates of obesity, poor posture, and related chronic conditions at younger ages than ever before. Sleep deprivation, often caused by late-night phone usage and irregular schedules, further compounds both physical and mental health problems. Additionally, the easy availability of processed fast food and sugary drinks makes maintaining a healthy diet more challenging despite greater awareness of nutritional science. Addressing these interconnected challenges requires a comprehensive approach involving education, healthcare accessibility, and supportive community structures." },
      ],
    },
    {
      category: "Culture & Traditions",
      icon: "🎭",
      questions: [
        { id: "sp3-6", q: "Is it important to preserve traditional customs?", sample: "I absolutely believe preserving traditional customs is vital for maintaining cultural identity, social cohesion, and a sense of historical continuity in our rapidly globalizing world. Traditional customs serve as a living connection to our ancestors' wisdom, values, and artistic expressions that have been refined and passed down through countless generations. They provide communities with shared rituals and celebrations that strengthen bonds between people and give individuals a profound sense of belonging and rootedness. However, preservation doesn't mean rigid, unchanging repetition — the healthiest traditions are those that adapt organically to contemporary contexts while retaining their essential meaning and spirit. The real challenge lies in finding a thoughtful balance between honoring the past and embracing the innovations and perspectives that modern life brings, ensuring that traditions remain relevant and meaningful rather than becoming empty obligations." },
        { id: "sp3-6b", q: "How has globalization affected local cultures?", sample: "Globalization has had a profoundly complex and somewhat paradoxical impact on local cultures around the world, bringing both opportunities and genuine threats. On one hand, the free flow of information, media, and people across borders has created unprecedented cultural exchange, allowing individuals to appreciate and learn from diverse traditions, cuisines, art forms, and philosophies. On the other hand, the dominance of Western — particularly American — popular culture through movies, music, fast food chains, and social media has led to a homogenization that threatens to erode unique local identities and traditions. Many indigenous languages, traditional crafts, and cultural practices are disappearing at an alarming rate as younger generations gravitate toward globally popular alternatives. However, I've also observed a counter-trend where globalization has actually sparked renewed pride in local heritage, with communities actively working to preserve and promote their unique cultural offerings as a form of differentiation and resistance against cultural uniformity." },
        { id: "sp3-6c", q: "Do young people value traditions as much as older generations?", sample: "In my observation, young people do value traditions but often in a fundamentally different way than older generations, which can sometimes be misinterpreted as indifference or disrespect. Older generations tend to view traditions as sacred obligations that must be followed precisely as they were taught, while younger people are more inclined to question the reasoning behind customs and adopt those they find personally meaningful while modifying or abandoning others. This selective approach doesn't necessarily indicate a lack of respect — it often reflects a desire to engage with traditions authentically rather than performatively. Social media has actually helped some young people reconnect with their cultural heritage by exposing them to beautiful representations of traditional clothing, food, music, and rituals from around the world. The challenge for every generation is to find ways of transmitting cultural knowledge that feel inspiring and relevant rather than obligatory and outdated." },
      ],
    },
    {
      category: "Urban Life",
      icon: "🏙️",
      questions: [
        { id: "sp3-7", q: "Should governments invest more in public transport?", sample: "I strongly believe that governments should prioritize substantial investment in public transportation infrastructure because the benefits extend far beyond simply moving people from one place to another. Well-designed public transit systems reduce traffic congestion, lower carbon emissions, decrease air pollution, and make cities significantly more accessible for people from all socioeconomic backgrounds, including the elderly and disabled. Countries like Japan, Singapore, and the Netherlands have demonstrated that world-class public transport systems attract tourism, boost economic productivity, and dramatically improve quality of life. The initial investment may be substantial, but the long-term returns — in terms of reduced healthcare costs from cleaner air, increased economic activity, and lower infrastructure maintenance compared to road-centric systems — more than justify the expenditure. Furthermore, as cities continue to grow and climate change demands urgent action, efficient public transport is not merely desirable but absolutely essential for sustainable urban development." },
        { id: "sp3-8", q: "How can cities become more livable in the future?", sample: "Creating more livable cities requires a holistic approach that addresses multiple interconnected dimensions of urban life simultaneously, from infrastructure and housing to green spaces and community engagement. Better urban planning that prioritizes mixed-use neighborhoods — where people can live, work, shop, and socialize within walking or cycling distance — would dramatically reduce commuting stress and foster stronger community connections. Expanding affordable housing options and implementing policies that prevent speculative real estate practices are essential for ensuring cities remain accessible to people across all income levels. Increasing green spaces, urban parks, community gardens, and tree-lined streets not only improves air quality and biodiversity but also provides crucial spaces for recreation, relaxation, and social interaction. Investing in smart city technologies for traffic management, energy efficiency, and waste reduction can further enhance urban living while reducing environmental impact. Ultimately, the most livable cities will be those designed with genuine input from their diverse residents rather than imposed from the top down." },
        { id: "sp3-8b", q: "Is it better to live in the city or the countryside?", sample: "This is a question without a single right answer because both city and countryside living offer distinct advantages that appeal to different people depending on their priorities, career stage, and personality. City living provides unmatched convenience — access to diverse job opportunities, world-class healthcare and education, cultural events, restaurants, and social connections that simply don't exist in rural areas. The energy and stimulation of urban environments can be incredibly motivating and inspiring for ambitious, socially-oriented individuals. However, the countryside offers peace, clean air, stunning natural beauty, stronger community bonds, and a slower pace of life that many people find essential for their mental health and overall well-being. Rural living typically means more affordable housing, larger living spaces, and a closer connection to nature and seasonal rhythms. In my view, the ideal situation would be living in a smaller city or town that combines the essential amenities of urban life with the tranquility and natural beauty of the countryside." },
      ],
    },
    {
      category: "Education & Learning",
      icon: "📚",
      questions: [
        { id: "sp3-9", q: "How important is learning a foreign language?", sample: "Learning a foreign language is extraordinarily valuable in today's interconnected world, offering benefits that extend far beyond the practical ability to communicate with speakers of another language. Research has consistently shown that bilingual or multilingual individuals develop stronger cognitive abilities, including improved memory, enhanced problem-solving skills, greater mental flexibility, and even delayed onset of age-related cognitive decline. Professionally, knowing additional languages opens doors to international career opportunities, makes individuals more competitive in the global job market, and enables meaningful cross-cultural collaboration. On a personal level, learning a language provides deep insight into another culture's worldview, humor, values, and way of thinking that cannot be fully accessed through translation alone. While English has become a global lingua franca, I believe the effort invested in learning other languages — whether Spanish, Mandarin, Arabic, or any other — enriches one's life immeasurably and fosters the kind of intercultural understanding our world desperately needs." },
        { id: "sp3-10", q: "Should university education be free for everyone?", sample: "The question of free university education is complex and touches on fundamental issues of social equity, economic policy, and the value we place on knowledge as a society. Countries like Germany, Norway, and Finland have successfully implemented free or heavily subsidized higher education and consistently rank among the world's most innovative and prosperous nations, suggesting the model can work effectively. Making university free would remove financial barriers that prevent talented students from disadvantaged backgrounds from accessing higher education, ultimately leading to a more equitable and meritocratic society. However, critics rightly point out that 'free' education must be funded through taxation, which means the entire population — including those who don't attend university — bears the cost. There's also a valid argument that when education is free, some students may take it less seriously or pursue degrees with limited practical value. I believe a balanced approach — making education affordable rather than completely free, with generous scholarships for those in financial need — would be the most sustainable and fair solution." },
      ],
    },
  ],
};

const SpeakingTab = () => {
  const navigate = useNavigate();
  const [activePart, setActivePart] = useState<1 | 2 | 3 | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCueCard, setSelectedCueCard] = useState<string | null>(null);
  const [showAllPart2, setShowAllPart2] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [showSample, setShowSample] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = useCallback(async () => {
    try {
      setPermissionError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioURL(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
      setAudioURL(null);
      setRecordingTime(0);
      timerRef.current = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    } catch {
      setPermissionError("Microphone access denied. Please allow microphone permission.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const resetRecording = () => { setAudioURL(null); setRecordingTime(0); };
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const RecordingWidget = () => (
    <div className="p-4 rounded-xl border border-border bg-background space-y-3">
      <div className="flex items-center justify-center gap-3">
        {isRecording && <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />}
        <span className="text-2xl font-heading font-bold text-primary">{formatTime(recordingTime)}</span>
      </div>
      <div className="flex items-center justify-center gap-3">
        {!isRecording ? (
          <button onClick={startRecording} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
            <Mic className="w-4 h-4" /> Start Recording
          </button>
        ) : (
          <button onClick={stopRecording} className="px-5 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:bg-destructive/90 transition-colors inline-flex items-center gap-2">
            <Square className="w-4 h-4" /> Stop
          </button>
        )}
        {audioURL && (
          <button onClick={resetRecording} className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        )}
      </div>
      {permissionError && <p className="text-xs text-destructive text-center">{permissionError}</p>}
      {audioURL && <audio controls src={audioURL} className="w-full mt-2" />}
    </div>
  );

  const goBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedCueCard(null);
    setAudioURL(null);
    setRecordingTime(0);
    setShowSample(null);
  };

  const goBackToParts = () => {
    setActivePart(null);
    setSelectedCategory(null);
    setSelectedCueCard(null);
    setShowAllPart2(false);
    setAudioURL(null);
    setRecordingTime(0);
    setShowSample(null);
  };

  // Part selection view
  if (!activePart) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl border-2 border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10 text-center cursor-pointer hover:border-primary/50 transition-all"
          onClick={() => navigate("/speaking-mock")}
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <Mic className="w-7 h-7 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-xl mb-1">🎯 Full Speaking Mock</h3>
          <p className="text-sm text-muted-foreground mb-3">One-question-at-a-time examiner simulation with AI evaluation — Parts 1, 2 & 3</p>
          <span className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
            <Play className="w-4 h-4" /> Start Full Speaking Mock
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {([1, 2, 3] as const).map(p => (
            <motion.div key={p} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: p * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card text-center hover:border-primary/40 transition-colors cursor-pointer"
              onClick={() => { setActivePart(p); setAudioURL(null); setRecordingTime(0); setShowSample(null); setSelectedCategory(null); setSelectedCueCard(null); setShowAllPart2(false); }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Part {p}</h3>
              <p className="text-sm text-muted-foreground">
                {p === 1 && "Introduction & Interview — personal questions on familiar topics"}
                {p === 2 && "Individual Long Turn — speak for 1-2 minutes on a cue card topic"}
                {p === 3 && "Two-way Discussion — deeper questions related to Part 2 themes"}
              </p>
              <p className="text-xs text-primary font-medium mt-3 flex items-center justify-center gap-1">
                <Play className="w-3 h-3" /> Open Part {p}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  /* ─── Part 1: Category grid → questions view ─── */
  if (activePart === 1) {
    // Show questions for selected category
    if (selectedCategory) {
      const cat = speakingCategories.part1.find(c => c.category === selectedCategory)!;
      return (
        <div className="space-y-6">
          <button onClick={goBackToCategories} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to categories
          </button>
          <h3 className="font-heading font-semibold text-xl flex items-center gap-2">
            <span className="text-2xl">{cat.icon}</span> {cat.category} — Part 1
          </h3>
          <RecordingWidget />
          <div className="space-y-3">
            {cat.questions.map((item) => (
              <div key={item.id} className="p-4 rounded-2xl border border-border bg-card">
                <p className="font-medium text-sm mb-2">{item.q}</p>
                <button onClick={() => setShowSample(showSample === item.id ? null : item.id)}
                  className="text-xs text-primary font-medium hover:underline"
                >
                  {showSample === item.id ? "Hide" : "Show"} Sample Answer
                </button>
                {showSample === item.id && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 p-3 rounded-xl bg-primary/5 border border-primary/20"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.sample}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Category grid
    return (
      <div className="space-y-6">
        <button onClick={goBackToParts} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Parts
        </button>
        <h3 className="font-heading font-semibold text-xl">Speaking Part 1 — Choose a Topic</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {speakingCategories.part1.map((cat) => (
            <motion.div key={cat.category} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer text-center"
              onClick={() => setSelectedCategory(cat.category)}
            >
              <span className="text-3xl mb-2 block">{cat.icon}</span>
              <h4 className="font-heading font-semibold text-sm">{cat.category}</h4>
              <p className="text-xs text-muted-foreground mt-1">{cat.questions.length} questions</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  /* ─── Part 2: Show 1 cue card, show more, select → dedicated view ─── */
  if (activePart === 2) {
    // Selected cue card detail view
    if (selectedCueCard) {
      const card = speakingCategories.part2.find(c => c.id === selectedCueCard)!;
      return (
        <div className="space-y-6">
          <button onClick={() => { setSelectedCueCard(null); setAudioURL(null); setRecordingTime(0); setShowSample(null); }}
            className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to topics
          </button>
          <h3 className="font-heading font-semibold text-xl">Speaking Part 2</h3>
          <RecordingWidget />
          <div className="p-5 rounded-2xl border border-border bg-card">
            <div className="p-4 rounded-xl bg-muted mb-3">
              <p className="font-medium text-sm mb-2">{card.prompt}</p>
              <p className="text-xs text-muted-foreground mb-1">You should say:</p>
              <ul className="text-sm text-muted-foreground mt-1 space-y-1 pl-4 list-disc">
                {card.points.map((pt, j) => <li key={j}>{pt}</li>)}
              </ul>
            </div>
            <button onClick={() => setShowSample(showSample === card.id ? null : card.id)}
              className="text-xs text-primary font-medium hover:underline"
            >
              {showSample === card.id ? "Hide" : "Show"} Sample Answer
            </button>
            {showSample === card.id && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                className="mt-2 p-3 rounded-xl bg-primary/5 border border-primary/20"
              >
                <p className="text-sm text-muted-foreground leading-relaxed">{card.sample}</p>
              </motion.div>
            )}
          </div>
        </div>
      );
    }

    // Topic list with show more
    const visibleCards = showAllPart2 ? speakingCategories.part2 : speakingCategories.part2.slice(0, 1);
    return (
      <div className="space-y-6">
        <button onClick={goBackToParts} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Parts
        </button>
        <h3 className="font-heading font-semibold text-xl">Speaking Part 2 — Choose a Cue Card</h3>
        <div className="space-y-3 max-w-2xl mx-auto">
          {visibleCards.map((card, i) => (
            <motion.div key={card.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors cursor-pointer"
              onClick={() => setSelectedCueCard(card.id)}
            >
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">{card.category}</span>
              <p className="text-sm font-medium mt-1">{card.prompt}</p>
              <p className="text-xs text-primary font-medium mt-2 flex items-center gap-1">
                <Play className="w-3 h-3" /> Start speaking
              </p>
            </motion.div>
          ))}
        </div>
        {!showAllPart2 && (
          <div className="text-center">
            <button onClick={() => setShowAllPart2(true)}
              className="px-6 py-3 rounded-xl bg-muted text-sm font-semibold hover:bg-muted/80 transition-colors inline-flex items-center gap-2"
            >
              <ChevronDown className="w-4 h-4" /> Show more topics
            </button>
          </div>
        )}
      </div>
    );
  }

  /* ─── Part 3: Category grid → questions view ─── */
  if (activePart === 3) {
    if (selectedCategory) {
      const cat = speakingCategories.part3.find(c => c.category === selectedCategory)!;
      return (
        <div className="space-y-6">
          <button onClick={goBackToCategories} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to categories
          </button>
          <h3 className="font-heading font-semibold text-xl flex items-center gap-2">
            <span className="text-2xl">{cat.icon}</span> {cat.category} — Part 3
          </h3>
          <RecordingWidget />
          <div className="space-y-3">
            {cat.questions.map((item) => (
              <div key={item.id} className="p-4 rounded-2xl border border-border bg-card">
                <p className="font-medium text-sm mb-2">{item.q}</p>
                <button onClick={() => setShowSample(showSample === item.id ? null : item.id)}
                  className="text-xs text-primary font-medium hover:underline"
                >
                  {showSample === item.id ? "Hide" : "Show"} Sample Answer
                </button>
                {showSample === item.id && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 p-3 rounded-xl bg-primary/5 border border-primary/20"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.sample}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <button onClick={goBackToParts} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Parts
        </button>
        <h3 className="font-heading font-semibold text-xl">Speaking Part 3 — Choose a Topic</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {speakingCategories.part3.map((cat) => (
            <motion.div key={cat.category} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer text-center"
              onClick={() => setSelectedCategory(cat.category)}
            >
              <span className="text-3xl mb-2 block">{cat.icon}</span>
              <h4 className="font-heading font-semibold text-sm">{cat.category}</h4>
              <p className="text-xs text-muted-foreground mt-1">{cat.questions.length} questions</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

/* ═══════════════════ MAIN PRACTICE PAGE ═══════════════════ */
const Practice = () => {
  const [activeTab, setActiveTab] = useState("listening");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="Practice Materials"
            title="Your IELTS Exam Room"
            subtitle="Practice all four skills with Real-Exam materials in a focused, exam-like environment."
          />

          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "listening" && <ListeningTab />}
            {activeTab === "reading" && <ReadingTab />}
            {activeTab === "writing" && <WritingTab />}
            {activeTab === "articles" && <ArticlesTab />}
            {activeTab === "speaking" && <SpeakingTab />}
            {activeTab === "mock" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl border border-border p-6 flex flex-col gap-3">
                  <h3 className="text-xl font-bold text-foreground">Test 1</h3>
                  <p className="text-sm text-muted-foreground">Full IELTS mock: Listening → Reading → Writing. Your answers are saved and downloaded as a PDF at the end.</p>
                  <button
                    onClick={() => navigate("/mock/test-1")}
                    className="mt-auto self-start rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    Start Test 1 →
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Practice;
