import { useMemo } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const Leaderboard = () => {
  const { t } = useLanguage();

  // Get all users from localStorage for leaderboard
  const users = useMemo(() => {
    try {
      const data = JSON.parse(localStorage.getItem("ielts-users") || "{}");
      return Object.values(data)
        .map((u: any) => ({
          name: u.progress?.nickname || u.name || "Anonymous",
          points: u.progress?.points || 0,
          streak: u.progress?.streakDays || 0,
          tests: u.progress?.practiceHistory?.length || 0,
        }))
        .sort((a: any, b: any) => b.points - a.points)
        .slice(0, 20);
    } catch { return []; }
  }, []);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-2xl">
          <SectionHeading badge="Rankings" title={t("leaderboard.title")} subtitle="Top IELTS learners ranked by practice points" />

          {users.length > 0 ? (
            <div className="space-y-3">
              {users.map((u: any, i: number) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl border ${i < 3 ? "border-primary/30 bg-primary/5" : "border-border bg-card"}`}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-lg">
                    {i < 3 ? medals[i] : <span className="text-muted-foreground">{i + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <p className="font-heading font-semibold">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.tests} tests • {u.streak} day streak</p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading font-bold text-primary">{u.points}</p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
              <p className="text-muted-foreground">No users yet. Sign up and start practicing to appear here!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Leaderboard;
