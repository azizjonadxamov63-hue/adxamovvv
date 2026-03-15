export interface VocabWord {
  word: string;
  meaning: string;
  example: string;
  synonyms: string[];
  category: string;
}

export const vocabularyData: VocabWord[] = [
  { word: "Advocate", meaning: "To publicly support or suggest an idea, development, or way of doing something", example: "He advocates for environmental protection policies.", synonyms: ["support", "champion", "promote"], category: "Writing" },
  { word: "Deteriorate", meaning: "To become progressively worse", example: "Air quality continues to deteriorate in major cities.", synonyms: ["worsen", "decline", "degrade"], category: "Environment" },
  { word: "Inevitable", meaning: "Certain to happen; unavoidable", example: "Climate change makes certain natural disasters inevitable.", synonyms: ["unavoidable", "inescapable", "certain"], category: "Writing" },
  { word: "Phenomenon", meaning: "A fact or situation that is observed to exist or happen", example: "Global warming is a well-documented phenomenon.", synonyms: ["occurrence", "event", "happening"], category: "Education" },
  { word: "Allocate", meaning: "To distribute resources or duties for a particular purpose", example: "The government should allocate more funds to education.", synonyms: ["assign", "distribute", "designate"], category: "Writing" },
  { word: "Unprecedented", meaning: "Never done or known before", example: "The pandemic caused unprecedented disruption to education.", synonyms: ["unparalleled", "unmatched", "extraordinary"], category: "Speaking" },
  { word: "Sustainable", meaning: "Able to be maintained at a certain rate or level", example: "We need sustainable solutions to environmental problems.", synonyms: ["viable", "maintainable", "feasible"], category: "Environment" },
  { word: "Infrastructure", meaning: "The basic physical and organizational structures needed for society", example: "Better infrastructure improves quality of life.", synonyms: ["framework", "foundation", "base"], category: "Technology" },
  { word: "Predominant", meaning: "Present as the strongest or main element", example: "English is the predominant language in international business.", synonyms: ["main", "dominant", "primary"], category: "Writing" },
  { word: "Scrutinize", meaning: "To examine or inspect closely and thoroughly", example: "Scientists scrutinize data before publishing results.", synonyms: ["examine", "inspect", "analyze"], category: "Education" },
  { word: "Mitigate", meaning: "To make less severe, serious, or painful", example: "Planting trees can help mitigate the effects of pollution.", synonyms: ["alleviate", "reduce", "lessen"], category: "Environment" },
  { word: "Innovation", meaning: "A new method, idea, product, etc.", example: "Technological innovation drives economic growth.", synonyms: ["invention", "novelty", "breakthrough"], category: "Technology" },
  { word: "Fluctuate", meaning: "To rise and fall irregularly in number or amount", example: "Oil prices fluctuate depending on global demand.", synonyms: ["vary", "oscillate", "change"], category: "Writing" },
  { word: "Comprehensive", meaning: "Including or dealing with all elements or aspects", example: "A comprehensive study was conducted on the effects of urbanization.", synonyms: ["thorough", "complete", "exhaustive"], category: "Education" },
  { word: "Controversy", meaning: "Prolonged public disagreement or heated discussion", example: "The new policy has caused considerable controversy.", synonyms: ["debate", "dispute", "disagreement"], category: "Speaking" },
  { word: "Chronic", meaning: "Persisting for a long time or constantly recurring", example: "Chronic diseases are a major health concern worldwide.", synonyms: ["persistent", "long-lasting", "ongoing"], category: "Health" },
  { word: "Epidemic", meaning: "A widespread occurrence of a disease in a community", example: "The obesity epidemic affects millions of people.", synonyms: ["outbreak", "plague", "pandemic"], category: "Health" },
  { word: "Sedentary", meaning: "Tending to spend much time seated; somewhat inactive", example: "A sedentary lifestyle increases the risk of heart disease.", synonyms: ["inactive", "stationary", "desk-bound"], category: "Health" },
  { word: "Curriculum", meaning: "The subjects comprising a course of study in a school", example: "The national curriculum should include financial literacy.", synonyms: ["syllabus", "program", "course"], category: "Education" },
  { word: "Autonomous", meaning: "Having the freedom to govern itself or control its own affairs", example: "Autonomous vehicles will transform transportation.", synonyms: ["independent", "self-governing", "sovereign"], category: "Technology" },
  { word: "Pragmatic", meaning: "Dealing with things sensibly and realistically", example: "We need a pragmatic approach to solving climate change.", synonyms: ["practical", "realistic", "sensible"], category: "Writing" },
  { word: "Detrimental", meaning: "Tending to cause harm", example: "Excessive screen time can be detrimental to children's health.", synonyms: ["harmful", "damaging", "injurious"], category: "Health" },
  { word: "Versatile", meaning: "Able to adapt or be adapted to many different functions", example: "Renewable energy sources are becoming increasingly versatile.", synonyms: ["adaptable", "flexible", "multipurpose"], category: "Technology" },
  { word: "Exacerbate", meaning: "To make a problem or negative situation worse", example: "Deforestation exacerbates the greenhouse effect.", synonyms: ["worsen", "aggravate", "intensify"], category: "Environment" },
];

export const vocabCategories = ["All", "Writing", "Speaking", "Environment", "Education", "Technology", "Health"];
