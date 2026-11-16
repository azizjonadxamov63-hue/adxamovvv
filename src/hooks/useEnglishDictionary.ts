import { useEffect, useState } from "react";

const cache = new Map<string, Promise<Record<string, string>>>();
export async function dictionaryDefinition(word: string) {
  const letter = word[0]?.toLowerCase();
  if (!letter || !/^[a-z]$/.test(letter)) return undefined;
  let request = cache.get(letter);
  if (!request) {
    request = fetch(`/dictionary/${letter}.json`).then(response => {
      if (!response.ok) throw new Error("Dictionary could not load");
      return response.json() as Promise<Record<string,string>>;
    }).catch(error => { cache.delete(letter); throw error; });
    cache.set(letter, request);
  }
  return (await request)[word.toLowerCase()];
}
export function useEnglishDictionary(enabled: boolean) {
  const [words, setWords] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!enabled || words.length) return;
    let active = true;
    setError(false);
    fetch("/dictionary/index.json").then(response => {
      if (!response.ok) throw new Error("Dictionary could not load");
      return response.json() as Promise<string[]>;
    }).then(data => { if(active) setWords(data); }).catch(() => { if(active) setError(true); });
    return () => { active = false; };
  }, [enabled, retry, words.length]);
  return {words, error, retry: () => setRetry(value => value+1)};
}