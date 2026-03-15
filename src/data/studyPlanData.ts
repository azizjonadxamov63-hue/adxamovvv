export interface StudyDay {
  day: number;
  title: string;
  tasks: string[];
  skill: "listening" | "reading" | "writing" | "speaking" | "vocabulary" | "grammar" | "review";
}

export const thirtyDayPlan: StudyDay[] = [
  { day: 1, title: "Diagnostic Test", tasks: ["Take a full practice test", "Identify strengths and weaknesses", "Set target band score"], skill: "review" },
  { day: 2, title: "Listening Basics", tasks: ["Section 1 & 2 practice", "Learn prediction techniques", "Practice note-taking"], skill: "listening" },
  { day: 3, title: "Reading Strategies", tasks: ["Skimming & scanning practice", "True/False/Not Given exercise", "Timed reading (20 min)"], skill: "reading" },
  { day: 4, title: "Writing Task 2 Structure", tasks: ["Learn essay structures", "Practice thesis statements", "Write an introduction"], skill: "writing" },
  { day: 5, title: "Speaking Part 1", tasks: ["Practice 10 Part 1 questions", "Record answers", "Review fluency"], skill: "speaking" },
  { day: 6, title: "Academic Vocabulary", tasks: ["Learn 20 academic words", "Practice in sentences", "Flashcard review"], skill: "vocabulary" },
  { day: 7, title: "Grammar Focus", tasks: ["Tenses review", "Complex sentences practice", "Error correction exercises"], skill: "grammar" },
  { day: 8, title: "Listening Advanced", tasks: ["Section 3 & 4 practice", "Map/diagram labeling", "Multiple choice"], skill: "listening" },
  { day: 9, title: "Reading Question Types", tasks: ["Matching headings", "Sentence completion", "Summary completion"], skill: "reading" },
  { day: 10, title: "Writing Task 1", tasks: ["Graph description practice", "Learn comparison language", "Write a Task 1 essay"], skill: "writing" },
  { day: 11, title: "Speaking Part 2", tasks: ["Practice 3 cue cards", "Time yourself (2 min)", "Use linking phrases"], skill: "speaking" },
  { day: 12, title: "Topic Vocabulary", tasks: ["Environment vocabulary", "Health vocabulary", "Use in example sentences"], skill: "vocabulary" },
  { day: 13, title: "Grammar: Conditionals", tasks: ["All conditional types", "Mixed conditionals", "Practice exercises"], skill: "grammar" },
  { day: 14, title: "Mid-Point Review", tasks: ["Take a practice test", "Compare with Day 1 results", "Adjust study plan"], skill: "review" },
  { day: 15, title: "Listening: Note Completion", tasks: ["Note completion exercises", "Table completion", "Flow chart completion"], skill: "listening" },
  { day: 16, title: "Reading: Speed Practice", tasks: ["3 passages in 60 minutes", "Focus on time management", "Review wrong answers"], skill: "reading" },
  { day: 17, title: "Writing: Cohesion", tasks: ["Learn linking words", "Paragraph organization", "Write a full Task 2 essay"], skill: "writing" },
  { day: 18, title: "Speaking Part 3", tasks: ["Practice abstract questions", "Develop extended answers", "Use examples and reasons"], skill: "speaking" },
  { day: 19, title: "Technology Vocabulary", tasks: ["Technology & education words", "Collocations practice", "Writing integration"], skill: "vocabulary" },
  { day: 20, title: "Grammar: Passive Voice", tasks: ["Active to passive conversion", "Academic writing usage", "Practice exercises"], skill: "grammar" },
  { day: 21, title: "Full Listening Test", tasks: ["Complete listening test", "Score and review", "Note weak sections"], skill: "listening" },
  { day: 22, title: "Full Reading Test", tasks: ["Complete reading test", "Score and review", "Analyze time usage"], skill: "reading" },
  { day: 23, title: "Full Writing Test", tasks: ["Write Task 1 + Task 2", "Time: 60 minutes total", "Self-evaluate with band descriptors"], skill: "writing" },
  { day: 24, title: "Full Speaking Mock", tasks: ["Complete mock speaking test", "Record all parts", "Self-evaluate pronunciation"], skill: "speaking" },
  { day: 25, title: "Weak Areas Focus", tasks: ["Review weakest skill", "Extra practice exercises", "Targeted improvement"], skill: "review" },
  { day: 26, title: "Academic Word List", tasks: ["Advanced vocabulary", "Synonyms for common words", "Practice paraphrasing"], skill: "vocabulary" },
  { day: 27, title: "Grammar Review", tasks: ["Articles and prepositions", "Subject-verb agreement", "Common IELTS errors"], skill: "grammar" },
  { day: 28, title: "Full Mock Test", tasks: ["Complete all 4 sections", "Under exam conditions", "Time all sections properly"], skill: "review" },
  { day: 29, title: "Review & Refine", tasks: ["Review all weak areas", "Practice problem question types", "Mental preparation"], skill: "review" },
  { day: 30, title: "Final Preparation", tasks: ["Light review only", "Relaxation techniques", "Exam day checklist"], skill: "review" },
];

export const getBandPlan = (current: number, target: number): string[] => {
  const gap = target - current;
  if (gap <= 0) return ["You've already reached your target! Focus on maintaining your skills."];
  if (gap <= 0.5) return [
    "Focus on polishing weak areas",
    "Take 2-3 practice tests per week",
    "Review band descriptors for your target",
    "Estimated time: 2-4 weeks of focused study"
  ];
  if (gap <= 1) return [
    "Dedicate 2-3 hours daily to IELTS prep",
    "Focus on your weakest skill first",
    "Take weekly full practice tests",
    "Build academic vocabulary (aim for 50 new words/week)",
    "Practice writing with timer",
    "Estimated time: 4-8 weeks"
  ];
  if (gap <= 1.5) return [
    "Intensive daily study (3-4 hours)",
    "Start with fundamentals if needed",
    "Take bi-weekly practice tests",
    "Focus on both accuracy and speed",
    "Build vocabulary systematically",
    "Practice all question types",
    "Estimated time: 8-12 weeks"
  ];
  return [
    "Consider a structured IELTS course",
    "4+ hours daily study recommended",
    "Start with English fundamentals",
    "Build vocabulary from ground up",
    "Regular practice tests monthly",
    "Focus on all 4 skills equally",
    "Estimated time: 3-6 months"
  ];
};
