import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays, Flame, Trophy, Target, Plus, Check, Play, Trash2, X,
  ChevronLeft, ChevronRight, Sparkles, TrendingUp, Clock, ListChecks,
  CircleDashed, CircleDot, CheckCircle2, Lightbulb, ArrowRight
} from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { catalog, skillMeta, type CatalogItem, type CatalogSkill } from "@/data/plannerCatalog";

/* ───────── Types & storage ───────── */
type Status = "todo" | "in_progress" | "done";

interface PlannedTask {
  id: string;          // unique
  itemId: string;      // catalog id
  date: string;        // YYYY-MM-DD
  status: Status;
  createdAt: number;
  completedAt?: number;
}

const STORAGE_KEY = "ielts-planner-tasks-v1";

const loadTasks = (): PlannedTask[] => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
};
const saveTasks = (t: PlannedTask[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(t));

/* ───────── Helpers ───────── */
const toKey = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};
const todayKey = () => toKey(new Date());
const fromKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const startOfWeek = (d: Date) => { const x = new Date(d); const day = (x.getDay() + 6) % 7; x.setDate(x.getDate() - day); return x; }; // Mon
const fmtMonth = (d: Date) => d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
const fmtDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/* ───────── Streak computation ───────── */
const computeStreak = (tasks: PlannedTask[]) => {
  const done = new Set(tasks.filter(t => t.status === "done").map(t => t.date));
  let streak = 0;
  let cursor = new Date();
  // If nothing done today, still allow yesterday-anchored streak
  if (!done.has(toKey(cursor))) cursor = addDays(cursor, -1);
  while (done.has(toKey(cursor))) { streak++; cursor = addDays(cursor, -1); }
  return streak;
};

/* ───────── Component ───────── */
type ViewMode = "day" | "week" | "month";

const StudyPlanner = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [tasks, setTasks] = useState<PlannedTask[]>(loadTasks);
  const [view, setView] = useState<ViewMode>("week");
  const [cursor, setCursor] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<string>(todayKey());
  const [showAdd, setShowAdd] = useState(false);
  const [addFilter, setAddFilter] = useState<CatalogSkill | "all">("all");

  useEffect(() => saveTasks(tasks), [tasks]);

  /* derived */
  const tasksByDate = useMemo(() => {
    const m: Record<string, PlannedTask[]> = {};
    tasks.forEach(t => { (m[t.date] ||= []).push(t); });
    return m;
  }, [tasks]);

  const itemById = useMemo(() => Object.fromEntries(catalog.map(c => [c.id, c])), []);
  const streak = useMemo(() => computeStreak(tasks), [tasks]);

  const totals = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === "done").length;
    const inProg = tasks.filter(t => t.status === "in_progress").length;
    const minutes = tasks.filter(t => t.status === "done").reduce((s, t) => s + (itemById[t.itemId]?.duration || 0), 0);
    return { total, done, inProg, pct: total ? Math.round((done / total) * 100) : 0, minutes };
  }, [tasks, itemById]);

  // Per-skill progress
  const skillStats = useMemo(() => {
    const stats: Record<string, { total: number; done: number }> = {};
    tasks.forEach(t => {
      const it = itemById[t.itemId]; if (!it) return;
      stats[it.skill] ||= { total: 0, done: 0 };
      stats[it.skill].total++;
      if (t.status === "done") stats[it.skill].done++;
    });
    return stats;
  }, [tasks, itemById]);

  /* Recommendations: items the user hasn't scheduled OR hasn't completed yet, weighted by weak areas */
  const recommendations = useMemo(() => {
    const scheduledCounts: Record<string, number> = {};
    const doneCounts: Record<string, number> = {};
    tasks.forEach(t => {
      scheduledCounts[t.itemId] = (scheduledCounts[t.itemId] || 0) + 1;
      if (t.status === "done") doneCounts[t.itemId] = (doneCounts[t.itemId] || 0) + 1;
    });
    const weakSkills = new Set((user?.progress.weakAreas || []).map(w => w.skill.toLowerCase()));
    const scored = catalog.map(c => {
      let score = 0;
      if (!scheduledCounts[c.id]) score += 3;
      if (!doneCounts[c.id]) score += 1;
      if (weakSkills.has(c.skill)) score += 2;
      return { item: c, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
    return scored.map(s => s.item);
  }, [tasks, user]);

  /* actions */
  const addTask = (itemId: string, date: string) => {
    setTasks(prev => [...prev, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, itemId, date, status: "todo", createdAt: Date.now() }]);
  };
  const cycleStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      // todo → in_progress → done. Done is sticky (use the Undo button to revert).
      const next: Status = t.status === "todo" ? "in_progress" : "done";
      return { ...t, status: next, completedAt: next === "done" ? Date.now() : t.completedAt };
    }));
  };
  const undoTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: "todo", completedAt: undefined } : t));
  };
  const removeTask = (id: string) => setTasks(prev => prev.filter(t => t.id !== id));

  /* view ranges */
  const visibleDates: Date[] = useMemo(() => {
    if (view === "day") return [fromKey(selectedDate)];
    if (view === "week") { const s = startOfWeek(cursor); return Array.from({ length: 7 }, (_, i) => addDays(s, i)); }
    // month
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const start = startOfWeek(first);
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [view, cursor, selectedDate]);

  const navigatePeriod = (dir: -1 | 1) => {
    if (view === "day") { const n = addDays(fromKey(selectedDate), dir); setSelectedDate(toKey(n)); setCursor(n); }
    else if (view === "week") setCursor(addDays(cursor, dir * 7));
    else setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + dir, 1));
  };

  /* ───────── Render ───────── */
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Advanced Planner
          </div>
          <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">Your Study Planner</h1>
          <p className="mt-2 text-muted-foreground text-base md:text-lg max-w-2xl">
            Schedule real tests, lessons, and drills. Track progress with daily streaks, statuses, and smart recommendations.
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          <StatCard icon={Flame}    label="Day streak"      value={`${streak}`}             accent="from-orange-500/20 to-rose-500/10" iconColor="text-orange-500" />
          <StatCard icon={CheckCircle2} label="Tasks completed" value={`${totals.done}/${totals.total}`} accent="from-emerald-500/20 to-teal-500/10" iconColor="text-emerald-500" />
          <StatCard icon={TrendingUp}label="Completion"      value={`${totals.pct}%`}        accent="from-sky-500/20 to-indigo-500/10" iconColor="text-sky-500" />
          <StatCard icon={Clock}    label="Minutes studied" value={`${totals.minutes}`}     accent="from-violet-500/20 to-fuchsia-500/10" iconColor="text-violet-500" />
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <h2 className="font-heading font-semibold text-lg">Recommended for you</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {recommendations.map(item => {
                const meta = skillMeta[item.skill]; const Icon = meta.icon;
                return (
                  <motion.div key={item.id} whileHover={{ y: -2 }} className="p-4 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-xl ${meta.soft} ${meta.color} flex items-center justify-center mb-3`}><Icon className="w-5 h-5" /></div>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground mb-1">{meta.label}</p>
                    <h3 className="font-semibold text-sm leading-tight mb-3 line-clamp-2">{item.title}</h3>
                    <button onClick={() => { addTask(item.id, todayKey()); }} className="w-full text-xs font-semibold px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5">
                      <Plus className="w-3.5 h-3.5" /> Add to today
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Calendar control bar */}
        <div className="rounded-3xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-3 p-4 md:p-5 border-b border-border flex-wrap">
            <div className="flex items-center gap-2">
              <button onClick={() => navigatePeriod(-1)} className="w-9 h-9 rounded-xl border border-border hover:bg-muted transition-colors flex items-center justify-center"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => navigatePeriod(1)}  className="w-9 h-9 rounded-xl border border-border hover:bg-muted transition-colors flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
              <button onClick={() => { const t = new Date(); setCursor(t); setSelectedDate(toKey(t)); }} className="px-3 h-9 rounded-xl border border-border hover:bg-muted transition-colors text-xs font-semibold">Today</button>
              <div className="hidden sm:flex items-center gap-2 ml-2">
                <CalendarDays className="w-4 h-4 text-muted-foreground" />
                <span className="font-heading font-semibold text-base">
                  {view === "day" ? fmtDay(fromKey(selectedDate)) : view === "week"
                    ? `${fmtDay(startOfWeek(cursor))} – ${fmtDay(addDays(startOfWeek(cursor), 6))}`
                    : fmtMonth(cursor)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="inline-flex p-1 rounded-xl bg-muted">
                {(["day", "week", "month"] as ViewMode[]).map(v => (
                  <button key={v} onClick={() => setView(v)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${view === v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                    {v}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1.5 px-4 h-9 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4" /> Add task
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 md:p-6">
            {view === "day" && (
              <DayTimeline date={fromKey(selectedDate)} tasks={tasksByDate[selectedDate] || []} itemById={itemById} onCycle={cycleStatus} onUndo={undoTask} onRemove={removeTask} onGoTo={(r) => navigate(r)} />
            )}
            {view === "week" && (
              <WeekView dates={visibleDates} selected={selectedDate} onSelect={setSelectedDate} tasksByDate={tasksByDate} itemById={itemById} onCycle={cycleStatus} onUndo={undoTask} onRemove={removeTask} onGoTo={(r) => navigate(r)} />
            )}
            {view === "month" && (
              <MonthView dates={visibleDates} cursor={cursor} selected={selectedDate} onSelect={(k) => { setSelectedDate(k); setView("day"); }} tasksByDate={tasksByDate} itemById={itemById} />
            )}
          </div>
        </div>

        {/* Skill breakdown */}
        {Object.keys(skillStats).length > 0 && (
          <div className="mt-8 p-5 md:p-6 rounded-3xl border border-border bg-card shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-primary" />
              <h2 className="font-heading font-semibold text-lg">Progress by skill</h2>
            </div>
            <div className="space-y-3">
              {Object.entries(skillStats).map(([skill, s]) => {
                const meta = skillMeta[skill as CatalogSkill]; if (!meta) return null;
                const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
                const Icon = meta.icon;
                return (
                  <div key={skill}>
                    <div className="flex items-center justify-between mb-1.5 text-sm">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <span className={`w-6 h-6 rounded-md ${meta.soft} ${meta.color} flex items-center justify-center`}><Icon className="w-3.5 h-3.5" /></span>
                        {meta.label}
                      </span>
                      <span className="text-muted-foreground tabular-nums">{s.done}/{s.total} · {pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} className="h-full bg-gradient-to-r from-primary to-primary/60" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Add task drawer */}
      <AnimatePresence>
        {showAdd && (
          <AddTaskDrawer
            onClose={() => setShowAdd(false)}
            defaultDate={selectedDate}
            filter={addFilter}
            setFilter={setAddFilter}
            onAdd={(itemId, date) => addTask(itemId, date)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

/* ───────── Subcomponents ───────── */

const StatCard = ({ icon: Icon, label, value, accent, iconColor }: { icon: any; label: string; value: string; accent: string; iconColor: string }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`relative overflow-hidden p-4 md:p-5 rounded-2xl border border-border bg-gradient-to-br ${accent}`}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <Icon className={`w-5 h-5 ${iconColor}`} />
    </div>
    <div className="text-2xl md:text-3xl font-heading font-bold tabular-nums">{value}</div>
  </motion.div>
);

const StatusPill = ({ status }: { status: Status }) => {
  const map = {
    todo:        { label: "To Do",       Icon: CircleDashed, cls: "bg-muted text-muted-foreground" },
    in_progress: { label: "In Progress", Icon: CircleDot,    cls: "bg-amber-500/15 text-amber-700 dark:text-amber-400" },
    done:        { label: "Completed",   Icon: CheckCircle2, cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" },
  }[status];
  const I = map.Icon;
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${map.cls}`}><I className="w-3 h-3" /> {map.label}</span>;
};

const TaskRow = ({ task, item, onCycle, onUndo, onRemove, onGoTo }: { task: PlannedTask; item?: CatalogItem; onCycle: (id: string) => void; onUndo: (id: string) => void; onRemove: (id: string) => void; onGoTo: (r: string) => void; }) => {
  if (!item) return null;
  const meta = skillMeta[item.skill]; const Icon = meta.icon;
  const isDone = task.status === "done";
  return (
    <motion.div layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
      className={`group flex items-center gap-3 p-3 rounded-xl border transition-all ${isDone ? "bg-emerald-500/5 border-emerald-500/30" : "bg-card border-border hover:shadow-sm"}`}>
      <button onClick={() => !isDone && onCycle(task.id)} disabled={isDone} title={isDone ? "Completed" : "Advance status"}
        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all ${isDone ? "bg-emerald-500 text-white cursor-default" : task.status === "in_progress" ? "bg-amber-500 text-white hover:bg-amber-600" : "bg-muted hover:bg-primary/15"}`}>
        {isDone ? <Check className="w-4 h-4" /> : task.status === "in_progress" ? <CircleDot className="w-4 h-4" /> : <CircleDashed className="w-4 h-4 text-muted-foreground" />}
      </button>
      <div className={`shrink-0 w-9 h-9 rounded-xl ${meta.soft} ${meta.color} flex items-center justify-center`}><Icon className="w-4 h-4" /></div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className={`font-semibold text-sm leading-tight ${isDone ? "line-through text-muted-foreground" : ""}`}>{item.title}</h4>
          <StatusPill status={task.status} />
        </div>
        <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration} min</span>
          <span>·</span>
          <span>{meta.label}</span>
          {isDone && task.completedAt && (<><span>·</span><span className="text-emerald-600 dark:text-emerald-400 font-medium">Completed {new Date(task.completedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></>)}
        </p>
      </div>
      <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onGoTo(item.route)} title="Open" className="w-8 h-8 rounded-lg hover:bg-primary/10 text-primary flex items-center justify-center"><Play className="w-3.5 h-3.5" /></button>
        {isDone && (
          <button onClick={() => onUndo(task.id)} title="Mark as not done" className="w-8 h-8 rounded-lg hover:bg-muted text-muted-foreground flex items-center justify-center"><CircleDashed className="w-3.5 h-3.5" /></button>
        )}
        <button onClick={() => onRemove(task.id)} title="Remove" className="w-8 h-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button>
      </div>
    </motion.div>
  );
};

const DayTimeline = ({ date, tasks, itemById, onCycle, onUndo, onRemove, onGoTo }: { date: Date; tasks: PlannedTask[]; itemById: Record<string, CatalogItem>; onCycle: (id: string) => void; onUndo: (id: string) => void; onRemove: (id: string) => void; onGoTo: (r: string) => void; }) => {
  const isToday = toKey(date) === todayKey();
  const active = tasks.filter(t => t.status !== "done");
  const completed = tasks.filter(t => t.status === "done");
  return (
    <div>
      <div className="flex items-baseline gap-2 mb-4">
        <h3 className="font-heading font-bold text-xl">{date.toLocaleDateString("en-US", { weekday: "long" })}</h3>
        <span className="text-sm text-muted-foreground">{date.toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span>
        {isToday && <span className="ml-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold uppercase tracking-wider">Today</span>}
      </div>
      {tasks.length === 0 ? (
        <EmptyDay />
      ) : (
        <div className="space-y-4">
          {active.length > 0 && (
            <div className="space-y-2">
              {active.map(t => <TaskRow key={t.id} task={t} item={itemById[t.itemId]} onCycle={onCycle} onUndo={onUndo} onRemove={onRemove} onGoTo={onGoTo} />)}
            </div>
          )}
          {completed.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mt-2 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Completed ({completed.length})</span>
                <div className="flex-1 h-px bg-border" />
              </div>
              <div className="space-y-2">
                {completed.map(t => <TaskRow key={t.id} task={t} item={itemById[t.itemId]} onCycle={onCycle} onUndo={onUndo} onRemove={onRemove} onGoTo={onGoTo} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const WeekView = ({ dates, selected, onSelect, tasksByDate, itemById, onCycle, onUndo, onRemove, onGoTo }: {
  dates: Date[]; selected: string; onSelect: (k: string) => void; tasksByDate: Record<string, PlannedTask[]>;
  itemById: Record<string, CatalogItem>; onCycle: (id: string) => void; onUndo: (id: string) => void; onRemove: (id: string) => void; onGoTo: (r: string) => void;
}) => {
  const selTasks = tasksByDate[selected] || [];
  return (
    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-5">
      <div>
        <div className="grid grid-cols-7 lg:grid-cols-1 gap-2">
          {dates.map(d => {
            const k = toKey(d); const t = tasksByDate[k] || [];
            const done = t.filter(x => x.status === "done").length;
            const isSel = k === selected; const isToday = k === todayKey();
            return (
              <button key={k} onClick={() => onSelect(k)}
                className={`relative p-2 lg:p-3 rounded-2xl border text-left transition-all ${isSel ? "border-primary bg-primary/10 ring-2 ring-primary/20" : "border-border bg-card hover:border-primary/40"}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div className={`text-lg lg:text-xl font-heading font-bold tabular-nums ${isToday ? "text-primary" : ""}`}>{d.getDate()}</div>
                  </div>
                  {t.length > 0 && (
                    <div className="hidden lg:flex flex-col items-end text-[10px] text-muted-foreground">
                      <span className="font-bold text-foreground tabular-nums">{done}/{t.length}</span>
                      <span>tasks</span>
                    </div>
                  )}
                </div>
                {t.length > 0 && (
                  <div className="flex gap-0.5 mt-1.5">
                    {t.slice(0, 4).map(x => {
                      const m = itemById[x.itemId]; if (!m) return null;
                      return <span key={x.id} className={`h-1.5 flex-1 rounded-full ${skillMeta[m.skill].soft} ${x.status === "done" ? "opacity-100" : "opacity-50"}`} />;
                    })}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="min-h-[200px]">
        <DayTimeline date={fromKey(selected)} tasks={selTasks} itemById={itemById} onCycle={onCycle} onUndo={onUndo} onRemove={onRemove} onGoTo={onGoTo} />
      </div>
    </div>
  );
};

const MonthView = ({ dates, cursor, selected, onSelect, tasksByDate, itemById }: {
  dates: Date[]; cursor: Date; selected: string; onSelect: (k: string) => void; tasksByDate: Record<string, PlannedTask[]>; itemById: Record<string, CatalogItem>;
}) => {
  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayLabels.map(l => <div key={l} className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground text-center">{l}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dates.map(d => {
          const k = toKey(d); const t = tasksByDate[k] || [];
          const done = t.filter(x => x.status === "done").length;
          const isCurMonth = sameMonth(d, cursor); const isToday = k === todayKey(); const isSel = k === selected;
          return (
            <button key={k} onClick={() => onSelect(k)}
              className={`aspect-square p-1 sm:p-1.5 rounded-lg sm:rounded-xl border text-left transition-all ${isSel ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/40"} ${!isCurMonth ? "opacity-40" : ""}`}>
              <div className={`text-xs sm:text-sm font-bold tabular-nums ${isToday ? "text-primary" : ""}`}>{d.getDate()}</div>
              {t.length > 0 && (
                <div className="mt-0.5 sm:mt-1 flex flex-wrap gap-0.5">
                  {t.slice(0, 3).map(x => {
                    const m = itemById[x.itemId]; if (!m) return null;
                    return <span key={x.id} className={`w-1.5 h-1.5 rounded-full ${x.status === "done" ? "bg-emerald-500" : skillMeta[m.skill].soft.replace("bg-", "bg-").replace("/10", "")}`} />;
                  })}
                  {t.length > 3 && <span className="text-[9px] text-muted-foreground">+{t.length - 3}</span>}
                </div>
              )}
              {done > 0 && t.length === done && <span className="hidden sm:block mt-0.5 text-[9px] font-bold text-emerald-600">✓ done</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const EmptyDay = () => (
  <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-border bg-muted/30">
    <ListChecks className="w-10 h-10 text-muted-foreground/60 mx-auto mb-3" />
    <p className="font-semibold mb-1">No tasks for this day</p>
    <p className="text-sm text-muted-foreground">Tap “Add task” to schedule a listening, reading, or speaking session.</p>
  </div>
);

const AddTaskDrawer = ({ onClose, defaultDate, filter, setFilter, onAdd }: {
  onClose: () => void; defaultDate: string; filter: CatalogSkill | "all"; setFilter: (f: CatalogSkill | "all") => void; onAdd: (itemId: string, date: string) => void;
}) => {
  const [date, setDate] = useState(defaultDate);
  const filtered = filter === "all" ? catalog : catalog.filter(c => c.skill === filter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-2xl bg-card border border-border rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg">Add a task</h3>
            <p className="text-xs text-muted-foreground">Schedule any material from the site to your planner.</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl border border-border hover:bg-muted flex items-center justify-center"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-5 space-y-4 border-b border-border">
          <div className="flex items-center gap-3 flex-wrap">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "listening", "reading", "writing", "speaking", "vocabulary", "grammar", "mock", "tools"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>
                {f === "all" ? "All" : skillMeta[f].label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-2">
          {filtered.map(c => {
            const meta = skillMeta[c.skill]; const Icon = meta.icon;
            return (
              <motion.div key={c.id} whileHover={{ x: 2 }} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 transition-all">
                <div className={`shrink-0 w-10 h-10 rounded-xl ${meta.soft} ${meta.color} flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-sm leading-tight">{c.title}</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">{c.description}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {c.duration} min · {meta.label}</p>
                </div>
                <button onClick={() => { onAdd(c.id, date); onClose(); }}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StudyPlanner;
