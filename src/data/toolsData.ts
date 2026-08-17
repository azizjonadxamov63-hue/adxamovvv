/* Static content for the Tools section. Extracted from Tools.tsx so the tool
   components stay readable. */

export interface ParaphraseTask { original: string; acceptable: string[]; }
export interface VocabQuizItem { english: string; uzbek: string; hint: string; }
export interface QuickQuizItem { q: string; options: string[]; answer: number; explanation?: string; }
export interface BandInfo {
  label: string; desc: string; tips: string[];
  examples: { before: string; after: string; why: string }[];
  mistakes: { mistake: string; fix: string }[];
  strategies: string[];
}

export const paraphraseTasks: ParaphraseTask[] = [
  { original: "Many people think that technology is beneficial.", acceptable: ["it is widely believed that technology offers significant advantages", "a large number of individuals consider technology to be advantageous", "technology is generally regarded as having positive effects"] },
  { original: "The government should spend more money on education.", acceptable: ["greater financial investment in education by authorities is essential", "governments ought to allocate more funds towards educational development", "increased government expenditure on education is necessary"] },
  { original: "Children who play sports are healthier.", acceptable: ["young people who engage in physical activities tend to enjoy better health", "children participating in sports generally have improved health outcomes", "engaging in sports contributes to better health among children"] },
  { original: "Social media has changed the way people communicate.", acceptable: ["social networking platforms have transformed interpersonal communication", "the way people interact has been altered by social media", "communication patterns have shifted due to the rise of social media"] },
  { original: "Air pollution is a major problem in big cities.", acceptable: ["urban areas suffer significantly from contaminated air", "large cities face serious issues related to air quality", "pollution of the atmosphere poses a critical challenge in metropolitan areas"] },
  { original: "Reading books improves vocabulary.", acceptable: ["engaging with literature enhances one's lexical range", "book reading contributes to the expansion of vocabulary", "one's word knowledge can be enriched through reading"] },
  { original: "Tourism brings money to local communities.", acceptable: ["the tourism industry generates significant income for local economies", "host communities receive substantial financial benefits from tourism", "local areas profit considerably from visiting tourists"] },
  { original: "Online learning has become very popular.", acceptable: ["digital education has gained widespread acceptance", "e-learning has experienced a dramatic surge in popularity", "remote study has emerged as a mainstream form of education"] },
  { original: "Working from home saves time and money.", acceptable: ["remote work offers considerable savings in both time and finances", "telecommuting reduces expenses and minimises wasted hours", "home-based employment cuts costs and conserves time"] },
  { original: "Climate change affects every country in the world.", acceptable: ["global warming has consequences for nations worldwide", "no country remains immune to the impact of climate change", "every nation on the planet is influenced by shifting climate patterns"] },
  { original: "Young people spend too much time on smartphones.", acceptable: ["adolescents devote excessive hours to mobile devices", "the youth spend a disproportionate amount of time using smartphones", "young individuals are overly attached to their mobile phones"] },
  { original: "Healthy food is often more expensive than junk food.", acceptable: ["nutritious meals frequently cost more than processed alternatives", "wholesome diets tend to be pricier than fast food options", "the cost of nutritious food often exceeds that of unhealthy fast food"] },
];

export const vocabQuizData: VocabQuizItem[] = [
  { english: "Hypothesis", uzbek: "Gipoteza", hint: "A proposed explanation" },
  { english: "Significant", uzbek: "Muhim", hint: "Having great importance" },
  { english: "Consequence", uzbek: "Oqibat", hint: "A result or effect" },
  { english: "Contribute", uzbek: "Hissa qo'shmoq", hint: "To give something" },
  { english: "Evidence", uzbek: "Dalil", hint: "Proof or facts" },
  { english: "Perspective", uzbek: "Nuqtai nazar", hint: "A point of view" },
  { english: "Implement", uzbek: "Amalga oshirmoq", hint: "To put into effect" },
  { english: "Acquire", uzbek: "Egallash", hint: "To gain or obtain" },
  { english: "Enhance", uzbek: "Yaxshilamoq", hint: "To improve" },
  { english: "Sustain", uzbek: "Davom ettirmoq", hint: "To maintain over time" },
  { english: "Analyze", uzbek: "Tahlil qilmoq", hint: "To examine in detail" },
  { english: "Demonstrate", uzbek: "Ko'rsatmoq", hint: "To show clearly" },
  { english: "Establish", uzbek: "Tashkil etmoq", hint: "To set up or found" },
  { english: "Challenge", uzbek: "Qiyinchilik", hint: "A difficult task" },
  { english: "Environment", uzbek: "Atrof-muhit", hint: "Surroundings or conditions" },
  { english: "Economy", uzbek: "Iqtisodiyot", hint: "System of production and trade" },
  { english: "Technology", uzbek: "Texnologiya", hint: "Scientific applications" },
  { english: "Culture", uzbek: "Madaniyat", hint: "Beliefs and customs" },
  { english: "Education", uzbek: "Ta'lim", hint: "Process of learning" },
  { english: "Government", uzbek: "Hukumat", hint: "Ruling authority" },
  { english: "Achieve", uzbek: "Erishmoq", hint: "To accomplish a goal" },
  { english: "Decline", uzbek: "Pasayish", hint: "To go down or decrease" },
  { english: "Maintain", uzbek: "Saqlab qolmoq", hint: "To keep in good condition" },
  { english: "Reduce", uzbek: "Kamaytirmoq", hint: "To make smaller in size" },
  { english: "Improve", uzbek: "Yaxshilamoq", hint: "To make better" },
  { english: "Solution", uzbek: "Yechim", hint: "Answer to a problem" },
  { english: "Opportunity", uzbek: "Imkoniyat", hint: "A favorable chance" },
  { english: "Recognize", uzbek: "Tan olmoq", hint: "To identify or acknowledge" },
  { english: "Encourage", uzbek: "Rag'batlantirmoq", hint: "To give support or confidence" },
  { english: "Determine", uzbek: "Aniqlash", hint: "To decide firmly" },
  { english: "Industry", uzbek: "Sanoat", hint: "Production of goods" },
  { english: "Pollution", uzbek: "Ifloslanish", hint: "Contamination of environment" },
  { english: "Influence", uzbek: "Ta'sir", hint: "Power to affect" },
  { english: "Reliable", uzbek: "Ishonchli", hint: "Can be trusted" },
  { english: "Sufficient", uzbek: "Yetarli", hint: "Enough for a purpose" },
];

export const bandData: Record<number, BandInfo> = {
  5: {
    label: "Modest", desc: "Partial command of the language. You cope with overall meaning in most situations but make frequent errors.",
    tips: [
      "Focus on mastering basic tenses — present simple, past simple, present perfect",
      "Learn 10 new academic words every day with example sentences",
      "Practice writing simple, clear paragraphs with a topic sentence + 2 supporting sentences",
      "Record yourself speaking for 1 minute daily and listen back for errors",
    ],
    examples: [
      { before: "The graph show that people is more using internet.", after: "The graph shows that internet usage has increased significantly.", why: "Subject-verb agreement ('graph shows') and natural collocation ('internet usage')." },
      { before: "I think education is important because it is good.", after: "I believe education is essential because it equips individuals with critical thinking skills.", why: "Replace vague words ('good') with specific reasons and stronger vocabulary." },
    ],
    mistakes: [
      { mistake: "Using 'very' too much: 'very big', 'very important'", fix: "Use stronger adjectives: 'enormous', 'crucial', 'vital', 'significant'." },
      { mistake: "No paragraphing — writing one long block of text", fix: "Start a new paragraph for each new main idea. Use: Introduction → Body 1 → Body 2 → Conclusion." },
      { mistake: "Mixing up tenses randomly within sentences", fix: "Decide the time frame first. If describing a graph trend, stick to past simple for past data, present perfect for 'up to now'." },
    ],
    strategies: [
      "Step 1: Read the question twice — underline key words",
      "Step 2: Plan for 3–5 minutes before writing (bullet-point your ideas)",
      "Step 3: Write short, clear sentences — avoid overly complex grammar you can't control",
      "Step 4: Leave 3 minutes to check for basic errors (spelling, articles, verb forms)",
      "Speaking: Pause briefly before answering to organize your thoughts — silence is better than 'um um um'",
    ],
  },
  6: {
    label: "Competent", desc: "Generally effective command. You communicate fairly well but with noticeable errors in complex language.",
    tips: [
      "Start using complex sentences: 'Although...', 'Despite the fact that...', 'Not only... but also...'",
      "Learn topic-specific collocations: 'pose a threat', 'raise awareness', 'bridge the gap'",
      "Practice cohesion: use linking words naturally, not mechanically",
      "Work on pronunciation — focus on word stress and sentence rhythm, not just individual sounds",
    ],
    examples: [
      { before: "Firstly, education is important. Secondly, it helps people. Thirdly, it is good for the economy.", after: "Education plays a pivotal role in personal development. Furthermore, it contributes significantly to economic growth by producing a skilled workforce.", why: "Avoid mechanical listing. Develop ideas with explanations and use varied connectors." },
      { before: "The chart shows that the number of students increased. It went up a lot.", after: "The number of students rose sharply from 2,000 in 2010 to 5,500 in 2020, representing a nearly threefold increase.", why: "Add specific data, use precise verbs ('rose sharply'), and quantify changes." },
    ],
    mistakes: [
      { mistake: "Overusing 'In my opinion' and 'I think' in every sentence", fix: "Vary your expressions: 'From my perspective', 'It could be argued that', 'Evidence suggests that'." },
      { mistake: "Using memorized phrases unnaturally: 'In this day and age'", fix: "Use simpler, natural phrasing: 'Currently', 'In recent years', 'Nowadays'." },
      { mistake: "Under-developing ideas — stating a point but never explaining WHY", fix: "Use the PEE structure: Point → Explain → Example. Every main idea needs support." },
    ],
    strategies: [
      "Step 1: Analyze the task — is it an opinion essay, discussion, or problem-solution?",
      "Step 2: Brainstorm 2–3 strong ideas (not 5 weak ones)",
      "Step 3: For each idea, ask yourself 'Why?' and 'For example?' before writing",
      "Step 4: Vary your sentence lengths — mix short punchy sentences with longer complex ones",
      "Speaking: Extend answers naturally — give a reason, then an example from your experience",
    ],
  },
  7: {
    label: "Good", desc: "Operational command with occasional inaccuracies. You handle complex language well but may have difficulty with unfamiliar situations.",
    tips: [
      "Master less common vocabulary: 'exacerbate', 'mitigate', 'unprecedented', 'ubiquitous'",
      "Use a mix of simple, compound, and complex sentences with high accuracy",
      "Work on coherence at paragraph level — each paragraph should have a clear central theme",
      "In speaking, develop the skill of self-correction without losing fluency",
    ],
    examples: [
      { before: "Many people think technology is bad for children because they spend too much time on screens.", after: "There is a growing concern that excessive screen time may hinder children's cognitive development, as it often replaces activities that foster creativity and physical well-being.", why: "Use nominalisation ('growing concern'), hedging ('may hinder'), and develop the reasoning chain." },
      { before: "The percentage of people using public transport decreased.", after: "The proportion of commuters opting for public transport witnessed a gradual decline, falling from 45% to 28% over the decade.", why: "Use precise vocabulary ('proportion', 'commuters', 'gradual decline') and include specific data." },
    ],
    mistakes: [
      { mistake: "Using 'which' and 'that' incorrectly in relative clauses", fix: "'That' for defining clauses (no comma): 'The policy that was introduced...'. 'Which' for non-defining (with comma): 'The policy, which was controversial, ...'." },
      { mistake: "Inconsistent register — mixing informal and formal language", fix: "Avoid contractions (don't → do not), slang, and overly casual phrases in academic writing." },
      { mistake: "Weak conclusions that just repeat the introduction", fix: "Summarize your key arguments AND add a final thought, prediction, or recommendation." },
    ],
    strategies: [
      "Step 1: Spend 5 minutes planning — write a thesis statement before your essay",
      "Step 2: Each body paragraph: topic sentence → explanation → specific example → link back to thesis",
      "Step 3: Use referencing (this, such, the former) to avoid repetition",
      "Step 4: Proofread specifically for articles (a/an/the) — this is where Band 7 writers lose marks",
      "Speaking: Use discourse markers naturally — 'That's an interesting question', 'I suppose...', 'Having said that...'",
    ],
  },
  8: {
    label: "Very Good", desc: "Fully operational command with only occasional unsystematic inaccuracies. You handle complex arguments skillfully.",
    tips: [
      "Achieve near-perfect grammar — errors should be rare and minor",
      "Use idiomatic expressions naturally: 'a double-edged sword', 'the crux of the matter'",
      "Develop sophisticated argumentation: concession + counter-argument patterns",
      "In speaking, maintain fluency even on abstract or unfamiliar topics",
    ],
    examples: [
      { before: "Some people argue that governments should invest in renewable energy. I agree with this view.", after: "While the initial capital required for renewable energy infrastructure is substantial, the long-term environmental and economic dividends far outweigh these costs. Governments that fail to invest now risk being locked into fossil fuel dependency.", why: "Show nuance with concession ('While...'), use sophisticated vocabulary ('dividends', 'infrastructure'), and add a forward-looking argument." },
      { before: "In conclusion, I think both sides have valid points.", after: "In light of the evidence presented, it is clear that a balanced approach — one that acknowledges economic constraints while prioritising environmental sustainability — offers the most pragmatic path forward.", why: "Band 8 conclusions synthesize, not just summarize. Use conditional phrasing and demonstrate critical thinking." },
    ],
    mistakes: [
      { mistake: "Occasional article errors with abstract nouns: 'the education is important'", fix: "Abstract/uncountable nouns in general statements take no article: 'Education is important.' Use 'the' only for specific references: 'The education system in Japan...'" },
      { mistake: "Slightly unnatural collocations: 'do a significant impact'", fix: "Learn verb-noun collocations: 'have/make an impact', 'pose a challenge', 'draw a conclusion', 'raise a concern'." },
      { mistake: "Losing coherence in Part 3 speaking when ideas get complex", fix: "Use a framework: state your position → give a reason → add a specific example → conclude briefly." },
    ],
    strategies: [
      "Step 1: Master essay planning in under 4 minutes — thesis + 2 main ideas with examples",
      "Step 2: Use hedging language strategically: 'tend to', 'arguably', 'it is widely acknowledged'",
      "Step 3: Include a concession paragraph: 'Admittedly, ... However, ...'",
      "Step 4: Aim for error-free writing — at this level, even small mistakes cost marks",
      "Speaking: Practice discussing abstract topics (justice, progress, morality) with specific examples from different countries or fields",
    ],
  },
  9: {
    label: "Expert", desc: "Full operational command with complete accuracy, appropriateness, and fluency. You demonstrate complete understanding.",
    tips: [
      "Maintain flawless accuracy even in highly complex and abstract discussions",
      "Use language with full flexibility — switch between formal, semi-formal, and nuanced tones effortlessly",
      "Demonstrate complete naturalness — your writing and speech should sound like an educated native speaker",
      "Handle any topic with precision, depth, and sophistication",
    ],
    examples: [
      { before: "Technology has both advantages and disadvantages for society.", after: "The relationship between technological advancement and societal well-being is inherently paradoxical: the very innovations that streamline productivity and democratise information also engender unprecedented challenges to privacy, mental health, and equitable access.", why: "Band 9 writing shows intellectual depth, uses nominalisation ('advancement', 'well-being'), and presents complex ideas in a single, flawless sentence." },
      { before: "To solve this problem, governments should take action.", after: "Addressing this multifaceted issue demands a coordinated, multi-stakeholder approach — one in which governmental policy, corporate accountability, and grassroots advocacy converge to produce systemic change.", why: "Demonstrate breadth of vocabulary, precise word choice, and an ability to propose nuanced solutions." },
    ],
    mistakes: [
      { mistake: "Even at Band 9, watch for occasional awkward phrasing in time-pressured conditions", fix: "Practice writing full essays within 40 minutes weekly. Speed and accuracy must coexist." },
      { mistake: "Overthinking simple questions in speaking Part 1", fix: "Keep Part 1 answers natural and conversational (2–3 sentences). Save complex language for Parts 2 and 3." },
      { mistake: "Using overly complex language where simple language is more effective", fix: "Band 9 isn't about using the hardest words — it's about using the RIGHT words. Precision > complexity." },
    ],
    strategies: [
      "Step 1: Read high-quality English daily — The Economist, academic journals, quality journalism",
      "Step 2: Practice writing on unfamiliar topics without preparation to build adaptability",
      "Step 3: Record 5-minute monologues on abstract topics — review for any hesitation or inaccuracy",
      "Step 4: Get feedback from an experienced examiner — at this level, self-study alone is insufficient",
      "Mindset: Focus on consistency. Band 9 isn't a single perfect answer — it's performing at this level across ALL four skills.",
    ],
  },
};

export interface QuickQuizQuestion extends QuickQuizItem { category: "grammar" | "vocabulary" | "collocation"; }

export const quickQuizCategories = ["all", "grammar", "vocabulary", "collocation"] as const;

export const quickQuizQuestions: QuickQuizQuestion[] = [
  { q: "Choose the correct word: The results were _____ significant.", options: ["statistically", "statistical", "statistics"], answer: 0, category: "grammar", explanation: "An adverb (statistically) is needed to modify the adjective 'significant'." },
  { q: "Which is a synonym for 'increase'?", options: ["decline", "surge", "diminish"], answer: 1, category: "vocabulary", explanation: "'Surge' means a sudden, strong increase; the others mean a decrease." },
  { q: "Fill the gap: He is responsible _____ managing the team.", options: ["to", "for", "with"], answer: 1, category: "collocation", explanation: "The fixed pattern is 'responsible for + noun/-ing'." },
  { q: "Which sentence is grammatically correct?", options: ["The data shows...", "The data show...", "Both are acceptable"], answer: 2, category: "grammar", explanation: "'Data' is treated as both a plural and an uncountable noun in modern academic English." },
  { q: "Choose the correct word: The project had a _____ impact.", options: ["profound", "profoundly", "profounds"], answer: 0, category: "grammar", explanation: "An adjective is needed before the noun 'impact'." },
  { q: "Synonym for 'difficult'?", options: ["effortless", "arduous", "simple"], answer: 1, category: "vocabulary", explanation: "'Arduous' = demanding great effort, a strong Band 7+ synonym." },
  { q: "Fill the gap: She has been working here _____ 2018.", options: ["for", "since", "from"], answer: 1, category: "grammar", explanation: "'Since' is used with a point in time; 'for' with a period of time." },
  { q: "Which word means 'to make worse'?", options: ["alleviate", "exacerbate", "mitigate"], answer: 1, category: "vocabulary", explanation: "'Exacerbate' = worsen. 'Alleviate' and 'mitigate' both mean to reduce." },
  { q: "Choose the correct preposition: He is good _____ mathematics.", options: ["in", "on", "at"], answer: 2, category: "collocation", explanation: "'Good at + skill/subject' is the standard collocation." },
  { q: "Synonym for 'important'?", options: ["trivial", "crucial", "minor"], answer: 1, category: "vocabulary", explanation: "'Crucial' means extremely important and decisive." },
  { q: "Which sentence uses the passive voice?", options: ["She wrote the book.", "The book was written by her.", "She is writing the book."], answer: 1, category: "grammar", explanation: "Passive = be + past participle ('was written')." },
  { q: "Fill the gap: If I _____ you, I would apologise.", options: ["am", "was", "were"], answer: 2, category: "grammar", explanation: "Second conditional uses the subjunctive 'were' for hypothetical situations." },
  { q: "Which word means 'long-lasting'?", options: ["temporary", "enduring", "fleeting"], answer: 1, category: "vocabulary", explanation: "'Enduring' = continuing for a long time." },
  { q: "Choose the correct article: She is _____ honest person.", options: ["a", "an", "the"], answer: 1, category: "grammar", explanation: "'Honest' begins with a vowel sound (the h is silent), so 'an' is used." },
  { q: "Synonym for 'reduce'?", options: ["expand", "diminish", "intensify"], answer: 1, category: "vocabulary", explanation: "'Diminish' means to become or make smaller." },
  { q: "Fill the gap: By 2030, scientists _____ a cure.", options: ["will find", "will have found", "find"], answer: 1, category: "grammar", explanation: "Future perfect is used for an action completed before a future time." },
  { q: "Complete the collocation: The report _____ serious concerns.", options: ["raises", "lifts", "grows"], answer: 0, category: "collocation", explanation: "'Raise concerns / raise awareness / raise a question' are standard collocations." },
  { q: "Complete the collocation: Smoking _____ a serious threat to health.", options: ["makes", "poses", "does"], answer: 1, category: "collocation", explanation: "'Pose a threat / pose a risk / pose a challenge'." },
  { q: "Fill the gap: Despite _____ hard, he failed the exam.", options: ["he studied", "studying", "to study"], answer: 1, category: "grammar", explanation: "'Despite' is a preposition, so it is followed by a noun or -ing form." },
  { q: "Which sentence is correct?", options: ["There is less cars now.", "There are fewer cars now.", "There are less cars now."], answer: 1, category: "grammar", explanation: "'Fewer' is used with countable nouns, 'less' with uncountable nouns." },
  { q: "Fill the gap: The number of students _____ increased.", options: ["have", "has", "are"], answer: 1, category: "grammar", explanation: "'The number of...' takes a singular verb; 'a number of...' takes a plural verb." },
  { q: "Which word means 'widespread / everywhere'?", options: ["scarce", "ubiquitous", "obsolete"], answer: 1, category: "vocabulary", explanation: "'Ubiquitous' = found everywhere — a strong Band 8 word." },
  { q: "Choose the best academic linker: _____, the policy failed to reduce traffic.", options: ["But", "Nevertheless", "So"], answer: 1, category: "vocabulary", explanation: "'Nevertheless' is the formal, academic contrast linker." },
  { q: "Complete: Governments should _____ funds to public transport.", options: ["allocate", "put", "give out"], answer: 0, category: "collocation", explanation: "'Allocate funds/resources' is the precise academic collocation." },
  { q: "Fill the gap: This is the book _____ changed my life.", options: ["who", "that", "what"], answer: 1, category: "grammar", explanation: "'That' (or 'which') introduces a relative clause about a thing." },
  { q: "Fill the gap: He suggested _____ the meeting.", options: ["to postpone", "postponing", "postpone"], answer: 1, category: "grammar", explanation: "'Suggest' is followed by a gerund (-ing), not an infinitive." },
  { q: "Which word means 'to reduce the bad effect of something'?", options: ["aggravate", "mitigate", "provoke"], answer: 1, category: "vocabulary", explanation: "'Mitigate the effects/impact' is common in Writing Task 2." },
  { q: "Choose the correct form: The graph shows a _____ decline in sales.", options: ["sharp", "sharply", "sharpen"], answer: 0, category: "grammar", explanation: "An adjective modifies the noun 'decline' ('declined sharply' uses the adverb)." },
  { q: "Complete: The two countries _____ a strong trade relationship.", options: ["make", "do", "have established"], answer: 2, category: "collocation", explanation: "'Establish a relationship' is the natural collocation." },
  { q: "Fill the gap: Not only _____ late, but he also forgot the documents.", options: ["he was", "was he", "he is"], answer: 1, category: "grammar", explanation: "After 'Not only' at the start of a sentence, the subject and auxiliary invert." },
];

/* ───── Task 2 Idea Generator ───── */
export interface IdeaTopic {
  id: string;
  category: string;
  question: string;
  for: string[];
  against: string[];
  vocabulary: string[];
  examples: string[];
}

export const ideaTopics: IdeaTopic[] = [
  {
    id: "idea-education-free",
    category: "Education",
    question: "Some people believe university education should be free for all students. To what extent do you agree?",
    for: [
      "Equal access removes financial barriers for talented students from low-income families",
      "A highly educated workforce raises national productivity and tax revenue long term",
      "Students choose subjects by interest and ability rather than by future debt",
    ],
    against: [
      "Public funding is limited and may be better spent on primary healthcare or schooling",
      "Free places can lower motivation and increase drop-out rates",
      "Graduates earn a private financial benefit, so sharing the cost is arguably fair",
    ],
    vocabulary: ["tuition fees", "socio-economic background", "publicly funded", "skilled workforce", "student debt burden", "widen participation"],
    examples: ["Germany abolished tuition fees in 2014 and saw enrolment rise", "In the UK average graduate debt exceeds £45,000"],
  },
  {
    id: "idea-environment-cars",
    category: "Environment",
    question: "Governments should ban private cars from city centres. Do you agree or disagree?",
    for: [
      "Air quality improves rapidly, reducing respiratory illness and healthcare costs",
      "Streets can be redesigned for pedestrians, cycling and green space",
      "Congestion falls, so public transport becomes faster and more reliable",
    ],
    against: [
      "Restricting access can harm small city-centre businesses",
      "Disabled people and shift workers may depend on private vehicles",
      "Without adequate public transport the policy simply shifts traffic to suburbs",
    ],
    vocabulary: ["carbon emissions", "congestion charge", "pedestrianised zone", "public transport network", "air quality", "sustainable mobility"],
    examples: ["Oslo removed most parking from its centre and cut traffic sharply", "London's congestion charge reduced central traffic by around 15%"],
  },
  {
    id: "idea-technology-remote",
    category: "Technology & Work",
    question: "Many companies now allow employees to work from home. Do the advantages outweigh the disadvantages?",
    for: [
      "Employees save commuting time and money, improving work-life balance",
      "Companies reduce office costs and can recruit talent internationally",
      "Fewer daily commuters means lower transport emissions",
    ],
    against: [
      "Collaboration, mentoring and company culture weaken without face-to-face contact",
      "Home distractions and blurred boundaries can cause burnout",
      "Not all housing is suitable for productive remote work",
    ],
    vocabulary: ["remote working", "work-life balance", "productivity", "overheads", "collaboration", "digital infrastructure"],
    examples: ["Several tech firms adopted permanent hybrid models after 2020", "Studies report both higher focus and higher isolation among remote staff"],
  },
  {
    id: "idea-health-sugar",
    category: "Health",
    question: "Some argue that a tax on sugary drinks is the best way to tackle obesity. To what extent do you agree?",
    for: [
      "Higher prices measurably reduce consumption, especially among young people",
      "Revenue can fund school sport and public health campaigns",
      "It pushes manufacturers to reformulate products with less sugar",
    ],
    against: [
      "Taxes are regressive and hit low-income households hardest",
      "Obesity has many causes — diet alone is not decisive",
      "Education and urban design may bring longer-lasting behaviour change",
    ],
    vocabulary: ["sedentary lifestyle", "public health", "preventive measures", "reformulate", "regressive tax", "dietary habits"],
    examples: ["The UK soft drinks levy cut sugar in many drinks before it even took effect", "Mexico saw a fall in sugary drink purchases after its 2014 tax"],
  },
  {
    id: "idea-society-ageing",
    category: "Society",
    question: "In many countries people are living longer. What problems does this cause and how can they be solved?",
    for: [
      "Pension systems face pressure as fewer workers support more retirees",
      "Healthcare demand grows for chronic and age-related conditions",
      "Older people risk social isolation when families live far apart",
    ],
    against: [
      "Solution: raise or make flexible the retirement age and encourage phased retirement",
      "Solution: invest in preventive healthcare and community care networks",
      "Solution: use the experience of older workers through mentoring and part-time roles",
    ],
    vocabulary: ["ageing population", "dependency ratio", "pension provision", "life expectancy", "elderly care", "intergenerational support"],
    examples: ["Japan has the world's oldest population and is expanding care robotics", "Several EU states have raised the state pension age above 65"],
  },
  {
    id: "idea-culture-tourism",
    category: "Travel & Culture",
    question: "International tourism brings more benefits than problems to host countries. Do you agree?",
    for: [
      "Tourism creates employment and foreign currency income for local economies",
      "Revenue can fund conservation of heritage sites and natural parks",
      "Cultural exchange increases mutual understanding",
    ],
    against: [
      "Over-tourism damages fragile sites and inflates local housing costs",
      "Many tourism jobs are seasonal and poorly paid",
      "Profits often flow to international hotel chains rather than local people",
    ],
    vocabulary: ["over-tourism", "cultural heritage", "seasonal employment", "foreign exchange earnings", "carrying capacity", "sustainable tourism"],
    examples: ["Venice introduced entry fees to manage visitor numbers", "Bhutan uses a high-value, low-volume tourism policy"],
  },
];
