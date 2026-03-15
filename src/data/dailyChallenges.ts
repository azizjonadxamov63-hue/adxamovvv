export interface DailyChallenge {
  id: string;
  type: "vocabulary" | "grammar" | "reading" | "listening" | "speaking" | "writing";
  title: string;
  description: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

// Generate a challenge based on day of year
export const getDailyChallenge = (): DailyChallenge => {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return challenges[dayOfYear % challenges.length];
};

const challenges: DailyChallenge[] = [
  { id: "dc1", type: "vocabulary", title: "Word of the Day", description: "What does 'ubiquitous' mean?", question: "Choose the correct meaning of 'ubiquitous':", options: ["Rare and unusual", "Present everywhere", "Very old", "Extremely small"], correctAnswer: "Present everywhere", explanation: "'Ubiquitous' means present, appearing, or found everywhere. Example: 'Smartphones have become ubiquitous in modern society.'", points: 10 },
  { id: "dc2", type: "grammar", title: "Grammar Fix", description: "Spot the error", question: "Which sentence is grammatically correct?", options: ["Each of the students have their own book.", "Each of the students has their own book.", "Each of the students has his own book.", "Each of the student has their own book."], correctAnswer: "Each of the students has their own book.", explanation: "'Each' is singular and takes 'has'. 'Their' is acceptable as a gender-neutral pronoun.", points: 10 },
  { id: "dc3", type: "reading", title: "Quick Read", description: "Reading comprehension mini-task", question: "'The proliferation of social media has led to unprecedented connectivity, yet paradoxically, many people report feeling more isolated than ever.' What is the main idea?", options: ["Social media is bad", "Despite increased connectivity through social media, loneliness has increased", "People should stop using social media", "Social media connects everyone"], correctAnswer: "Despite increased connectivity through social media, loneliness has increased", explanation: "The passage highlights the paradox between connectivity and isolation.", points: 15 },
  { id: "dc4", type: "speaking", title: "Speaking Prompt", description: "Practice this Part 1 question", question: "Record yourself answering: 'What kind of music do you like and why?' (Aim for 30-45 seconds)", options: ["I answered this question", "I'll try later"], correctAnswer: "I answered this question", explanation: "Good Part 1 answers are 3-4 sentences. Include: your preference, an example, and a reason.", points: 10 },
  { id: "dc5", type: "writing", title: "Sentence Building", description: "Improve this sentence", question: "Rewrite using a more academic style: 'Lots of people think that technology is good for education.'", options: ["A significant proportion of people believe that technology has a beneficial impact on education.", "Many individuals think technology is great for learning.", "Lots of people think technology helps education.", "People everywhere believe tech is good."], correctAnswer: "A significant proportion of people believe that technology has a beneficial impact on education.", explanation: "Academic writing uses: formal vocabulary, precise language, and avoids colloquialisms like 'lots of'.", points: 15 },
  { id: "dc6", type: "vocabulary", title: "Synonym Challenge", description: "Find the synonym", question: "What is the closest synonym to 'ameliorate'?", options: ["Worsen", "Improve", "Maintain", "Destroy"], correctAnswer: "Improve", explanation: "'Ameliorate' means to make something better. Example: 'The new policy aims to ameliorate living conditions.'", points: 10 },
  { id: "dc7", type: "grammar", title: "Conditional Check", description: "Choose the correct form", question: "If I ___ earlier, I wouldn't have missed the bus.", options: ["wake up", "woke up", "had woken up", "would wake up"], correctAnswer: "had woken up", explanation: "Third conditional: If + past perfect, would have + past participle. Used for unreal past situations.", points: 10 },
  { id: "dc8", type: "listening", title: "Listening Tip", description: "Strategy question", question: "In IELTS Listening, when a speaker says 'Actually, I meant...', what should you do?", options: ["Keep your first answer", "Change to the corrected answer", "Write both answers", "Skip the question"], correctAnswer: "Change to the corrected answer", explanation: "Speakers often correct themselves. The corrected information is always the right answer.", points: 10 },
  { id: "dc9", type: "reading", title: "Paraphrase Practice", description: "Identify the paraphrase", question: "Which sentence best paraphrases: 'The government allocated substantial funds to healthcare'?", options: ["The authorities invested significantly in medical services.", "The government spent some money on hospitals.", "Healthcare was ignored by the government.", "The government built many hospitals."], correctAnswer: "The authorities invested significantly in medical services.", explanation: "Good paraphrasing changes both vocabulary and structure while keeping the same meaning.", points: 15 },
  { id: "dc10", type: "vocabulary", title: "Collocations", description: "Choose the correct collocation", question: "Which is the correct collocation?", options: ["Make a decision", "Do a decision", "Take a decision", "Have a decision"], correctAnswer: "Make a decision", explanation: "'Make a decision' is the most common and correct collocation in English.", points: 10 },
];
