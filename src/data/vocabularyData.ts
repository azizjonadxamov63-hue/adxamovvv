export interface VocabWord {
  word: string;
  meaning: string;
  example: string;
  synonyms: string[];
  category: string;
}

export const vocabularyData: VocabWord[] = [
  // Original words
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

  // === 100+ NEW WORDS ===
  // Writing
  { word: "Ambiguous", meaning: "Open to more than one interpretation; not having one obvious meaning", example: "The results of the study were ambiguous and required further analysis.", synonyms: ["vague", "unclear", "equivocal"], category: "Writing" },
  { word: "Substantiate", meaning: "To provide evidence to support or prove the truth of something", example: "The researcher failed to substantiate her claims with reliable data.", synonyms: ["verify", "confirm", "validate"], category: "Writing" },
  { word: "Profound", meaning: "Very great or intense; having deep meaning", example: "The discovery had a profound impact on modern medicine.", synonyms: ["deep", "intense", "significant"], category: "Writing" },
  { word: "Plausible", meaning: "Seeming reasonable or probable", example: "The explanation given by the scientist was entirely plausible.", synonyms: ["credible", "believable", "feasible"], category: "Writing" },
  { word: "Paradox", meaning: "A seemingly contradictory statement that may be true", example: "It is a paradox that wealthy nations have high rates of depression.", synonyms: ["contradiction", "anomaly", "puzzle"], category: "Writing" },
  { word: "Eloquent", meaning: "Fluent or persuasive in speaking or writing", example: "She delivered an eloquent speech on the importance of education.", synonyms: ["articulate", "expressive", "fluent"], category: "Writing" },
  { word: "Compelling", meaning: "Evoking interest, attention, or admiration in a powerfully irresistible way", example: "The documentary presented a compelling argument for conservation.", synonyms: ["convincing", "persuasive", "forceful"], category: "Writing" },
  { word: "Coherent", meaning: "Logical and consistent; forming a unified whole", example: "A coherent essay requires clear topic sentences and logical transitions.", synonyms: ["logical", "consistent", "rational"], category: "Writing" },
  { word: "Concise", meaning: "Giving a lot of information clearly in a few words", example: "Academic writing should be concise yet informative.", synonyms: ["brief", "succinct", "compact"], category: "Writing" },
  { word: "Elaborate", meaning: "To develop or present in further detail", example: "Could you elaborate on the main causes of urbanization?", synonyms: ["expand", "detail", "explain"], category: "Writing" },
  { word: "Underscore", meaning: "To emphasize the importance of something", example: "The report underscores the need for immediate climate action.", synonyms: ["emphasize", "highlight", "stress"], category: "Writing" },
  { word: "Impartial", meaning: "Treating all rivals or disputants equally; fair and just", example: "Judges must remain impartial throughout the trial.", synonyms: ["unbiased", "neutral", "objective"], category: "Writing" },
  { word: "Correlation", meaning: "A mutual relationship or connection between two things", example: "There is a strong correlation between exercise and mental health.", synonyms: ["connection", "link", "association"], category: "Writing" },
  { word: "Preliminary", meaning: "Denoting an action or event preceding the main one", example: "Preliminary research suggests a link between diet and productivity.", synonyms: ["initial", "introductory", "preparatory"], category: "Writing" },
  { word: "Subsequent", meaning: "Coming after something in time; following", example: "The initial study and subsequent research confirmed the hypothesis.", synonyms: ["following", "later", "ensuing"], category: "Writing" },

  // Environment
  { word: "Deforestation", meaning: "The action of clearing a wide area of trees", example: "Deforestation in the Amazon has reached alarming levels.", synonyms: ["clearing", "logging", "denudation"], category: "Environment" },
  { word: "Biodiversity", meaning: "The variety of plant and animal life in a particular habitat", example: "Protecting biodiversity is essential for ecosystem stability.", synonyms: ["biological diversity", "variety of life", "ecological variety"], category: "Environment" },
  { word: "Renewable", meaning: "A natural resource that is not depleted when used", example: "Solar and wind are examples of renewable energy sources.", synonyms: ["sustainable", "replenishable", "inexhaustible"], category: "Environment" },
  { word: "Emission", meaning: "The production and discharge of something, especially gas", example: "Carbon emissions must be reduced to combat global warming.", synonyms: ["discharge", "release", "output"], category: "Environment" },
  { word: "Conservation", meaning: "Prevention of wasteful use of a resource", example: "Wildlife conservation efforts have helped save endangered species.", synonyms: ["preservation", "protection", "safeguarding"], category: "Environment" },
  { word: "Ecosystem", meaning: "A biological community of interacting organisms and their environment", example: "Coral reefs are among the most diverse ecosystems on Earth.", synonyms: ["habitat", "biome", "environment"], category: "Environment" },
  { word: "Erosion", meaning: "The gradual destruction or diminution of something", example: "Soil erosion is a major problem in agricultural regions.", synonyms: ["wearing away", "deterioration", "degradation"], category: "Environment" },
  { word: "Contamination", meaning: "The action of making something impure by polluting", example: "Water contamination is a leading cause of disease in developing countries.", synonyms: ["pollution", "tainting", "corruption"], category: "Environment" },
  { word: "Drought", meaning: "A prolonged period of abnormally low rainfall", example: "Severe droughts have devastated crops across East Africa.", synonyms: ["dry spell", "aridity", "dryness"], category: "Environment" },
  { word: "Habitat", meaning: "The natural home or environment of an animal or plant", example: "Urban expansion is destroying the natural habitat of many species.", synonyms: ["environment", "territory", "domain"], category: "Environment" },
  { word: "Fossil fuel", meaning: "A natural fuel formed from the remains of living organisms", example: "Burning fossil fuels is the primary cause of air pollution.", synonyms: ["petroleum", "coal", "natural gas"], category: "Environment" },
  { word: "Sustainability", meaning: "The ability to maintain or support a process continuously", example: "Sustainability should be at the core of every business strategy.", synonyms: ["durability", "viability", "continuity"], category: "Environment" },

  // Technology
  { word: "Artificial intelligence", meaning: "Computer systems able to perform tasks that normally require human intelligence", example: "Artificial intelligence is transforming healthcare and education.", synonyms: ["AI", "machine learning", "automation"], category: "Technology" },
  { word: "Cybersecurity", meaning: "The practice of protecting systems and networks from digital attacks", example: "Companies are investing heavily in cybersecurity measures.", synonyms: ["digital security", "information security", "data protection"], category: "Technology" },
  { word: "Algorithm", meaning: "A process or set of rules followed in calculations or problem-solving", example: "Social media algorithms determine what content users see.", synonyms: ["formula", "procedure", "method"], category: "Technology" },
  { word: "Digital literacy", meaning: "The ability to use information and communication technologies", example: "Digital literacy is becoming essential in the modern workplace.", synonyms: ["tech-savviness", "computer competency", "IT skills"], category: "Technology" },
  { word: "Obsolete", meaning: "No longer produced or used; out of date", example: "Many traditional skills have become obsolete due to automation.", synonyms: ["outdated", "antiquated", "archaic"], category: "Technology" },
  { word: "Bandwidth", meaning: "The capacity of a network to transmit data", example: "High bandwidth internet is crucial for remote working.", synonyms: ["capacity", "data rate", "throughput"], category: "Technology" },
  { word: "Connectivity", meaning: "The state of being connected or interconnected", example: "Internet connectivity has improved dramatically in rural areas.", synonyms: ["connection", "linkage", "networking"], category: "Technology" },
  { word: "Surveillance", meaning: "Close observation, especially of a suspected person", example: "CCTV surveillance raises questions about privacy and civil liberties.", synonyms: ["monitoring", "observation", "oversight"], category: "Technology" },
  { word: "Automation", meaning: "The use of largely automatic equipment in manufacturing", example: "Factory automation has increased productivity but reduced jobs.", synonyms: ["mechanization", "computerization", "robotics"], category: "Technology" },
  { word: "Virtual", meaning: "Not physically existing but made to appear by software", example: "Virtual meetings became the norm during the pandemic.", synonyms: ["online", "digital", "simulated"], category: "Technology" },
  { word: "Blockchain", meaning: "A system of recording information that makes it difficult to change or hack", example: "Blockchain technology could revolutionize financial transactions.", synonyms: ["distributed ledger", "decentralized database", "crypto ledger"], category: "Technology" },
  { word: "Gadget", meaning: "A small mechanical or electronic device or tool", example: "Modern gadgets have made everyday tasks much more convenient.", synonyms: ["device", "appliance", "tool"], category: "Technology" },

  // Education
  { word: "Pedagogy", meaning: "The method and practice of teaching", example: "Modern pedagogy emphasizes student-centered learning approaches.", synonyms: ["teaching method", "instruction", "didactics"], category: "Education" },
  { word: "Literacy", meaning: "The ability to read and write", example: "Improving literacy rates is essential for economic development.", synonyms: ["reading ability", "education level", "learning"], category: "Education" },
  { word: "Aptitude", meaning: "A natural ability to do something", example: "She showed a remarkable aptitude for languages from a young age.", synonyms: ["talent", "ability", "gift"], category: "Education" },
  { word: "Dissertation", meaning: "A long essay on a particular subject, especially for a university degree", example: "She spent two years writing her doctoral dissertation.", synonyms: ["thesis", "treatise", "paper"], category: "Education" },
  { word: "Rote learning", meaning: "Learning by repetition rather than understanding", example: "Rote learning is still common in many Asian education systems.", synonyms: ["memorization", "cramming", "repetition"], category: "Education" },
  { word: "Vocational", meaning: "Relating to an occupation or employment", example: "Vocational training provides practical skills for specific careers.", synonyms: ["occupational", "professional", "career-oriented"], category: "Education" },
  { word: "Enrollment", meaning: "The act of officially joining a course or school", example: "University enrollment has increased by 15% this year.", synonyms: ["registration", "admission", "sign-up"], category: "Education" },
  { word: "Scholarship", meaning: "A grant made to support a student's education", example: "She received a full scholarship to study abroad.", synonyms: ["grant", "bursary", "fellowship"], category: "Education" },
  { word: "Tuition", meaning: "A fee charged for teaching or instruction", example: "Rising tuition fees are a barrier to higher education.", synonyms: ["fees", "charges", "instruction costs"], category: "Education" },
  { word: "Cognitive", meaning: "Relating to cognition; connected with thinking or reasoning", example: "Cognitive development in children is influenced by early education.", synonyms: ["mental", "intellectual", "cerebral"], category: "Education" },
  { word: "Elective", meaning: "A course or subject chosen by the student", example: "Students can choose two electives in their final year.", synonyms: ["optional subject", "choice course", "non-compulsory"], category: "Education" },
  { word: "Accreditation", meaning: "Official recognition that an organization meets certain standards", example: "The university recently received international accreditation.", synonyms: ["certification", "endorsement", "recognition"], category: "Education" },

  // Health
  { word: "Obesity", meaning: "The condition of being grossly overweight", example: "Childhood obesity has become a global health crisis.", synonyms: ["overweight", "corpulence", "heaviness"], category: "Health" },
  { word: "Immunity", meaning: "The ability of an organism to resist infection", example: "Vaccines help build immunity against dangerous diseases.", synonyms: ["resistance", "protection", "defense"], category: "Health" },
  { word: "Nutrition", meaning: "The process of providing or obtaining food necessary for health", example: "Good nutrition is essential for physical and mental development.", synonyms: ["nourishment", "sustenance", "diet"], category: "Health" },
  { word: "Rehabilitation", meaning: "The action of restoring someone to health through therapy", example: "The rehabilitation program helped patients recover from surgery.", synonyms: ["recovery", "restoration", "therapy"], category: "Health" },
  { word: "Diagnosis", meaning: "The identification of the nature of an illness", example: "Early diagnosis of cancer significantly improves survival rates.", synonyms: ["identification", "detection", "analysis"], category: "Health" },
  { word: "Malnutrition", meaning: "Lack of proper nutrition caused by insufficient food or unbalanced diet", example: "Malnutrition remains a significant problem in developing nations.", synonyms: ["undernourishment", "poor diet", "nutritional deficiency"], category: "Health" },
  { word: "Pandemic", meaning: "A disease prevalent over a whole country or the world", example: "The COVID-19 pandemic disrupted economies worldwide.", synonyms: ["global outbreak", "epidemic", "plague"], category: "Health" },
  { word: "Wellbeing", meaning: "The state of being comfortable, healthy, or happy", example: "Mental wellbeing is just as important as physical health.", synonyms: ["welfare", "health", "comfort"], category: "Health" },
  { word: "Therapeutic", meaning: "Relating to the healing of disease; having a positive effect on the body or mind", example: "Art can have a therapeutic effect on people with anxiety.", synonyms: ["healing", "curative", "restorative"], category: "Health" },
  { word: "Prognosis", meaning: "The likely course of a medical condition", example: "The prognosis for patients receiving early treatment is very positive.", synonyms: ["forecast", "outlook", "prediction"], category: "Health" },
  { word: "Sanitation", meaning: "Conditions relating to public health, especially clean water and sewage disposal", example: "Poor sanitation is a leading cause of waterborne diseases.", synonyms: ["hygiene", "cleanliness", "public health"], category: "Health" },
  { word: "Prescription", meaning: "An instruction written by a doctor for the preparation of a medicine", example: "Antibiotics should only be taken with a doctor's prescription.", synonyms: ["medication order", "directive", "remedy"], category: "Health" },

  // Speaking
  { word: "Articulate", meaning: "Having or showing the ability to speak fluently and coherently", example: "An articulate speaker can convey complex ideas clearly.", synonyms: ["eloquent", "fluent", "expressive"], category: "Speaking" },
  { word: "Elaborate", meaning: "Involving many carefully arranged parts or details", example: "Could you elaborate on your point about education reform?", synonyms: ["detailed", "complex", "intricate"], category: "Speaking" },
  { word: "Perspective", meaning: "A particular attitude toward or way of regarding something", example: "It's important to consider different perspectives before forming an opinion.", synonyms: ["viewpoint", "standpoint", "outlook"], category: "Speaking" },
  { word: "Anecdote", meaning: "A short amusing or interesting story about a real incident", example: "She shared an anecdote about her first day at university.", synonyms: ["story", "tale", "account"], category: "Speaking" },
  { word: "Hesitant", meaning: "Tentative, unsure, or slow in acting or speaking", example: "He was hesitant to express his opinion in front of the class.", synonyms: ["uncertain", "reluctant", "indecisive"], category: "Speaking" },
  { word: "Emphatic", meaning: "Showing or giving emphasis; expressing something forcibly", example: "She was emphatic that education should be accessible to all.", synonyms: ["forceful", "strong", "insistent"], category: "Speaking" },
  { word: "Nuance", meaning: "A subtle difference in meaning, expression, or sound", example: "Understanding cultural nuances is important when communicating internationally.", synonyms: ["subtlety", "shade", "distinction"], category: "Speaking" },
  { word: "Rhetoric", meaning: "The art of effective or persuasive speaking or writing", example: "Political rhetoric often oversimplifies complex issues.", synonyms: ["oratory", "eloquence", "persuasion"], category: "Speaking" },
  { word: "Vernacular", meaning: "The language or dialect spoken by ordinary people in a region", example: "Using the local vernacular can help connect with your audience.", synonyms: ["dialect", "colloquial language", "slang"], category: "Speaking" },
  { word: "Digress", meaning: "To leave the main subject temporarily in speech or writing", example: "I'll try not to digress too much from the main topic.", synonyms: ["deviate", "wander", "stray"], category: "Speaking" },
  { word: "Reiterate", meaning: "To say something again or a number of times for emphasis", example: "I would like to reiterate the importance of regular practice.", synonyms: ["repeat", "restate", "emphasize again"], category: "Speaking" },
  { word: "Colloquial", meaning: "Used in ordinary or familiar conversation; informal", example: "Avoid using colloquial expressions in formal writing.", synonyms: ["informal", "conversational", "casual"], category: "Speaking" },

  // Additional Writing
  { word: "Hypothesis", meaning: "A supposition or proposed explanation made on the basis of limited evidence", example: "The hypothesis was tested through a series of experiments.", synonyms: ["theory", "assumption", "proposition"], category: "Writing" },
  { word: "Empirical", meaning: "Based on, concerned with, or verifiable by observation", example: "The study relied on empirical data collected over five years.", synonyms: ["observed", "experiential", "experimental"], category: "Writing" },
  { word: "Inherent", meaning: "Existing in something as a permanent, essential, or characteristic attribute", example: "There are inherent risks associated with any surgical procedure.", synonyms: ["intrinsic", "innate", "built-in"], category: "Writing" },
  { word: "Negligible", meaning: "So small or unimportant as to be not worth considering", example: "The difference in performance was negligible.", synonyms: ["insignificant", "trivial", "minimal"], category: "Writing" },
  { word: "Pivotal", meaning: "Of crucial importance in relation to the development of something", example: "Education plays a pivotal role in economic development.", synonyms: ["crucial", "central", "critical"], category: "Writing" },
  { word: "Detrimental", meaning: "Tending to cause harm", example: "Pollution is detrimental to both human health and wildlife.", synonyms: ["harmful", "damaging", "adverse"], category: "Writing" },
  { word: "Viable", meaning: "Capable of working successfully; feasible", example: "Solar energy is a viable alternative to fossil fuels.", synonyms: ["feasible", "practical", "workable"], category: "Writing" },
  { word: "Eradicate", meaning: "To destroy completely; put an end to", example: "Global efforts are being made to eradicate poverty.", synonyms: ["eliminate", "abolish", "wipe out"], category: "Writing" },
  { word: "Facilitate", meaning: "To make an action or process easy or easier", example: "Technology facilitates communication across the globe.", synonyms: ["enable", "assist", "aid"], category: "Writing" },
  { word: "Diminish", meaning: "To make or become less", example: "The country's natural resources are rapidly diminishing.", synonyms: ["decrease", "reduce", "lessen"], category: "Writing" },
  { word: "Prevalent", meaning: "Widespread in a particular area or at a particular time", example: "Obesity is becoming increasingly prevalent in developed countries.", synonyms: ["common", "widespread", "pervasive"], category: "Writing" },
  { word: "Exponential", meaning: "Becoming more and more rapid", example: "The exponential growth of technology has transformed daily life.", synonyms: ["rapid", "accelerating", "mushrooming"], category: "Writing" },
  { word: "Augment", meaning: "To make something greater by adding to it", example: "New policies were introduced to augment the existing healthcare system.", synonyms: ["increase", "supplement", "enhance"], category: "Writing" },
  { word: "Disparity", meaning: "A great difference", example: "There is a growing disparity between rich and poor nations.", synonyms: ["inequality", "gap", "imbalance"], category: "Writing" },
  { word: "Consensus", meaning: "A general agreement among a group", example: "There is a growing consensus that climate change is man-made.", synonyms: ["agreement", "accord", "unanimity"], category: "Writing" },
];

export const vocabCategories = ["All", "Writing", "Speaking", "Environment", "Education", "Technology", "Health"];
