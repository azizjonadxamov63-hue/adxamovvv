import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface UserProgress {
  listeningScores: number[];
  readingScores: number[];
  writingScores: number[];
  speakingScores: number[];
  practiceHistory: { date: string; type: string; score: number; total: number }[];
  savedVocabulary: string[];
  grammarProgress: Record<string, number>;
  streakDays: number;
  lastActiveDate: string;
  completedChallenges: string[];
  studyPlanProgress: Record<string, boolean>;
  savedWritings: { id: string; title: string; text: string; date: string }[];
  points: number;
  nickname: string;
  weakAreas: { skill: string; area: string; count: number }[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  progress: UserProgress;
}

const defaultProgress: UserProgress = {
  listeningScores: [],
  readingScores: [],
  writingScores: [],
  speakingScores: [],
  practiceHistory: [],
  savedVocabulary: [],
  grammarProgress: {},
  streakDays: 0,
  lastActiveDate: "",
  completedChallenges: [],
  studyPlanProgress: {},
  savedWritings: [],
  points: 0,
  nickname: "",
  weakAreas: [],
};

interface UserContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProgress: (updates: Partial<UserProgress>) => void;
  addScore: (skill: "listening" | "reading" | "writing" | "speaking", score: number) => void;
  addPracticeHistory: (entry: { type: string; score: number; total: number }) => void;
  toggleVocabulary: (word: string) => void;
  addWeakArea: (skill: string, area: string) => void;
  addPoints: (pts: number) => void;
  completeChallenge: (id: string) => void;
  saveWriting: (title: string, text: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const PROGRESS_KEY = "ielts-progress";
const LEGACY_CURRENT_KEY = "ielts-current-user";

const loadProgress = (userId: string): UserProgress => {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
    // Migrate progress saved under the old email-keyed scheme to the new user id.
    const legacy = localStorage.getItem(LEGACY_CURRENT_KEY);
    const legacyProgress = legacy ? all[legacy]?.progress : undefined;
    const saved = all[userId]?.progress ?? legacyProgress;
    if (saved) return { ...defaultProgress, ...saved };
  } catch { /* fall through to defaults */ }
  return { ...defaultProgress, nickname: "" };
};

const persistProgress = (userId: string, progress: UserProgress) => {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
    all[userId] = { progress };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  } catch { /* ignore storage failures */ }
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const buildUser = async (sessionUser: { id: string; email?: string }): Promise<User | null> => {
    const { data: profile } = await supabase
      .from("app_users")
      .select("username, role, is_active")
      .eq("id", sessionUser.id)
      .maybeSingle();

    if (!profile || !profile.is_active) {
      await supabase.auth.signOut();
      return null;
    }
    return {
      id: sessionUser.id,
      email: sessionUser.email ?? "",
      name: profile.username,
      role: (profile.role as "user" | "admin") ?? "user",
      progress: loadProgress(sessionUser.id),
    };
  };

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      if (session?.user) {
        setUser(await buildUser(session.user));
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      (async () => {
        if (!mounted) return;
        if (event === "SIGNED_OUT") {
          setUser(null);
          return;
        }
        if (session?.user) {
          if (event === "TOKEN_REFRESHED") return;
          setUser(await buildUser(session.user));
        } else if (event === "SIGNED_IN") {
          setLoading(false);
        }
      })();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Streak bookkeeping
  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().slice(0, 10);
      if (user.progress.lastActiveDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const streak = user.progress.lastActiveDate === yesterday ? user.progress.streakDays + 1 : 1;
        setUser(prev => prev ? { ...prev, progress: { ...prev.progress, streakDays: streak, lastActiveDate: today } } : null);
      }
    }
  }, [user?.id]);

  useEffect(() => {
    if (user) persistProgress(user.id, user.progress);
  }, [user]);

  const login = async (username: string, password: string) => {
    const email = `${username.toLowerCase()}@users.adxamov-ielts.app`;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes("invalid login") || msg.includes("invalid credentials")) {
        return { ok: false, error: "Invalid username or password" };
      }
      return { ok: false, error: "Could not sign in. Please try again." };
    }
    return { ok: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateProgress = (updates: Partial<UserProgress>) => {
    setUser(prev => prev ? { ...prev, progress: { ...prev.progress, ...updates } } : null);
  };

  const addScore = (skill: "listening" | "reading" | "writing" | "speaking", score: number) => {
    setUser(prev => {
      if (!prev) return null;
      const key = `${skill}Scores` as keyof UserProgress;
      const scores = [...(prev.progress[key] as number[]), score];
      return { ...prev, progress: { ...prev.progress, [key]: scores } };
    });
  };

  const addPracticeHistory = (entry: { type: string; score: number; total: number }) => {
    setUser(prev => {
      if (!prev) return null;
      return { ...prev, progress: { ...prev.progress, practiceHistory: [...prev.progress.practiceHistory, { ...entry, date: new Date().toISOString() }] } };
    });
  };

  const toggleVocabulary = (word: string) => {
    setUser(prev => {
      if (!prev) return null;
      const saved = prev.progress.savedVocabulary.includes(word)
        ? prev.progress.savedVocabulary.filter(w => w !== word)
        : [...prev.progress.savedVocabulary, word];
      return { ...prev, progress: { ...prev.progress, savedVocabulary: saved } };
    });
  };

  const addWeakArea = (skill: string, area: string) => {
    setUser(prev => {
      if (!prev) return null;
      const existing = prev.progress.weakAreas.find(w => w.skill === skill && w.area === area);
      const weakAreas = existing
        ? prev.progress.weakAreas.map(w => w.skill === skill && w.area === area ? { ...w, count: w.count + 1 } : w)
        : [...prev.progress.weakAreas, { skill, area, count: 1 }];
      return { ...prev, progress: { ...prev.progress, weakAreas } };
    });
  };

  const addPoints = (pts: number) => {
    setUser(prev => prev ? { ...prev, progress: { ...prev.progress, points: prev.progress.points + pts } } : null);
  };

  const completeChallenge = (id: string) => {
    setUser(prev => {
      if (!prev || prev.progress.completedChallenges.includes(id)) return prev;
      return { ...prev, progress: { ...prev.progress, completedChallenges: [...prev.progress.completedChallenges, id] } };
    });
  };

  const saveWriting = (title: string, text: string) => {
    setUser(prev => {
      if (!prev) return null;
      const writing = { id: Date.now().toString(), title, text, date: new Date().toISOString() };
      return { ...prev, progress: { ...prev.progress, savedWritings: [...prev.progress.savedWritings, writing] } };
    });
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateProgress, addScore, addPracticeHistory, toggleVocabulary, addWeakArea, addPoints, completeChallenge, saveWriting }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
};
