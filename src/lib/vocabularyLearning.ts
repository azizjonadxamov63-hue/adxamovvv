import { vocabularyData, type VocabWord } from "@/data/vocabularyData";
import type { ReviewState } from "@/lib/spacedReview";

export const learningWords = Array.from(new Map(vocabularyData.map(word => [word.word.toLowerCase(), word])).values());
export const wordKey = (word: string) => word.toLowerCase();
export function searchWords(words: string[], query: string, letter = "All") {
  const q = query.trim().toLowerCase();
  const matches = words.filter(word => (letter === "All" || word.startsWith(letter.toLowerCase())) && (!q || word.includes(q)));
  return q ? matches.sort((a, b) => Number(b === q) - Number(a === q) || Number(b.startsWith(q)) - Number(a.startsWith(q)) || a.localeCompare(b)) : matches;
}
export function dueWords(words: VocabWord[], reviews: Record<string, ReviewState>, now = Date.now()) {
  return words.filter(word => { const review = reviews[wordKey(word.word)]; return review && review.due <= now; });
}
export function quizOptions(current: VocabWord, words: VocabWord[], random = Math.random) {
  const meanings = Array.from(new Set(words.map(word => word.meaning))).filter(meaning => meaning !== current.meaning);
  const shuffled = meanings.map(value => ({value, sort: random()})).sort((a,b) => a.sort-b.sort).slice(0,3).map(item => item.value);
  return [current.meaning, ...shuffled].map(value => ({value, sort: random()})).sort((a,b) => a.sort-b.sort).map(item => item.value);
}