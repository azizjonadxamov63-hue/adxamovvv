import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target, AlertTriangle, CheckCircle2, Clock, CalendarDays, Sparkles,
  TrendingUp, Settings2, ChevronDown, Flag, Coffee, Route,
} from "lucide-react";
import {
  type CoachProfile, defaultProfile, bandOptions, buildAllocation, buildWeeks,
  checkFeasibility, daysUntil, coachSkillLabel, bandRoadmap, nextBandStep,
  type CoachSkill,
} from "@/data/coachEngine";
import { skillMeta } from "@/data/plannerCatalog";

const KEY = "ielts-coach-profile-v1";
const load = (): CoachProfile | null => {
  try { const r = localStorage.getItem(KEY); return r ? { ...defaultProfile(), ...JSON.parse(r) } : null; } catch { return null; }
};

const barColor: Record<CoachSkill, string> = {
  listening: "bg-sky-500", reading: "bg-emerald-500", writing: "bg-violet-500",
  speaking: "bg-orange-500", vocabulary: "bg-pink-500", grammar: "bg-cyan-500",
  review: "bg-primary",
};

const StudyCoach = () => {
  const [saved, setSaved] = useState<CoachProfile | null>(load);
  const [editing, setEditing] = useState(!saved);
  const [draft, setDraft] = useState<CoachProfile>(saved || defaultProfile());
  const [openWeek, setOpenWeek] = useState<number | null>(1);
  const [roadmapOpen, setRoadmapOpen] = useState<string | null>(null);

  useEffect(() => { if (saved) localStorage.setItem(KEY, JSON.stringify(saved)); }, [saved]);

  const profile = saved;
  const alloc = useMemo(() => (profile ? buildAllocation(profile) : []), [profile]);
  const weeks = useMemo(() => (profile ? buildWeeks(profile) : []), [profile]);
  const feas = useMemo(() => (profile ? checkFeasibility(profile) : null), [profile]);
  const step = profile ? nextBandStep(profile.currentBand) : null;

  /* ───── Setup form ───── */
  if (editing || !profile) {
    const set = (patch: Partial<CoachProfile>) => setDraft(p => ({ ...p, ...patch }));
    const preview = checkFeasibility(draft);
    return (
      <div className="rounded-3xl border border-border bg-card p-6 md:p-8 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold uppercase tracking-wider text-primary">IELTS Coach Setup</span>
        </div>
        <h2 className="font-heading font-bold text-2xl">Build my personalised plan</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-6">
          Your plan is calculated from your band gap, your weakest skills and the time you actually have.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Field label="Current overall band">
            <select value={draft.currentBand} onChange={e => set({ currentBand: +e.target.value })} className={inputCls}>
              {bandOptions.map(b => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </Field>
          <Field label="Target band">
            <select value={draft.targetBand} onChange={e => set({ targetBand: +e.target.value })} className={inputCls}>
              {bandOptions.map(b => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </Field>
          <Field label="Test date">
            <input type="date" value={draft.testDate} onChange={e => set({ testDate: e.target.value })} className={inputCls} />
          </Field>
          <Field label={`Study days per week — ${draft.daysPerWeek}`}>
            <input type="range" min={1} max={7} value={draft.daysPerWeek}
              onChange={e => set({ daysPerWeek: +e.target.value })} className="w-full accent-primary" />
          </Field>
          <Field label={`Daily study time — ${draft.minutesPerDay} min`}>
            <input type="range" min={30} max={300} step={15} value={draft.minutesPerDay}
              onChange={e => set({ minutesPerDay: +e.target.value })} className="w-full accent-primary" />
          </Field>
          <div className="hidden lg:block" />
        </div>

        <div className="mt-6">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
            Your current level in each skill (used to find your weaknesses)
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(["listening", "reading", "writing", "speaking"] as const).map(sk => (
              <Field key={sk} label={skillMeta[sk].label}>
                <select value={draft.skillBands[sk]}
                  onChange={e => set({ skillBands: { ...draft.skillBands, [sk]: +e.target.value } })}
                  className={inputCls}>
                  {bandOptions.map(b => <option key={b} value={b}>{b.toFixed(1)}</option>)}
                </select>
              </Field>
            ))}
          </div>
        </div>

        {preview.severity !== "good" && (
          <div className="mt-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
            <div className="flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4" /> Heads up before you start
            </div>
            <p className="text-muted-foreground mt-1">{preview.message}</p>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button onClick={() => { setSaved(draft); setEditing(false); }}
            className="px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center gap-2 shadow-lg shadow-primary/20">
            <Target className="w-4 h-4" /> Generate my plan
          </button>
          {saved && (
            <button onClick={() => { setDraft(saved); setEditing(false); }}
              className="px-5 py-3 rounded-xl border border-border font-semibold text-sm">Cancel</button>
          )}
        </div>
      </div>
    );
  }

  const totalDays = daysUntil(profile.testDate);
  const gap = profile.targetBand - profile.currentBand;
  const sev = feas!.severity;

  return (
    <div className="space-y-6 mb-8">
      {/* Header summary */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Your IELTS Coach
            </div>
            <h2 className="font-heading font-bold text-2xl md:text-3xl">
              Band {profile.currentBand.toFixed(1)} → {profile.targetBand.toFixed(1)}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {totalDays} days to test day · {profile.daysPerWeek} study days/week · {profile.minutesPerDay} min/day ·
              {" "}{gap > 0 ? `${gap.toFixed(1)} band gap` : "maintenance mode"}
            </p>
          </div>
          <button onClick={() => { setDraft(profile); setEditing(true); }}
            className="self-start px-4 py-2.5 rounded-xl border border-border bg-card font-semibold text-sm inline-flex items-center gap-2">
            <Settings2 className="w-4 h-4" /> Adjust my profile
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          <Stat icon={CalendarDays} label="Days left" value={`${totalDays}`} />
          <Stat icon={Clock} label="Study hours available" value={`${feas!.availableHours}h`} />
          <Stat icon={TrendingUp} label="Hours usually needed" value={`${feas!.requiredHours}h`} />
          <Stat icon={Route} label="Plan length" value={`${weeks.length} weeks`} />
        </div>
      </div>

      {/* Feasibility verdict */}
      <div className={`rounded-3xl border p-6 ${
        sev === "good" ? "border-emerald-500/40 bg-emerald-500/10"
        : sev === "tight" ? "border-amber-500/40 bg-amber-500/10"
        : "border-destructive/40 bg-destructive/10"}`}>
        <div className={`flex items-center gap-2 font-heading font-bold ${
          sev === "good" ? "text-emerald-600 dark:text-emerald-400"
          : sev === "tight" ? "text-amber-600 dark:text-amber-400" : "text-destructive"}`}>
          {sev === "good" ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          {sev === "good" ? "Your target looks achievable" : sev === "tight" ? "Tight — but possible" : "This target is not realistic yet"}
        </div>
        <p className="text-sm text-muted-foreground mt-2">{feas!.message}</p>
        <ul className="mt-3 space-y-1.5">
          {feas!.suggestions.map((s, i) => (
            <li key={i} className="text-sm flex gap-2">
              <span className="text-primary font-bold">→</span><span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Daily allocation */}
      <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
        <h3 className="font-heading font-bold text-lg flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" /> Your daily {profile.minutesPerDay} minutes
        </h3>
        <p className="text-xs text-muted-foreground mt-1 mb-5">
          Weighted by your weakest skills and your target band — never split equally.
        </p>
        <div className="space-y-3">
          {alloc.map(a => (
            <div key={a.skill} className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="sm:w-44 shrink-0 flex items-center justify-between sm:justify-start gap-2">
                <span className="text-sm font-semibold">{coachSkillLabel[a.skill]}</span>
                <span className="text-sm font-bold text-primary sm:ml-auto sm:mr-3">{a.minutes}m</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${Math.max(4, (a.minutes / Math.max(1, alloc[0].minutes)) * 100)}%` }}
                    transition={{ duration: 0.6 }} className={`h-full rounded-full ${barColor[a.skill]}`} />
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">{a.share}% · {a.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly plan */}
      <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
        <h3 className="font-heading font-bold text-lg flex items-center gap-2">
          <Flag className="w-5 h-5 text-primary" /> Week-by-week plan & milestones
        </h3>
        <p className="text-xs text-muted-foreground mt-1 mb-5">
          Intensity rises as test day approaches. Rest days are built in — recovery is part of the plan.
        </p>
        <div className="space-y-2">
          {weeks.map(w => {
            const open = openWeek === w.week;
            return (
              <div key={w.week} className="rounded-2xl border border-border overflow-hidden">
                <button onClick={() => setOpenWeek(open ? null : w.week)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 text-sm">
                    {w.week}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold">Week {w.week}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">{w.phase}</span>
                      {w.intensity > 1 && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                          +{Math.round((w.intensity - 1) * 100)}% intensity
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                      {w.minutesPerDay} min/day · {w.restDays} rest day{w.restDays === 1 ? "" : "s"} · {w.milestone}
                    </p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border">
                      <div className="p-4 grid md:grid-cols-2 gap-5">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Weekly goals</div>
                          <ul className="space-y-1.5">
                            {w.goals.map((g, i) => (
                              <li key={i} className="text-sm flex gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>{g}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 text-sm flex gap-2 items-start">
                            <Coffee className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">
                              {w.restDays > 0
                                ? `${w.restDays} rest/revision day${w.restDays === 1 ? "" : "s"} — light vocabulary review only.`
                                : "No rest day this week — keep sessions shorter if fatigue builds."}
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                            Daily split this week ({w.minutesPerDay} min)
                          </div>
                          <div className="space-y-1.5">
                            {w.allocation.map(a => (
                              <div key={a.skill} className="flex items-center gap-2 text-xs">
                                <span className={`w-2 h-2 rounded-full ${barColor[a.skill]}`} />
                                <span className="flex-1">{coachSkillLabel[a.skill]}</span>
                                <span className="font-semibold">{a.minutes} min</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 rounded-xl bg-primary/10 p-3">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Milestone</div>
                            <p className="text-sm mt-0.5">{w.milestone}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Band roadmap */}
      <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
        <h3 className="font-heading font-bold text-lg flex items-center gap-2">
          <Route className="w-5 h-5 text-primary" /> Band Progress Roadmap
        </h3>
        <p className="text-xs text-muted-foreground mt-1 mb-5">
          What actually has to change to earn each next band. Your next step is{" "}
          <strong className="text-primary">Band {step!.band}</strong>.
        </p>
        <div className="space-y-2">
          {bandRoadmap.map(b => {
            const isNext = b.band === step!.band;
            const open = roadmapOpen === b.band || (roadmapOpen === null && isNext);
            return (
              <div key={b.band} className={`rounded-2xl border overflow-hidden ${isNext ? "border-primary" : "border-border"}`}>
                <button onClick={() => setRoadmapOpen(open ? "" : b.band)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors">
                  <div className={`w-12 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    isNext ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                    {b.band}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold flex items-center gap-2 flex-wrap">
                      Band {b.band}
                      {isNext && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">Your next step</span>}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{b.headline}</p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border">
                      <div className="p-4 grid sm:grid-cols-2 gap-3">
                        {([["Listening", b.listening], ["Reading", b.reading], ["Writing", b.writing],
                          ["Speaking", b.speaking], ["Grammar & Vocabulary", b.language]] as const).map(([k, v]) => (
                          <div key={k} className="rounded-xl bg-muted/50 p-3">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{k}</div>
                            <p className="text-sm mt-1">{v}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const inputCls = "w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40";

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">{label}</span>
    {children}
  </label>
);

const Stat = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="rounded-2xl border border-border bg-card/80 p-4">
    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2">
      <Icon className="w-4 h-4" />
    </div>
    <div className="text-xl font-heading font-bold">{value}</div>
    <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">{label}</div>
  </div>
);

export default StudyCoach;
