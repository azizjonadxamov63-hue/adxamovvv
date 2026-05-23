import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, RotateCcw, Play, ArrowLeft, Clock, ChevronRight, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const mockThemes = [
  {
    id: "mock-1",
    theme: "Technology & Daily Life",
    part1: {
      topic: "Smartphones",
      questions: [
        "Do you use a smartphone? What do you use it for?",
        "How many hours a day do you spend on your phone?",
        "What was the first phone you ever owned?",
        "Do you think phones are necessary for daily life?",
        "Have you ever tried to reduce your screen time?",
        "What apps do you use most frequently?",
        "Do you prefer calling or texting?",
        "How has your phone usage changed over the years?",
      ],
    },
    part2: {
      prompt: "Describe a piece of technology that you find difficult to use.",
      points: ["what it is", "when you first used it", "what makes it difficult", "and explain how you feel about using it"],
    },
    part3: {
      questions: [
        "How has technology changed the way people work?",
        "Do you think older people struggle more with technology?",
        "Should schools teach children how to use technology responsibly?",
        "What are the dangers of relying too heavily on technology?",
        "Will artificial intelligence replace most human jobs in the future?",
        "How can governments ensure equal access to technology?",
      ],
    },
  },
  {
    id: "mock-2",
    theme: "Education & Learning",
    part1: {
      topic: "Studying",
      questions: [
        "What are you studying at the moment?",
        "Do you enjoy studying? Why or why not?",
        "What subject was your favorite at school?",
        "Do you prefer studying in the morning or at night?",
        "How do you usually prepare for exams?",
        "Do you like studying with music on?",
        "Have you ever taken an online course?",
        "What skill would you like to learn in the future?",
      ],
    },
    part2: {
      prompt: "Describe a teacher who has greatly influenced your education.",
      points: ["who this teacher was", "what subject they taught", "what made them special", "and explain how they influenced you"],
    },
    part3: {
      questions: [
        "Is the education system in your country effective?",
        "Should university education be free for everyone?",
        "How important is practical experience compared to academic knowledge?",
        "Do you think online learning can replace traditional classrooms?",
        "What changes would improve the quality of education?",
        "How does education impact a country's economic development?",
      ],
    },
  },
  {
    id: "mock-3",
    theme: "Environment & Nature",
    part1: {
      topic: "Weather",
      questions: [
        "What is the weather like in your city today?",
        "Do you prefer hot or cold weather?",
        "How does the weather affect your mood?",
        "What is your favorite season and why?",
        "Does the weather influence your daily plans?",
        "Have you ever experienced extreme weather?",
        "Do you check the weather forecast regularly?",
        "Has the climate in your area changed over the years?",
      ],
    },
    part2: {
      prompt: "Describe a natural place you visited that impressed you.",
      points: ["where it is", "when you went there", "what you did there", "and explain why it impressed you"],
    },
    part3: {
      questions: [
        "What environmental problems does your country face?",
        "Should individuals or governments take more responsibility for the environment?",
        "How can cities become more environmentally friendly?",
        "Do you think people are doing enough to protect nature?",
        "What role does education play in environmental awareness?",
        "How will climate change affect future generations?",
      ],
    },
  },
  {
    id: "mock-4",
    theme: "Travel & Culture",
    part1: {
      topic: "Travelling",
      questions: [
        "Do you like travelling? Why or why not?",
        "What is the most interesting place you have ever visited?",
        "Do you prefer travelling alone or with others?",
        "How do you usually plan your trips?",
        "What kind of transport do you prefer when travelling?",
        "Have you ever had a bad travel experience?",
        "Do you like trying local food when you travel?",
        "Where would you like to go on your next holiday?",
      ],
    },
    part2: {
      prompt: "Describe a city you have visited that you would like to go back to.",
      points: ["where the city is", "when you visited it", "what you did there", "and explain why you would like to go back"],
    },
    part3: {
      questions: [
        "Why do people enjoy travelling to foreign countries?",
        "How has tourism changed in the last 20 years?",
        "What are the benefits and drawbacks of mass tourism?",
        "Should governments protect historical sites from tourists?",
        "Do you think virtual tourism could replace real travel?",
        "How does travel help people understand other cultures?",
      ],
    },
  },
  {
    id: "mock-5",
    theme: "Work & Career",
    part1: {
      topic: "Your Job or Studies",
      questions: [
        "Do you work or are you a student?",
        "What do you like most about your work or studies?",
        "What is the most challenging part of your job or course?",
        "Do you prefer working in a team or alone?",
        "Would you like to change your job in the future?",
        "How important is salary when choosing a job?",
        "Do you usually take work home with you?",
        "What skills are important for success at work?",
      ],
    },
    part2: {
      prompt: "Describe a job you would like to do in the future.",
      points: ["what the job is", "what qualifications you would need", "what skills are required", "and explain why you would like to do this job"],
    },
    part3: {
      questions: [
        "Why do some people change jobs frequently?",
        "How has the workplace changed in the last decade?",
        "Should companies offer flexible working hours?",
        "What are the advantages and disadvantages of working from home?",
        "Do you think machines will replace humans in many jobs?",
        "How can young people prepare for the job market of the future?",
      ],
    },
  },
  {
    id: "mock-6",
    theme: "Health & Lifestyle",
    part1: {
      topic: "Healthy Living",
      questions: [
        "Do you think you have a healthy lifestyle?",
        "How often do you exercise?",
        "What kind of food do you usually eat?",
        "How much sleep do you get each night?",
        "Do you drink enough water during the day?",
        "Have you ever tried a diet?",
        "How do you relax after a stressful day?",
        "Do you think people in your country live healthy lives?",
      ],
    },
    part2: {
      prompt: "Describe a habit you have that helps you stay healthy.",
      points: ["what the habit is", "when you started doing it", "how often you do it", "and explain how it helps your health"],
    },
    part3: {
      questions: [
        "Why is obesity becoming a serious problem in many countries?",
        "Should governments do more to encourage healthy eating?",
        "How can schools teach children about healthy lifestyles?",
        "What role does stress play in modern life?",
        "Do you think mental health is taken seriously enough?",
        "How will healthcare change in the next 50 years?",
      ],
    },
  },
  {
    id: "mock-7",
    theme: "Media & Social Networks",
    part1: {
      topic: "Social Media",
      questions: [
        "Which social media platforms do you use?",
        "How much time do you spend on social media each day?",
        "What do you usually do on social media?",
        "Do you post photos of yourself online?",
        "Have you ever met someone in person you first met online?",
        "Do you follow celebrities or influencers?",
        "How do you feel about advertisements on social media?",
        "Do you think social media has more advantages or disadvantages?",
      ],
    },
    part2: {
      prompt: "Describe a website or app that you use often.",
      points: ["what it is", "how you found out about it", "how often you use it", "and explain why you find it useful"],
    },
    part3: {
      questions: [
        "How has social media changed the way people communicate?",
        "Is online news as reliable as traditional newspapers?",
        "Should there be stricter rules about what people can post online?",
        "How does social media affect young people's mental health?",
        "Do you think influencers have too much power today?",
        "What can be done to protect privacy on social media?",
      ],
    },
  },
];


const SpeakingMock = () => {
  const [selectedMock, setSelectedMock] = useState<string | null>(null);
  const [currentPart, setCurrentPart] = useState<1 | 2 | 3 | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [prepTime, setPrepTime] = useState(60);
  const [prepRunning, setPrepRunning] = useState(false);
  const [speakTime, setSpeakTime] = useState(120);
  const [speakRunning, setSpeakRunning] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prepRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speakRef = useRef<ReturnType<typeof setInterval> | null>(null);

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
  const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const startPrep = () => {
    setPrepTime(60);
    setPrepRunning(true);
    prepRef.current = setInterval(() => {
      setPrepTime(prev => {
        if (prev <= 1) { clearInterval(prepRef.current!); setPrepRunning(false); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const startSpeak = () => {
    setSpeakTime(120);
    setSpeakRunning(true);
    speakRef.current = setInterval(() => {
      setSpeakTime(prev => {
        if (prev <= 1) { clearInterval(speakRef.current!); setSpeakRunning(false); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const mock = mockThemes.find(m => m.id === selectedMock);

  const goHome = () => {
    setSelectedMock(null);
    setCurrentPart(null);
    setCurrentQ(0);
    setAudioURL(null);
    setRecordingTime(0);
    setPrepRunning(false);
    setSpeakRunning(false);
    if (prepRef.current) clearInterval(prepRef.current);
    if (speakRef.current) clearInterval(speakRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Home: select a mock theme
  if (!selectedMock) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <SectionHeading badge="Speaking Mock" title="Full IELTS Speaking Mock Test" subtitle="Experience a complete speaking test with Parts 1, 2, and 3 — just like the real exam." />
            <div className="max-w-3xl mx-auto space-y-4">
              {mockThemes.map((theme, i) => (
                <motion.div key={theme.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => setSelectedMock(theme.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">Mock Test {i + 1}</span>
                      <h3 className="font-heading font-semibold text-xl mt-1">{theme.theme}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Part 1: {theme.part1.topic} • Full 3-part test</p>
                    </div>
                    <div className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
                      <Play className="w-4 h-4" /> Start Mock
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Mock selected but no part yet — part selection
  if (!currentPart && mock) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-3xl">
            <button onClick={goHome} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Mock Tests
            </button>
            <div className="text-center mb-8">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Full Mock Test</span>
              <h2 className="font-heading font-bold text-3xl mt-2">{mock.theme}</h2>
              <p className="text-muted-foreground mt-2">Complete all three parts in order for the most realistic experience.</p>
            </div>
            <div className="space-y-4">
              {([1, 2, 3] as const).map(p => (
                <motion.div key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: p * 0.1 }}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all cursor-pointer flex items-center justify-between"
                  onClick={() => { setCurrentPart(p); setCurrentQ(0); setAudioURL(null); setRecordingTime(0); }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-lg">{p}</div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg">Part {p}</h3>
                      <p className="text-sm text-muted-foreground">
                        {p === 1 && `${mock.part1.questions.length} questions about ${mock.part1.topic}`}
                        {p === 2 && "Individual long turn — 1 minute prep, 2 minutes speaking"}
                        {p === 3 && `${mock.part3.questions.length} discussion questions`}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!mock) return null;

  const RecWidget = () => (
    <div className="p-4 rounded-xl border border-border bg-background space-y-3">
      <div className="flex items-center justify-center gap-3">
        {isRecording && <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />}
        <span className="text-2xl font-heading font-bold text-primary">{fmt(recordingTime)}</span>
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

  // Part 1
  if (currentPart === 1) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-3xl">
            <button onClick={() => setCurrentPart(null)} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Parts
            </button>
            <div className="text-center mb-6">
              <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">Part 1 — Interview</span>
              <h2 className="font-heading font-bold text-2xl mt-3">Topic: {mock.part1.topic}</h2>
            </div>
            <RecWidget />
            <div className="mt-6 space-y-3">
              {mock.part1.questions.map((q, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-2xl border border-border bg-card flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-sm font-medium">{q}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <button onClick={() => { setCurrentPart(2); setCurrentQ(0); setAudioURL(null); setRecordingTime(0); }}
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                Continue to Part 2 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Part 2
  if (currentPart === 2) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-3xl">
            <button onClick={() => setCurrentPart(null)} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Parts
            </button>
            <div className="text-center mb-6">
              <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">Part 2 — Long Turn</span>
              <h2 className="font-heading font-bold text-2xl mt-3">Cue Card</h2>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card mb-6">
              <p className="font-medium mb-3">{mock.part2.prompt}</p>
              <p className="text-xs text-muted-foreground mb-2">You should say:</p>
              <ul className="space-y-1 pl-4 list-disc text-sm text-muted-foreground">
                {mock.part2.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl border border-border bg-background text-center">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Preparation Time</div>
                <div className={`text-3xl font-heading font-bold ${prepTime <= 10 ? "text-destructive" : "text-primary"}`}>{fmt(prepTime)}</div>
                {!prepRunning && prepTime === 60 && (
                  <button onClick={startPrep} className="mt-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
                    <Clock className="w-3 h-3 inline mr-1" /> Start 1 min
                  </button>
                )}
                {prepTime === 0 && <p className="text-xs text-muted-foreground mt-1">Time's up! Start speaking.</p>}
              </div>
              <div className="p-4 rounded-xl border border-border bg-background text-center">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Speaking Time</div>
                <div className={`text-3xl font-heading font-bold ${speakTime <= 10 ? "text-destructive" : "text-primary"}`}>{fmt(speakTime)}</div>
                {!speakRunning && speakTime === 120 && (
                  <button onClick={startSpeak} className="mt-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
                    <Clock className="w-3 h-3 inline mr-1" /> Start 2 min
                  </button>
                )}
                {speakTime === 0 && <p className="text-xs text-muted-foreground mt-1">Time's up!</p>}
              </div>
            </div>

            <RecWidget />

            <div className="mt-6 text-center">
              <button onClick={() => { setCurrentPart(3); setCurrentQ(0); setAudioURL(null); setRecordingTime(0); setPrepTime(60); setSpeakTime(120); setPrepRunning(false); setSpeakRunning(false); if (prepRef.current) clearInterval(prepRef.current); if (speakRef.current) clearInterval(speakRef.current); }}
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                Continue to Part 3 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Part 3
  if (currentPart === 3) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-3xl">
            <button onClick={() => setCurrentPart(null)} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Parts
            </button>
            <div className="text-center mb-6">
              <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">Part 3 — Discussion</span>
              <h2 className="font-heading font-bold text-2xl mt-3">Follow-up Questions</h2>
            </div>
            <RecWidget />
            <div className="mt-6 space-y-3">
              {mock.part3.questions.map((q, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-2xl border border-border bg-card flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-sm font-medium">{q}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center">
              <CheckCircle className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-heading font-semibold text-lg">Mock Test Complete!</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">You've completed all 3 parts. Review your recordings above.</p>
              <button onClick={goHome} className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                Back to Mock Tests
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return null;
};

export default SpeakingMock;
