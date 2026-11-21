import { extraAnswers } from "./modelAnswerExtra";
export type MACategory = "task1" | "task2" | "speaking1" | "speaking2" | "speaking3";
export type PhraseType = "vocabulary" | "linking" | "grammar" | "topic";

export interface Phrase { text: string; type: PhraseType; meaning: string; example: string }
export interface LibraryAnswer {
  id: string;
  group: string; // same question at different bands share a group
  category: MACategory;
  questionType: string;
  topic: string;
  band: 6 | 7 | 8 | 9;
  question: string;
  answer: string;
  feedback: string;
  criteria?: { taskResponse: string; coherence: string; lexical: string; grammar: string };
  phrases: Phrase[];
}

export const categoryLabels: Record<MACategory, string> = {
  task1: "Writing Task 1",
  task2: "Writing Task 2",
  speaking1: "Speaking Part 1",
  speaking2: "Speaking Part 2",
  speaking3: "Speaking Part 3",
};

const T1_Q = "The line graph below shows the percentage of households with internet access in three countries (the UK, Brazil and India) between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";
const T2_EDU_Q = "Some people believe that university education should be free for everyone. Others think students should pay for their own studies. Discuss both views and give your own opinion.";
const T2_ENV_Q = "Many cities are facing serious traffic congestion. What are the causes of this problem, and what measures could be taken to solve it?";
const T2_TECH_Q = "Some people think that children should not be allowed to use smartphones until they are teenagers. To what extent do you agree or disagree?";
const S2_Q = "Describe a book that you enjoyed reading. You should say: what the book was, when you read it, what it was about, and explain why you enjoyed it.";

export const libraryAnswers: LibraryAnswer[] = [
  // ---------- Writing Task 1 ----------
  {
    id: "t1-line-6", group: "t1-line", category: "task1", questionType: "Line graph", topic: "Technology", band: 6,
    question: T1_Q,
    answer: `The line graph shows the percentage of homes which had internet access in the UK, Brazil and India from 2000 to 2020.

Overall, the internet access increased in all three countries. The UK had the highest percentage during the whole period.

In 2000, about 25% of households in the UK had internet. This number went up quickly and reached around 80% in 2010. After that it continued to rise and was 96% in 2020.

Brazil started at only 5% in 2000. It grew slowly until 2005 but then it increased a lot and reached 70% in 2020. India had the lowest figures. In 2000 almost no homes had internet, and by 2015 it was only 20%. However, it rose sharply to 45% in the last five years.`,
    feedback: "A clear and accurate overview with relevant data, but comparisons between countries are limited and vocabulary for describing trends is repetitive ('went up', 'increased').",
    criteria: {
      taskResponse: "Covers all three countries and includes an overview, but key comparisons (e.g. the gap narrowing) are not highlighted.",
      coherence: "Logical paragraphing; linking is mechanical ('After that', 'However').",
      lexical: "Adequate range for the task; some repetition of trend verbs.",
      grammar: "Mostly accurate simple and compound sentences; limited complex structures.",
    },
    phrases: [
      { text: "Overall", type: "linking", meaning: "Introduces a general summary of the main trends.", example: "Overall, sales rose steadily over the decade." },
      { text: "rose sharply", type: "vocabulary", meaning: "Increased quickly and by a large amount.", example: "Prices rose sharply after the announcement." },
    ],
  },
  {
    id: "t1-line-8", group: "t1-line", category: "task1", questionType: "Line graph", topic: "Technology", band: 8,
    question: T1_Q,
    answer: `The line graph illustrates the proportion of households with internet access in the UK, Brazil and India over a twenty-year period from 2000.

Overall, all three countries saw a significant rise in connectivity, although the UK remained the leader throughout. Notably, the gap between the countries narrowed considerably, with India experiencing the most dramatic growth towards the end of the period.

In 2000, a quarter of British households were online, compared with just 5% in Brazil and a negligible figure in India. The UK figure then climbed rapidly to approximately 80% by 2010, before levelling off at close to full coverage (96%) in 2020.

Brazil, by contrast, saw only modest growth in the first five years, after which access accelerated steadily, reaching 70% by the end of the period. India lagged behind for most of the two decades, at only one in five households in 2015; however, the figure more than doubled over the final five years to stand at 45%, which suggests that it is rapidly catching up.`,
    feedback: "A well-selected overview, precise data reporting and meaningful comparisons. Language is flexible and accurate, with only minor room for more sophisticated grouping of data.",
    criteria: {
      taskResponse: "Clear overview identifying the leader and the narrowing gap; key features are well selected and supported.",
      coherence: "Information is grouped logically; cohesive devices ('by contrast', 'however') are used naturally.",
      lexical: "Wide range of trend vocabulary ('levelling off', 'lagged behind', 'catching up') used precisely.",
      grammar: "Varied complex structures, including participle and relative clauses, with very few errors.",
    },
    phrases: [
      { text: "Overall", type: "linking", meaning: "Introduces a general summary of the main trends.", example: "Overall, sales rose steadily over the decade." },
      { text: "the gap between the countries narrowed considerably", type: "topic", meaning: "The difference between the countries became much smaller.", example: "The gap between male and female earnings narrowed considerably." },
      { text: "levelling off", type: "vocabulary", meaning: "Stopping rising and staying at a similar level.", example: "Unemployment rose before levelling off at 6%." },
      { text: "by contrast", type: "linking", meaning: "Shows a difference from what was just described.", example: "Rural areas, by contrast, saw little change." },
      { text: "lagged behind", type: "vocabulary", meaning: "Remained at a lower level than others.", example: "Smaller firms lagged behind in adopting new technology." },
      { text: "which suggests that it is rapidly catching up", type: "grammar", meaning: "A relative clause adding an interpretation of the data.", example: "Sales tripled, which suggests that the campaign worked." },
    ],
  },
  {
    id: "t1-process-8", group: "t1-process", category: "task1", questionType: "Process diagram", topic: "Environment", band: 8,
    question: "The diagram below shows how glass bottles are recycled. Summarise the information by selecting and reporting the main features.",
    answer: `The diagram illustrates the process by which used glass bottles are recycled and turned into new products.

Overall, the process consists of seven main stages, beginning with collection and ending with the distribution of new bottles to shops. It is a cyclical process, as the new bottles can eventually be recycled again.

First, used bottles are deposited in bottle banks and then transported by truck to a recycling plant. There, they are cleaned thoroughly with high-pressure water before being sorted according to their colour, namely clear, green and brown.

Next, the sorted glass is crushed into small pieces and melted in a furnace at a temperature of approximately 1,500°C. The molten glass is then poured into moulds to form new bottles. Once these have cooled, they are filled, sealed and delivered to supermarkets, where they are sold to consumers and the cycle begins once again.`,
    feedback: "The process is described fully and in a logical sequence, with an effective overview. Passive voice and sequencing language are used confidently.",
    criteria: {
      taskResponse: "All stages are covered accurately, with a clear overview of the number of stages and cyclical nature.",
      coherence: "Sequencing devices guide the reader smoothly through each stage.",
      lexical: "Precise process vocabulary ('deposited', 'molten', 'moulds').",
      grammar: "Accurate and varied passive forms and time clauses.",
    },
    phrases: [
      { text: "It is a cyclical process", type: "topic", meaning: "A process that repeats continuously in a cycle.", example: "The water cycle is a cyclical process." },
      { text: "are deposited", type: "grammar", meaning: "Passive voice – the action matters more than who does it.", example: "Coins are deposited into the machine." },
      { text: "before being sorted", type: "grammar", meaning: "Passive gerund after a preposition to show sequence.", example: "Letters are checked before being sent." },
      { text: "namely", type: "linking", meaning: "Used to give specific details of something just mentioned.", example: "Two cities, namely Paris and Rome, were chosen." },
      { text: "Once these have cooled", type: "grammar", meaning: "Time clause showing one step finishes before the next.", example: "Once the paint has dried, add a second coat." },
    ],
  },

  // ---------- Writing Task 2 ----------
  {
    id: "t2-edu-6", group: "t2-edu", category: "task2", questionType: "Discussion + opinion", topic: "Education", band: 6,
    question: T2_EDU_Q,
    answer: `Nowadays, the cost of university is a big topic in many countries. Some people think that it should be free for all students, but other people believe students should pay. In this essay I will discuss both views and give my opinion.

On the one hand, free university education has many advantages. Firstly, it gives a chance to poor students to study. If university is expensive, many talented young people can not go there. Secondly, the country will have more educated people, and this is good for the economy.

On the other hand, some people say that students should pay for their studies. This is because university costs a lot of money for the government. If the government pays, it must take more tax from people. Also, students who pay may study harder because they spend their own money.

In my opinion, university should be free, because education is very important for everyone. However, the government should control the costs. In conclusion, both views have good points, but I believe free education is better for society.`,
    feedback: "Both views are addressed and an opinion is given, but ideas are not fully developed with examples, and the position is not explained in depth. Language is generally clear with some repetition.",
    criteria: {
      taskResponse: "Addresses all parts of the task; supporting ideas are relevant but under-developed.",
      coherence: "Clear overall progression; linking is accurate but formulaic.",
      lexical: "Sufficient vocabulary with repetition ('people', 'pay').",
      grammar: "Mix of simple and complex sentences; minor errors ('can not').",
    },
    phrases: [
      { text: "On the one hand", type: "linking", meaning: "Introduces the first of two contrasting views.", example: "On the one hand, cars are convenient." },
      { text: "On the other hand", type: "linking", meaning: "Introduces the second, contrasting view.", example: "On the other hand, they pollute the air." },
    ],
  },
  {
    id: "t2-edu-7", group: "t2-edu", category: "task2", questionType: "Discussion + opinion", topic: "Education", band: 7,
    question: T2_EDU_Q,
    answer: `The question of who should pay for higher education is widely debated. While some argue that university should be free for all, others believe that students themselves should cover the cost. This essay will examine both perspectives before explaining why I support a mainly free system.

Those in favour of tuition fees point out that higher education is extremely expensive to provide. If the state funds it entirely, this burden falls on all taxpayers, including those who never attend university. Furthermore, it is often claimed that students who invest their own money are more motivated and less likely to drop out.

However, there are strong arguments for free university education. The most important is equality of opportunity: when fees are high, bright students from low-income families may be discouraged from applying, regardless of their ability. In addition, a well-educated workforce benefits the whole of society, for example by attracting high-tech industries and raising tax revenue in the long term.

In my view, the advantages of free higher education outweigh the drawbacks. Although it requires significant public investment, it ensures that talent rather than wealth determines who studies. Governments could, nevertheless, limit costs by funding only courses that meet national needs.`,
    feedback: "A clear position throughout, with relevant, extended ideas. Some points could be supported with more specific examples to reach a higher band.",
    criteria: {
      taskResponse: "Both views discussed with a clear, consistent opinion; ideas extended but occasionally general.",
      coherence: "Logically organised with a range of cohesive devices.",
      lexical: "Good range including less common items ('burden', 'drop out', 'outweigh').",
      grammar: "Frequent error-free complex sentences.",
    },
    phrases: [
      { text: "Those in favour of", type: "linking", meaning: "Introduces the people who support an idea.", example: "Those in favour of the ban say it protects children." },
      { text: "this burden falls on all taxpayers", type: "topic", meaning: "All taxpayers have to carry the cost.", example: "The burden of care often falls on families." },
      { text: "equality of opportunity", type: "topic", meaning: "Everyone has the same chances regardless of background.", example: "Free schooling promotes equality of opportunity." },
      { text: "outweigh the drawbacks", type: "vocabulary", meaning: "Are more important than the disadvantages.", example: "The benefits of exercise outweigh the drawbacks." },
      { text: "Although it requires significant public investment", type: "grammar", meaning: "Concessive clause acknowledging a counter-point.", example: "Although it was raining, the match continued." },
    ],
  },
  {
    id: "t2-edu-9", group: "t2-edu", category: "task2", questionType: "Discussion + opinion", topic: "Education", band: 9,
    question: T2_EDU_Q,
    answer: `Whether higher education should be funded by the state or by students themselves is a question that goes to the heart of what society expects universities to achieve. Although charging fees has a certain economic logic, I would contend that tuition-free university, carefully targeted, serves the public interest far better.

Advocates of tuition fees frame a degree primarily as a private investment. Graduates typically earn considerably more over their lifetimes, so, the argument runs, it is only fair that they, rather than a cleaner or a factory worker who never attended university, should bear the cost. There is also a pragmatic dimension: universities funded by fees are less vulnerable to budget cuts and may be more responsive to the demands of the students they serve.

Compelling as this reasoning is, it underestimates the deterrent effect of debt. Evidence from several countries suggests that capable students from disadvantaged backgrounds are disproportionately put off by the prospect of large loans, which means that fees risk entrenching existing inequalities rather than rewarding merit. Moreover, the benefits of an educated population extend well beyond individual salaries: societies with high graduate numbers tend to enjoy greater innovation, better public health and more informed civic participation, all of which justify collective funding.

On balance, therefore, I believe the state should cover tuition, while ensuring sustainability by linking places to national priorities and maintaining rigorous entry standards. Such a system would allow ability, not affluence, to determine who gains access to higher learning.`,
    feedback: "A fully developed, nuanced response with a sophisticated position that is evident throughout. Ideas are precisely extended and language is natural and accurate.",
    criteria: {
      taskResponse: "Fully addresses all parts with a well-developed position and convincingly extended ideas.",
      coherence: "Seamless cohesion; paragraphing and referencing are skilfully managed.",
      lexical: "Wide, precise and natural vocabulary with sophisticated collocations.",
      grammar: "Wide range of structures used with full flexibility and accuracy.",
    },
    phrases: [
      { text: "goes to the heart of", type: "vocabulary", meaning: "Relates to the most important part of an issue.", example: "This debate goes to the heart of democracy." },
      { text: "I would contend that", type: "linking", meaning: "A formal way to state your argument.", example: "I would contend that the policy has failed." },
      { text: "the argument runs", type: "linking", meaning: "Reports how an opposing argument is made.", example: "Cars bring freedom, or so the argument runs." },
      { text: "Compelling as this reasoning is", type: "grammar", meaning: "Inverted concessive clause ('Although this reasoning is compelling').", example: "Tempting as it is, I will not buy it." },
      { text: "the deterrent effect of debt", type: "topic", meaning: "The way debt discourages people from doing something.", example: "High fines have a deterrent effect on speeding." },
      { text: "entrenching existing inequalities", type: "topic", meaning: "Making current unfair differences more permanent.", example: "Private tutoring may entrench existing inequalities." },
      { text: "On balance", type: "linking", meaning: "After considering all the arguments.", example: "On balance, the plan seems sensible." },
      { text: "not affluence", type: "vocabulary", meaning: "Affluence = wealth.", example: "The area is known for its affluence." },
    ],
  },
  {
    id: "t2-traffic-8", group: "t2-traffic", category: "task2", questionType: "Problem + solution", topic: "Environment", band: 8,
    question: T2_ENV_Q,
    answer: `Traffic congestion has become a defining feature of modern urban life, wasting time and damaging both health and the environment. This essay will outline the principal causes of this problem and propose several practical measures to address it.

The root cause of congestion is the sheer growth in private car ownership. As incomes rise, more households can afford vehicles, and cars are often seen as a status symbol as well as a convenience. This is compounded by poor urban planning: in many cities, homes, workplaces and shops are located far apart, so residents have little choice but to drive. Inadequate public transport makes the situation worse, since unreliable buses and overcrowded trains push commuters back into their cars.

Tackling the issue requires a combination of incentives and restrictions. Firstly, governments should invest heavily in fast, affordable public transport; cities such as Singapore have shown that an efficient metro system can dramatically reduce car dependence. Secondly, congestion charges, which require drivers to pay to enter the city centre at peak times, have proved effective in London and Stockholm. Finally, in the longer term, planners should create mixed-use neighbourhoods where people can walk or cycle to work and essential services.

In conclusion, congestion stems mainly from rising car ownership, poorly designed cities and weak public transport. A coordinated approach combining better transit, road pricing and smarter planning offers the most realistic solution.`,
    feedback: "Causes and solutions are clearly linked and supported with relevant real-world examples. Language is precise with only occasional over-generalisation.",
    criteria: {
      taskResponse: "Both parts addressed fully; solutions directly respond to the causes identified.",
      coherence: "Very clear progression; each paragraph has a clear central topic.",
      lexical: "Skilful use of topic collocations ('car dependence', 'road pricing').",
      grammar: "Wide range of accurate complex structures.",
    },
    phrases: [
      { text: "The root cause", type: "topic", meaning: "The fundamental reason for a problem.", example: "Poverty is the root cause of much crime." },
      { text: "This is compounded by", type: "linking", meaning: "Something makes an existing problem worse.", example: "The delay was compounded by bad weather." },
      { text: "have little choice but to", type: "vocabulary", meaning: "Are forced to do something.", example: "We had little choice but to cancel." },
      { text: "car dependence", type: "topic", meaning: "Relying on cars for most journeys.", example: "Suburbs often encourage car dependence." },
      { text: "which require drivers to pay", type: "grammar", meaning: "Non-defining relative clause adding information.", example: "Tolls, which are paid online, fund the roads." },
      { text: "stems mainly from", type: "vocabulary", meaning: "Is mainly caused by.", example: "Her success stems mainly from hard work." },
    ],
  },
  {
    id: "t2-phones-7", group: "t2-phones", category: "task2", questionType: "Opinion (agree/disagree)", topic: "Technology", band: 7,
    question: T2_TECH_Q,
    answer: `In recent years, smartphones have become common even among young children, which has led some people to suggest that they should be banned until the teenage years. I partly agree with this view, as I believe that young children should have only limited and supervised access.

There are clear reasons to delay smartphone use. Excessive screen time has been linked to poor sleep, reduced physical activity and shorter attention spans in children. In addition, young users are often unable to recognise online dangers such as inappropriate content or contact with strangers. For example, many parents have discovered that their children have been spending hours watching unsuitable videos without their knowledge.

On the other hand, a complete ban may be unrealistic and even counterproductive. Smartphones can be valuable learning tools, giving access to educational apps, e-books and language practice. Moreover, in an emergency, a phone allows a child to contact their parents immediately, which provides an important sense of security.

In conclusion, while I agree that children should not have unrestricted use of smartphones, I do not support a total ban. Instead, parents should set clear time limits and use parental controls so that children can benefit from the technology safely.`,
    feedback: "A clear, balanced position ('partly agree') maintained throughout. Ideas are relevant and supported; further precision in examples would raise the score.",
    criteria: {
      taskResponse: "Clear position with relevant, extended main ideas.",
      coherence: "Logical organisation with appropriate linking.",
      lexical: "Good range of topic vocabulary ('screen time', 'counterproductive').",
      grammar: "Variety of complex structures; generally accurate.",
    },
    phrases: [
      { text: "I partly agree with this view", type: "linking", meaning: "Shows a balanced, partial agreement.", example: "I partly agree with this view, but there are exceptions." },
      { text: "Excessive screen time", type: "topic", meaning: "Too many hours spent looking at screens.", example: "Excessive screen time can harm eyesight." },
      { text: "counterproductive", type: "vocabulary", meaning: "Having the opposite effect to what is intended.", example: "Punishing staff can be counterproductive." },
      { text: "while I agree that", type: "grammar", meaning: "Concessive clause showing partial agreement.", example: "While I agree that it is costly, it is necessary." },
    ],
  },

  // ---------- Speaking ----------
  {
    id: "s1-home-7", group: "s1-home", category: "speaking1", questionType: "Personal question", topic: "Home & Hometown", band: 7,
    question: "Do you live in a house or an apartment? What do you like most about it?",
    answer: `I live in an apartment in a fairly new building near the city centre. What I like most about it is the location, to be honest. It's within walking distance of almost everything I need – shops, cafés and the metro – so I hardly ever have to use a car. It's also quite bright because the windows face south, which makes it feel really cosy in winter.`,
    feedback: "Fluent, extended answer with natural expressions and a clear reason. Could include a little more variety in grammar.",
    phrases: [
      { text: "within walking distance of", type: "vocabulary", meaning: "Close enough to walk to.", example: "My school is within walking distance of my home." },
      { text: "What I like most about it is", type: "grammar", meaning: "Cleft sentence used to emphasise.", example: "What I like most about my job is the people." },
      { text: "to be honest", type: "linking", meaning: "Natural spoken filler meaning 'truthfully'.", example: "To be honest, I prefer tea." },
      { text: "cosy", type: "vocabulary", meaning: "Warm, comfortable and relaxing.", example: "It's a cosy little café." },
    ],
  },
  {
    id: "s1-free-6", group: "s1-free", category: "speaking1", questionType: "Personal question", topic: "Hobbies", band: 6,
    question: "What do you like to do in your free time?",
    answer: `In my free time I like to play football with my friends. We usually play on the weekend in a park near my house. I also like watching films, especially action films, because they are exciting and help me to relax after a busy week.`,
    feedback: "Relevant and clear, with reasons given. Vocabulary is mostly common; adding idiomatic language and more detail would raise the band.",
    phrases: [
      { text: "help me to relax", type: "vocabulary", meaning: "Make me feel calm.", example: "Music helps me to relax." },
    ],
  },
  {
    id: "s1-free-8", group: "s1-free", category: "speaking1", questionType: "Personal question", topic: "Hobbies", band: 8,
    question: "What do you like to do in your free time?",
    answer: `Well, I'm a bit of a football fanatic, so whenever I get the chance I'll have a kick-about with some friends in the local park – usually on Sunday mornings. Apart from that, I'm really into films. I tend to go for thrillers because they keep me on the edge of my seat, and honestly, they're a great way to unwind after a hectic week.`,
    feedback: "Natural, idiomatic language and flexible grammar delivered with ease. A very strong Part 1 response.",
    phrases: [
      { text: "a bit of a football fanatic", type: "vocabulary", meaning: "Someone who loves football very much.", example: "My dad is a bit of a film fanatic." },
      { text: "a kick-about", type: "vocabulary", meaning: "An informal game of football.", example: "We had a kick-about after school." },
      { text: "I'm really into", type: "vocabulary", meaning: "I like something a lot.", example: "I'm really into photography." },
      { text: "keep me on the edge of my seat", type: "vocabulary", meaning: "Make me excited and eager to know what happens.", example: "The final minutes kept me on the edge of my seat." },
      { text: "unwind", type: "vocabulary", meaning: "Relax after work or stress.", example: "I read to unwind before bed." },
      { text: "whenever I get the chance I'll", type: "grammar", meaning: "'Will' used for habits, with a time clause.", example: "Whenever I get the chance, I'll visit my grandmother." },
    ],
  },
  {
    id: "s2-book-6", group: "s2-book", category: "speaking2", questionType: "Describe an object", topic: "Books & Reading", band: 6,
    question: S2_Q,
    answer: `I want to talk about a book called "The Alchemist" by Paulo Coelho. I read it two years ago when I was in high school. My friend gave it to me for my birthday.

The book is about a young boy called Santiago. He is a shepherd and he has a dream about treasure in Egypt, so he travels there. On the way he meets many people and learns many things about life.

I enjoyed it because the story is simple but it has a deep meaning. It says that we should follow our dreams. Also, the book is not very long, so I finished it in a few days. After reading it, I felt more motivated to work for my goals.`,
    feedback: "Covers every prompt with relevant detail and is easy to follow. Vocabulary and grammar are fairly basic, with limited variety.",
    phrases: [
      { text: "it has a deep meaning", type: "vocabulary", meaning: "It contains an important message.", example: "The song has a deep meaning." },
    ],
  },
  {
    id: "s2-book-8", group: "s2-book", category: "speaking2", questionType: "Describe an object", topic: "Books & Reading", band: 8,
    question: S2_Q,
    answer: `I'd like to talk about "The Alchemist" by Paulo Coelho, which I read a couple of years ago during my final year of high school. A close friend gave it to me as a birthday present, and to be honest, I didn't expect much at first because I wasn't much of a reader back then.

It tells the story of Santiago, a young shepherd who keeps having the same dream about treasure hidden near the Egyptian pyramids. He eventually decides to sell his flock and set off on a journey across the desert, and along the way he crosses paths with a range of characters who teach him valuable lessons about life and destiny.

What really struck me was how such a simple story could carry such a profound message – essentially, that if you pursue your dreams wholeheartedly, things tend to fall into place. I read it at a time when I was feeling quite unsure about my future, so it really resonated with me. In fact, it was one of the reasons I decided to start preparing for IELTS and aim to study abroad. I've recommended it to so many people since then.`,
    feedback: "A fluent, coherent long turn with precise vocabulary, a personal angle and a good range of structures. Very few hesitations or errors.",
    phrases: [
      { text: "I wasn't much of a reader", type: "vocabulary", meaning: "I didn't read very often.", example: "I'm not much of a cook." },
      { text: "set off on a journey", type: "vocabulary", meaning: "Start travelling.", example: "They set off on a journey across Asia." },
      { text: "crosses paths with", type: "vocabulary", meaning: "Meets someone by chance.", example: "I crossed paths with an old teacher." },
      { text: "What really struck me was", type: "grammar", meaning: "Cleft sentence emphasising what impressed you.", example: "What really struck me was her kindness." },
      { text: "fall into place", type: "vocabulary", meaning: "Develop in a satisfactory way.", example: "After the interview, everything fell into place." },
      { text: "it really resonated with me", type: "vocabulary", meaning: "It felt personally meaningful.", example: "His speech really resonated with me." },
      { text: "In fact", type: "linking", meaning: "Adds a stronger or surprising detail.", example: "It was cheap. In fact, it was free." },
    ],
  },
  {
    id: "s3-reading-8", group: "s3-reading", category: "speaking3", questionType: "Opinion / compare", topic: "Books & Reading", band: 8,
    question: "Do you think people read less nowadays than in the past? Why?",
    answer: `I'd say it depends on what we mean by reading. People probably read fewer printed books than previous generations did, largely because there's so much competition for our attention – streaming services, social media, video games and so on. However, if you count reading on screens, people are arguably reading more than ever: news articles, messages, online forums. The real concern, I think, is the type of reading. A lot of what we read online is short and fragmented, so we may be losing the habit of sustained, deep reading, which is important for concentration and critical thinking.`,
    feedback: "A thoughtful, well-developed answer that challenges the question and supports a nuanced view, using precise abstract language.",
    phrases: [
      { text: "it depends on what we mean by", type: "linking", meaning: "Signals you will clarify a key term before answering.", example: "It depends on what we mean by success." },
      { text: "competition for our attention", type: "topic", meaning: "Many things trying to attract our focus.", example: "Advertisers fight for our attention online." },
      { text: "arguably", type: "vocabulary", meaning: "It can be argued; used to soften a claim.", example: "She is arguably the best player." },
      { text: "short and fragmented", type: "topic", meaning: "Broken into small, disconnected pieces.", example: "Online news is often short and fragmented." },
      { text: "sustained, deep reading", type: "topic", meaning: "Reading with focus for a long time.", example: "Exams require sustained concentration." },
    ],
  },
  {
    id: "s3-env-7", group: "s3-env", category: "speaking3", questionType: "Cause / solution", topic: "Environment", band: 7,
    question: "What can individuals do to protect the environment?",
    answer: `I think there are quite a few things ordinary people can do. The most obvious one is cutting down on waste – for example, using reusable bags and bottles instead of plastic ones. People can also use public transport or cycle more often rather than driving everywhere, which reduces air pollution. On top of that, I believe consumers have a lot of power: if they choose products from companies that are environmentally responsible, other businesses will be forced to change too.`,
    feedback: "Relevant ideas, extended with examples and a final insightful point. Language is flexible with good collocations.",
    phrases: [
      { text: "cutting down on", type: "vocabulary", meaning: "Reducing the amount of something.", example: "I'm cutting down on sugar." },
      { text: "On top of that", type: "linking", meaning: "In addition (informal).", example: "It was cold, and on top of that, it rained." },
      { text: "environmentally responsible", type: "topic", meaning: "Acting in a way that protects nature.", example: "The firm aims to be environmentally responsible." },
      { text: "if they choose products", type: "grammar", meaning: "First conditional for a realistic result.", example: "If we leave now, we will arrive on time." },
    ],
  },
  ...extraAnswers,
];
