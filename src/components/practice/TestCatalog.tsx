import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock, Target, CheckCircle, RotateCcw, ListChecks, Lock, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TestStatus } from "@/hooks/useTestProgress";
import { TELEGRAM_URL } from "@/components/LockedOverlay";

export interface CatalogTest { id: string; name: string; route: string; desc: string; difficulty: string; duration: string; questions: number; band: string }
type Filter = "all" | TestStatus;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "not_started", label: "Not started" }, { id: "in_progress", label: "In progress" }, { id: "completed", label: "Completed" },
];
const statusText: Record<TestStatus, string> = { not_started: "Not started", in_progress: "In progress", completed: "Completed" };
const diffTone: Record<string, string> = {
  Easy: "bg-muted text-foreground",
  Medium: "bg-primary/10 text-primary",
  Hard: "bg-primary text-primary-foreground",
};

export default function TestCatalog({ title, icon: Icon, tests, getStatus, setStatus, onStart, freeTestIds }: {
  title: string; icon: LucideIcon; tests: CatalogTest[];
  getStatus: (id: string) => TestStatus; setStatus: (id: string, s: TestStatus) => void; onStart: (id: string, route: string) => void;
  freeTestIds?: string[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const isRestricted = Array.isArray(freeTestIds);
  const isLocked = (id: string) => isRestricted && !freeTestIds!.includes(id);

  const done = tests.filter(t => getStatus(t.id) === "completed").length;
  const active = tests.filter(t => getStatus(t.id) === "in_progress").length;
  const pct = Math.round((done / tests.length) * 100);
  const shown = tests.map((t, i) => ({ t, n: i + 1 })).filter(({ t }) => filter === "all" || getStatus(t.id) === filter);
  const availableTests = isRestricted ? tests.filter(t => !isLocked(t.id)) : tests;
  const next = availableTests.find(t => getStatus(t.id) === "in_progress") ?? availableTests.find(t => getStatus(t.id) === "not_started") ?? availableTests[0];

  return (
    <div className="space-y-4">
      {/* Compact header bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="font-heading text-base font-bold">{title}</h3>
              <span className="text-xs text-muted-foreground">
                {isRestricted
                  ? `${freeTestIds!.length} free preview · ${tests.length - freeTestIds!.length} locked`
                  : `${done}/${tests.length} done${active ? ` · ${active} active` : ""}`}
              </span>
            </div>
            {!isRestricted && (
              <div className="mt-1.5 h-1.5 max-w-xs overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${title} progress`}>
                <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
              </div>
            )}
          </div>
        </div>
        {next && (
          <button
            onClick={() => onStart(next.id, next.route)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-semibold text-background transition-colors hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5" />
            {isRestricted ? `Preview: ${next.name}` : `${getStatus(next.id) === "in_progress" ? "Continue" : "Start"}: ${next.name}`}
          </button>
        )}
      </div>

      {/* Compact filter pills */}
      {!isRestricted && (
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {filters.map(f => {
            const count = f.id === "all" ? tests.length : tests.filter(t => getStatus(t.id) === f.id).length;
            return (
              <button key={f.id} onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${filter === f.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                {f.label} <span className="ml-0.5 opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Compact high-density responsive grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map(({ t, n }, i) => {
          const s = getStatus(t.id);
          const locked = isLocked(t.id);

          if (locked) {
            return (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02, duration: 0.2 }}
                className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-3.5 min-h-[126px]"
              >
                {/* Subtle blurred metadata preview */}
                <div aria-hidden="true" className="pointer-events-none select-none blur-[3px] opacity-35">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold">{t.name}</span>
                    <span className="text-xs font-mono">{String(n).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                    <span className={`rounded px-1.5 py-0.5 font-semibold ${diffTone[t.difficulty] ?? "bg-muted"}`}>{t.difficulty}</span>
                    <span className="rounded bg-muted px-1.5 py-0.5">{t.duration}</span>
                    <span className="rounded bg-muted px-1.5 py-0.5">{t.questions} Q</span>
                  </div>
                  <div className="mt-3 h-7 rounded-lg bg-muted" />
                </div>

                {/* Clean compact lock overlay */}
                <div className="absolute inset-0 flex flex-col justify-between bg-background/70 backdrop-blur-[1.5px] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5 text-primary shrink-0" />
                        <h4 className="font-heading text-sm font-bold truncate">{t.name}</h4>
                      </div>
                      <p className="mt-1 text-[11px] text-muted-foreground leading-tight">
                        Get access from administrator.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary/15 border border-primary/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                      LOCKED
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-semibold text-muted-foreground/60">
                      #{String(n).padStart(2, "0")}
                    </span>
                    <a
                      href={TELEGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Send className="h-3 w-3" />
                      @adxamovv7
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          }

          return (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02, duration: 0.2 }}
              className={`group flex flex-col justify-between rounded-xl border bg-card p-3.5 min-h-[126px] transition-all hover:-translate-y-0.5 hover:shadow-md ${
                isRestricted
                  ? "border-emerald-500/40 ring-1 ring-emerald-500/15"
                  : s === "completed"
                  ? "border-primary/40"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-heading text-xs font-bold text-muted-foreground/60 shrink-0">
                      {String(n).padStart(2, "0")}
                    </span>
                    <h4 className="font-heading text-sm font-bold truncate" title={t.name}>
                      {t.name}
                    </h4>
                  </div>
                  {isRestricted ? (
                    <span className="shrink-0 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Free
                    </span>
                  ) : (
                    <span
                      title={statusText[s]}
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        s === "completed"
                          ? "bg-primary/10 text-primary"
                          : s === "in_progress"
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          s === "completed"
                            ? "bg-primary"
                            : s === "in_progress"
                            ? "bg-primary animate-pulse"
                            : "bg-muted-foreground/50"
                        }`}
                      />
                      {s === "not_started" ? "New" : s === "in_progress" ? "Active" : "Done"}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className={`rounded px-1.5 py-0.5 font-semibold text-[10px] ${diffTone[t.difficulty] ?? "bg-muted"}`}>
                    {t.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded bg-muted px-1.5 py-0.5">
                    <Clock className="h-2.5 w-2.5" />
                    {t.duration}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded bg-muted px-1.5 py-0.5">
                    <ListChecks className="h-2.5 w-2.5" />
                    {t.questions}Q
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded bg-muted px-1.5 py-0.5">
                    <Target className="h-2.5 w-2.5" />
                    {t.band}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <button
                  onClick={() => onStart(t.id, t.route)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Play className="h-3 w-3" />
                  {s === "in_progress" ? "Continue" : s === "completed" ? "Retake" : "Start"}
                </button>
                {!isRestricted && (
                  s !== "completed" ? (
                    <button
                      onClick={() => setStatus(t.id, "completed")}
                      title="Mark as completed"
                      aria-label={`Mark ${t.name} as completed`}
                      className="rounded-lg border border-border p-1.5 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setStatus(t.id, "not_started")}
                      title="Reset progress"
                      aria-label={`Reset ${t.name} progress`}
                      className="rounded-lg border border-border p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      {shown.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No tests in this group yet.</p>}
    </div>
  );
}
