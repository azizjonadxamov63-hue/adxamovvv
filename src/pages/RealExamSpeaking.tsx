import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mic, MicOff, Play, Pause, Loader2, CheckCircle, AlertCircle, RotateCcw, ChevronRight, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// ---------- Question banks ----------
const PART1_BANK: { topic: string; questions: string[] }[] = [
  {
    topic: "Hometown",
    questions: [
      "Where is your hometown, and how would you describe it?",
      "What do you like most about living there?",
      "Has your hometown changed much in the last few years?",
      "Would you recommend it as a place to visit? Why?",
      "Are there any famous places in your hometown?",
      "Do you think you will live in your hometown in the future?",
      "What kind of transport do people usually use there?",
      "Is it a good place for young people to grow up?",
    ],
  },
  {
    topic: "Studies & Daily Routine",
    questions: [
      "Do you work or are you a student at the moment?",
      "What is a typical day like for you?",
      "Do you prefer studying in the morning or in the evening?",
      "How do you usually relax after a long day?",
      "Do you make plans for each day, or do you take things as they come?",
      "What time of day are you most productive?",
      "How has your daily routine changed in the last year?",
      "Do you think a fixed routine is important?",
    ],
  },
  {
    topic: "Social Media",
    questions: [
      "How often do you use social media?",
      "Which social media platform do you use most, and why?",
      "Do you think social media has more advantages or disadvantages?",
      "Do you follow any influencers or celebrities online?",
      "Have you ever wanted to take a break from social media?",
      "Do older people in your family use social media?",
      "Do you think people share too much personal information online?",
      "How do you decide what to post online?",
    ],
  },
  {
    topic: "Food & Cooking",
    questions: [
      "What kind of food do you usually eat during the week?",
      "Do you enjoy cooking, or do you prefer eating out?",
      "Who taught you how to cook?",
      "Are there any dishes from your country that you would recommend?",
      "Have your food preferences changed as you've grown older?",
      "Do you think it's important to have meals with your family?",
      "Do you ever cook for other people?",
      "How often do you try new food?",
    ],
  },
  {
    topic: "Technology & Phones",
    questions: [
      "How many hours a day do you spend on your phone?",
      "What do you usually use your phone for?",
      "Do you think you rely on your phone too much?",
      "Do you prefer texting or calling people?",
      "Has your phone ever caused you any problems?",
      "Do you often download new apps?",
      "How do you feel when you forget your phone at home?",
      "Do you think children should be allowed to use phones freely?",
    ],
  },
  {
    topic: "Travel & Holidays",
    questions: [
      "Do you enjoy travelling? Why or why not?",
      "What is your favourite kind of holiday?",
      "Do you prefer travelling alone or with other people?",
      "How do you usually plan a trip?",
      "Is there a place in your country you would recommend to a tourist?",
      "Have you ever had a difficult experience while travelling?",
      "Do you take a lot of photos when you travel?",
      "Would you like to travel more in the future?",
    ],
  },
];

const PART2_BANK: { prompt: string; points: string[]; part3: string[] }[] = [
  {
    prompt: "Describe a skill you learned recently that you found useful.",
    points: ["what the skill is", "how and where you learned it", "how long it took to learn", "and explain why you found it useful"],
    part3: [
      "Why do you think adults continue learning new skills?",
      "Is it easier to learn skills online or in a classroom?",
      "Which skills will be most important in the next ten years?",
      "Should schools teach more practical skills?",
      "Do young people and older people learn differently?",
    ],
  },
  {
    prompt: "Describe a person you know who is very hard-working.",
    points: ["who this person is", "how you know them", "what kind of work they do", "and explain why you think they are hard-working"],
    part3: [
      "Why do some people work harder than others?",
      "Is it always a good thing to be hard-working?",
      "How has the idea of hard work changed in recent years?",
      "Do you think a good work-life balance is possible today?",
      "Should companies reward employees who work overtime?",
    ],
  },
  {
    prompt: "Describe an interesting place in your city that not many tourists know about.",
    points: ["what and where the place is", "how you found out about it", "what you can do there", "and explain why it is interesting"],
    part3: [
      "Why do tourists usually visit only famous places?",
      "How has tourism changed your city in recent years?",
      "What are the negative effects of too much tourism?",
      "How can local governments protect hidden or quiet places?",
      "Do you think social media has changed the way people travel?",
    ],
  },
  {
    prompt: "Describe a time when you helped someone.",
    points: ["who you helped", "when and where it happened", "how you helped them", "and explain how you felt about it"],
    part3: [
      "Why do some people find it difficult to ask for help?",
      "Should schools teach children to help others?",
      "Is it the government's job to help people in need?",
      "How has technology changed the way people help each other?",
      "Do people in cities help each other less than people in villages?",
    ],
  },
  {
    prompt: "Describe a piece of technology you use every day.",
    points: ["what it is", "when you started using it", "how often you use it", "and explain why it is important to you"],
    part3: [
      "How has technology changed the way people communicate?",
      "Do you think people depend too much on technology today?",
      "What are the disadvantages of new technology for children?",
      "Will future technology make our lives easier or more stressful?",
      "How can older people be encouraged to use new technology?",
    ],
  },
];

// ---------- Types ----------
interface AnswerRecord {
  part: 1 | 2 | 3;
  question: string;
  answer: string;
}

interface PartFeedback {
  mistakes: string[];
  corrections: { incorrect: string; corrected: string; explanation: string }[];
  feedback: string;
  suggestions: string[];
}

interface Evaluation {
  partFeedback: {
    part1: PartFeedback;
    part2: PartFeedback;
    part3: PartFeedback;
  };
  overall: {
    band: number;
    criteria: {
      fluencyCoherence: { band: number; feedback: string };
      lexicalResource: { band: number; feedback: string };
      grammaticalRangeAccuracy: { band: number; feedback: string };
      pronunciation: { band: number; feedback: string; audioOnly: boolean };
    };
    strengths: string[];
    weaknesses: string[];
    advice: string[];
  };
}

// ---------- Speech recognition helpers ----------
const getSpeechRecognition = (): any => {
  if (typeof window === "undefined") return null;
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
};

// ---------- Component ----------
type Phase = "intro" | "part1" | "part2-prep" | "part2-speak" | "part3" | "review" | "loading" | "results" | "error";

const RealExamSpeaking = () => {
  const navigate = useNavigate();

  // Build a randomized test session
  const session = useMemo(() => {
    const p1 = PART1_BANK[Math.floor(Math.random() * PART1_BANK.length)];
    // Exactly 6 Part 1 questions
    const p1Questions = [...p1.questions].sort(() => Math.random() - 0.5).slice(0, 6);
    const p2 = PART2_BANK[Math.floor(Math.random() * PART2_BANK.length)];
    // Pick 4–5 part 3 questions
    const p3Count = 4 + Math.floor(Math.random() * 2);
    const p3Questions = [...p2.part3].sort(() => Math.random() - 0.5).slice(0, Math.min(p3Count, p2.part3.length));
    return { p1Topic: p1.topic, p1Questions, p2: p2, p3Questions };
  }, []);

  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [p1Index, setP1Index] = useState(0);
  const [p3Index, setP3Index] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [prepSeconds, setPrepSeconds] = useState(60);
  const [speakSeconds, setSpeakSeconds] = useState(120);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [voiceUsedAtLeastOnce, setVoiceUsedAtLeastOnce] = useState(false);

  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef<string>("");

  useEffect(() => {
    setVoiceSupported(!!getSpeechRecognition());
  }, []);

  // Timers
  useEffect(() => {
    if (phase !== "part2-prep") return;
    if (prepSeconds <= 0) {
      setPhase("part2-speak");
      return;
    }
    const t = setTimeout(() => setPrepSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, prepSeconds]);

  useEffect(() => {
    if (phase !== "part2-speak") return;
    if (speakSeconds <= 0) return;
    const t = setTimeout(() => setSpeakSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, speakSeconds]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch {}
    setIsListening(false);
  };

  const startListening = () => {
    const SR = getSpeechRecognition();
    if (!SR) {
      toast.error("Voice input is not supported in this browser. Please type your answer.");
      return;
    }
    try {
      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";
      finalTranscriptRef.current = currentText ? currentText + " " : "";
      rec.onresult = (e: any) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalTranscriptRef.current += t + " ";
          else interim += t;
        }
        setCurrentText((finalTranscriptRef.current + interim).trim());
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      rec.start();
      recognitionRef.current = rec;
      setIsListening(true);
      setVoiceUsedAtLeastOnce(true);
    } catch {
      toast.error("Could not start voice input.");
      setIsListening(false);
    }
  };

  useEffect(() => () => stopListening(), []);

  // Current question logic
  const currentQuestion: string | null = (() => {
    if (phase === "part1") return session.p1Questions[p1Index] ?? null;
    if (phase === "part2-speak") return session.p2.prompt;
    if (phase === "part3") return session.p3Questions[p3Index] ?? null;
    return null;
  })();

  const currentPart: 1 | 2 | 3 | null =
    phase === "part1" ? 1 : phase === "part2-speak" ? 2 : phase === "part3" ? 3 : null;

  const submitCurrentAnswer = () => {
    if (!currentPart || !currentQuestion) return;
    const trimmed = currentText.trim();
    if (!trimmed) {
      toast.error("Please answer before continuing.");
      return;
    }
    stopListening();
    const record: AnswerRecord = { part: currentPart, question: currentQuestion, answer: trimmed };
    setAnswers((prev) => [...prev, record]);
    setCurrentText("");
    finalTranscriptRef.current = "";

    if (phase === "part1") {
      if (p1Index + 1 < session.p1Questions.length) {
        setP1Index((i) => i + 1);
      } else {
        setPhase("part2-prep");
      }
    } else if (phase === "part2-speak") {
      setPhase("part3");
    } else if (phase === "part3") {
      if (p3Index + 1 < session.p3Questions.length) {
        setP3Index((i) => i + 1);
      } else {
        setPhase("review");
      }
    }
  };

  const restart = () => {
    stopListening();
    window.location.reload();
  };

  const submitForEvaluation = async () => {
    setPhase("loading");
    setErrorMsg("");
    try {
      const { data, error } = await supabase.functions.invoke("evaluate-speaking", {
        body: { answers, hasAudio: voiceUsedAtLeastOnce },
      });
      if (error) throw new Error(error.message || "AI evaluation failed.");
      if ((data as any)?.error) throw new Error((data as any).error);
      const ev = (data as any)?.evaluation as Evaluation;
      if (!ev) throw new Error("AI returned an invalid response.");
      setEvaluation(ev);
      setPhase("results");
    } catch (e: any) {
      setErrorMsg(e?.message || "Something went wrong. Please try again.");
      setPhase("error");
    }
  };

  // ---------- Render ----------
  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/practice")}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Practice
        </button>

        <SectionHeading
          title="Real Exam IELTS Speaking"
          subtitle="A full simulation of Parts 1, 2 and 3 with AI examiner evaluation."
        />

        {/* INTRO */}
        {phase === "intro" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 rounded-2xl border border-border bg-card space-y-4">
            <h3 className="font-heading font-semibold text-xl">How the test works</h3>
            <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
              <li><b>Part 1</b> — {session.p1Questions.length} short questions on <b>{session.p1Topic}</b>. One at a time.</li>
              <li><b>Part 2</b> — a cue card with <b>1 minute</b> to prepare and <b>2 minutes</b> to speak.</li>
              <li><b>Part 3</b> — {session.p3Questions.length} discussion questions related to Part 2.</li>
              <li>Answer by voice {voiceSupported ? "(supported ✔)" : "(not supported — please type)"} or type your answer. You must answer each question before moving on.</li>
            </ul>
            <div className="text-xs text-muted-foreground p-3 rounded-lg bg-muted/50">
              Results are an AI estimate for practice only, not an official IELTS score.
            </div>
            <button
              onClick={() => setPhase("part1")}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 justify-center"
            >
              <Play className="w-4 h-4" /> Start Test
            </button>
          </motion.div>
        )}

        {/* PART 1 / PART 2 SPEAK / PART 3 — question card */}
        {(phase === "part1" || phase === "part2-speak" || phase === "part3") && currentQuestion && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="uppercase tracking-wider">
                {phase === "part1" && `Part 1 · Question ${p1Index + 1} of ${session.p1Questions.length}`}
                {phase === "part2-speak" && `Part 2 · Speak for up to 2 minutes`}
                {phase === "part3" && `Part 3 · Question ${p3Index + 1} of ${session.p3Questions.length}`}
              </span>
              {phase === "part2-speak" && (
                <span className="inline-flex items-center gap-1.5 text-primary font-medium">
                  <Clock className="w-3.5 h-3.5" /> {formatTime(speakSeconds)}
                </span>
              )}
            </div>

            <motion.div key={currentQuestion} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl border border-border bg-card">
              <p className="text-lg font-medium">{currentQuestion}</p>
              {phase === "part2-speak" && (
                <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1">
                  {session.p2.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              )}
            </motion.div>

            {/* Answer input */}
            <div className="p-4 rounded-2xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Your answer</span>
                <div className="flex items-center gap-2">
                  {voiceSupported && (
                    <button
                      onClick={isListening ? stopListening : startListening}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        isListening ? "bg-red-500/10 border-red-500/30 text-red-600" : "bg-muted border-border"
                      }`}
                    >
                      {isListening ? <><MicOff className="w-3.5 h-3.5" /> Stop</> : <><Mic className="w-3.5 h-3.5" /> Speak</>}
                    </button>
                  )}
                </div>
              </div>
              <textarea
                value={currentText}
                onChange={(e) => setCurrentText(e.target.value)}
                placeholder="Speak or type your answer here..."
                rows={5}
                className="w-full p-3 rounded-lg border border-border bg-background text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {currentText.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <button
                  onClick={submitCurrentAnswer}
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PART 2 PREP */}
        {phase === "part2-prep" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 rounded-2xl border border-border bg-card space-y-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Part 2 · Preparation</div>
            <h3 className="font-heading font-semibold text-xl">{session.p2.prompt}</h3>
            <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
              {session.p2.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
            <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20">
              <span className="text-sm font-medium">You have 1 minute to make notes</span>
              <span className="text-lg font-semibold text-primary inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {formatTime(prepSeconds)}
              </span>
            </div>
            <button
              onClick={() => setPhase("part2-speak")}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 justify-center"
            >
              Start Speaking <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* REVIEW */}
        {phase === "review" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-8 space-y-4">
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-semibold text-xl mb-2">All done!</h3>
              <p className="text-sm text-muted-foreground">
                You answered {answers.length} questions. Click <b>Check</b> to send your responses to the AI examiner.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={submitForEvaluation}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" /> Check
                </button>
                <button
                  onClick={restart}
                  className="px-5 py-2.5 rounded-xl border border-border font-semibold inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Restart
                </button>
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-border bg-card">
              <h4 className="font-semibold mb-3">Your responses</h4>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {answers.map((a, i) => (
                  <div key={i} className="p-3 rounded-lg bg-muted/40">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Part {a.part}</div>
                    <div className="text-sm font-medium">{a.question}</div>
                    <div className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">{a.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* LOADING */}
        {phase === "loading" && (
          <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">The AI examiner is evaluating your Speaking test...</p>
          </div>
        )}

        {/* ERROR */}
        {phase === "error" && (
          <div className="mt-8 p-6 rounded-2xl border border-red-500/30 bg-red-500/5 space-y-3">
            <div className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              <span className="font-semibold">Evaluation failed</span>
            </div>
            <p className="text-sm text-muted-foreground">{errorMsg || "Please try again."}</p>
            <div className="flex gap-2">
              <button
                onClick={submitForEvaluation}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
              >
                Try again
              </button>
              <button
                onClick={() => setPhase("review")}
                className="px-4 py-2 rounded-xl border border-border text-sm font-semibold"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {/* RESULTS */}
        {phase === "results" && evaluation && (() => {
          const parts: { key: "part1" | "part2" | "part3"; label: string }[] = [
            { key: "part1", label: "Part 1 — Introduction & Interview" },
            { key: "part2", label: "Part 2 — Long Turn (Cue Card)" },
            { key: "part3", label: "Part 3 — Discussion" },
          ];
          return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-6">
            {/* Per-part feedback */}
            {parts.map(({ key, label }) => {
              const pf = evaluation.partFeedback?.[key];
              if (!pf) return null;
              return (
                <div key={key} className="rounded-2xl border border-border bg-card overflow-hidden">
                  <div className="px-5 py-3 bg-primary/5 border-b border-border">
                    <h3 className="font-heading font-semibold text-base">{label}</h3>
                  </div>
                  <div className="p-5 space-y-4">
                    {pf.mistakes?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Mistakes made</div>
                        <ul className="text-sm list-disc pl-5 space-y-1">
                          {pf.mistakes.map((m, i) => <li key={i}>{m}</li>)}
                        </ul>
                      </div>
                    )}
                    {pf.corrections?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Corrections</div>
                        <div className="space-y-2">
                          {pf.corrections.map((c, i) => (
                            <div key={i} className="p-3 rounded-lg bg-muted/40 text-sm space-y-1">
                              <div>
                                <span className="line-through text-red-500">{c.incorrect}</span>
                                {" → "}
                                <span className="text-emerald-600 font-medium">{c.corrected}</span>
                              </div>
                              {c.explanation && <div className="text-xs text-muted-foreground">{c.explanation}</div>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {pf.feedback && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Feedback</div>
                        <p className="text-sm leading-relaxed">{pf.feedback}</p>
                      </div>
                    )}
                    {pf.suggestions?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Suggestions for improvement</div>
                        <ul className="text-sm list-disc pl-5 space-y-1">
                          {pf.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Overall Evaluation */}
            <div className="rounded-2xl border-2 border-primary/30 bg-card overflow-hidden">
              <div className="px-5 py-3 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
                <h3 className="font-heading font-semibold text-base">Overall Evaluation</h3>
              </div>
              <div className="p-5 space-y-5">
                <div className="text-center py-3">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Estimated Overall Band</div>
                  <div className="text-5xl font-heading font-bold text-primary mt-2">
                    {evaluation.overall.band.toFixed(1)}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    AI estimate for practice only — not an official IELTS score.
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Criterion scores</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {([
                      ["Fluency & Coherence", evaluation.overall.criteria.fluencyCoherence],
                      ["Lexical Resource", evaluation.overall.criteria.lexicalResource],
                      ["Grammatical Range & Accuracy", evaluation.overall.criteria.grammaticalRangeAccuracy],
                      ["Pronunciation" + (evaluation.overall.criteria.pronunciation.audioOnly ? " (audio only)" : ""), evaluation.overall.criteria.pronunciation],
                    ] as const).map(([label, c]) => (
                      <div key={label} className="p-4 rounded-xl border border-border bg-muted/30">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold">{label}</span>
                          <span className="text-lg font-heading font-bold text-primary">{c.band.toFixed(1)}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{c.feedback}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evaluation.overall.strengths?.length > 0 && (
                    <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
                      <div className="text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2 font-semibold">Overall strengths</div>
                      <ul className="text-sm list-disc pl-5 space-y-1">
                        {evaluation.overall.strengths.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}
                  {evaluation.overall.weaknesses?.length > 0 && (
                    <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
                      <div className="text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2 font-semibold">Overall weaknesses</div>
                      <ul className="text-sm list-disc pl-5 space-y-1">
                        {evaluation.overall.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                      </ul>
                    </div>
                  )}
                </div>

                {evaluation.overall.advice?.length > 0 && (
                  <div className="p-4 rounded-xl border border-primary/30 bg-primary/5">
                    <div className="text-xs uppercase tracking-wider text-primary mb-2 font-semibold">Practical advice to achieve a higher band</div>
                    <ul className="text-sm list-disc pl-5 space-y-1">
                      {evaluation.overall.advice.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={restart} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4" /> Take another test
              </button>
              <button onClick={() => navigate("/practice")} className="px-5 py-2.5 rounded-xl border border-border font-semibold">
                Back to Practice
              </button>
            </div>
          </motion.div>
          );
        })()}
      </div>
    </div>
  );
};

export default RealExamSpeaking;
