import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Headphones, BookOpen, Pen, MessageCircle, Play, Pause, Square,
  ChevronRight, CheckCircle, Clock, Download, Mic, RotateCcw, ChevronDown
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const tabs = [
  { id: "listening", label: "Listening", icon: Headphones },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: Pen },
  { id: "speaking", label: "Speaking", icon: MessageCircle },
];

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
          <button
            onClick={() => navigate(test.route)}
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4" /> Start Full Listening Test
          </button>
        </div>
      ))}
    </div>
  );
};

const ReadingTab = () => {
  const navigate = useNavigate();
  const tests = [
    { name: "Real Exam Reading Test 1", route: "/reading-test" },
    { name: "Real Exam Reading Test 2", route: "/reading-test-2" },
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
          <button
            onClick={() => navigate(test.route)}
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4" /> Start Full Reading Test
          </button>
        </div>
      ))}
    </div>
  );
};

const WritingTab = () => {
  const [text, setText] = useState("");
  const [timerOn, setTimerOn] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggleTimer = () => {
    if (!timerOn) {
      setTimerOn(true);
      setTimerSeconds(40 * 60);
      setTimerRunning(false);
    } else {
      setTimerOn(false);
      setTimerRunning(false);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      setTimerSeconds(40 * 60);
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
    setTimerSeconds(40 * 60);
  };

  const fmtTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const handleExportPDF = () => {
    if (!text.trim()) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("IELTS Writing Task 2", 105, 20, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100);
    doc.text("Some people believe that technology has made our lives more complicated.", 20, 32);
    doc.text("Others argue it has made life simpler. Discuss both views and give your own opinion.", 20, 38);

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

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg">Writing Task 2</h3>
            <div className="flex items-center gap-2">
              {timerOn && (
                <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg">
                  <Clock className={`w-4 h-4 ${timerSeconds <= 60 ? "text-destructive" : "text-primary"}`} />
                  <span className={`text-sm font-mono font-semibold ${timerSeconds <= 60 ? "text-destructive" : ""}`}>{fmtTime(timerSeconds)}</span>
                  <button onClick={startPauseTimer} className="p-1 rounded hover:bg-background transition-colors" title={timerRunning ? "Pause" : "Start"}>
                    {timerRunning ? <Pause className="w-3.5 h-3.5 text-muted-foreground" /> : <Play className="w-3.5 h-3.5 text-muted-foreground" />}
                  </button>
                  <button onClick={resetTimer} className="p-1 rounded hover:bg-background transition-colors" title="Reset">
                    <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </div>
              )}
              <button
                onClick={toggleTimer}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${timerOn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                <Clock className="w-3.5 h-3.5 inline mr-1" />
                {timerOn ? "Timer On" : "Timer Off"}
              </button>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-muted text-sm leading-relaxed mb-4">
            <p className="font-medium mb-2">Essay Topic:</p>
            <p>Some people believe that technology has made our lives more complicated. Others argue it has made life simpler. Discuss both views and give your own opinion.</p>
            <p className="mt-2 text-xs text-muted-foreground">Write at least 250 words.</p>
          </div>
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start writing your essay here..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-muted-foreground">Words: {text.split(/\s+/).filter(Boolean).length}</span>
            <div className="flex gap-2">
              <button
                onClick={handleExportPDF}
                disabled={!text.trim()}
                className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" /> Save as PDF
              </button>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Submit</button>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold text-lg mb-4">Band Descriptor Tips</h3>
          <div className="space-y-3">
            {[
              { band: "9", tip: "Fully addresses all parts. Presents a fully developed position with relevant, extended examples." },
              { band: "8", tip: "Sufficiently addresses all parts. Presents a well-developed response with relevant, extended examples." },
              { band: "7", tip: "Addresses all parts. Presents a clear position throughout with supported main ideas." },
              { band: "6", tip: "Addresses all parts but some parts may be more fully covered than others." },
            ].map((item) => (
              <div key={item.band} className="p-3 rounded-lg bg-muted">
                <span className="inline-block px-2 py-0.5 rounded bg-primary text-primary-foreground text-xs font-bold mb-1">Band {item.band}</span>
                <p className="text-sm text-muted-foreground">{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SpeakingTab = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [expandedPart1, setExpandedPart1] = useState<number | null>(null);
  const [expandedPart3, setExpandedPart3] = useState<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const part1Topics = [
    { title: "Weather", questions: ["Do you like the weather in your country?", "What kind of weather do you enjoy most?", "How does weather influence your mood?", "Does weather affect your daily routine?", "What type of weather is common in your area?", "Do you prefer hot or cold weather?", "Has the weather changed in recent years?"] },
    { title: "Hometown", questions: ["Where is your hometown?", "What do you like most about your hometown?", "Has your hometown changed much over the years?", "Would you recommend tourists to visit your hometown?", "Is your hometown a good place for young people?", "What is the best thing about living there?", "Do you plan to live there in the future?"] },
    { title: "Free Time", questions: ["What do you usually do in your free time?", "Has your free time changed compared to when you were younger?", "Do you think people today have enough free time?", "Do you prefer spending free time alone or with others?", "What new hobby would you like to try?", "How do people in your country spend weekends?"] },
    { title: "Transport", questions: ["How do you usually travel to work or school?", "Do you prefer public or private transport?", "What is the most common transport in your city?", "Have you ever used a bicycle for daily travel?", "Do you think public transport should be free?", "How has transport changed in your country?"] },
    { title: "Food & Cooking", questions: ["Do you enjoy cooking?", "What is your favorite dish?", "Do you prefer eating at home or in restaurants?", "Have you ever tried cooking a foreign dish?", "What food is popular in your country?", "Do you think cooking skills are important?", "How often do you eat fast food?"] },
    { title: "Music", questions: ["What type of music do you like?", "Do you play any musical instrument?", "How often do you listen to music?", "Has your taste in music changed over time?", "Do you prefer listening to music alone or with friends?", "Is music important in your culture?"] },
  ];

  const part3Topics = [
    { title: "Weather & Climate", questions: ["How does weather affect people's behavior and lifestyle?", "Do you think climate change is the biggest challenge today?", "Should governments invest more in weather forecasting technology?", "How can extreme weather affect a country's economy?", "Why do some people enjoy extreme weather conditions?", "Is weather forecasting more important today than in the past?"] },
    { title: "Urbanization", questions: ["Why are more people moving to cities?", "What are the main problems caused by urbanization?", "Do you think governments should limit city growth?", "How can cities become more livable in the future?", "Is it better to grow up in a city or the countryside?", "What role does technology play in modern urban planning?"] },
    { title: "Technology & Society", questions: ["How has technology changed the way people communicate?", "Do you think technology makes people less social?", "Should children be limited in their use of technology?", "What are the risks of relying too much on technology?", "How will artificial intelligence affect employment?", "Is technology making education better or worse?"] },
    { title: "Health & Lifestyle", questions: ["Why do many people have unhealthy lifestyles today?", "Should governments be responsible for people's health?", "How can communities encourage healthier habits?", "Is mental health given enough attention in your country?", "Do you think traditional medicine is still relevant?", "What changes could make healthcare more accessible?"] },
    { title: "Education", questions: ["Is the current education system effective in your country?", "Should universities focus more on practical skills?", "How has online learning changed education?", "Do you think everyone should have access to free education?", "What qualities make a good teacher?", "How important is lifelong learning in today's world?"] },
  ];

  const startRecording = useCallback(async () => {
    try {
      setPermissionError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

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
      setPermissionError("Microphone access denied. Please allow microphone permission in your browser settings.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const resetRecording = () => {
    setAudioURL(null);
    setRecordingTime(0);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column: Cue Card + Recording */}
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold text-lg mb-4">Part 2: Cue Card</h3>
          <div className="p-4 rounded-xl bg-muted mb-4">
            <p className="font-medium text-sm mb-2">Describe a place you would like to visit in the future.</p>
            <p className="text-sm text-muted-foreground">You should say:</p>
            <ul className="text-sm text-muted-foreground mt-1 space-y-1 pl-4 list-disc">
              <li>where it is</li>
              <li>how you know about it</li>
              <li>what you would like to do there</li>
              <li>and explain why you want to visit this place</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-border bg-background space-y-4">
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
        </div>

        {/* Right column: Part 1 + Part 3 + Tips */}
        <div className="space-y-6">
          {/* Part 1 */}
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h3 className="font-heading font-semibold text-lg mb-4">Part 1 Topics</h3>
            <div className="space-y-2">
              {part1Topics.map((topic, i) => (
                <div key={i} className="rounded-xl border border-border overflow-hidden">
                  <button
                    onClick={() => setExpandedPart1(expandedPart1 === i ? null : i)}
                    className="w-full p-3 flex items-center justify-between text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                      {topic.title}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedPart1 === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedPart1 === i && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="px-3 pb-3 space-y-1.5">
                      {topic.questions.map((q, j) => (
                        <div key={j} className="p-2.5 rounded-lg bg-muted text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          {q}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Part 3 */}
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h3 className="font-heading font-semibold text-lg mb-4">Part 3 Discussion Topics</h3>
            <div className="space-y-2">
              {part3Topics.map((topic, i) => (
                <div key={i} className="rounded-xl border border-border overflow-hidden">
                  <button
                    onClick={() => setExpandedPart3(expandedPart3 === i ? null : i)}
                    className="w-full p-3 flex items-center justify-between text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                      {topic.title}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedPart3 === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedPart3 === i && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="px-3 pb-3 space-y-1.5">
                      {topic.questions.map((q, j) => (
                        <div key={j} className="p-2.5 rounded-lg bg-muted text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          {q}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h3 className="font-heading font-semibold text-lg mb-4">Speaking Tips</h3>
            <div className="space-y-2">
              {["Use a range of vocabulary and idioms naturally", "Develop your answers — don't give one-word responses", "Practice speaking for 2 minutes on any topic", "Record yourself and listen for errors"].map((tip, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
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
