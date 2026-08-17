import { useCallback, useEffect, useState } from "react";

/**
 * Central activity event log.
 *
 * Every real learning activity on the site (finishing a listening/reading test,
 * getting an essay evaluated, finishing a speaking mock, a grammar drill, a
 * vocabulary quiz…) appends an immutable event here. The Study Planner reads
 * this log to auto-complete missions — a mission is only ever completed when a
 * matching activity event happened AFTER the mission was started.
 *
 * Storage is localStorage so it survives refreshes and works from the test
 * iframes (same origin).
 */

export const ACTIVITY_STORAGE_KEY = "ielts-activity-v1";
export const ACTIVITY_EVENT = "ielts-activity-change";

export interface ActivityEvent {
  /** e.g. "test:l4", "writing:task2", "grammar", "vocabulary:quiz" */
  key: string;
  /** Human readable label, used for the planner activity feed. */
  label?: string;
  /** epoch ms */
  at: number;
  /** optional score info */
  score?: number;
  total?: number;
}

const MAX_EVENTS = 400;

export const readActivity = (): ActivityEvent[] => {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? (list as ActivityEvent[]) : [];
  } catch {
    return [];
  }
};

export const logActivity = (
  key: string,
  label?: string,
  score?: number,
  total?: number
) => {
  try {
    const list = readActivity();
    list.push({ key, at: Date.now(), label, score, total });
    const trimmed = list.slice(-MAX_EVENTS);
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(trimmed));
    window.dispatchEvent(new Event(ACTIVITY_EVENT));
  } catch {
    /* ignore */
  }
};

/**
 * `pattern` matches an event when it is equal to the event key, or when the
 * event key is a more specific version of it ("writing" matches
 * "writing:task2", "test:l4" matches only itself).
 */
export const activityMatches = (pattern: string, eventKey: string) =>
  eventKey === pattern || eventKey.startsWith(`${pattern}:`);

export const hasActivitySince = (
  events: ActivityEvent[],
  pattern: string,
  since: number
) => events.some((e) => e.at >= since && activityMatches(pattern, e.key));

export function useActivityLog() {
  const [events, setEvents] = useState<ActivityEvent[]>(() => readActivity());

  const refresh = useCallback(() => setEvents(readActivity()), []);

  useEffect(() => {
    refresh();
    // "storage" fires for writes from other windows/iframes (test HTML pages).
    window.addEventListener("storage", refresh);
    window.addEventListener(ACTIVITY_EVENT, refresh);
    window.addEventListener("focus", refresh);
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    const timer = window.setInterval(refresh, 2000);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener(ACTIVITY_EVENT, refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(timer);
    };
  }, [refresh]);

  return { events, refresh };
}
