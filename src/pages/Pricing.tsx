import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";

const included = [
  "All real exam practice tests (Listening, Reading, Writing)",
  "Full Speaking Mock with AI scoring",
  "AI essay evaluation & Task 1 Analyzer",
  "Grammar practice across all 12 tenses",
  "Vocabulary builder with flashcards & quizzes",
  "Study Planner, missions and progress tracking",
  "My Attempts history and Leaderboard",
];

const Pricing = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge={t("nav.pricing")}
          title="Everything is Free — For Now"
          subtitle="All features on the platform are currently available for free. We are working on new features, improvements, and updates. In the near future, some features may become available through a subscription-based pricing system."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass rounded-3xl border border-border p-8 md:p-10 shadow-lg">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-heading font-bold text-2xl">Full Access</h3>
                <p className="text-muted-foreground text-sm mt-1">No sign-up fees. No hidden charges.</p>
              </div>
              <div className="text-right">
                <span className="text-4xl md:text-5xl font-heading font-bold text-primary">Free</span>
                <span className="block text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Current price
                </span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-muted/60 border border-border p-5 flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                There are no paid plans or charges right now — every feature you see is free to use. If paid
                plans are introduced in the future, they will apply only to new features and will be announced
                here in advance.
              </p>
            </div>

            <Link
              to="/practice"
              className="mt-8 flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Start Learning for Free
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
