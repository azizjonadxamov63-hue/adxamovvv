import { supabase } from "@/integrations/supabase/client";
import { readActivity, ACTIVITY_EVENT } from "@/lib/activityLog";

export const COINS_EVENT = "ielts-coins-change";
const PROCESSED_KEY = "ielts-coins-processed-v1";

export const currentUserKey = (): string | null => {
  try { return localStorage.getItem("ielts-current-user"); } catch { return null; }
};

const notify = () => window.dispatchEvent(new Event(COINS_EVENT));

/** Award coins for a reward key. Server dedupes, so repeat calls are harmless. */
export const awardCoins = async (rewardKey: string) => {
  const user = currentUserKey();
  if (!user) return;
  const { error } = await supabase.rpc("award_coins", { p_user: user, p_reward: rewardKey });
  if (error) console.error("award_coins failed:", error.message);
  notify();
};

export const fetchBalance = async (user: string) => {
  const { data, error } = await supabase.rpc("coin_balance", { p_user: user });
  if (error) throw error;
  return (data as number) ?? 0;
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 80);

/** Map a completed-activity event to a test reward key (10 coins), or null. */
const rewardFor = (key: string, label: string | undefined, at: number): string | null => {
  if (/^test:[lr]\d+$/.test(key)) return key; // Reading/Listening test, once per test
  if (key === "writing:task1" || key === "writing:task2") return `test:${key}:${slug(label || "topic")}`;
  if (key === "speaking:mock") return `test:speaking:${new Date(at).toISOString().slice(0, 10)}`;
  return null;
};

/** Scan the activity log and award coins for completed tests. */
export const syncTestRewards = async () => {
  const user = currentUserKey();
  if (!user) return;
  let processed: Record<string, number> = {};
  try { processed = JSON.parse(localStorage.getItem(PROCESSED_KEY) || "{}"); } catch { /* */ }
  const since = processed[user] ?? 0;
  const events = readActivity().filter(e => e.at > since);
  if (!events.length) return;
  for (const e of events) {
    const r = rewardFor(e.key, e.label, e.at);
    if (r) await awardCoins(r);
  }
  processed[user] = Math.max(...events.map(e => e.at));
  localStorage.setItem(PROCESSED_KEY, JSON.stringify(processed));
};

export const startCoinSync = () => {
  const run = () => { syncTestRewards(); };
  run();
  window.addEventListener(ACTIVITY_EVENT, run);
  window.addEventListener("storage", run);
  window.addEventListener("focus", run);
  const t = window.setInterval(run, 5000);
  return () => {
    window.removeEventListener(ACTIVITY_EVENT, run);
    window.removeEventListener("storage", run);
    window.removeEventListener("focus", run);
    window.clearInterval(t);
  };
};
