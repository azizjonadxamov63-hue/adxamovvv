import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "uz";

const translations: Record<string, Record<Lang, string>> = {
  "nav.home": { en: "Home", uz: "Bosh sahifa" },
  "nav.pricing": { en: "Capabilities", uz: "Imkoniyatlar" },
  "nav.about": { en: "About", uz: "Haqida" },
  "nav.tools": { en: "Tools", uz: "Vositalar" },
  "nav.practice": { en: "Practice", uz: "Mashq" },
  "nav.testimonials": { en: "Testimonials", uz: "Fikrlar" },
  "nav.contact": { en: "Contact", uz: "Aloqa" },
  "nav.vocabulary": { en: "Vocabulary", uz: "Lug'at" },
  "nav.grammar": { en: "Grammar", uz: "Grammatika" },
  "nav.dashboard": { en: "Dashboard", uz: "Boshqaruv paneli" },
  "nav.daily": { en: "Daily Challenge", uz: "Kunlik topshiriq" },
  "nav.leaderboard": { en: "Leaderboard", uz: "Reyting" },
  "nav.shop": { en: "Shop", uz: "Do'kon" },
  "nav.planner": { en: "Study Planner", uz: "O'quv rejasi" },
  "nav.models": { en: "Model Answers", uz: "Namuna javoblar" },
  "nav.speaking_gen": { en: "Speaking Generator", uz: "Speaking generator" },
  "nav.login": { en: "Login", uz: "Kirish" },
  "nav.register": { en: "Register", uz: "Ro'yxatdan o'tish" },
  "nav.start": { en: "Start Learning", uz: "O'rganishni boshlash" },
  "nav.analysis": { en: "Mistake Analysis", uz: "Xatolar tahlili" },
  "nav.calculators": { en: "Calculators", uz: "Kalkulyatorlar" },
  "theme.light": { en: "Light", uz: "Yorug'" },
  "theme.dark": { en: "Dark", uz: "Qorong'u" },
  "common.submit": { en: "Submit", uz: "Yuborish" },
  "common.save": { en: "Save", uz: "Saqlash" },
  "common.cancel": { en: "Cancel", uz: "Bekor qilish" },
  "common.search": { en: "Search", uz: "Qidirish" },
  "common.filter": { en: "Filter", uz: "Filtrlash" },
  "common.score": { en: "Score", uz: "Ball" },
  "common.band": { en: "Band", uz: "Band" },
  "common.time_remaining": { en: "Time remaining", uz: "Qolgan vaqt" },
  "common.correct": { en: "Correct", uz: "To'g'ri" },
  "common.incorrect": { en: "Incorrect", uz: "Noto'g'ri" },
  "common.view_all": { en: "View All", uz: "Hammasini ko'rish" },
  "common.generate": { en: "Generate New", uz: "Yangi yaratish" },
  "common.no_data": { en: "No data yet", uz: "Hozircha ma'lumot yo'q" },
  "common.streak": { en: "Day Streak", uz: "Kunlik davomiylik" },
  "common.completed": { en: "Completed", uz: "Bajarildi" },
  "common.words": { en: "Words", uz: "So'zlar" },
  "dashboard.title": { en: "Your Dashboard", uz: "Boshqaruv panelingiz" },
  "dashboard.practice_history": { en: "Practice History", uz: "Mashq tarixi" },
  "dashboard.avg_score": { en: "Average Score", uz: "O'rtacha ball" },
  "dashboard.strongest": { en: "Strongest Skill", uz: "Eng kuchli ko'nikma" },
  "dashboard.weakest": { en: "Weakest Skill", uz: "Eng zaif ko'nikma" },
  "dashboard.recent": { en: "Recent Activity", uz: "So'nggi faoliyat" },
  "calculator.listening": { en: "Listening Calculator", uz: "Listening kalkulyator" },
  "calculator.reading": { en: "Reading Calculator", uz: "Reading kalkulyator" },
  "calculator.overall": { en: "Overall Band Calculator", uz: "Umumiy band kalkulyator" },
  "vocabulary.title": { en: "Vocabulary Builder", uz: "Lug'at yaratuvchi" },
  "grammar.title": { en: "Grammar Practice", uz: "Grammatika mashqi" },
  "speaking.generator": { en: "Speaking Question Generator", uz: "Speaking savol generatori" },
  "planner.title": { en: "Study Planner", uz: "O'quv rejasi" },
  "leaderboard.title": { en: "Leaderboard", uz: "Reyting jadvali" },
  "daily.title": { en: "Daily Challenge", uz: "Kunlik topshiriq" },
  "models.title": { en: "Model Answers Library", uz: "Namuna javoblar kutubxonasi" },
  "analysis.title": { en: "Mistake Analysis", uz: "Xatolar tahlili" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("ielts-lang");
    return (saved === "en" || saved === "uz") ? saved : "en";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("ielts-lang", l);
  };

  const t = (key: string) => translations[key]?.[lang] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
