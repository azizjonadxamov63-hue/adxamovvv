import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Headphones, BookOpen, Pen, MessageCircle, Play, Pause, Square,
  ChevronRight, CheckCircle, BookMarked, BarChart3, Clock, Download, Mic, RotateCcw
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const tabs = [
  { id: "listening", label: "Listening", icon: Headphones },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: Pen },
  { id: "speaking", label: "Speaking", icon: MessageCircle },
  { id: "cambridge", label: "Cambridge", icon: BookMarked },
];

const ListeningTab = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl border border-border bg-card text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Headphones className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-xl mb-2">Authentic IELTS Listening Test</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
          Take a full Cambridge-style IELTS Listening test with real audio, question types, answer sheets, and scoring.
        </p>
        <button
          onClick={() => navigate("/listening-test")}
          className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
        >
          <Play className="w-4 h-4" /> Start Full Listening Test
        </button>
      </div>
    </div>
  );
};

const ReadingTab = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl border border-border bg-card text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-xl mb-2">Authentic IELTS Reading Test</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
          Take a full IELTS Academic Reading test with passages, all question types, timer, and scoring.
        </p>
        <button
          onClick={() => navigate("/reading-test")}
          className="px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
        >
          <Play className="w-4 h-4" /> Start Full Reading Test
        </button>
      </div>
    </div>
  );
};

const WritingTab = () => {
  const [text, setText] = useState("");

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
          <h3 className="font-heading font-semibold text-lg mb-4">Writing Task 2</h3>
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

          {/* Recording controls */}
          <div className="p-4 rounded-xl border border-border bg-background space-y-4">
            <div className="flex items-center justify-center gap-3">
              {isRecording && <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />}
              <span className="text-2xl font-heading font-bold text-primary">{formatTime(recordingTime)}</span>
            </div>

            <div className="flex items-center justify-center gap-3">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  <Mic className="w-4 h-4" /> Start Recording
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="px-5 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:bg-destructive/90 transition-colors inline-flex items-center gap-2"
                >
                  <Square className="w-4 h-4" /> Stop
                </button>
              )}
              {audioURL && (
                <button
                  onClick={resetRecording}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" /> Reset
                </button>
              )}
            </div>

            {permissionError && (
              <p className="text-xs text-destructive text-center">{permissionError}</p>
            )}

            {audioURL && (
              <audio controls src={audioURL} className="w-full mt-2" />
            )}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold text-lg mb-4">Part 1 Questions</h3>
          <div className="space-y-2 mb-6">
            {["Do you prefer living in a city or countryside?", "What kind of weather do you like?", "How often do you use public transport?", "Tell me about your hometown.", "What do you do in your free time?"].map((q, i) => (
              <div key={i} className="p-3 rounded-lg bg-muted text-sm flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                {q}
              </div>
            ))}
          </div>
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
  );
};

const CambridgeTab = () => (
  <div className="space-y-4">
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold text-lg mb-6">Cambridge IELTS Practice Library</h3>
      <div className="space-y-3">
        {[18, 17, 16, 15, 14, 13, 12, 11, 10].map((book) => (
          <details key={book} className="group rounded-xl border border-border overflow-hidden">
            <summary className="p-4 cursor-pointer flex items-center justify-between hover:bg-muted transition-colors list-none">
              <div className="flex items-center gap-3">
                <BookMarked className="w-5 h-5 text-primary" />
                <span className="font-heading font-semibold">Cambridge IELTS {book}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">4 Tests</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-open:rotate-90 transition-transform" />
              </div>
            </summary>
            <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((test) => (
                <div key={test} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium">Test {test}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Not started</span>
                    <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
                      Start
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" /> Progress Tracker
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[
          { label: "Tests Completed", value: "0" },
          { label: "Avg Score", value: "—" },
          { label: "Best Score", value: "—" },
          { label: "Study Hours", value: "0" },
        ].map(s => (
          <div key={s.label} className="p-3 rounded-lg bg-muted">
            <div className="text-2xl font-heading font-bold text-primary">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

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
            {activeTab === "cambridge" && <CambridgeTab />}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Practice;
