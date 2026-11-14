export interface GrammarLesson { topic: string; level: string; form: string; rule: string; example: string; mistake: string; advanced: string }
export const grammarLessons: GrammarLesson[] = [
  {
    "topic": "Present Simple",
    "level": "Foundation",
    "form": "Subject + base verb; add -s for he/she/it.",
    "rule": "Use for facts, repeated actions and fixed schedules. Frequency adverbs normally precede the main verb.",
    "example": "The proportion of older residents increases each year.",
    "mistake": "The proportion of older residents increase each year.",
    "advanced": "The proportion of older residents rises steadily, whereas the working-age population remains relatively stable."
  },
  {
    "topic": "Present Continuous",
    "level": "Foundation",
    "form": "am/is/are + verb-ing",
    "rule": "Use for actions in progress, temporary situations and developing trends. State verbs such as know normally stay simple.",
    "example": "The government is investing in public transport.",
    "mistake": "The government investing in public transport.",
    "advanced": "While demand for private vehicles is growing, the government is expanding the urban rail network."
  },
  {
    "topic": "Present Perfect",
    "level": "Developing",
    "form": "have/has + past participle",
    "rule": "Connect a past event to the present. Use since for a starting point and for for duration; avoid finished past times.",
    "example": "Access to education has improved since 2010.",
    "mistake": "Access to education has improved yesterday.",
    "advanced": "Although access to education has improved considerably, regional inequalities have not disappeared."
  },
  {
    "topic": "Present Perfect Continuous",
    "level": "Developing",
    "form": "have/has been + verb-ing",
    "rule": "Emphasise duration or repeated activity continuing to now, or explaining a present result.",
    "example": "Researchers have been monitoring air quality for five years.",
    "mistake": "Researchers have monitoring air quality for five years.",
    "advanced": "Researchers have been monitoring air quality since the restrictions came into force, allowing long-term changes to be assessed."
  },
  {
    "topic": "Past Simple",
    "level": "Foundation",
    "form": "Subject + past verb",
    "rule": "Use for finished events at a finished past time. Questions and negatives use did + base verb.",
    "example": "The figure fell to 20% in 2005.",
    "mistake": "The figure did fell in 2005.",
    "advanced": "The figure fell to 20% in 2005, a decline of ten percentage points from its initial level."
  },
  {
    "topic": "Past Continuous",
    "level": "Foundation",
    "form": "was/were + verb-ing",
    "rule": "Describe an action in progress at a past time, often as the background to a shorter event.",
    "example": "I was preparing my presentation when the power failed.",
    "mistake": "I was prepare my presentation when the power failed.",
    "advanced": "While I was preparing my presentation, an unexpected power failure forced me to rethink how I would deliver it."
  },
  {
    "topic": "Past Perfect",
    "level": "Developing",
    "form": "had + past participle",
    "rule": "Identify the earlier of two past events when the order matters.",
    "example": "The factory had closed before the new policy was introduced.",
    "mistake": "The factory has closed before the new policy was introduced.",
    "advanced": "By the time the new policy was introduced, the factory had already closed, leaving hundreds of workers unemployed."
  },
  {
    "topic": "Past Perfect Continuous",
    "level": "Developing",
    "form": "had been + verb-ing",
    "rule": "Emphasise the duration of an activity up to a later past event.",
    "example": "They had been negotiating for months before reaching an agreement.",
    "mistake": "They had negotiating for months before reaching an agreement.",
    "advanced": "Having been under pressure for months, the parties finally reached the agreement they had been negotiating since January."
  },
  {
    "topic": "Future Simple",
    "level": "Foundation",
    "form": "will + base verb",
    "rule": "Use for predictions, promises and spontaneous decisions. Do not use will in ordinary future time clauses.",
    "example": "I believe remote work will become more common.",
    "mistake": "When employment will rise, incomes will improve.",
    "advanced": "As digital infrastructure improves, remote work will probably become a viable option for a wider range of occupations."
  },
  {
    "topic": "Future Continuous",
    "level": "Developing",
    "form": "will be + verb-ing",
    "rule": "Describe an action expected to be in progress at a specific future time.",
    "example": "At this time tomorrow, I will be taking the exam.",
    "mistake": "I will be take the exam tomorrow.",
    "advanced": "By this time tomorrow, candidates will be working through the final section while the examiners prepare the next session."
  },
  {
    "topic": "Future Perfect",
    "level": "Advanced",
    "form": "will have + past participle",
    "rule": "Describe completion before a future deadline, often with by or by the time.",
    "example": "By 2030, the city will have reduced emissions.",
    "mistake": "By 2030, the city will have reduce emissions.",
    "advanced": "If current targets are met, the city will have halved its transport emissions by the end of the decade."
  },
  {
    "topic": "Future Perfect Continuous",
    "level": "Advanced",
    "form": "will have been + verb-ing",
    "rule": "Express the duration of an activity up to a future point. Use a meaningful duration, not just an isolated event.",
    "example": "By June, I will have been studying English for three years.",
    "mistake": "By June, I will have been study English for three years.",
    "advanced": "By the time the project concludes, researchers will have been collecting comparable data for a full decade."
  },
  {
    "topic": "Tenses",
    "level": "Developing",
    "form": "Choose a tense that matches the timeline.",
    "rule": "Use past simple for dated data, present simple for a diagram, and future forms for projections. Do not switch tenses without a time reason.",
    "example": "Sales rose in 2010 and are expected to rise again.",
    "mistake": "Sales rise in 2010.",
    "advanced": "Sales rose markedly between 2000 and 2010, and the forecast suggests that this upward trend will continue."
  },
  {
    "topic": "Articles",
    "level": "Foundation",
    "form": "a/an = one unspecified item; the = a specific item",
    "rule": "Choose a or an by sound. General plural and uncountable nouns usually take no article.",
    "example": "Education plays an important role in society.",
    "mistake": "The education is an important for society.",
    "advanced": "Access to a high-quality education can improve both individual prospects and the productivity of the wider economy."
  },
  {
    "topic": "Prepositions",
    "level": "Foundation",
    "form": "Learn the whole phrase: interested in, depend on.",
    "rule": "Prepositions often belong to fixed collocations. Use in for years, on for dates and at for exact times.",
    "example": "The policy resulted in a reduction in waste.",
    "mistake": "The policy resulted to a reduction on waste.",
    "advanced": "Investment in reliable public transport can lead to a substantial reduction in dependence on private cars."
  },
  {
    "topic": "Subject-Verb Agreement",
    "level": "Foundation",
    "form": "Match the verb to the head of the subject.",
    "rule": "The number of is singular; a number of is plural. Intervening phrases do not change the subject.",
    "example": "The number of applicants has increased.",
    "mistake": "The number of applicants have increased.",
    "advanced": "The number of applicants seeking financial support has increased, reflecting the growing cost of higher education."
  },
  {
    "topic": "Nouns",
    "level": "Foundation",
    "form": "Countable nouns have singular/plural forms.",
    "rule": "Information, advice and evidence are normally uncountable. Use a piece of advice rather than an advice.",
    "example": "The report provides useful information.",
    "mistake": "The report provides many informations.",
    "advanced": "The report provides compelling evidence that affordable childcare improves participation in the labour market."
  },
  {
    "topic": "Adverbs",
    "level": "Foundation",
    "form": "Use adverbs to modify verbs, adjectives or adverbs.",
    "rule": "An adjective describes a noun; an adverb describes an action. Avoid overusing intensifiers such as very.",
    "example": "The population increased significantly.",
    "mistake": "The population increased significant.",
    "advanced": "The population increased remarkably quickly before stabilising at just over two million."
  },
  {
    "topic": "Comparatives",
    "level": "Developing",
    "form": "comparative + than; the + superlative",
    "rule": "Compare like with like. Distinguish twice as high as from twice higher, and use fewer for countable items.",
    "example": "Rail travel is cheaper than driving.",
    "mistake": "Rail travel is more cheaper than driving.",
    "advanced": "Rail travel is considerably less expensive than driving, particularly when parking costs are taken into account."
  },
  {
    "topic": "Quantifiers",
    "level": "Foundation",
    "form": "many/fewer + countable; much/less + uncountable",
    "rule": "A few and a little mean some; few and little emphasise a shortage. Match the quantifier to the noun.",
    "example": "Fewer vehicles would mean less pollution.",
    "mistake": "Less vehicles would mean fewer pollution.",
    "advanced": "Reducing the number of private vehicles would generate less pollution and leave more space for pedestrians."
  },
  {
    "topic": "Determiners",
    "level": "Foundation",
    "form": "each/every + singular noun; all + plural noun",
    "rule": "Each focuses on individuals, every on the whole group. Avoid using two possessive determiners together.",
    "example": "Every student needs reliable feedback.",
    "mistake": "Every students need reliable feedback.",
    "advanced": "Every student should receive constructive feedback tailored to their individual learning needs."
  },
  {
    "topic": "Conditionals",
    "level": "Developing",
    "form": "If + present, will; if + past, would; if + past perfect, would have",
    "rule": "Choose the form based on real likelihood, hypothetical present or unreal past. Keep ordinary will out of the if clause.",
    "example": "If fares were lower, more people would use buses.",
    "mistake": "If fares would be lower, more people use buses.",
    "advanced": "Were public transport more affordable and reliable, commuters would be less likely to rely on private vehicles."
  },
  {
    "topic": "Passive Voice",
    "level": "Developing",
    "form": "be + past participle",
    "rule": "Use when the process or result matters more than the actor. Keep tense in the auxiliary and the main verb in participle form.",
    "example": "The glass is sorted before it is melted.",
    "mistake": "The glass is sort before it is melted.",
    "advanced": "Once the glass has been sorted by colour, it is crushed and transported to a furnace for melting."
  },
  {
    "topic": "Relative Clauses",
    "level": "Developing",
    "form": "who for people; which for things; that for defining clauses",
    "rule": "Defining clauses identify a noun; non-defining clauses add extra information and need commas. Avoid repeating the subject.",
    "example": "Students who revise regularly tend to improve.",
    "mistake": "Students who they revise regularly tend to improve.",
    "advanced": "Students who receive timely, specific feedback tend to make faster progress than those whose mistakes go unaddressed."
  },
  {
    "topic": "Complex Sentences",
    "level": "Developing",
    "form": "Main clause + subordinate clause",
    "rule": "Use although for contrast and because for reason. Do not pair although with but or because with so in the same structure.",
    "example": "Although the service is expensive, it is reliable.",
    "mistake": "Although the service is expensive, but it is reliable.",
    "advanced": "Although the initial investment is considerable, the long-term savings make the project economically viable."
  },
  {
    "topic": "Modal Verbs",
    "level": "Developing",
    "form": "modal + base verb; modal + have + participle",
    "rule": "Use may/might/could for cautious claims; must for obligation or strong deduction; should for advice.",
    "example": "The policy may reduce inequality.",
    "mistake": "The policy may reduces inequality.",
    "advanced": "Targeted support could reduce educational inequality, although it may not eliminate every structural disadvantage."
  },
  {
    "topic": "Reported Speech",
    "level": "Developing",
    "form": "reported statement: said that; reported request: asked + to",
    "rule": "Shift time and pronouns when the reporting context changes. After told, include the listener; after said, do not require one.",
    "example": "The researcher said that the results were promising.",
    "mistake": "The researcher told that the results were promising.",
    "advanced": "The researcher explained that, although the initial findings were promising, further trials would be needed."
  },
  {
    "topic": "Gerunds & Infinitives",
    "level": "Developing",
    "form": "enjoy/avoid + -ing; decide/aim + to-infinitive",
    "rule": "Learn verb patterns. Remember doing refers to a memory; remember to do refers to a duty.",
    "example": "Governments should avoid increasing unnecessary costs.",
    "mistake": "Governments should avoid to increase unnecessary costs.",
    "advanced": "By investing in preventive care, governments can avoid spending far more on treating illnesses at a later stage."
  },
  {
    "topic": "Phrasal Verbs",
    "level": "Developing",
    "form": "verb + particle: carry out, cut down on",
    "rule": "Choose register carefully. Some phrasal verbs are natural in Speaking; formal alternatives often suit academic Writing.",
    "example": "The team carried out a survey.",
    "mistake": "The team carried on a survey.",
    "advanced": "The research team conducted a large-scale survey to determine how households responded to rising energy prices."
  },
  {
    "topic": "Word Formation",
    "level": "Developing",
    "form": "Choose the noun, verb, adjective or adverb the sentence needs.",
    "rule": "Check word position and suffixes. A noun may follow a determiner; an adjective often precedes a noun.",
    "example": "Economic growth depends on innovation.",
    "mistake": "Economical growth depends on innovative.",
    "advanced": "Sustained economic growth depends not only on investment but also on the capacity to innovate."
  },
  {
    "topic": "Inversion",
    "level": "Advanced",
    "form": "Negative opener + auxiliary + subject + verb",
    "rule": "Use sparingly for emphasis. Not only requires inversion in its first clause; ordinary word order remains in the second.",
    "example": "Not only does cycling reduce pollution, but it also improves health.",
    "mistake": "Not only cycling reduces pollution, but it also improves health.",
    "advanced": "Not only would better cycling infrastructure reduce congestion, but it could also deliver substantial public-health benefits."
  },
  {
    "topic": "Subjunctive",
    "level": "Advanced",
    "form": "recommend/essential that + subject + base verb",
    "rule": "Formal demands and recommendations can use the base verb for every subject. Were expresses hypothetical situations.",
    "example": "It is essential that every candidate be treated fairly.",
    "mistake": "It is essential that every candidate is be treated fairly.",
    "advanced": "It is essential that each proposal be assessed against transparent criteria rather than political convenience."
  },
  {
    "topic": "Cleft Sentences",
    "level": "Advanced",
    "form": "What + clause + is ...; It is ... that ...",
    "rule": "Use to focus attention on a key idea. Keep subject agreement and avoid adding empty emphasis to every sentence.",
    "example": "What matters most is the quality of teaching.",
    "mistake": "What matters most are the quality of teaching.",
    "advanced": "What determines a programme’s success is not simply its funding, but how effectively that funding meets local needs."
  },
  {
    "topic": "Tag Questions",
    "level": "Developing",
    "form": "positive statement + negative tag; negative + positive",
    "rule": "Match auxiliary and pronoun. Use these natural checks in conversation, not formal academic essays.",
    "example": "The course starts tomorrow, doesn’t it?",
    "mistake": "The course starts tomorrow, isn’t it?",
    "advanced": "We haven’t had many opportunities to discuss this face to face, have we?"
  }
];
