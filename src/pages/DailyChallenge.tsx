import { awardCoins } from "@/lib/coins";
import { useState } from "react";
import { logActivity } from "@/lib/activityLog";
import { motion } from "framer-motion";
import { Zap, CheckCircle, Flame } from "lucide-react";
import { getDailyChallenge } from "@/data/dailyChallenges";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const DailyChallenge = () => {
  const { t } = useLanguage();
  const { user, addPoints, completeChallenge } = useUser();
  const challenge = getDailyChallenge();
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCompleted = user?.progress.completedChallenges.includes(challenge.id) ?? false;
  const isCorrect = selected === challenge.correctAnswer;

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    if (isCorrect && user) awardCoins(`daily:${challenge.id}`);
    if (isCorrect && user && !isCompleted) {
      addPoints(challenge.points);
      completeChallenge(challenge.id);
      logActivity("daily:challenge", "Daily Challenge");
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-2xl">
          <SectionHeading badge="Daily" title={t("daily.title")} subtitle="Complete today's challenge to earn points and build your streak!" />

          {/* Streak */}
          {user && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-3 mb-8">
              <Flame className="w-6 h-6 text-primary" />
              <span className="text-2xl font-heading font-bold text-primary">{user.progress.streakDays}</span>
              <span className="text-muted-foreground font-medium">{t("common.streak")}</span>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border-2 border-primary/20 bg-card">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">{challenge.type.charAt(0).toUpperCase() + challenge.type.slice(1)} Challenge</span>
              <span className="ml-auto text-xs text-muted-foreground">+{challenge.points} points</span>
            </div>

            <h3 className="font-heading font-semibold text-lg mb-2">{challenge.title}</h3>
            <p className="text-muted-foreground mb-4">{challenge.description}</p>
            <p className="font-medium mb-4">{challenge.question}</p>

            {challenge.options && (
              <div className="space-y-2 mb-4">
                {challenge.options.map(opt => {
                  const correct = submitted && opt === challenge.correctAnswer;
                  const wrong = submitted && selected === opt && opt !== challenge.correctAnswer;
                  return (
                    <button key={opt} onClick={() => !submitted && setSelected(opt)} disabled={submitted || isCompleted}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium border transition-colors flex items-center gap-2
                        ${correct ? "border-green-500 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400" : ""}
                        ${wrong ? "border-destructive bg-destructive/10 text-destructive" : ""}
                        ${!submitted && selected === opt ? "border-primary bg-primary/10" : ""}
                        ${!submitted && selected !== opt ? "border-border hover:bg-muted" : ""}
                        ${submitted && !correct && !wrong ? "border-border opacity-50" : ""}
                      `}
                    >
                      {correct && <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />}
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {!submitted && !isCompleted && (
              <button onClick={handleSubmit} disabled={!selected}
                className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >{t("common.submit")}</button>
            )}

            {(submitted || isCompleted) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`mt-4 p-4 rounded-xl ${isCorrect || isCompleted ? "bg-green-50 dark:bg-green-500/10" : "bg-destructive/10"}`}>
                {isCompleted && !submitted ? (
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">✓ You've already completed today's challenge!</p>
                ) : (
                  <>
                    <p className={`text-sm font-medium mb-1 ${isCorrect ? "text-green-700 dark:text-green-400" : "text-destructive"}`}>
                      {isCorrect ? "🎉 Correct!" : "❌ Not quite right"}
                    </p>
                    <p className="text-sm text-muted-foreground">{challenge.explanation}</p>
                  </>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DailyChallenge;
