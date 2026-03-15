export interface GrammarQuestion {
  id: string;
  category: string;
  type: "multiple_choice" | "error_correction" | "transformation";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export const grammarCategories = ["All", "Tenses", "Articles", "Prepositions", "Complex Sentences", "Subject-Verb Agreement", "Conditionals"];

export const grammarData: GrammarQuestion[] = [
  { id: "g1", category: "Tenses", type: "multiple_choice", question: "By next year, she ___ her degree.", options: ["will complete", "will have completed", "completes", "has completed"], correctAnswer: "will have completed", explanation: "Future perfect tense is used for actions that will be completed before a specific point in the future." },
  { id: "g2", category: "Tenses", type: "multiple_choice", question: "I ___ in London for five years before I moved to Paris.", options: ["lived", "had lived", "have lived", "was living"], correctAnswer: "had lived", explanation: "Past perfect is used to describe an action completed before another past action." },
  { id: "g3", category: "Articles", type: "multiple_choice", question: "She is ___ honest person.", options: ["a", "an", "the", "no article"], correctAnswer: "an", explanation: "'An' is used before words beginning with a vowel sound. 'Honest' starts with a silent 'h'." },
  { id: "g4", category: "Articles", type: "multiple_choice", question: "___ Nile is the longest river in Africa.", options: ["A", "An", "The", "No article"], correctAnswer: "The", explanation: "'The' is used with specific nouns, including rivers, oceans, and mountain ranges." },
  { id: "g5", category: "Prepositions", type: "multiple_choice", question: "She is interested ___ learning new languages.", options: ["on", "in", "at", "for"], correctAnswer: "in", explanation: "'Interested in' is the correct collocation." },
  { id: "g6", category: "Prepositions", type: "multiple_choice", question: "He arrived ___ the airport two hours early.", options: ["in", "on", "at", "to"], correctAnswer: "at", explanation: "'At' is used for specific locations or points." },
  { id: "g7", category: "Complex Sentences", type: "error_correction", question: "Although he was tired, but he continued working.", correctAnswer: "Although he was tired, he continued working.", explanation: "'Although' and 'but' cannot be used together. Remove 'but' when using 'although'." },
  { id: "g8", category: "Complex Sentences", type: "error_correction", question: "The reason why he failed because he didn't study.", correctAnswer: "The reason why he failed is that he didn't study.", explanation: "'The reason' should be followed by 'is that', not 'because'." },
  { id: "g9", category: "Subject-Verb Agreement", type: "multiple_choice", question: "Neither the teacher nor the students ___ present.", options: ["was", "were", "is", "has been"], correctAnswer: "were", explanation: "With 'neither...nor', the verb agrees with the nearest subject ('students' = plural)." },
  { id: "g10", category: "Subject-Verb Agreement", type: "multiple_choice", question: "The number of accidents ___ decreased.", options: ["have", "has", "are", "were"], correctAnswer: "has", explanation: "'The number of' is treated as singular." },
  { id: "g11", category: "Conditionals", type: "multiple_choice", question: "If I ___ rich, I would travel the world.", options: ["am", "were", "was", "be"], correctAnswer: "were", explanation: "In second conditional (hypothetical), we use 'were' for all subjects." },
  { id: "g12", category: "Conditionals", type: "multiple_choice", question: "If she had studied harder, she ___ the exam.", options: ["would pass", "would have passed", "will pass", "passed"], correctAnswer: "would have passed", explanation: "Third conditional uses 'would have + past participle' for unreal past situations." },
  { id: "g13", category: "Tenses", type: "transformation", question: "Transform: 'They built this bridge in 1990.' (Passive voice)", correctAnswer: "This bridge was built in 1990.", explanation: "Passive voice: object + was/were + past participle." },
  { id: "g14", category: "Complex Sentences", type: "multiple_choice", question: "___ the fact that it was raining, they went for a walk.", options: ["Despite", "Although", "However", "Because"], correctAnswer: "Despite", explanation: "'Despite' is followed by a noun phrase ('the fact that...')." },
  { id: "g15", category: "Prepositions", type: "multiple_choice", question: "The meeting has been postponed ___ next Monday.", options: ["to", "until", "on", "at"], correctAnswer: "until", explanation: "'Postponed until' indicates the new time something will happen." },
];
