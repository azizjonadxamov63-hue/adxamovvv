import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BarChart3, TrendingUp, BookOpen, Headphones, Pen, MessageCircle,
  Clock, Star, Flame, Heart, FileText, Activity
} from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const Dashboard = () => {
  const { t } = useLanguage();
  const { user } = useUser();

  if (!user) {
    return (
      <div className="min-h-screen pt-20">
        <section className="section-padding bg-background">
          <div className="container mx-auto text-center max-w-md">
            <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h2 className="font-heading font-bold text-2xl mb-2">Dashboard</h2>
            <p className="text-muted-foreground mb-6">Log in to access your personal dashboard</p>
            <Link to="/login" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
              Log In
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const p = user.progress;
  const avg = (arr: number[]) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 10) / 10 : 0;

  const skills = [
    { name: "Listening", avg: avg(p.listeningScores), icon: Headphones, count: p.listeningScores.length },
    { name: "Reading", avg: avg(p.readingScores), icon: BookOpen, count: p.readingScores.length },
    { name: "Writing", avg: avg(p.writingScores), icon: Pen, count: p.writingScores.length },
    { name: "Speaking", avg: avg(p.speakingScores), icon: MessageCircle, count: p.speakingScores.length },
  ];

  const strongest = skills.filter(s => s.count > 0).sort((a, b) => b.avg - a.avg)[0];
  const weakest = skills.filter(s => s.count > 0).sort((a, b) => a.avg - b.avg)[0];
  const overallAvg = avg(skills.filter(s => s.count > 0).map(s => s.avg));
  const recentActivity = [...p.practiceHistory].reverse().slice(0, 5);

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-5xl">
          <SectionHeading badge="Dashboard" title={`${t("dashboard.title")}, ${user.name}`} />

          {/* Top stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: t("dashboard.avg_score"), value: overallAvg || "—", icon: TrendingUp },
              { label: t("common.streak"), value: p.streakDays, icon: Flame },
              { label: "Points", value: p.points, icon: Star },
              { label: "Tests Taken", value: p.practiceHistory.length, icon: Activity },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-4 rounded-2xl border border-border bg-card text-center"
              >
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-heading font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Skills overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-semibold mb-4">Skill Scores</h3>
              <div className="space-y-4">
                {skills.map(s => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="flex items-center gap-2"><s.icon className="w-4 h-4 text-primary" /> {s.name}</span>
                      <span className="font-semibold">{s.count > 0 ? s.avg : "—"}</span>
                    </div>
                    <div className="h-3 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${s.count > 0 ? (s.avg / 9) * 100 : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm">{t("dashboard.strongest")}</span>
                  <span className="font-semibold text-sm text-primary">{strongest?.name || "—"}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm">{t("dashboard.weakest")}</span>
                  <span className="font-semibold text-sm text-destructive">{weakest?.name || "—"}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm">Saved Words</span>
                  <span className="font-semibold text-sm">{p.savedVocabulary.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm">Saved Writings</span>
                  <span className="font-semibold text-sm">{p.savedWritings.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm">Challenges Done</span>
                  <span className="font-semibold text-sm">{p.completedChallenges.length}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Recent activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl border border-border bg-card mb-8">
            <h3 className="font-heading font-semibold mb-4">{t("dashboard.recent")}</h3>
            {recentActivity.length > 0 ? (
              <div className="space-y-2">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <p className="text-sm font-medium">{a.type}</p>
                      <p className="text-xs text-muted-foreground">{new Date(a.date).toLocaleDateString()}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{a.score}/{a.total}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t("common.no_data")}</p>
            )}
          </motion.div>

          {/* Saved writings */}
          {p.savedWritings.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-heading font-semibold mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Saved Writings</h3>
              <div className="space-y-2">
                {p.savedWritings.map(w => (
                  <div key={w.id} className="p-3 rounded-lg bg-muted">
                    <div className="flex justify-between mb-1">
                      <p className="text-sm font-medium">{w.title}</p>
                      <p className="text-xs text-muted-foreground">{new Date(w.date).toLocaleDateString()}</p>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{w.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
