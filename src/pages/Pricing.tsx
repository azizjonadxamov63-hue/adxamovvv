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

const platformStats = [
  { value: "10", label: "Listening Exams" },
  { value: "9", label: "Reading Exams" },
  { value: "12", label: "Grammar Tenses" },
  { value: "Full", label: "Mock Simulation" },
];

const featureGroups = [
  {
    id: "exams",
    badge: "Exam Simulations",
    title: "Real Exam Practice Suite",
    subtitle: "Authentic, timed exam environments covering every IELTS skill and full mock runs.",
    items: [
      {
        icon: Headphones,
        title: "Listening Practice (10 Tests)",
        desc: "9 Real Exam Academic tests plus 1 Pre-Test — full Section 1–4 structure, 40 questions, audio player, timers, and saved attempt history.",
        tag: "1 Free Preview",
      },
      {
        icon: BookOpen,
        title: "Reading Practice (9 Tests)",
        desc: "Academic 3-passage Reading exams with 40 questions, built-in exam timers, passage highlighting, and attempt tracking.",
        tag: "1 Free Preview",
      },
      {
        icon: Pen,
        title: "Writing Task 1 & Task 2",
        desc: "Split-screen Task 1 image upload with a 20-minute timer, Task 2 preset and Own Writing modes, fullscreen Essay Writer, word counter, and PDF export.",
      },
      {
        icon: MessageCircle,
        title: "Speaking Bank & Mock",
        desc: "Categorized Part 1, Part 2, and Part 3 questions with high-band sample answers, voice recording widget, and Real Exam Speaking Mock with AI scoring.",
      },
      {
        icon: Layers,
        title: "Full IELTS Mock Exam",
        desc: "Sequential Listening → Reading → Writing exam simulation with saved responses and downloadable PDF summary at the end.",
      },
      {
        icon: FileText,
        title: "Reading Articles Library",
        desc: "Built-in PDF article reader featuring curated academic reading pieces to boost comprehension and reading speed.",
      },
    ],
  },
  {
    id: "tools",
    badge: "Smart Tools & AI",
    title: "Interactive Tools & Feedback",
    subtitle: "Practical instruments built to sharpen weak areas, plan daily study, and speed up writing prep.",
    items: [
      {
        icon: ImageIcon,
        title: "Task 1 Analyzer",
        desc: "Upload any Task 1 chart, graph, map, or process diagram to receive structured analysis, key data breakdown, and mistakes to avoid.",
      },
      {
        icon: Brain,
        title: "Task 2 Idea Generator",
        desc: "Brainstorm structured essay arguments with main ideas, explanations, concrete examples, and results.",
      },
      {
        icon: RefreshCw,
        title: "Paraphrasing Practice",
        desc: "Hands-on sentence rewriting drills to improve lexical variety and avoid repetition in Writing and Speaking.",
      },
      {
        icon: Calendar,
        title: "Study Planner & Roadmap",
        desc: "Personalized daily study plan generator and current-to-target Band Score Helper tailored to your exam timeline.",
      },
      {
        icon: Calculator,
        title: "Band Score Calculators",
        desc: "Official-style Listening, Reading, and Overall IELTS band score conversion calculators.",
      },
      {
        icon: Zap,
        title: "Quick Practice & Mistake Analysis",
        desc: "Timed grammar, vocabulary, and collocation quizzes paired with a dedicated Mistake Analysis workflow and Speaking Question Generator.",
      },
    ],
  },
  {
    id: "learning",
    badge: "Learning & Progress",
    title: "Structured Study Ecosystem",
    subtitle: "Everything you need to build consistency, expand vocabulary, and track growth in one workspace.",
    items: [
      {
        icon: GraduationCap,
        title: "Grammar Across 12 Tenses",
        desc: "Complete tense-by-tense grammar bank covering Present, Past, and Future forms with interactive practice drills.",
      },
      {
        icon: BookMarked,
        title: "Vocabulary Builder & Dictionary",
        desc: "Flashcards, dual quiz modes, spaced review scheduling, streaks, and an integrated lazy-loaded English dictionary.",
      },
      {
        icon: Award,
        title: "Model Answers & Daily Challenge",
        desc: "High-band model answer library alongside daily micro-challenges designed to build steady exam habits.",
      },
      {
        icon: LayoutDashboard,
        title: "Student Dashboard",
        desc: "Unified progress hub showing practice history, saved writings, saved vocabulary, daily streaks, and weak-area insights.",
      },
      {
        icon: ShieldCheck,
        title: "Administrator-Managed Access",
        desc: "Private invite-only environment with individual accounts, role-based security, and dedicated Admin Panel controls.",
      },
      {
        icon: Coins,
        title: "Coins & Reward Shop",
        desc: "Earned coin tracking foundation for completed activities. The Reward Shop is currently paused and marked Coming Soon.",
        tag: "Coming Soon",
      },
    ],
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen pt-24 pb-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Platform Capabilities"
          title="Inside Adxamov's IELTS"
          subtitle="A private, invite-only IELTS preparation platform built with real exam simulations, structured study modules, and smart practice tools — all in one focused workspace."
        />

        {/* Quick stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-16"
        >
          {platformStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-5 text-center"
            >
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Feature Groups */}
        <div className="space-y-16 max-w-6xl mx-auto">
          {featureGroups.map((group) => (
            <section key={group.id}>
              <div className="mb-7 flex flex-col md:flex-row md:items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary mb-2.5">
                    <Sparkles className="w-3 h-3" />
                    {group.badge}
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold">
                    {group.title}
                  </h2>
                  <p className="mt-1.5 text-sm md:text-base text-muted-foreground max-w-2xl">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <item.icon className="h-5 w-5" />
                      </span>
                      {item.tag && (
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            item.tag === "Coming Soon"
                              ? "bg-muted text-muted-foreground border border-border"
                              : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading text-lg font-bold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-accent text-accent-foreground p-8 md:p-12 text-center shadow-2xl">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 border border-primary/30 text-primary">
                <Lock className="h-7 w-7" />
              </div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/25 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
                <Target className="w-3 h-3" /> Invite-Only Access
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold max-w-2xl leading-tight">
                Website access is available by administrator approval only.
              </h2>
              <p className="mt-4 text-sm md:text-base text-accent-foreground/70 max-w-xl leading-relaxed">
                Public registration and automated subscriptions are disabled. To receive your personal login credentials and unlock the full platform, message the administrator on Telegram.
              </p>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary px-8 py-4 text-sm md:text-base font-bold tracking-wide text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
              >
                <Send className="h-5 w-5" />
                GET ACCESS FROM ADMINISTRATOR
              </a>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-accent-foreground/60">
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
