import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layers, Sparkles, Brain, Heart, ArrowRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Vocabulary() {
  const { lang } = useLanguage();
  const uz = lang === "uz";
  const t = (en: string, local: string) => (uz ? local : en);
  const features = [
    { icon: Layers, en: "Smart flashcards", uz: "Aqlli kartochkalar" },
    { icon: Brain, en: "Spaced review", uz: "Takroriy mashqlar" },
    { icon: Heart, en: "Saved word lists", uz: "Saqlangan so'zlar" },
  ];
  return (
    <div className="min-h-screen bg-background pt-16">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="container relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />{t("Coming soon", "Tez kunda")}
          </motion.span>
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, type: "spring" }}
            className="mt-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg">
            <BookOpen className="h-10 w-10" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-8 font-heading text-4xl font-bold leading-tight md:text-6xl">
            {t("Vocabulary Section Is Launching Soon!", "Lug'at bo'limi tez orada ishga tushadi!")}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 max-w-xl text-lg text-muted-foreground">
            {t("This feature is not available yet. We're preparing a better way to learn IELTS vocabulary — check back soon.",
               "Bu bo'lim hozircha mavjud emas. IELTS so'zlarini o'rganishning yangi usulini tayyorlayapmiz — tez orada qayting.")}
          </motion.p>
          <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
            {features.map((f, i) => (
              <motion.div key={f.en} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-5 text-left">
                <f.icon className="h-5 w-5 text-primary" />
                <p className="mt-3 font-semibold">{uz ? f.uz : f.en}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t("Coming soon", "Tez kunda")}</p>
              </motion.div>
            ))}
          </div>
          <Link to="/practice" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
            {t("Practice tests meanwhile", "Hozircha testlarni ishlang")}<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
