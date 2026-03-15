import { createContext, useContext, useState, useEffect, ReactNode } from "react";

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
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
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

const USERS_KEY = "ielts-users";
const CURRENT_KEY = "ielts-current-user";

const getUsers = (): Record<string, { name: string; email: string; password: string; progress: UserProgress }> => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); } catch { return {}; }
};

const saveUsers = (users: any) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const currentEmail = localStorage.getItem(CURRENT_KEY);
    if (!currentEmail) return null;
    const users = getUsers();
    const u = users[currentEmail];
    if (!u) return null;
    return { id: currentEmail, email: currentEmail, name: u.name, progress: { ...defaultProgress, ...u.progress } };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(CURRENT_KEY, user.email);
      const users = getUsers();
      users[user.email] = { name: user.name, email: user.email, password: users[user.email]?.password || "", progress: user.progress };
      saveUsers(users);
    }
  }, [user]);

  // Update streak
  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().slice(0, 10);
      if (user.progress.lastActiveDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const streak = user.progress.lastActiveDate === yesterday ? user.progress.streakDays + 1 : 1;
        setUser(prev => prev ? { ...prev, progress: { ...prev.progress, streakDays: streak, lastActiveDate: today } } : null);
      }
    }
  }, []);

  const login = (email: string, password: string) => {
    const users = getUsers();
    const u = users[email];
    if (u && u.password === password) {
      setUser({ id: email, email, name: u.name, progress: { ...defaultProgress, ...u.progress } });
      localStorage.setItem(CURRENT_KEY, email);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string) => {
    const users = getUsers();
    if (users[email]) return false;
    users[email] = { name, email, password, progress: { ...defaultProgress, nickname: name } };
    saveUsers(users);
    setUser({ id: email, email, name, progress: { ...defaultProgress, nickname: name } });
    localStorage.setItem(CURRENT_KEY, email);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(CURRENT_KEY);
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
    <UserContext.Provider value={{ user, login, register, logout, updateProgress, addScore, addPracticeHistory, toggleVocabulary, addWeakArea, addPoints, completeChallenge, saveWriting }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
};
