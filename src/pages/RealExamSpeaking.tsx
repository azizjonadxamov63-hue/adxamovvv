import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mic, MicOff, Play, Pause, Loader2, CheckCircle, AlertCircle, RotateCcw, ChevronRight, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { supabase } from "@/integrations/supabase/client";
import { logActivity } from "@/lib/activityLog";
import { toast } from "sonner";

// ---------- Question banks ----------
const PART1_BANK: { topic: string; questions: string[] }[] = [
  {
    topic: "Hometown",
    questions: [
      "Where is your hometown?",
      "What do you like most about your hometown?",
      "Has your hometown changed much in recent years?",
      "Would you recommend your hometown as a place to visit?",
      "Are there any famous places in your hometown?",
      "Do you think you will live in your hometown in the future?",
      "What kind of people live in your hometown?",
      "Is your hometown a good place for young people?",
    ],
  },
  {
    topic: "Work",
    questions: [
      "Do you work or are you a student?",
      "What job do you do?",
      "Why did you choose that job?",
      "What do you like most about your work?",
      "Is there anything you would like to change about your job?",
      "Do you think you will do the same job in the future?",
      "Is your job stressful?",
      "What skills are important for your job?",
    ],
  },
  {
    topic: "Study",
    questions: [
      "What subject are you studying?",
      "Why did you choose that subject?",
      "Do you enjoy studying it?",
      "What is the most difficult part of your studies?",
      "Do you prefer studying alone or in a group?",
      "What do you plan to do after you finish your studies?",
      "Do you think exams are a fair way to test students?",
      "How many hours a day do you usually study?",
    ],
  },
  {
    topic: "Family",
    questions: [
      "Do you have a big or small family?",
      "Who are you closest to in your family?",
      "Do you spend a lot of time with your family?",
      "What activities do you do together?",
      "Has your family influenced your personality?",
      "Do families in your country usually live together?",
      "How often do you see your extended family?",
      "Who do you look up to most in your family?",
    ],
  },
  {
    topic: "Friends",
    questions: [
      "Do you have many friends?",
      "How often do you see your friends?",
      "Do you prefer to have a few close friends or many friends?",
      "Where do you usually meet your friends?",
      "How did you meet your best friend?",
      "Is it important to keep in touch with old friends?",
      "Do you think online friends are real friends?",
      "What qualities do you look for in a friend?",
    ],
  },
  {
    topic: "Accommodation",
    questions: [
      "Do you live in a house or an apartment?",
      "Can you describe your home?",
      "Which is your favourite room in your home?",
      "Would you like to change anything about your home?",
      "How long have you lived there?",
      "Do you plan to move in the future?",
      "What kind of home would you like to have one day?",
      "Is your neighbourhood a good place to live?",
    ],
  },
  {
    topic: "Technology",
    questions: [
      "How often do you use your phone?",
      "What do you mainly use technology for?",
      "Do you think you rely on technology too much?",
      "How has technology changed your daily life?",
      "Do you enjoy learning about new technology?",
      "Do older people in your family use technology?",
      "What piece of technology could you not live without?",
      "Do you think technology brings people closer or apart?",
    ],
  },
  {
    topic: "Reading",
    questions: [
      "Do you enjoy reading?",
      "What kinds of books do you like?",
      "Do you prefer paper books or e-books?",
      "When do you usually read?",
      "Did you read a lot as a child?",
      "Do you think children today read enough?",
      "Would you like to write a book one day?",
      "Where do you usually get books from?",
    ],
  },
  {
    topic: "Music",
    questions: [
      "What kind of music do you like?",
      "When do you usually listen to music?",
      "Have your music tastes changed over the years?",
      "Do you play any musical instruments?",
      "Do you like going to concerts?",
      "Is music important in your culture?",
      "Do you think children should learn music at school?",
      "Do you prefer listening to music alone or with others?",
    ],
  },
  {
    topic: "Sports",
    questions: [
      "Do you play any sports?",
      "What sports are popular in your country?",
      "Do you prefer watching or playing sports?",
      "Did you play sports when you were a child?",
      "Do you think sports are important for health?",
      "Should sports be a required subject at school?",
      "Have you ever attended a live sports event?",
      "Is there a sport you would like to try?",
    ],
  },
  {
    topic: "Food",
    questions: [
      "What kind of food do you like?",
      "Do you enjoy cooking?",
      "What is a typical meal in your country?",
      "Do you prefer eating at home or in restaurants?",
      "Have your eating habits changed over the years?",
      "Is it important to have meals with family?",
      "Do you often try food from other countries?",
      "Do you think fast food is a problem today?",
    ],
  },
  {
    topic: "Shopping",
    questions: [
      "Do you enjoy shopping?",
      "What do you usually buy?",
      "Do you prefer shopping online or in stores?",
      "How often do you go shopping?",
      "Do you plan your shopping in advance?",
      "Do you think people buy too many things they don't need?",
      "Are shopping habits in your country changing?",
      "Do you enjoy shopping for gifts?",
    ],
  },
  {
    topic: "Weather",
    questions: [
      "What's the weather usually like in your country?",
      "What is your favourite season?",
      "Does the weather affect your mood?",
      "Do you prefer hot or cold weather?",
      "How do people spend their time on rainy days?",
      "Has the weather in your country changed in recent years?",
      "Do you check the weather forecast every day?",
      "What activities do you like doing in good weather?",
    ],
  },
  {
    topic: "Holidays",
    questions: [
      "Do you enjoy going on holiday?",
      "Where do you usually go on holiday?",
      "Do you prefer short trips or long holidays?",
      "Who do you usually go on holiday with?",
      "What was your last holiday like?",
      "Do you prefer beach or city holidays?",
      "How do you usually plan your holidays?",
      "Where would you like to go for your next holiday?",
    ],
  },
  {
    topic: "Transportation",
    questions: [
      "How do you usually get around in your city?",
      "Do you prefer public transport or driving?",
      "Is public transport good in your area?",
      "Have you ever had a bad experience on public transport?",
      "How could transportation in your city be improved?",
      "Do you think people will use cars less in the future?",
      "Do you enjoy long journeys?",
      "What kind of transport did you use as a child?",
    ],
  },
  {
    topic: "Environment",
    questions: [
      "Do you do anything to help the environment?",
      "Is your city a clean place?",
      "Do people in your country recycle?",
      "What environmental problems are most serious today?",
      "Should schools teach children more about the environment?",
      "Do you think individuals can really make a difference?",
      "How has the environment changed in your country?",
      "Do you buy environmentally friendly products?",
    ],
  },
  {
    topic: "Social Media",
    questions: [
      "How often do you use social media?",
      "Which platform do you use most?",
      "What do you usually post about?",
      "Do you follow any influencers?",
      "Do you think social media brings more good or harm?",
      "Have you ever wanted to take a break from social media?",
      "Do older people in your family use social media?",
      "Do you think people share too much online?",
    ],
  },
  {
    topic: "Hobbies & Free Time",
    questions: [
      "What do you usually do in your free time?",
      "Do you have any hobbies?",
      "How did you start your hobby?",
      "Do you prefer indoor or outdoor activities?",
      "Do you spend your free time alone or with others?",
      "Have your hobbies changed over the years?",
      "Do you think hobbies are important?",
      "Would you like to try a new hobby?",
    ],
  },
  {
    topic: "Sleep",
    questions: [
      "How many hours do you usually sleep?",
      "Do you sleep well most nights?",
      "Do you take naps during the day?",
      "What do you do if you can't sleep?",
      "Do you think sleep is important?",
      "Has your sleep schedule changed recently?",
      "Do you dream often?",
      "Do you prefer sleeping early or staying up late?",
    ],
  },
  {
    topic: "Photos",
    questions: [
      "Do you like taking photos?",
      "Do you prefer taking photos of people or places?",
      "Do you keep printed photos at home?",
      "Have you ever taken a photography class?",
      "Do you share your photos on social media?",
      "Is photography a good hobby?",
      "Do you prefer taking photos with a phone or a camera?",
      "What was the last photo you took?",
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
      "How can governments encourage lifelong learning?",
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
      "Are people in your country working longer hours than before?",
    ],
  },
  {
    prompt: "Describe an interesting place in your city that not many tourists know about.",
    points: ["what and where the place is", "how you found out about it", "what you can do there", "and explain why it is interesting"],
    part3: [
      "Why do tourists usually visit only famous places?",
      "How has tourism changed your city in recent years?",
      "What are the negative effects of too much tourism?",
      "How can local governments protect quiet places?",
      "Has social media changed the way people travel?",
      "Should tourists pay more to visit protected sites?",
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
      "Do people in cities help each other less than in villages?",
      "Should volunteering be encouraged more in society?",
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
      "Should schools rely more on digital tools?",
    ],
  },
  {
    prompt: "Describe a book you have read recently.",
    points: ["what the book is about", "when you read it", "why you decided to read it", "and explain what you thought of it"],
    part3: [
      "Do young people read as much as they used to?",
      "How can parents encourage children to read?",
      "Are e-books replacing paper books?",
      "Is reading fiction as valuable as reading non-fiction?",
      "How does reading affect a person's imagination?",
      "Should governments do more to promote reading?",
    ],
  },
  {
    prompt: "Describe a memorable meal you had.",
    points: ["what you ate", "where you had it", "who you were with", "and explain why it was memorable"],
    part3: [
      "Why do people enjoy eating out?",
      "How have eating habits changed in your country?",
      "Is fast food a serious problem today?",
      "Should governments regulate unhealthy food?",
      "Do families still eat meals together?",
      "How does food connect people to their culture?",
    ],
  },
  {
    prompt: "Describe a short trip that you often take but do not enjoy.",
    points: ["where you go", "how often you take this trip", "who you go with", "and explain why you do not enjoy it"],
    part3: [
      "Why do people commute long distances for work?",
      "Should companies offer more remote work?",
      "How can cities reduce traffic problems?",
      "Is public transport better than driving?",
      "How will transportation change in the future?",
      "Should cities charge cars to enter busy areas?",
    ],
  },
  {
    prompt: "Describe a goal you would like to achieve in the future.",
    points: ["what the goal is", "when you decided on it", "how you plan to achieve it", "and explain why it is important to you"],
    part3: [
      "Are young people today more ambitious than before?",
      "How important is it to set long-term goals?",
      "Should parents choose goals for their children?",
      "Why do some people fail to reach their goals?",
      "Is success more about hard work or luck?",
      "How does social media affect people's ambitions?",
    ],
  },
  {
    prompt: "Describe a website or app you often use.",
    points: ["what it is", "how you found out about it", "how often you use it", "and explain why you find it useful"],
    part3: [
      "How have apps changed daily life?",
      "Are people spending too much time online?",
      "Should apps for children be more strictly controlled?",
      "How can people protect their privacy online?",
      "Will apps replace traditional services in the future?",
      "What makes an app successful?",
    ],
  },
  {
    prompt: "Describe an important decision you made recently.",
    points: ["what the decision was", "why you had to make it", "how you made it", "and explain how you felt afterwards"],
    part3: [
      "Do young people make good decisions on their own?",
      "Should parents help their children make big decisions?",
      "Why do some people struggle to make decisions?",
      "Is it better to make decisions quickly or slowly?",
      "How does technology influence the decisions we make?",
      "Should important decisions be made in groups?",
    ],
  },
  {
    prompt: "Describe a piece of good news you recently received.",
    points: ["what the news was", "who told you about it", "when you received it", "and explain how you felt about it"],
    part3: [
      "Do people prefer good news or bad news in the media?",
      "Why does the news focus on negative events?",
      "How has the way people get news changed?",
      "Is social media a reliable source of news?",
      "Should children watch the news?",
      "How can we tell if news is true or fake?",
    ],
  },
  {
    prompt: "Describe an old person you know and admire.",
    points: ["who the person is", "how you know them", "what they are like", "and explain why you admire them"],
    part3: [
      "How are older people treated in your country?",
      "What can young people learn from older generations?",
      "Should governments do more to support the elderly?",
      "Do older people adapt well to modern technology?",
      "Is it better for elderly people to live with family?",
      "How is the role of grandparents changing?",
    ],
  },
  {
    prompt: "Describe a time you were very busy.",
    points: ["when it was", "what you were doing", "why you were so busy", "and explain how you felt during that time"],
    part3: [
      "Why are people busier today than in the past?",
      "How can people manage their time better?",
      "Is being busy always a sign of success?",
      "Do students today have too much to do?",
      "Should employers give staff more free time?",
      "How does stress affect people's health?",
    ],
  },
  {
    prompt: "Describe a piece of clothing you often wear.",
    points: ["what it is", "when you got it", "when you wear it", "and explain why you like it"],
    part3: [
      "Do people care too much about fashion?",
      "How does clothing reflect culture?",
      "Should schools require uniforms?",
      "Is fast fashion harmful to the environment?",
      "How has fashion changed in your country?",
      "Do men and women follow fashion differently?",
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
    // Pick 3 different topics, take 2 questions from each = 6 Part 1 questions
    const shuffledTopics = [...PART1_BANK].sort(() => Math.random() - 0.5).slice(0, 3);
    const p1Questions: string[] = [];
    shuffledTopics.forEach((t) => {
      const qs = [...t.questions].sort(() => Math.random() - 0.5).slice(0, 2);
      p1Questions.push(...qs);
    });
    const p1Topic = shuffledTopics.map((t) => t.topic).join(" · ");
    const p2 = PART2_BANK[Math.floor(Math.random() * PART2_BANK.length)];
    // Pick 4–6 part 3 questions
    const p3Count = 4 + Math.floor(Math.random() * 3);
    const p3Questions = [...p2.part3].sort(() => Math.random() - 0.5).slice(0, Math.min(p3Count, p2.part3.length));
    return { p1Topic, p1Questions, p2, p3Questions };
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
      logActivity("speaking:mock", "Full Speaking Mock", ev?.overall?.band);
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
