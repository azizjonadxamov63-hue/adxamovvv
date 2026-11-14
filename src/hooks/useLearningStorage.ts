import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext";

export function useLearningStorage<T>(name: string, initial: T) {
  const { user } = useUser();
  const key = `ielts-learning:${user?.id ?? "guest"}:${name}`;
  const read = () => { try { return JSON.parse(localStorage.getItem(key) ?? "null") as T ?? initial; } catch { return initial; } };
  const [value, setValue] = useState<T>(read);
  useEffect(() => { setValue(read()); }, [key]);
  const update = (next: T | ((previous: T) => T)) => {
    setValue(previous => {
      const result = typeof next === "function" ? (next as (previous: T) => T)(previous) : next;
      localStorage.setItem(key, JSON.stringify(result));
      return result;
    });
  };
  return [value, update] as const;
}