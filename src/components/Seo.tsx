import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE = "https://adxamovvv.lovable.app";
const BRAND = "Adxamov's IELTS";

type Meta = { title: string; description: string };

const ROUTE_META: Record<string, Meta> = {
  "/": {
    title: `${BRAND} — Premium IELTS Preparation`,
    description:
      "Prepare for IELTS with real exam practice tests, AI essay and speaking feedback, grammar drills and vocabulary tools. Join 500+ successful students.",
  },
  "/pricing": {
    title: "Pricing — Everything is Free, For Now",
    description:
      "Every feature on Adxamov's IELTS is currently free: practice tests, AI writing and speaking feedback, grammar, vocabulary and study tools. No paid plans yet.",
  },
  "/about": {
    title: `About ${BRAND} — Platform & Mentor`,
    description:
      "Learn how Adxamov's IELTS works: AI-powered writing and speaking feedback, real exam mock tests, grammar practice and a personalised study coach.",
  },
  "/tools": {
    title: "IELTS Tools — Planner, Vocabulary & Practice",
    description:
      "Free IELTS tools: study planner, vocabulary builder, paraphrasing practice, mistake analysis, timers and progress tracking in one place.",
  },
  "/practice": {
    title: "IELTS Practice Tests — Listening, Reading, Writing",
    description:
      "Practise with real exam style IELTS Listening and Reading tests, timed Writing Task 1 & 2 with AI band scoring, and full Speaking mocks.",
  },
  "/testimonials": {
    title: "Student Results & Reviews — IELTS Success Stories",
    description:
      "Read reviews from students who raised their IELTS band score from 5.5 to 7.5+ using Adxamov's IELTS practice tests and strategies.",
  },
  "/contact": {
    title: "Contact Adxamov's IELTS — Free Consultation",
    description:
      "Get in touch for IELTS guidance, mentoring or a free consultation. Reach out by phone, email or Telegram @adxamovv7.",
  },
  "/vocabulary": {
    title: "IELTS Vocabulary Builder — Flashcards & Quizzes",
    description:
      "Learn hundreds of IELTS words with meanings, Uzbek translations, pronunciation, collocations, flashcards and quizzes by CEFR level.",
  },
  "/grammar": {
    title: "IELTS Grammar Practice — All 12 English Tenses",
    description:
      "Practise English grammar for IELTS with hundreds of questions across all 12 tenses, instant explanations and progress tracking.",
  },
  "/speaking-generator": {
    title: "IELTS Speaking Question Generator — Parts 1-3",
    description:
      "Generate authentic IELTS Speaking Part 1, 2 and 3 questions with cue cards and model ideas to rehearse before your exam.",
  },
  "/speaking-mock": {
    title: "Full IELTS Speaking Mock Test with AI Feedback",
    description:
      "Take a full IELTS Speaking mock: Parts 1-3 with timers, voice input and AI scoring for fluency, grammar, vocabulary and pronunciation.",
  },
  "/model-answers": {
    title: "IELTS Model Answers — Band 9 Samples",
    description:
      "Study Band 9 IELTS model answers for Writing Task 1 & 2 and Speaking, with structure notes and high-scoring language.",
  },
  "/daily-challenge": {
    title: "Daily IELTS Challenge — Practise Every Day",
    description:
      "Build a study streak with a fresh daily IELTS challenge covering grammar, vocabulary and exam skills.",
  },
  "/leaderboard": {
    title: "IELTS Leaderboard — Compare Your Progress",
    description:
      "See how your IELTS practice scores and streaks compare with other students on the Adxamov's IELTS leaderboard.",
  },
  "/study-planner": {
    title: "IELTS Study Planner — Personalised Coach",
    description:
      "Get a realistic IELTS study plan based on your current band, target band, test date and available study time.",
  },
  "/mistake-analysis": {
    title: "IELTS Mistake Analysis — Learn From Errors",
    description:
      "Track and review your recurring IELTS mistakes by skill so you know exactly what to practise next.",
  },
  "/dashboard": {
    title: "Your IELTS Dashboard — Scores & Progress",
    description:
      "Track your IELTS practice history, band scores and skill progress in one personal dashboard.",
  },
  "/login": {
    title: "Log in — Adxamov's IELTS",
    description:
      "Log in to Adxamov's IELTS to save your practice progress, scores and study plan.",
  },
};

const FALLBACK: Meta = {
  title: `IELTS Practice — ${BRAND}`,
  description:
    "Real exam style IELTS practice tests with instant scoring, AI feedback and detailed answer explanations.",
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "Is this platform free to use?",
      a: "Yes! Many tools and practice materials are completely free. Premium features are available for students who want extra support.",
    },
    {
      q: "How quickly can I improve my IELTS score?",
      a: "Most students see improvement within 4-8 weeks with consistent practice. Our tools help you study smarter, not harder.",
    },
    {
      q: "Are the practice tests based on real IELTS exams?",
      a: "Our materials follow Cambridge IELTS format and difficulty level, giving you the most realistic preparation experience.",
    },
    {
      q: "Can I track my progress?",
      a: "Yes! Our dashboard tracks your scores, practice sessions, and shows your improvement over time.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adxamov Aziz",
  jobTitle: "IELTS Mentor",
  email: "azizjonadxamov63@gmail.com",
  telephone: "+998903471310",
  url: `${SITE}/about`,
  sameAs: ["https://t.me/adxamovv7"],
};

const REVIEW_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: `${BRAND} IELTS Preparation`,
  description: "IELTS preparation course with practice tests, AI feedback and mentoring.",
  provider: { "@type": "EducationalOrganization", name: BRAND, url: SITE },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    ratingCount: "500",
  },
};

const Seo = () => {
  const { pathname } = useLocation();
  const path = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const meta = ROUTE_META[path] ?? FALLBACK;
  const url = `${SITE}${path}`;

  const jsonld =
    path === "/" ? FAQ_JSONLD : path === "/about" ? PERSON_JSONLD : path === "/testimonials" ? REVIEW_JSONLD : null;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      {jsonld && <script type="application/ld+json">{JSON.stringify(jsonld)}</script>}
    </Helmet>
  );
};

export default Seo;
