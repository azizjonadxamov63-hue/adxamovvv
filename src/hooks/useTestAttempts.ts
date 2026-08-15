import { useCallback, useEffect, useState } from "react";

export interface AttemptResultRow {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testName: string;
  type: "reading" | "listening";
  date: string;
  correct: number;
  incorrect: number;
  total: number;
  percentage: number;
  timeSpent?: number;
  results: AttemptResultRow[];
}

const STORAGE_KEY = "ielts-attempts-v1";

const read = (): TestAttempt[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

export function useTestAttempts(type?: "reading" | "listening") {
  const [attempts, setAttempts] = useState<TestAttempt[]>(() => read());

  const refresh = useCallback(() => setAttempts(read()), []);

  useEffect(() => {
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    const t = window.setInterval(refresh, 4000);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.clearInterval(t);
    };
  }, [refresh]);

  const filtered = (type ? attempts.filter((a) => a.type === type) : attempts)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return { attempts: filtered, refresh };
}
