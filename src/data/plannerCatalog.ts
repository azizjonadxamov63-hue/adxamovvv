import { Headphones, BookOpen, Pen, Mic, GraduationCap, Sparkles, Brain, Layers, type LucideIcon } from "lucide-react";

export type CatalogSkill = "listening" | "reading" | "writing" | "speaking" | "vocabulary" | "grammar" | "mock" | "tools";

export interface CatalogItem {
  id: string;
  title: string;
  skill: CatalogSkill;
  route: string;
  duration: number; // minutes
  description: string;
  /**
   * Activity signature that proves this mission was really done.
   * Matched against events in the central activity log (src/lib/activityLog.ts).
   * Missions without an activityKey can only be completed manually.
   */
  activityKey?: string;
}

export const skillMeta: Record<CatalogSkill, { label: string; icon: LucideIcon; color: string; ring: string; soft: string }> = {
  listening:  { label: "Listening",  icon: Headphones,    color: "text-sky-600 dark:text-sky-400",    ring: "ring-sky-500/30",    soft: "bg-sky-500/10" },
  reading:    { label: "Reading",    icon: BookOpen,      color: "text-emerald-600 dark:text-emerald-400", ring: "ring-emerald-500/30", soft: "bg-emerald-500/10" },
  writing:    { label: "Writing",    icon: Pen,           color: "text-violet-600 dark:text-violet-400",   ring: "ring-violet-500/30",  soft: "bg-violet-500/10" },
  speaking:   { label: "Speaking",   icon: Mic,           color: "text-orange-600 dark:text-orange-400",   ring: "ring-orange-500/30",  soft: "bg-orange-500/10" },
  vocabulary: { label: "Vocabulary", icon: Sparkles,      color: "text-pink-600 dark:text-pink-400",       ring: "ring-pink-500/30",    soft: "bg-pink-500/10" },
  grammar:    { label: "Grammar",    icon: Brain,         color: "text-cyan-600 dark:text-cyan-400",       ring: "ring-cyan-500/30",    soft: "bg-cyan-500/10" },
  mock:       { label: "Mock Exam",  icon: GraduationCap, color: "text-amber-600 dark:text-amber-400",     ring: "ring-amber-500/30",   soft: "bg-amber-500/10" },
  tools:      { label: "Tools",      icon: Layers,        color: "text-primary",                            ring: "ring-primary/30",      soft: "bg-primary/10" },
};

export const catalog: CatalogItem[] = [
  // Listening
  { id: "lis-1", title: "Real Exam Listening 1", skill: "listening", route: "/listening-test",   duration: 40, description: "Full IELTS Listening test — authentic audio + all question types." , activityKey: "test:l1" },
  { id: "lis-2", title: "Real Exam Listening 2", skill: "listening", route: "/listening-test-2", duration: 40, description: "Full IELTS Listening test — authentic audio + all question types." , activityKey: "test:l2" },
  { id: "lis-3", title: "Real Exam Listening 3", skill: "listening", route: "/listening-test-4", duration: 40, description: "Full IELTS Listening test — authentic audio + all question types." , activityKey: "test:l3" },
  { id: "lis-4", title: "Real Exam Listening 4", skill: "listening", route: "/listening-test-5", duration: 40, description: "Full IELTS Listening test — authentic audio + all question types." , activityKey: "test:l4" },
  { id: "lis-5", title: "Real Exam Listening 5", skill: "listening", route: "/listening-test-6", duration: 40, description: "Full IELTS Listening test — authentic audio + all question types." , activityKey: "test:l5" },
  { id: "lis-6", title: "Pre-Test Listening 1",  skill: "listening", route: "/listening-test-3", duration: 40, description: "Warm-up listening practice to ease into exam conditions." , activityKey: "test:l6" },
  // Reading
  { id: "rea-1", title: "Real Exam Reading 1", skill: "reading", route: "/reading-test",   duration: 60, description: "Full Academic Reading — 3 passages, all question types, timed." , activityKey: "test:r1" },
  { id: "rea-2", title: "Real Exam Reading 2", skill: "reading", route: "/reading-test-2", duration: 60, description: "Full Academic Reading — 3 passages, all question types, timed." , activityKey: "test:r2" },
  { id: "rea-3", title: "Real Exam Reading 3", skill: "reading", route: "/reading-test-3", duration: 60, description: "Full Academic Reading — 3 passages, all question types, timed." , activityKey: "test:r3" },
  { id: "rea-4", title: "Real Exam Reading 4", skill: "reading", route: "/reading-test-4", duration: 60, description: "Full Academic Reading — 3 passages, all question types, timed." , activityKey: "test:r4" },
  { id: "rea-5", title: "Real Exam Reading 5", skill: "reading", route: "/reading-test-5", duration: 60, description: "Full Academic Reading — 3 passages, all question types, timed." , activityKey: "test:r5" },
  // Writing
  { id: "wri-1", title: "Writing Task 1 Practice", skill: "writing", route: "/practice", duration: 20, description: "Graph / chart / map / process description (150+ words)." , activityKey: "writing:task1" },
  { id: "wri-2", title: "Writing Task 2 Practice", skill: "writing", route: "/practice", duration: 40, description: "Discursive essay on academic topics (250+ words)." , activityKey: "writing:task2" },
  // Speaking
  { id: "spe-1", title: "Full Speaking Mock",         skill: "speaking", route: "/speaking-mock",       duration: 15, description: "Full Parts 1-3 examiner simulation with AI evaluation." , activityKey: "speaking:mock" },
  { id: "spe-2", title: "Speaking Question Generator", skill: "speaking", route: "/speaking-generator", duration: 10, description: "Random Part 1/2/3 questions for daily practice." , activityKey: "speaking:generator" },
  // Vocabulary / Grammar
  { id: "voc-1", title: "Vocabulary Builder",  skill: "vocabulary", route: "/vocabulary", duration: 15, description: "Curated IELTS word bank with examples + saved list." , activityKey: "vocabulary" },
  { id: "gra-1", title: "Grammar Practice",    skill: "grammar",    route: "/grammar",    duration: 20, description: "One-question-at-a-time grammar drill by topic & tense." , activityKey: "grammar" },
  // Mock / tools
  { id: "moc-1", title: "Daily Challenge",      skill: "mock",  route: "/daily-challenge", duration: 10, description: "Today's mixed-skill micro-challenge to keep your streak alive." , activityKey: "daily:challenge" },
  { id: "too-1", title: "Tools — Quick Practice", skill: "tools", route: "/tools",          duration: 15, description: "Rapid-fire mixed practice + paraphrasing drills." , activityKey: "tools:quiz" },
  { id: "moc-2", title: "Model Answers Review",  skill: "mock",  route: "/model-answers",   duration: 20, description: "Study band-9 model answers across all skills." , activityKey: "models:review" },
];
