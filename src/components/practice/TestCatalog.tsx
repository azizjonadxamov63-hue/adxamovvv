import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock, Target, CheckCircle, RotateCcw, ListChecks } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TestStatus } from "@/hooks/useTestProgress";

export interface CatalogTest { id: string; name: string; route: string; desc: string; difficulty: string; duration: string; questions: number; band: string }
type Filter = "all" | TestStatus;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "not_started", label: "Not started" }, { id: "in_progress", label: "In progress" }, { id: "completed", label: "Completed" },
];
const statusText: Record<TestStatus, string> = { not_started: "Not started", in_progress: "In progress", completed: "Completed" };
const diffTone: Record<string, string> = { Easy: "bg-muted text-foreground", Medium: "bg-primary/10 text-primary", Hard: "bg-primary text-primary-foreground" };

export default function TestCatalog({ title, icon: Icon, tests, getStatus, setStatus, onStart }: {
  title: string; icon: LucideIcon; tests: CatalogTest[];
  getStatus: (id: string) => TestStatus; setStatus: (id: string, s: TestStatus) => void; onStart: (id: string, route: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const done = tests.filter(t => getStatus(t.id) === "completed").length;
  const active = tests.filter(t => getStatus(t.id) === "in_progress").length;
  const pct = Math.round((done / tests.length) * 100);
  const shown = tests.map((t, i) => ({ t, n: i + 1 })).filter(({ t }) => filter === "all" || getStatus(t.id) === filter);
  const next = tests.find(t => getStatus(t.id) === "in_progress") ?? tests.find(t => getStatus(t.id) === "not_started");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-[1fr_auto] md:items-center md:p-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></span>
            <div>
              <h3 className="font-heading text-xl font-bold">{title}</h3>
              <p className="text-sm text-muted-foreground">{done} of {tests.length} completed · {active} in progress</p>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${title} progress`}>
            <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
          </div>
        </div>
        {next && (
          <button onClick={() => onStart(next.id, next.route)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
            <Play className="h-4 w-4" />{getStatus(next.id) === "in_progress" ? "Continue" : "Start"}: {next.name}
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map(f => {
          const count = f.id === "all" ? tests.length : tests.filter(t => getStatus(t.id) === f.id).length;
          return (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === f.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {f.label} <span className="ml-1 opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map(({ t, n }, i) => {
          const s = getStatus(t.id);
          return (
            <motion.article key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03, duration: 0.3 }}
              className={`group flex flex-col rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg ${s === "completed" ? "border-primary/40" : "border-border hover:border-primary/50"}`}>
              <div className="flex items-start justify-between">
                <span className="font-heading text-3xl font-bold text-muted-foreground/40">{String(n).padStart(2, "0")}</span>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${s === "completed" ? "bg-primary/10 text-primary" : s === "in_progress" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${s === "completed" ? "bg-primary" : s === "in_progress" ? "bg-primary animate-pulse" : "bg-muted-foreground/50"}`} />{statusText[s]}
                </span>
              </div>
              <h4 className="mt-3 font-heading text-lg font-bold">{t.name}</h4>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className={`rounded-md px-2 py-1 font-semibold ${diffTone[t.difficulty] ?? "bg-muted"}`}>{t.difficulty}</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1"><Clock className="h-3 w-3" />{t.duration}</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1"><ListChecks className="h-3 w-3" />{t.questions} Q</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1"><Target className="h-3 w-3" />{t.band}</span>
              </div>
              <div className="mt-5 flex items-center gap-2 pt-1">
                <button onClick={() => onStart(t.id, t.route)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  <Play className="h-4 w-4" />{s === "in_progress" ? "Continue" : s === "completed" ? "Retake" : "Start test"}
                </button>
                {s !== "completed" ? (
                  <button onClick={() => setStatus(t.id, "completed")} title="Mark as completed" aria-label={`Mark ${t.name} as completed`} className="rounded-xl border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary hover:text-primary"><CheckCircle className="h-4 w-4" /></button>
                ) : (
                  <button onClick={() => setStatus(t.id, "not_started")} title="Reset progress" aria-label={`Reset ${t.name} progress`} className="rounded-xl border border-border p-2.5 text-muted-foreground transition-colors hover:text-foreground"><RotateCcw className="h-4 w-4" /></button>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      {shown.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No tests in this group yet.</p>}
    </div>
  );
}
