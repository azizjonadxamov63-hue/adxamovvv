import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Flame, Trophy, Plus, Check, Play, Trash2, X, Sparkles, TrendingUp, Clock,
  CheckCircle2, RotateCcw, MapPin, Zap, Award, Target, ArrowRight, Filter
} from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { catalog, skillMeta, type CatalogSkill } from "@/data/plannerCatalog";
import StudyCoach from "@/components/StudyCoach";
import { useActivityLog, hasActivitySince } from "@/lib/activityLog";

/* ───────── Types & storage ───────── */
type Status = "todo" | "in_progress" | "done";

interface PlannedTask {
  id: string;
  itemId: string;
  date: string; // YYYY-MM-DD
  status: Status;
  createdAt: number;
  completedAt?: number;
  /** Set when the user opens/starts the mission — the auto-completion window. */
  startedAt?: number;
  /** True when the mission was closed by a real, detected activity. */
  autoCompleted?: boolean;
}

const STORAGE_KEY = "ielts-planner-tasks-v1";
const ACTIVE_KEY = "ielts-planner-active-v1";
const loadTasks = (): PlannedTask[] => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
};
const saveTasks = (t: PlannedTask[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(t));
const loadActive = (): string | null => { try { return localStorage.getItem(ACTIVE_KEY); } catch { return null; } };
const saveActive = (id: string | null) => { if (id) localStorage.setItem(ACTIVE_KEY, id); else localStorage.removeItem(ACTIVE_KEY); };

/* ───────── Date helpers ───────── */
const toKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayKey = () => toKey(new Date());
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const startOfWeek = (d: Date) => { const x = new Date(d); const day = (x.getDay() + 6) % 7; x.setDate(x.getDate() - day); return x; };
const fromKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const fmtDate = (k: string) => fromKey(k).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/* ───────── Streak ───────── */
const computeStreak = (tasks: PlannedTask[]) => {
  const done = new Set(tasks.filter(t => t.status === "done" && t.completedAt).map(t => toKey(new Date(t.completedAt!))));
  let streak = 0;
  let cursor = new Date();
  if (!done.has(toKey(cursor))) cursor = addDays(cursor, -1);
  while (done.has(toKey(cursor))) { streak++; cursor = addDays(cursor, -1); }
  return streak;
};

type Scope = "today" | "week" | "all";

/* ═══════════════════════ Component ═══════════════════════ */
const StudyPlanner = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [tasks, setTasks] = useState<PlannedTask[]>(loadTasks);
  const [scope, setScope] = useState<Scope>("today");
  const [skillFilter, setSkillFilter] = useState<CatalogSkill | "all">("all");
  const [showAdd, setShowAdd] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [activeMissionId, setActiveMissionId] = useState<string | null>(loadActive);
  const { events: activityEvents } = useActivityLog();

  useEffect(() => saveTasks(tasks), [tasks]);
  useEffect(() => saveActive(activeMissionId), [activeMissionId]);

  // Auto-clear active mission only if its task got deleted from outside
  useEffect(() => {
    if (activeMissionId && !tasks.some(t => t.id === activeMissionId)) {
      setActiveMissionId(null);
    }
  }, [tasks, activeMissionId]);

  const itemById = useMemo(() => Object.fromEntries(catalog.map(c => [c.id, c])), []);
  const streak = useMemo(() => computeStreak(tasks), [tasks]);

  /* Scope filter */
  const inScope = (t: PlannedTask) => {
    if (scope === "all") return true;
    if (scope === "today") return t.date === todayKey();
    const s = startOfWeek(new Date()); const e = addDays(s, 7);
    const d = fromKey(t.date);
    return d >= s && d < e;
  };

  const visibleTasks = useMemo(() => tasks
    .filter(inScope)
    .filter(t => skillFilter === "all" ? true : itemById[t.itemId]?.skill === skillFilter)
    .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt),
    [tasks, scope, skillFilter, itemById]
  );

  const activeTasks = visibleTasks.filter(t => t.status !== "done");
  const completedTasks = visibleTasks.filter(t => t.status === "done")
    .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));

  /* Stats */
  const totals = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === "done").length;
    const minutes = tasks.filter(t => t.status === "done").reduce((s, t) => s + (itemById[t.itemId]?.duration || 0), 0);
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0, minutes };
  }, [tasks, itemById]);

  // XP & level
  const xp = totals.done * 25 + totals.minutes;
  const level = Math.floor(xp / 250) + 1;
  const xpInLevel = xp % 250;
  const xpPct = (xpInLevel / 250) * 100;

  // Skill mastery
  const skillStats = useMemo(() => {
    const stats: Record<string, { total: number; done: number; minutes: number }> = {};
    (Object.keys(skillMeta) as CatalogSkill[]).forEach(s => stats[s] = { total: 0, done: 0, minutes: 0 });
    tasks.forEach(t => {
      const it = itemById[t.itemId]; if (!it) return;
      stats[it.skill].total++;
      if (t.status === "done") { stats[it.skill].done++; stats[it.skill].minutes += it.duration; }
    });
    return stats;
  }, [tasks, itemById]);

  // Last 7 days bar data
  const weekBars = useMemo(() => {
    const days: { label: string; minutes: number; key: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i);
      const k = toKey(d);
      const mins = tasks.filter(t => t.status === "done" && t.completedAt && toKey(new Date(t.completedAt)) === k)
        .reduce((s, t) => s + (itemById[t.itemId]?.duration || 0), 0);
      days.push({ label: d.toLocaleDateString("en-US", { weekday: "narrow" }), minutes: mins, key: k });
    }
    return days;
  }, [tasks, itemById]);
  const maxBar = Math.max(60, ...weekBars.map(b => b.minutes));

  /* Actions */
  const addTask = (itemId: string, date: string) => {
    setTasks(prev => [...prev, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, itemId, date, status: "todo", createdAt: Date.now() }]);
  };
  // Opening a mission locks it as "active" and marks it in_progress. It stays
  // active until the user explicitly hits the "Completed" button.
  const openMission = (id: string) => {
    setActiveMissionId(id);
    setTasks(prev => prev.map(t => t.id === id
      ? { ...t, status: t.status === "done" ? t.status : "in_progress", startedAt: t.startedAt ?? Date.now() }
      : t));
  };
  const completeMission = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: "done", completedAt: Date.now(), autoCompleted: false } : t));
    setActiveMissionId(null);
  };
  const undo = (id: string) => setTasks(prev => prev.map(t => t.id === id
    ? { ...t, status: "todo", completedAt: undefined, autoCompleted: undefined, startedAt: Date.now() }
    : t));
  const remove = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (activeMissionId === id) setActiveMissionId(null);
  };

  /* ── AUTO-COMPLETION ──────────────────────────────────────────────
     A started mission is closed automatically as soon as the matching real
     activity is detected (test finished, essay evaluated, grammar drill
     saved, …). Simply pressing "Start" never completes a mission, and the
     completed state is persisted to localStorage so it survives refreshes
     and navigation. */
  useEffect(() => {
    if (!activityEvents.length) return;
    setTasks(prev => {
      let changed = false;
      const next = prev.map(t => {
        if (t.status === "done" || !t.startedAt) return t;
        const key = itemById[t.itemId]?.activityKey;
        if (!key) return t;
        if (!hasActivitySince(activityEvents, key, t.startedAt)) return t;
        changed = true;
        return { ...t, status: "done" as Status, completedAt: Date.now(), autoCompleted: true };
      });
      if (!changed) return prev;
      saveTasks(next);
      return next;
    });
    setActiveMissionId(prevId => {
      if (!prevId) return prevId;
      const t = tasks.find(x => x.id === prevId);
      const key = t && itemById[t.itemId]?.activityKey;
      if (t && t.startedAt && key && hasActivitySince(activityEvents, key, t.startedAt)) return null;
      return prevId;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activityEvents, itemById]);

  /* Recommendations */
  const recommendations = useMemo(() => {
    const scheduled = new Set(tasks.map(t => t.itemId));
    const weak = new Set((user?.progress.weakAreas || []).map(w => w.skill.toLowerCase()));
    return catalog
      .filter(c => !scheduled.has(c.id))
      .sort((a, b) => (weak.has(b.skill) ? 1 : 0) - (weak.has(a.skill) ? 1 : 0))
      .slice(0, 3);
  }, [tasks, user]);

  /* ───────── Render ───────── */
  return (
    <div className="min-h-screen pt-20 pb-20 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto max-w-7xl px-4">

        {/* HEADER */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Learning Journey
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight">Your Study Road</h1>
            <p className="mt-2 text-muted-foreground max-w-2xl">
              Walk the path. Complete missions. Build streaks. Master every IELTS skill on a journey designed just for you.
            </p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
            <Plus className="w-4 h-4" /> Plan a Mission
          </button>
        </motion.div>

        {/* PERSONALISED COACH PLAN */}
        <StudyCoach />

        {/* SCOPE & FILTER BAR */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-border bg-card p-1">
            {(["today", "week", "all"] as Scope[]).map(s => (
              <button key={s} onClick={() => setScope(s)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${scope === s ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}>
                {s === "today" ? "Today" : s === "week" ? "This Week" : "All Missions"}
              </button>
            ))}
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card text-xs">
            <Filter className="w-3.5 h-3.5 text-muted-foreground" />
            <select value={skillFilter} onChange={e => setSkillFilter(e.target.value as any)}
              className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer">
              <option value="all">All skills</option>
              {(Object.keys(skillMeta) as CatalogSkill[]).map(s => (
                <option key={s} value={s}>{skillMeta[s].label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ACTIVE MISSION PANEL — locks until user presses "Completed" */}
        <AnimatePresence>
          {activeMissionId && (() => {
            const t = tasks.find(x => x.id === activeMissionId);
            const item = t ? itemById[t.itemId] : null;
            if (!t || !item) return null;
            const meta = skillMeta[item.skill];
            const Icon = meta.icon;
            return (
              <motion.div
                key={activeMissionId}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 rounded-3xl border-2 border-primary bg-gradient-to-br from-primary/10 via-card to-card p-6 md:p-7 shadow-xl shadow-primary/10 relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
                <div className="relative flex flex-col md:flex-row md:items-center gap-5">
                  <div className={`w-16 h-16 rounded-2xl ${meta.soft} ring-4 ring-primary/30 flex items-center justify-center shrink-0`}>
                    <Icon className={`w-7 h-7 ${meta.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary text-primary-foreground inline-flex items-center gap-1">
                        <Zap className="w-3 h-3" /> Mission Active
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${meta.soft} ${meta.color}`}>{meta.label}</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {item.duration} min
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-xl md:text-2xl leading-tight">{item.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    <p className="text-[11px] text-primary/80 mt-2 font-medium">
                      Finish the activity and this mission completes itself automatically — or press <strong>Completed</strong> manually.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 w-full md:w-auto md:min-w-[180px]">
                    <button
                      onClick={() => navigate(item.route)}
                      className="px-4 py-2.5 rounded-xl bg-primary/15 text-primary font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-primary/25 transition-colors"
                    >
                      <Play className="w-4 h-4" /> Open Material
                    </button>
                    <button
                      onClick={() => completeMission(activeMissionId)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Completed
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* MAIN SPLIT-SCREEN */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* LEFT: JOURNEY ROAD */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-border bg-card/60 backdrop-blur p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-heading font-bold text-xl flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Active Missions
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activeTasks.length} mission{activeTasks.length !== 1 ? "s" : ""} ahead · {completedTasks.length} completed
                  </p>
                </div>
                {completedTasks.length > 0 && (
                  <button onClick={() => setShowArchive(v => !v)} className="text-xs font-semibold text-primary hover:underline">
                    {showArchive ? "Hide" : "Show"} Completed ({completedTasks.length})
                  </button>
                )}
              </div>

              {activeTasks.length === 0 ? (
                <EmptyJourney onAdd={() => setShowAdd(true)} />
              ) : (
                <div className="relative">
                  {/* the winding road line */}
                  <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/40 via-primary/20 to-transparent rounded-full" />
                  <div className="space-y-4">
                    {activeTasks.map((t, idx) => {
                      const item = itemById[t.itemId]; if (!item) return null;
                      const meta = skillMeta[item.skill];
                      const Icon = meta.icon;
                      const isInProgress = t.status === "in_progress";
                      const isActive = activeMissionId === t.id;
                      return (
                        <motion.div key={t.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: idx * 0.04 }}
                          className="relative pl-16">
                          {/* node */}
                          <div className={`absolute left-0 top-3 w-12 h-12 rounded-2xl ${meta.soft} ring-4 ${isActive ? "ring-primary animate-pulse" : isInProgress ? "ring-primary/40" : "ring-background"} flex items-center justify-center shadow-md`}>
                            <Icon className={`w-5 h-5 ${meta.color}`} />
                          </div>
                          <button
                            onClick={() => openMission(t.id)}
                            className={`w-full text-left p-4 rounded-2xl border ${isActive ? "border-primary bg-primary/10 shadow-lg shadow-primary/10" : isInProgress ? "border-primary/40 bg-primary/5" : "border-border bg-background/50"} hover:border-primary/50 transition-colors`}>
                            <div className="flex items-start justify-between gap-3 flex-wrap">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${meta.soft} ${meta.color}`}>{meta.label}</span>
                                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {item.duration} min
                                  </span>
                                  <span className="text-[10px] text-muted-foreground">· {fmtDate(t.date)}</span>
                                  {isActive && <span className="text-[10px] font-bold text-primary">● ACTIVE MISSION</span>}
                                  {!isActive && isInProgress && <span className="text-[10px] font-bold text-primary">IN PROGRESS</span>}
                                </div>
                                <h3 className="font-semibold text-sm">{item.title}</h3>
                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{item.description}</p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0" onClick={e => e.stopPropagation()}>
                                <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold inline-flex items-center gap-1">
                                  <Play className="w-3.5 h-3.5" /> {isActive ? "Open below" : "Start mission"}
                                </span>
                                <button onClick={() => remove(t.id)} title="Remove"
                                  className="w-9 h-9 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground flex items-center justify-center transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Completed archive */}
              <AnimatePresence>
                {showArchive && completedTasks.length > 0 && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                    className="mt-8 pt-6 border-t border-border overflow-hidden">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-500" /> Completed Archive
                    </h3>
                    <div className="space-y-2">
                      {completedTasks.map(t => {
                        const item = itemById[t.itemId]; if (!item) return null;
                        const meta = skillMeta[item.skill];
                        return (
                          <motion.div key={t.id} layout
                            className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium line-through text-muted-foreground truncate">{item.title}</div>
                              <div className="text-[10px] text-muted-foreground">
                                {meta.label} · Completed {t.completedAt ? new Date(t.completedAt).toLocaleDateString() : ""}
                                {t.autoCompleted ? " · auto-detected" : ""}
                              </div>
                            </div>
                            <button onClick={() => undo(t.id)} title="Undo"
                              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
                              <RotateCcw className="w-3.5 h-3.5" /> Undo
                            </button>
                            <button onClick={() => remove(t.id)} title="Delete"
                              className="w-7 h-7 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground flex items-center justify-center">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: PERFORMANCE HUB */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level card */}
            <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Level</div>
                    <div className="text-4xl font-heading font-black mt-1">{level}</div>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30">
                    <Trophy className="w-7 h-7" />
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mb-1.5 flex justify-between">
                  <span>{xpInLevel} XP</span><span>{250} XP</span>
                </div>
                <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${xpPct}%` }} transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-primary/60" />
                </div>
                <div className="text-[10px] text-muted-foreground mt-2">{250 - xpInLevel} XP to Level {level + 1}</div>
              </div>
            </div>

            {/* Stat row */}
            <div className="grid grid-cols-3 gap-3">
              <MiniStat icon={Flame} label="Streak" value={`${streak}d`} color="text-orange-500" bg="bg-orange-500/10" />
              <MiniStat icon={CheckCircle2} label="Done" value={`${totals.done}`} color="text-emerald-500" bg="bg-emerald-500/10" />
              <MiniStat icon={Clock} label="Minutes" value={`${totals.minutes}`} color="text-sky-500" bg="bg-sky-500/10" />
            </div>

            {/* Weekly chart */}
            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="font-heading font-bold text-sm flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary" /> Last 7 Days
              </h3>
              <div className="flex items-end gap-2 h-32">
                {weekBars.map((b, i) => (
                  <div key={b.key} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full flex-1 flex items-end">
                      <motion.div initial={{ height: 0 }} animate={{ height: `${(b.minutes / maxBar) * 100}%` }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        className={`w-full rounded-t-md ${b.minutes > 0 ? "bg-gradient-to-t from-primary to-primary/50" : "bg-muted"}`}
                        title={`${b.minutes} min`} />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-medium">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill mastery */}
            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="font-heading font-bold text-sm flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-primary" /> Skill Mastery
              </h3>
              <div className="space-y-3">
                {(Object.keys(skillMeta) as CatalogSkill[]).slice(0, 6).map(s => {
                  const meta = skillMeta[s];
                  const stat = skillStats[s];
                  const pct = stat.total ? Math.round((stat.done / stat.total) * 100) : 0;
                  return (
                    <div key={s}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className={`font-semibold ${meta.color}`}>{meta.label}</span>
                        <span className="text-muted-foreground">{stat.done}/{stat.total} · {pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }}
                          className={`h-full ${meta.soft.replace("bg-", "bg-").replace("/10", "")}`}
                          style={{ background: `currentColor` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div className="rounded-3xl border border-border bg-card p-6">
                <h3 className="font-heading font-bold text-sm flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-primary" /> Recommended For You
                </h3>
                <div className="space-y-2">
                  {recommendations.map(r => {
                    const meta = skillMeta[r.skill];
                    const Icon = meta.icon;
                    return (
                      <button key={r.id} onClick={() => addTask(r.id, todayKey())}
                        className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors group">
                        <div className={`w-9 h-9 rounded-lg ${meta.soft} flex items-center justify-center shrink-0`}>
                          <Icon className={`w-4 h-4 ${meta.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold truncate">{r.title}</div>
                          <div className="text-[10px] text-muted-foreground">{meta.label} · {r.duration} min</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ADD MISSION MODAL */}
      <AnimatePresence>
        {showAdd && <AddMissionModal onClose={() => setShowAdd(false)} onAdd={addTask} />}
      </AnimatePresence>
    </div>
  );
};

/* ───────── Sub components ───────── */
const MiniStat = ({ icon: Icon, label, value, color, bg }: any) => (
  <div className="rounded-2xl border border-border bg-card p-4 text-center">
    <div className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center mx-auto mb-2`}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="text-xl font-heading font-bold">{value}</div>
    <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">{label}</div>
  </div>
);

const EmptyJourney = ({ onAdd }: { onAdd: () => void }) => (
  <div className="text-center py-12">
    <div className="w-20 h-20 mx-auto rounded-3xl bg-primary/10 flex items-center justify-center mb-4">
      <MapPin className="w-10 h-10 text-primary" />
    </div>
    <h3 className="font-heading font-bold text-lg mb-2">Your road is clear</h3>
    <p className="text-sm text-muted-foreground mb-5 max-w-sm mx-auto">
      Start your IELTS journey by adding your first mission. Pick a listening test, reading passage, or speaking drill.
    </p>
    <button onClick={onAdd} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center gap-2">
      <Plus className="w-4 h-4" /> Plan Your First Mission
    </button>
  </div>
);

const AddMissionModal = ({ onClose, onAdd }: { onClose: () => void; onAdd: (itemId: string, date: string) => void }) => {
  const [date, setDate] = useState(todayKey());
  const [skillFilter, setSkillFilter] = useState<CatalogSkill | "all">("all");
  const items = catalog.filter(c => skillFilter === "all" ? true : c.skill === skillFilter);

  const handleAdd = (itemId: string) => {
    onAdd(itemId, date);
    onClose();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        className="bg-card border border-border rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-xl">Plan a Mission</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Pick a date and a material to add to your road.</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-lg hover:bg-muted flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 border-b border-border flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold">
            Date:
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-border bg-background text-xs" />
          </label>
          <select value={skillFilter} onChange={e => setSkillFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-semibold">
            <option value="all">All skills</option>
            {(Object.keys(skillMeta) as CatalogSkill[]).map(s => (
              <option key={s} value={s}>{skillMeta[s].label}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {items.map(item => {
            const meta = skillMeta[item.skill];
            const Icon = meta.icon;
            return (
              <button key={item.id} onClick={() => handleAdd(item.id)}
                className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all group">
                <div className={`w-10 h-10 rounded-xl ${meta.soft} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-5 h-5 ${meta.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{item.title}</div>
                  <div className="text-[11px] text-muted-foreground">{meta.label} · {item.duration} min</div>
                </div>
                <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StudyPlanner;
