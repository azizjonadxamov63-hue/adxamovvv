import type { LibraryAnswer } from "./modelAnswerLibrary";

const T1_BAR = "The bar chart below shows the amount of money spent on leisure activities by young people (aged 16-25) in four categories in 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";
const T1_PROC = "The diagram below shows how rainwater is collected and treated to become drinking water. Summarise the information by selecting and reporting the main features.";
const T2_WORK_Q = "In many countries, people are working longer hours than before. What are the reasons for this, and what effects does it have on individuals and society?";
const T2_GOV_Q = "Some people think governments should spend money on public services rather than on arts such as music and painting. To what extent do you agree or disagree?";
const S2_PLACE_Q = "Describe a place you visited that you would like to return to. You should say: where it is, when you went there, what you did there, and explain why you would like to go back.";
const S2_PERSON_Q = "Describe a person who has influenced you. You should say: who this person is, how you know them, what they did, and explain how they influenced you.";

export const extraAnswers: LibraryAnswer[] = [
  {
    id: "t1-bar-7", group: "t1-bar", category: "task1", questionType: "Bar chart", topic: "Leisure", band: 7, question: T1_BAR,
    answer: `The bar chart compares how much young people aged 16 to 25 spent on four types of leisure activity in 2010 and 2020.

Overall, spending on digital entertainment grew significantly, while expenditure on cinema and live music fell. Sport remained relatively stable.

In 2010, cinema was the most popular category, with young people spending around £45 per month on it. Live music followed at about £35, while digital entertainment accounted for just £20. Sport stood at roughly £30.

By 2020, the picture had changed considerably. Digital entertainment had more than doubled to approximately £50, making it the largest category. In contrast, spending on cinema dropped to £30 and live music declined to £25. Sport saw only a slight increase, reaching £32.`,
    feedback: "Clear overview and well-selected data with accurate comparisons. A Band 8 answer would group information more strategically and use a wider range of comparative structures.",
    criteria: { taskResponse: "Key features covered with an effective overview.", coherence: "Logical paragraphs; cohesive devices used appropriately.", lexical: "Good range ('expenditure', 'accounted for'), minor repetition of 'spending'.", grammar: "Mix of simple and complex sentences, past perfect used accurately." },
    phrases: [
      { text: "accounted for", type: "vocabulary", meaning: "Made up a particular amount or share.", example: "Rent accounted for half of their budget." },
      { text: "the picture had changed considerably", type: "linking", meaning: "Signals a contrast between two time periods.", example: "By 2020, the picture had changed considerably." },
      { text: "had more than doubled", type: "grammar", meaning: "Past perfect + comparison of quantity.", example: "Sales had more than doubled by June." },
    ],
  },
  {
    id: "t1-proc-8", group: "t1-proc", category: "task1", questionType: "Process diagram", topic: "Environment", band: 8, question: T1_PROC,
    answer: `The diagram illustrates the process by which rainwater is collected, purified and supplied to households as drinking water.

Overall, the process consists of six main stages, beginning with the collection of rainwater from rooftops and ending with its distribution to homes through a network of pipes.

Initially, rain falls onto the roofs of buildings and is channelled through gutters and downpipes into an underground storage tank. From there, the water is pumped to a filtration unit, where leaves, dust and other large particles are removed.

Once filtered, the water passes into a treatment chamber, where chemicals such as chlorine are added to kill bacteria. It is then held in a reservoir before being piped to individual households, where it can be safely used for drinking and cooking.`,
    feedback: "Fully covers the stages in sequence with a precise overview. Passive voice and sequencing language are used naturally and accurately.",
    criteria: { taskResponse: "All stages described accurately with a clear overview.", coherence: "Excellent sequencing; seamless progression.", lexical: "Precise topic vocabulary ('channelled', 'filtration unit').", grammar: "Wide range of passive structures with full control." },
    phrases: [
      { text: "is channelled through", type: "grammar", meaning: "Passive voice describing a process step.", example: "The water is channelled through pipes." },
      { text: "Once filtered", type: "linking", meaning: "Reduced clause showing sequence.", example: "Once dried, the beans are roasted." },
      { text: "filtration unit", type: "topic", meaning: "Equipment that removes particles from liquid.", example: "The filtration unit removes sand." },
    ],
  },
  {
    id: "t2-work-6", group: "t2-work", category: "task2", questionType: "Causes & effects", topic: "Work", band: 6, question: T2_WORK_Q,
    answer: `Nowadays many people work more hours than in the past. There are some reasons for this and it has effects on people and society.

The first reason is money. Life is very expensive now, so people need to work more to pay for houses and food. Also, companies want more profit, so they ask workers to stay late. Technology is another reason because people can check emails at home.

This situation has bad effects. People feel tired and stressed, and they don't have time for their family. Some people become ill. For society, families are not strong and children don't see their parents a lot.

In conclusion, people work longer because of money, companies and technology, and this has negative effects on health and families.`,
    feedback: "Addresses both parts of the question with relevant ideas, but development is limited and vocabulary is basic. More precise examples and complex sentences would raise the band.",
    criteria: { taskResponse: "Both parts addressed; ideas underdeveloped.", coherence: "Clear structure; repetitive linking.", lexical: "Limited, simple range ('bad effects', 'a lot').", grammar: "Mostly simple sentences with few errors." },
    phrases: [
      { text: "Another reason", type: "linking", meaning: "Introduces an additional cause.", example: "Another reason is the cost of living." },
      { text: "stressed", type: "vocabulary", meaning: "Feeling worried and under pressure.", example: "Students get stressed before exams." },
    ],
  },
  {
    id: "t2-work-8", group: "t2-work", category: "task2", questionType: "Causes & effects", topic: "Work", band: 8, question: T2_WORK_Q,
    answer: `In numerous countries, the working week appears to be growing longer. This essay will examine the principal causes of this trend before considering its consequences for both individuals and wider society.

The most significant driver is arguably economic pressure. As housing and living costs outpace wage growth, many employees feel compelled to take on overtime or second jobs simply to maintain their standard of living. Furthermore, the rise of digital communication has blurred the boundary between professional and private life; smartphones mean that employees are effectively on call long after they have left the office.

The repercussions are considerable. At an individual level, prolonged working hours are closely linked to burnout, sleep deprivation and stress-related illness. Socially, the consequences are equally troubling: parents who spend less time at home may struggle to support their children's development, and communities lose the volunteers and active citizens they depend on. Paradoxically, productivity may also suffer, as exhausted workers make more mistakes.

In conclusion, longer working hours stem largely from financial necessity and constant connectivity, and they carry serious costs for personal wellbeing and social cohesion. Governments and employers should therefore consider measures such as a "right to disconnect" to restore a healthier balance.`,
    feedback: "Fully developed response with well-supported ideas and a clear position. Sophisticated lexis and a natural range of complex structures.",
    criteria: { taskResponse: "Both parts fully addressed with extended, relevant ideas.", coherence: "Skilful paragraphing and cohesion.", lexical: "Wide, precise range ('repercussions', 'burnout', 'social cohesion').", grammar: "Wide range of structures; error-free." },
    phrases: [
      { text: "outpace", type: "vocabulary", meaning: "Grow faster than something else.", example: "Demand has outpaced supply." },
      { text: "blurred the boundary between", type: "topic", meaning: "Made two things harder to separate.", example: "Remote work has blurred the boundary between home and office." },
      { text: "Paradoxically", type: "linking", meaning: "Introduces a surprising, contradictory point.", example: "Paradoxically, more choice can make people less happy." },
      { text: "stem largely from", type: "grammar", meaning: "Originate mainly from a cause.", example: "The problems stem largely from poor planning." },
    ],
  },
  {
    id: "t2-gov-7", group: "t2-gov", category: "task2", questionType: "Opinion", topic: "Government", band: 7, question: T2_GOV_Q,
    answer: `It is often argued that public money should be directed towards essential services such as healthcare and education rather than the arts. While I accept that basic services must be the priority, I believe that a modest investment in the arts is also justified.

On the one hand, there are clear reasons to prioritise public services. Hospitals, schools and transport affect every citizen's daily life, and in many countries these services are underfunded. When people are waiting months for medical treatment, spending large sums on art galleries can seem difficult to defend.

On the other hand, the arts bring benefits that are less visible but still important. Music, theatre and painting help to preserve a nation's cultural identity and can attract tourists, which in turn supports the economy. Moreover, access to the arts improves mental wellbeing and gives young people creative opportunities that they might not otherwise have.

In conclusion, although public services should receive the majority of government funding, I disagree that the arts should be excluded entirely, as they contribute to both the economy and quality of life.`,
    feedback: "Clear position maintained throughout with relevant, developed arguments. Vocabulary and grammar are good; some ideas could be extended with more specific examples.",
    criteria: { taskResponse: "Clear position, relevant and extended ideas.", coherence: "Well organised with appropriate linking.", lexical: "Good range with some less common items.", grammar: "Variety of complex structures with good control." },
    phrases: [
      { text: "difficult to defend", type: "vocabulary", meaning: "Hard to justify with good reasons.", example: "Such high prices are difficult to defend." },
      { text: "which in turn", type: "linking", meaning: "Shows a chain of consequences.", example: "Tourism creates jobs, which in turn boosts spending." },
      { text: "cultural identity", type: "topic", meaning: "The traditions and values that define a group.", example: "Language is central to cultural identity." },
    ],
  },
  {
    id: "s1-hometown-6", group: "s1-hometown", category: "speaking1", questionType: "Hometown", topic: "Hometown", band: 6,
    question: "Where is your hometown, and what do you like about it?",
    answer: `My hometown is Samarkand. It is in Uzbekistan. I like it because it is very old and beautiful. There are many historical buildings, for example the Registan. Also the food is very good, I like plov very much.`,
    feedback: "Answers the question with a relevant example, but sentences are short and simple. Extend ideas and use more linking to sound more fluent.",
    phrases: [
      { text: "historical buildings", type: "topic", meaning: "Old buildings with historical importance.", example: "The city is full of historical buildings." },
    ],
  },
  {
    id: "s1-hometown-8", group: "s1-hometown", category: "speaking1", questionType: "Hometown", topic: "Hometown", band: 8,
    question: "Where is your hometown, and what do you like about it?",
    answer: `I'm from Samarkand, which is one of the oldest cities in Central Asia. What I love most about it is the atmosphere – you can be walking through a modern neighbourhood and then suddenly find yourself in front of a fifteenth-century madrasa. The Registan, in particular, is breathtaking at night when it's lit up. And of course, the food scene is fantastic; Samarkand bread is famous all over the country.`,
    feedback: "Fluent, extended answer with natural idiomatic language and a vivid example. Cleft sentence ('What I love most…') adds grammatical range.",
    phrases: [
      { text: "What I love most about it is", type: "grammar", meaning: "Cleft sentence for emphasis.", example: "What I enjoy most is the quiet." },
      { text: "breathtaking", type: "vocabulary", meaning: "Extremely beautiful or impressive.", example: "The view from the top was breathtaking." },
      { text: "find yourself", type: "vocabulary", meaning: "Arrive somewhere unexpectedly.", example: "You'll find yourself in the old town." },
    ],
  },
  {
    id: "s1-free-7", group: "s1-free", category: "speaking1", questionType: "Free time", topic: "Hobbies", band: 7,
    question: "What do you usually do in your free time?",
    answer: `It depends on how busy I am, but usually I try to get outside as much as possible. I'm really into football, so I play with my friends a couple of times a week. When I want to unwind at home, I tend to watch documentaries – I find them both relaxing and educational.`,
    feedback: "Natural and extended, with good collocations and informal expressions. Range is good for Band 7.",
    phrases: [
      { text: "I'm really into", type: "vocabulary", meaning: "I like something very much (informal).", example: "I'm really into photography." },
      { text: "unwind", type: "vocabulary", meaning: "Relax after work or stress.", example: "I read to unwind before bed." },
      { text: "I tend to", type: "grammar", meaning: "Describes habits naturally.", example: "I tend to wake up early." },
    ],
  },
  {
    id: "s2-place-7", group: "s2-place", category: "speaking2", questionType: "Place", topic: "Travel", band: 7, question: S2_PLACE_Q,
    answer: `I'd like to talk about Chimgan, a mountain area about two hours from Tashkent. I went there last summer with my cousins because we wanted to escape the heat of the city.

We spent three days there. On the first day we took the cable car up to the top, and the view was amazing – you could see the whole valley and the Charvak reservoir. We also went hiking, had a barbecue by the river, and in the evenings we just sat outside and looked at the stars, which you can't really see in the city.

The reason I'd like to go back is that it was the most relaxing trip I've ever had. There was no traffic, no noise, and the air was so fresh. Next time, I'd love to go in winter, because I've heard it's a great place for skiing.`,
    feedback: "Covers all cue-card points with good detail and a clear structure. Some less common vocabulary; more idiomatic language would push it to Band 8.",
    phrases: [
      { text: "escape the heat", type: "topic", meaning: "Go somewhere cooler.", example: "We went north to escape the heat." },
      { text: "the most relaxing trip I've ever had", type: "grammar", meaning: "Superlative + present perfect.", example: "It's the best film I've ever seen." },
      { text: "Next time", type: "linking", meaning: "Refers to a future occasion.", example: "Next time, I'll book earlier." },
    ],
  },
  {
    id: "s2-person-8", group: "s2-person", category: "speaking2", questionType: "Person", topic: "People", band: 8, question: S2_PERSON_Q,
    answer: `The person who has had the biggest influence on me is my high-school English teacher, Mrs Karimova. I was in her class for three years, and to be honest, before I met her I had absolutely no interest in languages.

What made her different was the way she taught. Rather than just following the textbook, she brought in songs, short films and newspaper articles, and she encouraged us to debate real issues in English. She also had this incredible patience – she never made anyone feel embarrassed for making a mistake.

The impact she had on me was enormous. She's essentially the reason I'm preparing for IELTS now and hoping to study abroad. More than that, she taught me that confidence comes from practice, not perfection, and that's a lesson I try to apply to everything I do.`,
    feedback: "Highly fluent and coherent with precise, natural vocabulary. Ideas are extended with personal reflection, which is typical of Band 8+.",
    phrases: [
      { text: "had the biggest influence on", type: "vocabulary", meaning: "Affected someone the most.", example: "My father had the biggest influence on me." },
      { text: "Rather than", type: "linking", meaning: "Instead of.", example: "Rather than drive, we walked." },
      { text: "What made her different was", type: "grammar", meaning: "Cleft sentence for emphasis.", example: "What made it special was the music." },
    ],
  },
  {
    id: "s3-tech-8", group: "s3-tech", category: "speaking3", questionType: "Opinion", topic: "Technology", band: 8,
    question: "Do you think technology has made people's lives more stressful?",
    answer: `In some ways, yes, I'd say it has. The fact that we're constantly reachable means it's much harder to switch off – people feel obliged to reply to messages instantly, even late at night. That said, I think it's a bit simplistic to blame technology itself. It's really about how we use it. The same smartphone that causes stress can also be used for meditation apps or to keep in touch with family who live far away. So, I'd argue the real issue is a lack of digital boundaries rather than technology as such.`,
    feedback: "Balanced, nuanced answer with sophisticated hedging and contrast. Very natural range of expression.",
    phrases: [
      { text: "switch off", type: "vocabulary", meaning: "Stop thinking about work or stress.", example: "I find it hard to switch off on holiday." },
      { text: "That said", type: "linking", meaning: "Introduces a contrasting point.", example: "It's expensive. That said, it's worth it." },
      { text: "as such", type: "grammar", meaning: "In the exact sense of the word.", example: "It's not a problem as such." },
    ],
  },
  {
    id: "s3-edu-7", group: "s3-edu", category: "speaking3", questionType: "Comparison", topic: "Education", band: 7,
    question: "How is education today different from education in the past?",
    answer: `I think the biggest difference is technology. When my parents were at school, they mostly learnt from textbooks and the teacher was the main source of information. Nowadays students can find almost anything online, so teachers act more like guides. Another change is that education is more interactive now – there's more group work and discussion, whereas in the past students were expected to sit quietly and memorise facts.`,
    feedback: "Clear comparison with good linking ('whereas') and relevant examples. Could include more advanced vocabulary for Band 8.",
    phrases: [
      { text: "the main source of information", type: "topic", meaning: "Where most knowledge comes from.", example: "TV was the main source of information." },
      { text: "whereas", type: "linking", meaning: "Shows contrast between two facts.", example: "I like tea, whereas she prefers coffee." },
      { text: "were expected to", type: "grammar", meaning: "Passive for past obligations.", example: "We were expected to wear uniforms." },
    ],
  },
];
