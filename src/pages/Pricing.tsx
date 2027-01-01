import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Headphones, BookOpen, Pen, MessageCircle, Layers, FileText,
  Brain, ImageIcon, RefreshCw, Calendar, Award, Zap,
  BookMarked, GraduationCap, LayoutDashboard, ShieldCheck,
  Sparkles, Lock, Send, ArrowRight, Calculator, Target, Coins,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { TELEGRAM_URL } from "@/components/LockedOverlay";

const featureGroups = [
  {
    id: "exams",
    badge: "Exams",
    title: "Real Exam Practice",
    items: [
      {
        icon: Headphones,
        title: "Listening Practice",
        desc: "Timed Academic Section 1–4 exams with audio player and saved attempts.",
        tag: "Free Preview",
      },
      {
        icon: BookOpen,
        title: "Reading Practice",
        desc: "Three-passage Academic exams with timers, highlighting, and review.",
        tag: "Free Preview",
      },
      {
        icon: Pen,
        title: "Writing Task 1 & 2",
        desc: "Chart upload, Own Writing mode, timers, word counter, and PDF export.",
      },
      {
        icon: MessageCircle,
        title: "Speaking & Mock",
        desc: "Part 1–3 topics, sample answers, recording tool, and AI-scored mock.",
      },
      {
        icon: Layers,
        title: "Full Mock Exam",
        desc: "End-to-end Listening, Reading, and Writing simulation with PDF summary.",
      },
      {
        icon: FileText,
        title: "Reading Articles",
        desc: "Built-in PDF reader with curated academic reading articles.",
      },
    ],
  },
  {
    id: "tools",
    badge: "Smart Tools",
    title: "Tools & AI Feedback",
    items: [
      {
        icon: ImageIcon,
        title: "Task 1 Analyzer",
        desc: "Upload charts, graphs, or maps for structured visual breakdown.",
      },
      {
        icon: Brain,
        title: "Task 2 Idea Generator",
        desc: "Brainstorm essay arguments, explanations, and supporting examples.",
      },
      {
        icon: RefreshCw,
        title: "Paraphrasing Practice",
        desc: "Sentence rewriting drills to sharpen lexical variety.",
      },
      {
        icon: Calendar,
        title: "Study Planner",
        desc: "Personalized daily plan and target band score roadmap.",
      },
      {
        icon: Calculator,
        title: "Band Calculators",
        desc: "Listening, Reading, and Overall IELTS band estimators.",
      },
      {
        icon: Zap,
        title: "Quick Practice & Analysis",
        desc: "Timed quizzes, mistake analysis, and Speaking question generator.",
      },
    ],
  },
  {
    id: "learning",
    badge: "Learning",
    title: "Study & Progress",
    items: [
      {
        icon: GraduationCap,
        title: "Grammar Practice",
        desc: "Targeted drills across all 12 English tenses.",
      },
      {
        icon: BookMarked,
        title: "Vocabulary & Dictionary",
        desc: "Flashcards, quizzes, spaced review, and built-in dictionary.",
      },
      {
        icon: Award,
        title: "Models & Daily Challenge",
        desc: "High-band sample answers and quick daily practice tasks.",
      },
      {
        icon: LayoutDashboard,
        title: "Student Dashboard",
        desc: "Scores, streaks, saved writings, vocabulary, and weak areas.",
      },
      {
        icon: ShieldCheck,
        title: "Admin-Managed Access",
        desc: "Private invite-only accounts with role-based permissions.",
      },
      {
        icon: Coins,
        title: "Coins & Shop",
        desc: "Activity coin tracking; reward shop is currently paused.",
        tag: "Coming Soon",
      },
    ],
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Capabilities"
          title="Platform Capabilities"
          subtitle="Everything inside Adxamov's IELTS — built for focused, invite-only preparation."
        />

        <div className="space-y-12 max-w-6xl mx-auto">
          {featureGroups.map((group) => (
            <section key={group.id}>
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
                  <Sparkles className="w-3 h-3" />
                  {group.badge}
                </span>
                <h2 className="font-heading text-xl md:text-2xl font-bold">
                  {group.title}
                </h2>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.025 }}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <item.icon className="h-5 w-5" />
                      </span>
                      {item.tag && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            item.tag === "Coming Soon"
                              ? "bg-muted text-muted-foreground border border-border"
                              : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading text-base font-bold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-snug">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Prominent Bottom Access Notice */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-accent text-accent-foreground p-8 md:p-10 text-center shadow-xl">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 border border-primary/30 text-primary">
                <Lock className="h-6 w-6" />
              </div>
              <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/25 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
                <Target className="w-3 h-3" /> Invite-Only Access
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold max-w-2xl leading-tight">
                Website access is available by administrator approval only.
              </h2>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm md:text-base font-bold tracking-wide text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                GET ACCESS FROM ADMINISTRATOR
              </a>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs text-accent-foreground/60">
                <Link
                  to="/practice"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors font-medium"
                >
                  Try free preview tests <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors font-medium"
                >
                  Already approved? Sign in <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Pricing;
