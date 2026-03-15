import { motion } from "framer-motion";
import { BarChart3, AlertTriangle, TrendingDown, Target } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const MistakeAnalysis = () => {
  const { t } = useLanguage();
  const { user } = useUser();

  const weakAreas = user?.progress.weakAreas || [];
  const sortedWeak = [...weakAreas].sort((a, b) => b.count - a.count);

  const skillScores = {
    listening: user?.progress.listeningScores || [],
    reading: user?.progress.readingScores || [],
    writing: user?.progress.writingScores || [],
    speaking: user?.progress.speakingScores || [],
  };

  const avg = (arr: number[]) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 10) / 10 : 0;

  const skills = [
    { name: "Listening", scores: skillScores.listening, avg: avg(skillScores.listening), color: "bg-blue-500" },
    { name: "Reading", scores: skillScores.reading, avg: avg(skillScores.reading), color: "bg-green-500" },
    { name: "Writing", scores: skillScores.writing, avg: avg(skillScores.writing), color: "bg-purple-500" },
    { name: "Speaking", scores: skillScores.speaking, avg: avg(skillScores.speaking), color: "bg-orange-500" },
  ];

  const maxAvg = Math.max(...skills.map(s => s.avg), 1);

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading badge="Analysis" title={t("analysis.title")} subtitle="Identify your weaknesses and track improvement" />

          {!user ? (
            <div className="text-center py-16">
              <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
              <p className="text-muted-foreground">Log in to see your mistake analysis</p>
            </div>
          ) : (
            <>
              {/* Skill overview bars */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-card mb-6">
                <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" /> Skill Overview
                </h3>
                <div className="space-y-4">
                  {skills.map(skill => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.scores.length > 0 ? `Avg: ${skill.avg}` : "No data"}</span>
                      </div>
                      <div className="h-4 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${maxAvg > 0 ? (skill.avg / 9) * 100 : 0}%` }}
                          transition={{ delay: 0.3 }}
                          className={`h-full rounded-full ${skill.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Weak areas */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl border border-border bg-card mb-6">
                <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-destructive" /> Repeated Mistakes
                </h3>
                {sortedWeak.length > 0 ? (
                  <div className="space-y-3">
                    {sortedWeak.map((w, i) => (
                      <div key={`${w.skill}-${w.area}`} className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                        <span className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive text-xs font-bold">{w.count}</span>
                        <div>
                          <p className="text-sm font-medium">{w.skill}: {w.area}</p>
                          <p className="text-xs text-muted-foreground">Repeated {w.count} time{w.count > 1 ? "s" : ""}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Complete practice tests to see your weak areas here</p>
                )}
              </motion.div>

              {/* Recommendations */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl border border-border bg-card">
                <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" /> Recommendations
                </h3>
                <div className="space-y-2">
                  {skills.filter(s => s.scores.length > 0).sort((a, b) => a.avg - b.avg).slice(0, 2).map(s => (
                    <div key={s.name} className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 text-sm">
                      <Target className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>Focus more on <strong>{s.name}</strong> (avg: {s.avg}). Try dedicating extra practice sessions this week.</span>
                    </div>
                  ))}
                  {skills.every(s => s.scores.length === 0) && (
                    <p className="text-sm text-muted-foreground">Start practicing to get personalized recommendations!</p>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default MistakeAnalysis;
