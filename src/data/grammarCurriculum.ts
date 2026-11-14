import { grammarData, type GrammarQuestion } from "./grammarData";
import * as tenseBank from "./grammarBank";
import { grammarLessons } from "./grammarLessons";

const bank = Object.values(tenseBank).flat() as GrammarQuestion[];
const seen = new Set<string>();
export const curriculumQuestions = [...bank, ...grammarData].filter(q => {
  const key = `${q.category}:${q.question}`;
  if (seen.has(key)) return false;
  seen.add(key); return true;
});
export function questionsFor(topic: string) {
  const original = curriculumQuestions.filter(q => q.category === topic);
  const lesson = grammarLessons.find(l => l.topic === topic);
  if (!lesson) return original;
  return [...original,
    { id: `lesson:${topic}:fix`, category: topic, type: "error_correction" as const, question: `Correct this sentence: ${lesson.mistake}`, correctAnswer: lesson.example, explanation: `${lesson.form}. ${lesson.rule}` },
    { id: `lesson:${topic}:rule`, category: topic, type: "multiple_choice" as const, question: `Which sentence accurately demonstrates ${topic.toLowerCase()}?`, options: [lesson.example, lesson.mistake], correctAnswer: lesson.example, explanation: lesson.rule }
  ];
}
export const normaliseAnswer = (answer: string) => answer.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/[.,!?]$/g, "").replace(/\s+/g, " ");
