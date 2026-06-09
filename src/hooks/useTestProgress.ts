import { useCallback, useEffect, useState } from "react";

export type TestStatus = "not_started" | "in_progress" | "completed";

const STORAGE_KEY = "ielts-test-progress-v1";

const read = (): Record<string, TestStatus> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const write = (data: Record<string, TestStatus>) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event("ielts-test-progress-change"));
  } catch {
    /* noop */
  }
};

export function useTestProgress() {
  const [map, setMap] = useState<Record<string, TestStatus>>(() => read());

  useEffect(() => {
    const sync = () => setMap(read());
    window.addEventListener("storage", sync);
    window.addEventListener("ielts-test-progress-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("ielts-test-progress-change", sync);
    };
  }, []);

  const getStatus = useCallback(
    (id: string): TestStatus => map[id] ?? "not_started",
    [map]
  );

  const setStatus = useCallback((id: string, status: TestStatus) => {
    const next = { ...read(), [id]: status };
    write(next);
    setMap(next);
  }, []);

  return { getStatus, setStatus };
}

export const statusLabel = (s: TestStatus) =>
  s === "completed" ? "Completed" : s === "in_progress" ? "In progress" : "Not started";
