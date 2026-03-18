import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator, Calendar, BookOpen, Timer, Brain, Pen, BarChart3,
  Headphones, MessageCircle, Lightbulb, CheckCircle, Target, TrendingUp, Sparkles, X
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const ScoreCalculator = () => {
  const [scores, setScores] = useState({ listening: 7, reading: 7, writing: 7, speaking: 7 });
  const overall = ((scores.listening + scores.reading + scores.writing + scores.speaking) / 4);
  const rounded = Math.round(overall * 2) / 2;

  return (
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-primary" /> IELTS Score Calculator
      </h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {(["listening", "reading", "writing", "speaking"] as const).map((skill) => (
          <div key={skill}>
            <label className="text-sm font-medium capitalize mb-1 block">{skill}</label>
            <input
              type="range"
              min="1"
              max="9"
              step="0.5"
              value={scores[skill]}
              onChange={(e) => setScores({ ...scores, [skill]: parseFloat(e.target.value) })}
              className="w-full accent-primary"
            />
            <div className="text-center text-sm font-bold text-primary">{scores[skill]}</div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-muted text-center">
        <div className="text-sm text-muted-foreground">Overall Band Score</div>
        <div className="text-4xl font-heading font-bold text-primary">{rounded}</div>
      </div>
    </div>
  );
};

const StudyPlanner = () => {
  const [weeks, setWeeks] = useState(8);
  const [target, setTarget] = useState(7);

  return (
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-primary" /> Study Planner Generator
      </h3>
      <div className="space-y-4 mb-6">
        <div>
          <label className="text-sm font-medium mb-1 block">Weeks until exam</label>
          <input type="range" min="2" max="24" value={weeks} onChange={(e) => setWeeks(parseInt(e.target.value))} className="w-full accent-primary" />
          <div className="text-center text-sm font-bold text-primary">{weeks} weeks</div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Target Band</label>
          <input type="range" min="5" max="9" step="0.5" value={target} onChange={(e) => setTarget(parseFloat(e.target.value))} className="w-full accent-primary" />
          <div className="text-center text-sm font-bold text-primary">{target}</div>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-muted space-y-2 text-sm">
        <div className="font-semibold">Recommended Daily Plan:</div>
        <div className="flex justify-between"><span>Reading Practice</span><span className="font-medium">{Math.max(30, Math.round(120 / weeks * 2))} min</span></div>
        <div className="flex justify-between"><span>Writing Tasks</span><span className="font-medium">{Math.max(20, Math.round(90 / weeks * 2))} min</span></div>
        <div className="flex justify-between"><span>Listening Drills</span><span className="font-medium">{Math.max(20, Math.round(60 / weeks * 2))} min</span></div>
        <div className="flex justify-between"><span>Speaking Practice</span><span className="font-medium">{Math.max(15, Math.round(45 / weeks * 2))} min</span></div>
        <div className="flex justify-between"><span>Vocabulary</span><span className="font-medium">{Math.max(10, Math.round(30 / weeks * 2))} min</span></div>
      </div>
    </div>
  );
};
const essayTopics = [
  {
    topic: "Some people think that governments should invest more in public transport. Do you agree or disagree?",
    ideas: ["Reduces traffic congestion and pollution", "More affordable for low-income citizens", "Encourages economic growth in suburban areas", "Counter: personal cars offer flexibility"],
    vocabulary: ["infrastructure", "commuters", "subsidize", "congestion", "sustainable", "public expenditure"],
  },
  {
    topic: "The rise of technology has made face-to-face communication less common. Is this a positive or negative development?",
    ideas: ["Enables global connectivity instantly", "Weakens interpersonal skills over time", "Social media creates shallow relationships", "Video calls partially bridge the gap"],
    vocabulary: ["interpersonal", "digital literacy", "social cohesion", "virtual interaction", "isolation", "screen time"],
  },
  {
    topic: "In many countries, children are becoming overweight. What are the causes and solutions?",
    ideas: ["Sedentary lifestyles and screen addiction", "Junk food marketing targets children", "Schools should include physical education", "Parents need nutritional awareness"],
    vocabulary: ["obesity epidemic", "sedentary", "nutritional value", "processed food", "physical activity", "dietary habits"],
  },
];

const EssayIdeaGenerator = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
        <Pen className="w-5 h-5 text-primary" /> Essay Idea Generator
      </h3>
      <div className="space-y-3">
        {essayTopics.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setSelected(selected === i ? null : i)}
              className="w-full text-left p-3 rounded-lg bg-muted text-sm leading-relaxed hover:bg-muted/80 transition-colors"
            >
              <span className="font-medium text-primary">Topic {i + 1}:</span> {item.topic}
            </button>
            <AnimatePresence>
              {selected === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 p-4 rounded-xl border border-border bg-card space-y-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Key Ideas</div>
                      <ul className="space-y-1">
                        {item.ideas.map((idea, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Useful Vocabulary</div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.vocabulary.map((word, j) => (
                          <span key={j} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-medium">{word}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};


const Tools = () => {
  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="IELTS Tools"
            title="Smart Tools for Smart Students"
            subtitle="Interactive tools designed to accelerate your IELTS preparation and boost your confidence."
          />

          {/* Interactive tools */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            <motion.div {...stagger}><ScoreCalculator /></motion.div>
            <motion.div {...stagger} transition={{ delay: 0.1 }}><StudyPlanner /></motion.div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            <motion.div {...stagger} transition={{ delay: 0.2 }}>
              <EssayIdeaGenerator />
            </motion.div>
          </div>

          {/* Tool cards grid */}
          <SectionHeading badge="More Tools" title="Complete Toolkit" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Timer, title: "Practice Timer", desc: "Simulate real exam time pressure with customizable countdown timers." },
              { icon: TrendingUp, title: "Band Score Estimator", desc: "Estimate your band score based on practice test performance." },
              { icon: BarChart3, title: "Progress Dashboard", desc: "Track your improvement across all four skills over time." },
              { icon: Headphones, title: "Listening Strategy", desc: "Learn prediction, note-taking, and answer-matching techniques." },
              { icon: MessageCircle, title: "Speaking Cue Cards", desc: "Practice with real Part 2 cue card topics and 2-minute timer." },
              { icon: Brain, title: "Grammar Tips", desc: "Master the grammar structures that boost your Writing and Speaking." },
              { icon: Lightbulb, title: "Reading Manager", desc: "Time management strategies for the 60-minute reading test." },
              { icon: Target, title: "Mock Test Checker", desc: "Evaluate your readiness for the real IELTS exam." },
              { icon: Sparkles, title: "Writing Checker", desc: "Get feedback concepts on your Task 1 and Task 2 essays." },
            ].map((tool, i) => (
              <motion.div key={tool.title} {...stagger} transition={{ delay: i * 0.05 }} className="p-5 rounded-2xl border border-border bg-card hover-lift cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <tool.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-heading font-semibold mb-1">{tool.title}</h4>
                <p className="text-sm text-muted-foreground">{tool.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
