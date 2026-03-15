export interface ModelAnswer {
  id: string;
  category: "speaking" | "writing" | "reading_tips" | "listening_tips";
  title: string;
  band?: string;
  content: string;
  tags: string[];
}

export const modelAnswers: ModelAnswer[] = [
  // Writing samples
  {
    id: "w1", category: "writing", title: "Task 2: Technology and Education", band: "9",
    content: `In recent years, the integration of technology in education has become a subject of considerable debate. While some argue that traditional teaching methods remain superior, others contend that technology has revolutionized the learning experience. This essay will examine both perspectives before presenting my own view.

On the one hand, proponents of traditional education emphasize the irreplaceable value of face-to-face interaction between teachers and students. The ability to ask questions spontaneously, engage in class discussions, and receive immediate non-verbal feedback creates a dynamic learning environment that technology cannot fully replicate. Furthermore, traditional methods have been refined over centuries and have proven track records of producing well-educated individuals.

On the other hand, technology has undeniably democratized access to education. Online platforms enable students from remote areas to access world-class educational resources. Adaptive learning software can customize content to individual learning speeds and styles, something that would be virtually impossible in a classroom of thirty students. Moreover, digital tools such as simulations and virtual reality can make abstract concepts tangible and engaging.

In my opinion, the most effective approach lies in combining traditional and technological methods. Teachers should leverage technology to enhance their instruction while maintaining the personal connection that is fundamental to effective education. For instance, a teacher might use interactive software during lessons while still facilitating group discussions and providing personalized mentorship.

In conclusion, rather than viewing technology and traditional teaching as opposing forces, we should embrace them as complementary tools that together can create a more comprehensive and accessible educational experience.`,
    tags: ["Education", "Technology", "Discussion Essay"]
  },
  {
    id: "w2", category: "writing", title: "Task 2: Environmental Protection vs Economic Growth", band: "8.5",
    content: `The tension between environmental protection and economic development is one of the most pressing dilemmas of our time. While economic growth is essential for improving living standards, unchecked development often comes at the expense of our natural environment. This essay argues that sustainable development offers a viable path forward.

Economic growth has historically been accompanied by environmental degradation. Industrial expansion leads to increased carbon emissions, deforestation for agriculture destroys vital ecosystems, and urbanization replaces natural habitats with concrete structures. The consequences of such activities — climate change, biodiversity loss, and air pollution — threaten the very foundation upon which human prosperity depends.

However, modern technology and innovative thinking have demonstrated that economic progress need not be environmentally destructive. Renewable energy industries, for example, create jobs while reducing carbon emissions. Green building practices reduce energy consumption without sacrificing comfort or functionality. Countries like Denmark and Costa Rica have shown that strong economies can coexist with robust environmental policies.

The key lies in government policies that incentivize sustainable practices. Carbon pricing, tax benefits for green businesses, and regulations that mandate environmental standards can guide economic activity towards sustainability. International cooperation through agreements like the Paris Climate Accord is also essential, as environmental challenges transcend national borders.

In conclusion, the perceived conflict between economic growth and environmental protection is increasingly outdated. With the right policies, technologies, and mindset, we can achieve prosperity while preserving our planet for future generations.`,
    tags: ["Environment", "Economy", "Opinion Essay"]
  },
  {
    id: "w3", category: "writing", title: "Task 1: Line Graph - Internet Usage", band: "9",
    content: `The line graph illustrates the percentage of the population using the internet in four different countries — the USA, the UK, Japan, and Brazil — between 2000 and 2020.

Overall, internet usage increased significantly in all four countries over the 20-year period, with the USA and UK consistently maintaining the highest rates. Brazil, despite starting with the lowest usage, showed the most dramatic growth.

In 2000, approximately 45% of Americans used the internet, making it the country with the highest usage rate. The UK followed closely at around 30%, while Japan and Brazil had considerably lower rates at roughly 20% and 5% respectively.

Over the following decade, all countries experienced substantial growth. By 2010, the USA had reached approximately 75%, and the UK had caught up significantly at around 70%. Japan's rate had nearly tripled to about 60%, and Brazil had shown remarkable growth, reaching approximately 35%.

By 2020, the gap between the countries had narrowed considerably. The USA and UK both exceeded 90%, Japan reached approximately 85%, and Brazil had surged to around 70%, representing a fourteen-fold increase from its 2000 figure. This convergence suggests that internet access is becoming increasingly universal across different economies.`,
    tags: ["Task 1", "Line Graph", "Technology"]
  },

  // Speaking samples
  {
    id: "sp1", category: "speaking", title: "Part 2: Describe a Book That Influenced You", band: "9",
    content: `I'd like to talk about "Sapiens: A Brief History of Humankind" by Yuval Noah Harari, which I consider one of the most thought-provoking books I've ever read.

I first came across this book about three years ago when a colleague recommended it during a discussion about human evolution. I was immediately drawn to its ambitious scope — attempting to cover the entire history of our species in a single volume.

What makes this book so remarkable is Harari's ability to weave together insights from biology, anthropology, economics, and philosophy into a coherent and compelling narrative. He challenges many assumptions we hold about human progress, arguing that developments like the Agricultural Revolution, which we typically view as advancement, actually had many negative consequences for individual humans.

This book influenced me profoundly in several ways. Firstly, it completely changed my perspective on human history. I began to see current social structures, economic systems, and even religions as relatively recent inventions rather than inevitable truths. Secondly, it made me more critical about the concept of "progress" — questioning whether technological advancement necessarily leads to greater happiness. Finally, it inspired me to read more widely across disciplines, recognizing that the most valuable insights often come from connecting ideas across different fields.

I would wholeheartedly recommend this book to anyone who wants to understand where we came from and, perhaps more importantly, where we might be heading as a species.`,
    tags: ["Part 2", "Books", "Culture"]
  },
  {
    id: "sp2", category: "speaking", title: "Part 3: Future of Cities", band: "9",
    content: `Q: How do you think cities will change in the next 50 years?

I believe cities will undergo a radical transformation over the next half century, driven primarily by technological innovation and environmental necessity.

Firstly, the concept of smart cities will become mainstream. We'll see integrated systems where everything from traffic management to waste collection is optimized through artificial intelligence and the Internet of Things. Self-driving vehicles will likely eliminate the need for private car ownership in urban areas, freeing up vast amounts of space currently dedicated to parking.

Secondly, sustainability will become a non-negotiable priority. Buildings will be designed to generate their own energy through solar panels and wind turbines. Vertical farming may become commonplace, reducing the distance food travels and reclaiming agricultural land for rewilding. Green corridors and urban forests will be integrated into city planning to combat the heat island effect and improve air quality.

However, there are also concerns. The digital divide could create two-tier cities where those without access to technology are marginalized. Additionally, the increasing automation of services might lead to significant unemployment unless education systems adapt accordingly.

Overall, I'm cautiously optimistic. While the challenges are substantial, human ingenuity has consistently found solutions to seemingly insurmountable problems. The key will be ensuring that these technological advances benefit all citizens rather than just a privileged few.`,
    tags: ["Part 3", "Technology", "Urban"]
  },

  // Tips
  {
    id: "rt1", category: "reading_tips", title: "Skimming and Scanning Techniques",
    content: `**Skimming** is reading quickly to get the general idea. Read the first and last sentences of each paragraph. Look at headings, subheadings, and any bold/italic text. This should take 2-3 minutes per passage.

**Scanning** is searching for specific information. Don't read every word — move your eyes quickly across the text looking for keywords from the question. When you find the area, read carefully.

**Key strategies:**
1. Always read the questions first before the passage
2. Underline keywords in questions
3. Match keywords to specific paragraphs
4. Don't spend more than 20 minutes per passage
5. Answer easy questions first, skip difficult ones and return later
6. Watch out for paraphrasing — the answer rarely uses the exact words from the question
7. For True/False/Not Given: 'Not Given' means the information simply isn't there — don't overthink it
8. For matching headings: read the first and last sentence of each paragraph for the main idea`,
    tags: ["Reading", "Strategy", "Tips"]
  },
  {
    id: "lt1", category: "listening_tips", title: "Listening Test Essential Strategies",
    content: `**Before the audio plays:**
- Read the questions carefully during the preparation time
- Predict what type of answer is needed (number, name, date, etc.)
- Note any word limits for each answer

**During the audio:**
1. Listen for synonyms and paraphrasing — the recording rarely uses the exact words from the question
2. Be ready to hear the answer and move on quickly
3. Don't get stuck on one question — move forward
4. Write answers as you hear them; don't wait

**Common traps:**
- Speakers may change their mind — listen for corrections ("Actually...", "I mean...", "No, wait...")
- Distractors: multiple options mentioned but only one is correct
- Spelling matters — common words misspelled lose marks

**Section tips:**
- Sections 1 & 2: Conversation/monologue about everyday topics — usually easier
- Section 3: Discussion between students/tutor — academic context
- Section 4: Lecture/monologue — most difficult, no break in the middle

**After each section:**
- Check your answers during the 30-second gap
- Transfer answers carefully to the answer sheet`,
    tags: ["Listening", "Strategy", "Tips"]
  },
];

export const modelCategories = ["All", "Speaking", "Writing", "Reading Tips", "Listening Tips"];
