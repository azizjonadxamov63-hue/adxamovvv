import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle, Target, ChevronRight } from "lucide-react";
import { thirtyDayPlan, getBandPlan } from "@/data/studyPlanData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const skillColors: Record<string, string> = {
  listening: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  reading: "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  writing: "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  speaking: "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
  vocabulary: "bg-pink-100 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400",
  grammar: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400",
  review: "bg-primary/10 text-primary",
};

const StudyPlanner = () => {
  const { t } = useLanguage();
  const { user, updateProgress } = useUser();
  const [currentBand, setCurrentBand] = useState("5.5");
  const [targetBand, setTargetBand] = useState("7.0");
  const [showCustom, setShowCustom] = useState(false);

  const completedDays = user?.progress.studyPlanProgress || {};
  const toggleDay = (day: number) => {
    if (!user) return;
    const key = `day-${day}`;
    updateProgress({ studyPlanProgress: { ...completedDays, [key]: !completedDays[key] } });
  };

  const completionPercent = Math.round(Object.values(completedDays).filter(Boolean).length / 30 * 100);
  const customAdvice = getBandPlan(parseFloat(currentBand), parseFloat(targetBand));

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading badge="Planner" title={t("planner.title")} subtitle="Structured 30-day study plan to reach your target band" />

          {/* Progress bar */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 p-4 rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Plan Progress</span>
              <span className="text-sm font-bold text-primary">{completionPercent}%</span>
            </div>
            <div className="h-3 rounded-full bg-muted overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${completionPercent}%` }} className="h-full bg-primary rounded-full" />
            </div>
          </motion.div>

          {/* Custom Band Plan */}
          <div className="mb-8">
            <button onClick={() => setShowCustom(!showCustom)} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline mb-4">
              <Target className="w-4 h-4" /> Custom Band Target Plan <ChevronRight className={`w-4 h-4 transition-transform ${showCustom ? "rotate-90" : ""}`} />
            </button>
            {showCustom && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="p-5 rounded-xl border border-border bg-card mb-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Current Band</label>
                    <select value={currentBand} onChange={e => setCurrentBand(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                      {[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8].map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Target Band</label>
                    <select value={targetBand} onChange={e => setTargetBand(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                      {[5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  {customAdvice.map((tip, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* 30-day plan */}
          <div className="space-y-3">
            {thirtyDayPlan.map((day, i) => {
              const done = completedDays[`day-${day.day}`];
              return (
                <motion.div key={day.day} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                  className={`p-4 rounded-xl border ${done ? "border-primary/30 bg-primary/5" : "border-border bg-card"} flex items-start gap-3`}
                >
                  <button onClick={() => toggleDay(day.day)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-primary/20"}`}
                  >
                    {done ? <CheckCircle className="w-4 h-4" /> : <span className="text-xs font-bold">{day.day}</span>}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading font-semibold text-sm">{day.title}</h4>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${skillColors[day.skill]}`}>{day.skill}</span>
                    </div>
                    <ul className="space-y-0.5">
                      {day.tasks.map((task, j) => (
                        <li key={j} className="text-xs text-muted-foreground">• {task}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudyPlanner;
