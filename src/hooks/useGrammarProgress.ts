import { useCallback, useEffect, useState } from "react";

export interface TopicStat {
  attempts: number;   // total questions answered
  correct: number;    // total correct answers
  timeSpent: number;  // seconds
  sessions: number;   // completed sessions
  lastAt: number;     // timestamp
}

export type GrammarStats = Record<string, TopicStat>;

const KEY = "grammar-progress-v1";

const empty: TopicStat = { attempts: 0, correct: 0, timeSpent: 0, sessions: 0, lastAt: 0 };

function read(): GrammarStats {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as GrammarStats) : {};
  } catch {
    return {};
  }
}

export function useGrammarProgress() {
  const [stats, setStats] = useState<GrammarStats>(() => read());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setStats(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: GrammarStats) => {
    setStats(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  const recordSession = useCallback((topicKey: string, delta: { attempts: number; correct: number; timeSpent: number }) => {
    const current = stats[topicKey] ?? empty;
    const next: GrammarStats = {
      ...stats,
      [topicKey]: {
        attempts: current.attempts + delta.attempts,
        correct: current.correct + delta.correct,
        timeSpent: current.timeSpent + Math.max(0, Math.round(delta.timeSpent)),
        sessions: current.sessions + 1,
        lastAt: Date.now(),
      },
    };
    persist(next);
  }, [stats, persist]);

  const resetAll = useCallback(() => persist({}), [persist]);

  return { stats, recordSession, resetAll };
}

export function formatDuration(sec: number): string {
  if (!sec) return "0m";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h) return `${h}h ${m}m`;
  if (m) return `${m}m ${s ? `${s}s` : ""}`.trim();
  return `${s}s`;
}
