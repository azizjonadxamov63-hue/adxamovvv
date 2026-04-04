import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Headphones, BookOpen, Pen, MessageCircle, Play, Pause, Square,
  ChevronRight, CheckCircle, Clock, Download, Mic, RotateCcw, ChevronDown,
  ArrowLeft
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const tabs = [
  { id: "listening", label: "Listening", icon: Headphones },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: Pen },
  { id: "speaking", label: "Speaking", icon: MessageCircle },
];

/* ═══════════════════ LISTENING TAB ═══════════════════ */
const ListeningTab = () => {
  const navigate = useNavigate();
  const tests = [
    { name: "Real Exam Listening 1", route: "/listening-test" },
    { name: "Real Exam Listening 2", route: "/listening-test-2" },
  ];
  return (
    <div className="space-y-6">
      {tests.map((test, i) => (
        <div key={i} className="p-6 rounded-2xl border border-border bg-card text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Headphones className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-xl mb-2">{test.name}</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Real exam practice material — full IELTS Listening test with authentic audio, all question types, and scoring.
          </p>
          <button onClick={() => navigate(test.route)}
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4" /> Start Full Listening Test
          </button>
        </div>
      ))}
    </div>
  );
};

/* ═══════════════════ READING TAB ═══════════════════ */
const ReadingTab = () => {
  const navigate = useNavigate();
  const tests = [
    { name: "Real Exam Reading Test 1", route: "/reading-test" },
    { name: "Real Exam Reading Test 2", route: "/reading-test-2" },
    { name: "Real Exam Reading 3", route: "/reading-test-3" },
  ];
  return (
    <div className="space-y-6">
      {tests.map((test, i) => (
        <div key={i} className="p-6 rounded-2xl border border-border bg-card text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-xl mb-2">{test.name}</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Take a full IELTS Academic Reading test with passages, all question types, timer, and scoring.
          </p>
          <button onClick={() => navigate(test.route)}
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4" /> Start Full Reading Test
          </button>
        </div>
      ))}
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
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [timerOn, setTimerOn] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const topics = writingSubTab === "task1" ? writingTask1Topics : writingTask2Topics;
  const visibleTopics = showAllTopics ? topics : topics.slice(0, 1);
  const timerInit = writingSubTab === "task1" ? 20 * 60 : 40 * 60;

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
    doc.text(`IELTS Writing ${writingSubTab === "task1" ? "Task 1" : "Task 2"}`, 105, 20, { align: "center" });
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
    doc.save(`IELTS_Writing_${writingSubTab === "task1" ? "Task1" : "Task2"}.pdf`);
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

  // Writing area view
  if (selectedTopic && currentTopic) {
    return (
      <div className="space-y-6">
        <button onClick={goBack} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to topics
        </button>
        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-heading font-semibold text-lg">
              {writingSubTab === "task1" ? "Writing Task 1" : "Writing Task 2"}
            </h3>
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
            {writingSubTab === "task1" && "image" in currentTopic && (currentTopic as any).image && (
              <div className="mb-3">
                <img
                  src={(currentTopic as any).image}
                  alt={(currentTopic as any).imageLabel || "Task 1 image"}
                  className="w-full max-w-lg mx-auto rounded-lg border border-border"
                  loading="lazy"
                />
                <p className="text-xs text-center text-muted-foreground mt-1">{(currentTopic as any).imageLabel}</p>
              </div>
            )}
            <p className="font-medium mb-2">Topic:</p>
            <p>{currentTopic.title}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Write at least {writingSubTab === "task1" ? "150" : "250"} words.
            </p>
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

      <h3 className="font-heading font-semibold text-lg text-center">Choose a Topic</h3>

      <div className="space-y-3 max-w-2xl mx-auto">
        {visibleTopics.map((topic, i) => (
          <motion.div key={topic.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors cursor-pointer"
            onClick={() => selectTopic(topic.id)}
          >
            {writingSubTab === "task1" && "image" in topic && (topic as any).image && (
              <div className="mb-3">
                <img
                  src={(topic as any).image}
                  alt={(topic as any).imageLabel || "Task 1 image"}
                  className="w-full rounded-lg border border-border"
                  loading="lazy"
                  width={800}
                  height={512}
                />
                <p className="text-xs text-muted-foreground mt-1">{(topic as any).imageLabel}</p>
              </div>
            )}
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
        { id: "sp1-1", q: "Do you have a large family?", sample: "Yes, I come from a fairly large family. I have two older brothers and a younger sister. We're a close-knit family and try to get together every weekend for a family meal." },
        { id: "sp1-1b", q: "How often do you see your extended family?", sample: "We usually have family gatherings during holidays and special occasions, roughly every few months. It's a great opportunity to catch up." },
      ],
    },
    {
      category: "Education",
      icon: "🎓",
      questions: [
        { id: "sp1-2", q: "What subject did you enjoy most at school?", sample: "I was particularly fond of English literature because it exposed me to different cultures and perspectives through stories." },
        { id: "sp1-2b", q: "Do you think education is important?", sample: "Absolutely. Education not only provides knowledge but also teaches critical thinking and social skills that are essential in life." },
      ],
    },
    {
      category: "Technology",
      icon: "📱",
      questions: [
        { id: "sp1-3", q: "How often do you use your phone?", sample: "I use my smartphone quite frequently throughout the day, primarily for communication and work-related tasks. However, I try to limit recreational screen time." },
        { id: "sp1-3b", q: "What is your favorite app?", sample: "I'd say my favorite app is a language learning platform. It makes studying convenient and enjoyable with its gamified approach." },
      ],
    },
    {
      category: "Health & Fitness",
      icon: "🏃",
      questions: [
        { id: "sp1-4", q: "Do you exercise regularly?", sample: "I make it a point to exercise at least four times a week. I alternate between jogging, swimming, and yoga." },
        { id: "sp1-4b", q: "What do you do to stay healthy?", sample: "Apart from regular exercise, I try to maintain a balanced diet and get adequate sleep. I also avoid processed foods." },
      ],
    },
    {
      category: "Food & Cooking",
      icon: "🍕",
      questions: [
        { id: "sp1-5", q: "What is your favorite type of food?", sample: "I'm quite partial to Mediterranean cuisine, particularly Italian food. The combination of fresh ingredients creates incredibly flavorful dishes." },
        { id: "sp1-5b", q: "Do you enjoy cooking?", sample: "Yes, I find cooking quite therapeutic. I especially enjoy experimenting with new recipes on weekends." },
      ],
    },
    {
      category: "Travel",
      icon: "✈️",
      questions: [
        { id: "sp1-6", q: "Do you like traveling?", sample: "Absolutely, I'm an avid traveler. Exploring new destinations allows me to broaden my horizons, experience diverse cultures, and create lasting memories." },
        { id: "sp1-6b", q: "What was the last place you visited?", sample: "The last place I visited was Istanbul. The blend of European and Asian culture was fascinating." },
      ],
    },
    {
      category: "Work",
      icon: "💼",
      questions: [
        { id: "sp1-7", q: "What do you do for a living?", sample: "I work as a software developer for a tech company. My role involves designing and building applications, which I find both challenging and rewarding." },
      ],
    },
    {
      category: "Weather & Seasons",
      icon: "🌤️",
      questions: [
        { id: "sp1-8", q: "Do you prefer hot or cold weather?", sample: "I prefer warm weather as it allows me to spend time outdoors, though I appreciate the coziness that cold weather brings during winter evenings." },
      ],
    },
    {
      category: "Hobbies & Leisure",
      icon: "🎨",
      questions: [
        { id: "sp1-9", q: "How do you usually spend your weekends?", sample: "I tend to balance relaxation with productive activities. Mornings are for exercise, afternoons for hobbies, and evenings for socializing with friends." },
        { id: "sp1-10", q: "What type of music do you enjoy?", sample: "I have quite an eclectic taste in music. I enjoy classical music for studying, jazz for relaxation, and pop music when I want something upbeat." },
      ],
    },
  ],
  part2: [
    { id: "sp2-1", prompt: "Describe a place you would like to visit in the future.", points: ["where it is", "how you know about it", "what you would like to do there", "and explain why you want to visit this place"], sample: "I've been dreaming of visiting Kyoto, Japan. I first learned about it through a documentary and was captivated by the stunning temples and cherry blossoms. I would love to explore the Fushimi Inari shrine and try authentic Japanese cuisine.", category: "Places" },
    { id: "sp2-2", prompt: "Describe a teacher who influenced you.", points: ["who this teacher was", "what subject they taught", "what was special about them", "and explain how they influenced you"], sample: "My high school English teacher, Mrs. Johnson, truly transformed my approach to learning. She taught English literature and was remarkable for her ability to make classic texts feel relevant and engaging.", category: "People" },
    { id: "sp2-3", prompt: "Describe a piece of technology you find useful.", points: ["what it is", "when you got it", "how often you use it", "and explain why you find it useful"], sample: "The piece of technology I find most indispensable is my tablet. I purchased it about two years ago, and I use it virtually every day for reading, note-taking, and video calls.", category: "Objects" },
    { id: "sp2-4", prompt: "Describe a festival or celebration in your country.", points: ["what the festival is", "when it takes place", "what people do during it", "and explain why it is important"], sample: "One of the most significant celebrations in my country is Navruz, which marks the arrival of spring. Families prepare traditional dishes and gather for festive meals.", category: "Events" },
    { id: "sp2-5", prompt: "Describe a book that you have recently read.", points: ["what the book was", "what it was about", "why you decided to read it", "and explain how you felt about it"], sample: "I recently finished reading 'Sapiens' by Yuval Noah Harari. It's a fascinating exploration of human history that challenged many of my assumptions about civilization.", category: "Media" },
    { id: "sp2-6", prompt: "Describe a skill you learned as a child.", points: ["what the skill was", "who taught you", "how you learned it", "and explain how it has helped you"], sample: "As a child, I learned to play chess from my grandfather. He patiently taught me the rules and strategies over many weekends. This skill taught me patience and strategic thinking.", category: "Skills" },
    { id: "sp2-7", prompt: "Describe a time you helped someone.", points: ["who you helped", "what the situation was", "what you did", "and explain how you felt afterwards"], sample: "Last year I helped an elderly neighbor who had difficulty with shopping. I offered to do her grocery runs weekly. It gave me a deep sense of fulfillment.", category: "Experiences" },
  ],
  part3: [
    {
      category: "Technology & Communication",
      icon: "💻",
      questions: [
        { id: "sp3-1", q: "How has technology changed the way people communicate?", sample: "Technology has fundamentally transformed communication. Social media and instant messaging have made it possible to maintain relationships across vast distances in real-time." },
        { id: "sp3-2", q: "Do you think online education will replace traditional classrooms?", sample: "While online education has demonstrated its viability, I believe it will complement rather than replace traditional classrooms. The social interaction is difficult to replicate virtually." },
      ],
    },
    {
      category: "Environment",
      icon: "🌍",
      questions: [
        { id: "sp3-3", q: "What can individuals do to protect the environment?", sample: "Individuals can make a significant impact through conscious daily choices — reducing plastic consumption, opting for public transport, and supporting sustainable businesses." },
      ],
    },
    {
      category: "Health & Society",
      icon: "🏥",
      questions: [
        { id: "sp3-4", q: "Why has mental health awareness increased?", sample: "Celebrity advocacy and social media campaigns have helped destigmatize mental health issues. Growing scientific evidence linking mental and physical health has also played a role." },
        { id: "sp3-5", q: "Do you think remote work will become more common?", sample: "I firmly believe remote work will continue to expand. The pandemic demonstrated that productivity can be maintained outside traditional offices." },
      ],
    },
    {
      category: "Culture & Traditions",
      icon: "🎭",
      questions: [
        { id: "sp3-6", q: "Is it important to preserve traditional customs?", sample: "Absolutely. Traditional customs serve as a vital link to our cultural identity. Preserving key traditions helps maintain social cohesion and provides a sense of belonging." },
      ],
    },
    {
      category: "Urban Life",
      icon: "🏙️",
      questions: [
        { id: "sp3-7", q: "Should governments invest more in public transport?", sample: "Yes, investing in public transport reduces traffic congestion, lowers carbon emissions, and makes cities more accessible for people from all socioeconomic backgrounds." },
        { id: "sp3-8", q: "How can cities become more livable in the future?", sample: "Cities can become more livable through better urban planning — creating green spaces, improving public transport, and ensuring affordable housing is available." },
      ],
    },
  ],
};

const SpeakingTab = () => {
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

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="Practice Materials"
            title="Your IELTS Exam Room"
            subtitle="Practice all four skills with Cambridge-style materials in a focused, exam-like environment."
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
            {activeTab === "speaking" && <SpeakingTab />}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Practice;
