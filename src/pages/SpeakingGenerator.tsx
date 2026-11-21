import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, ChevronLeft, ChevronRight, Volume2, Mic, Square, Play, Heart, Lightbulb, Eye, EyeOff, Search, RotateCcw, Timer, Sparkles, History } from "lucide-react";
import { speakingQuestions, speakingTopics, SpeakingQuestion } from "@/data/speakingData";
import { logActivity } from "@/lib/activityLog";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const STORE = "speaking-generator-v2";
const PREP: Record<number, number> = { 1: 5, 2: 60, 3: 10 };
const SPEAK: Record<number, number> = { 1: 30, 2: 120, 3: 60 };
const FILLERS = ["um", "uh", "er", "like", "you know", "basically", "actually"];
const TIPS: Record<number, { title: string; steps: string[] }> = {
  1: { title: "Part 1 — Answer + Reason + Example", steps: ["Give a direct answer", "Add one reason (because…)", "Finish with a short personal example", "Aim for 2–3 sentences"] },
  2: { title: "Part 2 — Cover every bullet", steps: ["Use 1 minute to note keywords, not sentences", "Open: 'I'd like to talk about…'", "Cover each point in order with details", "End with the 'explain why' point and a feeling"] },
  3: { title: "Part 3 — Opinion + Explain + Contrast", steps: ["State your view clearly", "Explain with a cause or consequence", "Give a real-world example", "Add a contrast: 'That said…'"] },
};
type Phase = "idle" | "prep" | "speak" | "done";
interface Saved { favs: string[]; practiced: string[]; history: { id: string; words: number; wpm: number; at: number }[] }
const load = (): Saved => { try { return { favs: [], practiced: [], history: [], ...JSON.parse(localStorage.getItem(STORE) || "{}") }; } catch { return { favs: [], practiced: [], history: [] }; } };
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const SpeakingGenerator = () => {
  const { t } = useLanguage();
  const [part, setPart] = useState<0 | 1 | 2 | 3>(0);
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [saved, setSaved] = useState<Saved>(load);
  const [showSample, setShowSample] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [left, setLeft] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const recRef = useRef<MediaRecorder | null>(null);
  const srRef = useRef<any>(null);
  const startedAt = useRef(0);

  useEffect(() => { localStorage.setItem(STORE, JSON.stringify(saved)); }, [saved]);

  const filtered = useMemo(() => speakingQuestions.filter(q =>
    (part === 0 || q.part === part) && (topic === "All" || q.topic === topic) &&
    (!onlyFavs || saved.favs.includes(q.id)) && q.question.toLowerCase().includes(query.toLowerCase())
  ), [part, topic, query, onlyFavs, saved.favs]);

  useEffect(() => { setOrder(filtered.map(q => q.id)); setIdx(0); }, [filtered]);
  const current: SpeakingQuestion | undefined = speakingQuestions.find(q => q.id === order[idx]);

  const stopAll = () => {
    try { recRef.current?.state === "recording" && recRef.current.stop(); } catch {}
    try { srRef.current?.stop(); } catch {}
    window.speechSynthesis?.cancel();
  };
  const resetQuestion = () => { stopAll(); setPhase("idle"); setTranscript(""); setAudioUrl(null); setShowSample(false); setElapsed(0); };
  useEffect(() => { resetQuestion(); /* eslint-disable-next-line */ }, [current?.id]);
  useEffect(() => () => stopAll(), []);

  // countdown
  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    if (left <= 0) { phase === "prep" ? beginSpeaking() : finish(); return; }
    const id = setTimeout(() => { setLeft(l => l - 1); if (phase === "speak") setElapsed(e => e + 1); }, 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line
  }, [phase, left]);

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  const shuffle = () => { setOrder(o => [...o].sort(() => Math.random() - 0.5)); setIdx(0); };

  const startExam = () => {
    if (!current) return;
    resetQuestion();
    speak(current.cueCard ? current.cueCard.prompt : current.question);
    setPhase("prep"); setLeft(PREP[current.part]);
  };

  const beginSpeaking = async () => {
    if (!current) return;
    setPhase("speak"); setLeft(SPEAK[current.part]); startedAt.current = Date.now();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = () => { setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))); stream.getTracks().forEach(tr => tr.stop()); };
      rec.start(); recRef.current = rec;
    } catch { /* microphone denied – timer still works */ }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      const sr = new SR(); sr.lang = "en-GB"; sr.continuous = true; sr.interimResults = true;
      sr.onresult = (e: any) => setTranscript(Array.from(e.results).map((r: any) => r[0].transcript).join(" "));
      try { sr.start(); srRef.current = sr; } catch {}
    }
  };

  const finish = () => {
    stopAll(); setPhase("done");
    if (!current) return;
    const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
    const mins = Math.max((Date.now() - startedAt.current) / 60000, 1 / 60);
    logActivity("speaking:generator", "Speaking question practice");
    setSaved(s => ({
      ...s,
      practiced: s.practiced.includes(current.id) ? s.practiced : [...s.practiced, current.id],
      history: [{ id: current.id, words, wpm: Math.round(words / mins), at: Date.now() }, ...s.history].slice(0, 8),
    }));
  };

  const toggleFav = (id: string) => setSaved(s => ({ ...s, favs: s.favs.includes(id) ? s.favs.filter(f => f !== id) : [...s.favs, id] }));

  const stats = useMemo(() => {
    const words = transcript.toLowerCase().match(/[a-z']+/g) || [];
    const text = " " + transcript.toLowerCase() + " ";
    const fillers = FILLERS.reduce((n, f) => n + (text.split(` ${f} `).length - 1), 0);
    const unique = words.length ? Math.round((new Set(words).size / words.length) * 100) : 0;
    const wpm = elapsed ? Math.round(words.length / (elapsed / 60)) : 0;
    return { words: words.length, fillers, unique, wpm };
  }, [transcript, elapsed]);

  const total = current ? (phase === "prep" ? PREP[current.part] : SPEAK[current.part]) : 1;
  const pct = phase === "prep" || phase === "speak" ? (left / total) * 100 : 0;
  const R = 52, C = 2 * Math.PI * R;
  const practicedPct = Math.round((saved.practiced.length / speakingQuestions.length) * 100);

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-5xl">
          <SectionHeading badge="Speaking" title={t("speaking.generator")} subtitle="Exam-style practice: listen, prepare, speak, record and review" />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[["Practised", `${saved.practiced.length}/${speakingQuestions.length}`], ["Progress", `${practicedPct}%`], ["Saved", String(saved.favs.length)]].map(([l, v]) => (
              <div key={l} className="rounded-2xl border border-border bg-card p-3 text-center">
                <p className="text-xl font-heading font-bold text-primary">{v}</p>
                <p className="text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="rounded-2xl border border-border bg-card p-4 mb-6 space-y-3">
            <div className="flex flex-wrap gap-2 items-center">
              {[0, 1, 2, 3].map(p => (
                <button key={p} onClick={() => setPart(p as any)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${part === p ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>{p === 0 ? "All parts" : `Part ${p}`}</button>
              ))}
              <button onClick={() => setOnlyFavs(v => !v)} className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 ${onlyFavs ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}><Heart className="w-4 h-4" /> Saved</button>
              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search questions…" className="w-full pl-9 pr-3 py-2 rounded-xl bg-muted text-sm outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {speakingTopics.map(tp => (
                <button key={tp} onClick={() => setTopic(tp)} className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${topic === tp ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>{tp}</button>
              ))}
            </div>
          </div>

          {!current ? (
            <p className="text-center py-12 text-muted-foreground">No questions match these filters.</p>
          ) : (
            <div className="grid lg:grid-cols-[1fr_280px] gap-6">
              <AnimatePresence mode="wait">
                <motion.div key={current.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-xs font-bold text-primary">Part {current.part}</span>
                      <span className="text-xs text-muted-foreground">{current.topic}</span>
                      {saved.practiced.includes(current.id) && <span className="text-xs text-primary">✓ practised</span>}
                    </div>
                    <span className="text-xs text-muted-foreground">{idx + 1} / {order.length}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-heading font-semibold mb-4">{current.question}</h3>
                  {current.cueCard && (
                    <div className="p-4 rounded-2xl bg-muted mb-4">
                      <p className="text-xs text-muted-foreground mb-1">You should say:</p>
                      <ul className="list-disc pl-5 text-sm space-y-1">{current.cueCard.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    <button onClick={() => speak(current.cueCard?.prompt || current.question)} className="btn-tool"><Volume2 className="w-4 h-4" /> Listen</button>
                    <button onClick={() => toggleFav(current.id)} className="btn-tool"><Heart className={`w-4 h-4 ${saved.favs.includes(current.id) ? "fill-primary text-primary" : ""}`} /> {saved.favs.includes(current.id) ? "Saved" : "Save"}</button>
                    <button onClick={() => setShowTips(v => !v)} className="btn-tool"><Lightbulb className="w-4 h-4" /> Strategy</button>
                    <button onClick={shuffle} className="btn-tool"><Shuffle className="w-4 h-4" /> Shuffle</button>
                  </div>

                  {showTips && (
                    <div className="mb-6 p-4 rounded-2xl border border-primary/30 bg-primary/5">
                      <p className="text-sm font-semibold mb-2">{TIPS[current.part].title}</p>
                      <ol className="list-decimal pl-5 text-sm text-muted-foreground space-y-1">{TIPS[current.part].steps.map(s => <li key={s}>{s}</li>)}</ol>
                    </div>
                  )}

                  {/* Exam flow */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-2xl bg-muted/50 border border-border">
                    <div className="relative w-32 h-32 shrink-0">
                      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                        <circle cx="60" cy="60" r={R} className="stroke-border" strokeWidth="8" fill="none" />
                        <circle cx="60" cy="60" r={R} className="stroke-primary transition-all duration-1000" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C - (pct / 100) * C} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-heading font-bold">{phase === "prep" || phase === "speak" ? fmt(left) : fmt(SPEAK[current.part])}</span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{phase === "prep" ? "Prepare" : phase === "speak" ? "Speaking" : phase === "done" ? "Finished" : "Speak time"}</span>
                      </div>
                    </div>
                    <div className="flex-1 w-full space-y-3">
                      {phase === "idle" && <button onClick={startExam} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90"><Timer className="w-4 h-4" /> Start exam mode ({PREP[current.part]}s prep)</button>}
                      {phase === "prep" && <button onClick={() => setLeft(0)} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2"><Mic className="w-4 h-4" /> I'm ready — start speaking</button>}
                      {phase === "speak" && <button onClick={finish} className="w-full py-3 rounded-xl bg-destructive text-destructive-foreground font-semibold flex items-center justify-center gap-2"><Square className="w-4 h-4" /> Stop <span className="w-2 h-2 rounded-full bg-destructive-foreground animate-pulse" /></button>}
                      {phase === "done" && <button onClick={resetQuestion} className="w-full py-3 rounded-xl bg-muted border border-border font-semibold flex items-center justify-center gap-2"><RotateCcw className="w-4 h-4" /> Try again</button>}
                      {audioUrl && <audio controls src={audioUrl} className="w-full" />}
                      <p className="text-xs text-muted-foreground">Your microphone records the answer so you can listen back. Nothing is uploaded.</p>
                    </div>
                  </div>

                  {(phase === "speak" || phase === "done") && (
                    <div className="mt-4 space-y-3">
                      <div className="grid grid-cols-4 gap-2">
                        {[["Words", stats.words], ["Words/min", stats.wpm], ["Fillers", stats.fillers], ["Variety", `${stats.unique}%`]].map(([l, v]) => (
                          <div key={l as string} className="rounded-xl bg-muted p-2 text-center"><p className="font-bold text-primary">{v}</p><p className="text-[10px] text-muted-foreground">{l}</p></div>
                        ))}
                      </div>
                      <div className="p-4 rounded-2xl border border-border text-sm min-h-[60px]">
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Live transcript</p>
                        {transcript || <span className="text-muted-foreground">{(window as any).SpeechRecognition || (window as any).webkitSpeechRecognition ? "Start speaking…" : "Live transcript works in Chrome and Edge."}</span>}
                      </div>
                      {phase === "done" && stats.words > 0 && (
                        <p className="text-sm text-muted-foreground">
                          {stats.wpm < 100 ? "Try to speak a little faster and keep going without long pauses." : stats.wpm > 170 ? "Slow down slightly so the examiner can follow you clearly." : "Good speaking pace — natural for IELTS."}{" "}
                          {stats.fillers > 3 ? "Reduce filler words like 'um' and 'like'." : ""}
                        </p>
                      )}
                    </div>
                  )}

                  {current.sampleAnswer && (
                    <div className="mt-5">
                      <button onClick={() => setShowSample(v => !v)} className="text-sm text-primary font-medium flex items-center gap-1.5 hover:underline">{showSample ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />} {showSample ? "Hide" : "Show"} Band 9 sample answer</button>
                      {showSample && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 p-4 rounded-2xl bg-primary/5 border border-primary/20">
                          <p className="text-sm leading-relaxed whitespace-pre-line">{current.sampleAnswer}</p>
                          <button onClick={() => speak(current.sampleAnswer!)} className="btn-tool mt-3"><Play className="w-4 h-4" /> Listen to sample</button>
                        </motion.div>
                      )}
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <button disabled={idx === 0} onClick={() => setIdx(i => i - 1)} className="btn-tool disabled:opacity-40"><ChevronLeft className="w-4 h-4" /> Previous</button>
                    <button disabled={idx >= order.length - 1} onClick={() => setIdx(i => i + 1)} className="btn-tool disabled:opacity-40">Next <ChevronRight className="w-4 h-4" /></button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <aside className="space-y-4">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="text-sm font-semibold mb-3 flex items-center gap-2"><History className="w-4 h-4 text-primary" /> Recent attempts</p>
                  {saved.history.length === 0 ? <p className="text-xs text-muted-foreground">Finish an answer to see it here.</p> : (
                    <ul className="space-y-2">
                      {saved.history.map(h => {
                        const q = speakingQuestions.find(x => x.id === h.id);
                        return <li key={h.at}><button onClick={() => { const i = order.indexOf(h.id); if (i >= 0) setIdx(i); }} className="w-full text-left text-xs p-2 rounded-lg hover:bg-muted"><p className="line-clamp-1 font-medium">{q?.question}</p><p className="text-muted-foreground">{h.words} words · {h.wpm} wpm</p></button></li>;
                      })}
                    </ul>
                  )}
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="text-sm font-semibold mb-2">Question list</p>
                  <div className="max-h-72 overflow-y-auto space-y-1">
                    {order.map((id, i) => { const q = speakingQuestions.find(x => x.id === id)!; return (
                      <button key={id} onClick={() => setIdx(i)} className={`w-full text-left text-xs p-2 rounded-lg flex gap-2 ${i === idx ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>
                        <span className="font-bold">P{q.part}</span><span className="line-clamp-1 flex-1">{q.question}</span>{saved.practiced.includes(id) && <span>✓</span>}
                      </button>); })}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SpeakingGenerator;
