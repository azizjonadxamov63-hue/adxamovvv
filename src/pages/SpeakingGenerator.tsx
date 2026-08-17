import { useState, useMemo } from "react";
import { logActivity } from "@/lib/activityLog";
import { motion } from "framer-motion";
import { MessageCircle, RefreshCw, Mic, Play, Clock } from "lucide-react";
import { speakingQuestions, speakingTopics } from "@/data/speakingData";
import { useTimer } from "@/hooks/useTimer";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const SpeakingGenerator = () => {
  const { t } = useLanguage();
  const [part, setPart] = useState<1 | 2 | 3 | 0>(0);
  const [topic, setTopic] = useState("All");
  const [showSample, setShowSample] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return speakingQuestions.filter(q => {
      if (part !== 0 && q.part !== part) return false;
      if (topic !== "All" && q.topic !== topic) return false;
      return true;
    });
  }, [part, topic]);

  const [randomSet, setRandomSet] = useState<typeof filtered>([]);

  const generateRandom = () => {
    logActivity("speaking:generator", "Speaking question practice");
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    setRandomSet(shuffled.slice(0, Math.min(5, shuffled.length)));
    setShowSample(null);
  };

  const prepTimer = useTimer({ initialSeconds: 60 });
  const speakTimer = useTimer({ initialSeconds: 120 });

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading badge="Speaking" title={t("speaking.generator")} subtitle="Practice with random IELTS speaking questions" />

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3].map(p => (
                <button key={p} onClick={() => { setPart(p as any); setRandomSet([]); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${part === p ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
                >{p === 0 ? "All Parts" : `Part ${p}`}</button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {speakingTopics.map(t2 => (
              <button key={t2} onClick={() => { setTopic(t2); setRandomSet([]); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${topic === t2 ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >{t2}</button>
            ))}
          </div>

          <button onClick={generateRandom} className="mb-8 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 mx-auto">
            <RefreshCw className="w-4 h-4" /> {t("common.generate")} Questions
          </button>

          {/* Timers */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            <div className="p-4 rounded-xl border border-border bg-card text-center min-w-[150px]">
              <p className="text-xs text-muted-foreground mb-1">Prep Timer</p>
              <p className="text-2xl font-heading font-bold text-primary">{prepTimer.formatted}</p>
              <div className="flex gap-2 mt-2 justify-center">
                {!prepTimer.isRunning ? (
                  <button onClick={prepTimer.start} className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium"><Play className="w-3 h-3" /></button>
                ) : (
                  <button onClick={prepTimer.pause} className="px-3 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-medium">Pause</button>
                )}
                <button onClick={prepTimer.reset} className="px-3 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-medium">Reset</button>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card text-center min-w-[150px]">
              <p className="text-xs text-muted-foreground mb-1">Speaking Timer</p>
              <p className="text-2xl font-heading font-bold text-primary">{speakTimer.formatted}</p>
              <div className="flex gap-2 mt-2 justify-center">
                {!speakTimer.isRunning ? (
                  <button onClick={speakTimer.start} className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium"><Play className="w-3 h-3" /></button>
                ) : (
                  <button onClick={speakTimer.pause} className="px-3 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-medium">Pause</button>
                )}
                <button onClick={speakTimer.reset} className="px-3 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-medium">Reset</button>
              </div>
            </div>
          </div>

          {/* Questions */}
          {randomSet.length > 0 ? (
            <div className="space-y-4">
              {randomSet.map((q, i) => (
                <motion.div key={q.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="p-5 rounded-2xl border border-border bg-card"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-xs font-bold text-primary">Part {q.part}</span>
                    <span className="text-xs text-muted-foreground">{q.topic}</span>
                  </div>
                  <p className="font-medium mb-3">{q.question}</p>

                  {q.cueCard && (
                    <div className="p-4 rounded-xl bg-muted mb-3">
                      <p className="text-sm font-medium mb-2">{q.cueCard.prompt}</p>
                      <p className="text-xs text-muted-foreground mb-1">You should say:</p>
                      <ul className="list-disc pl-4 text-sm text-muted-foreground space-y-1">
                        {q.cueCard.points.map((p, j) => <li key={j}>{p}</li>)}
                      </ul>
                    </div>
                  )}

                  {q.sampleAnswer && (
                    <>
                      <button onClick={() => setShowSample(showSample === q.id ? null : q.id)}
                        className="text-sm text-primary font-medium hover:underline"
                      >
                        {showSample === q.id ? "Hide" : "Show"} Band 9 Sample Answer
                      </button>
                      {showSample === q.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
                          <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">{q.sampleAnswer}</p>
                        </motion.div>
                      )}
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Click "Generate New Questions" to get random speaking questions</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SpeakingGenerator;
