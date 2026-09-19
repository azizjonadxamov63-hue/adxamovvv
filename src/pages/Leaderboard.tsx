import { useMemo } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

// Sample/demo users so the leaderboard feels active. Not real people.
const SAMPLE_USERS = [
  { name: "Azizbek Karimov", points: 8420, streak: 47, tests: 128, demo: true },
  { name: "@ielts_sardor", points: 7985, streak: 39, tests: 121, demo: true },
  { name: "Madina Abdullayeva", points: 7310, streak: 52, tests: 96, demo: true },
  { name: "Muhammadali Ismoilov", points: 6875, streak: 21, tests: 110, demo: true },
  { name: "@band8_dilnoza", points: 6400, streak: 33, tests: 88, demo: true },
  { name: "Sevinch Ergasheva", points: 5925, streak: 18, tests: 74, demo: true },
  { name: "@uzbek_ieltsman", points: 5480, streak: 26, tests: 92, demo: true },
  { name: "Jasurbek Toshpulatov", points: 5110, streak: 12, tests: 67, demo: true },
  { name: "@oxford_dream", points: 4690, streak: 29, tests: 58, demo: true },
  { name: "Nilufar Qodirova", points: 4245, streak: 9, tests: 71, demo: true },
  { name: "@cambridge_nodir", points: 3870, streak: 15, tests: 49, demo: true },
  { name: "Sardor Rahimov", points: 3460, streak: 7, tests: 55, demo: true },
  { name: "@writing_wizard", points: 3025, streak: 11, tests: 43, demo: true },
  { name: "Kamola Saidova", points: 2680, streak: 5, tests: 38, demo: true },
  { name: "@listening_pro", points: 2295, streak: 14, tests: 31, demo: true },
  { name: "Bekzod Yusupov", points: 1930, streak: 3, tests: 27, demo: true },
  { name: "@band7_malika", points: 1560, streak: 6, tests: 22, demo: true },
  { name: "Islom Yo'ldoshev", points: 1185, streak: 2, tests: 18, demo: true },
  { name: "@speaking_star", points: 840, streak: 4, tests: 12, demo: true },
  { name: "Zilola Nazarova", points: 475, streak: 1, tests: 8, demo: true },
];

const Leaderboard = () => {
  const { t } = useLanguage();

  // Get all users from localStorage for leaderboard
  const users = useMemo(() => {
    try {
      const data = JSON.parse(localStorage.getItem("ielts-users") || "{}");
      const real = Object.values(data)
        .map((u: any) => ({
          name: u.progress?.nickname || u.name || "Anonymous",
          points: u.progress?.points || 0,
          streak: u.progress?.streakDays || 0,
          tests: u.progress?.practiceHistory?.length || 0,
          demo: false,
        }));
      return [...real, ...SAMPLE_USERS]
        .sort((a: any, b: any) => b.points - a.points)
        .slice(0, 20);
    } catch { return SAMPLE_USERS; }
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
                    <p className="font-heading font-semibold flex items-center gap-2">
                      {u.name}
                      {u.demo && <span className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full border border-border text-muted-foreground">Sample</span>}
                    </p>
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

          <p className="mt-6 text-center text-xs text-muted-foreground/70">
            Entries marked "Sample" are demo users to illustrate the leaderboard — sign up and practice to climb the real rankings.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Leaderboard;
