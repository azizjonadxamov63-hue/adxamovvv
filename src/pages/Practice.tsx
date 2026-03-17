import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Headphones, BookOpen, Pen, MessageCircle, Timer, Play,
  ChevronRight, CheckCircle, BookMarked, BarChart3, ArrowRight, Clock
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const tabs = [
  { id: "listening", label: "Listening", icon: Headphones },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "writing", label: "Writing", icon: Pen },
  { id: "speaking", label: "Speaking", icon: MessageCircle },
  { id: "cambridge", label: "Cambridge", icon: BookMarked },
];

const ListeningTab = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      {/* Launch full authentic listening test */}
      <div className="p-6 rounded-2xl border border-border bg-card">
        <h3 className="font-heading font-semibold text-lg mb-4">Authentic IELTS Listening Test</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Take a full Cambridge-style IELTS Listening test with real question types, audio controls, answer sheets, and scoring.
        </p>
        <button
          onClick={() => navigate("/listening-test")}
          className="px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Play className="w-4 h-4" /> Start Full Listening Test
        </button>
      </div>

      {/* Keep the original quick practice UI */}
      <div className="p-6 rounded-2xl border border-border bg-card">
        <h3 className="font-heading font-semibold text-lg mb-4">Quick Listening Practice</h3>
        <div className="flex flex-wrap gap-2 mb-6">
          {["Section 1", "Section 2", "Section 3", "Section 4"].map((s, i) => (
            <button key={s} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{s}</button>
          ))}
        </div>
        <div className="p-4 rounded-xl bg-muted mb-4">
          <div className="flex items-center gap-4">
            <button className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
              <Play className="w-5 h-5 ml-0.5" />
            </button>
            <div className="flex-1">
              <div className="h-2 rounded-full bg-border overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full" />
              </div>
              <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                <span>3:24</span><span>10:00</span>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold">{i}</span>
              <input type="text" placeholder={`Answer ${i}`} className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-6">
          <button className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Submit Answers</button>
          <button className="px-6 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">View Transcript</button>
        </div>
      </div>
    </div>
  );
};

const ReadingTab = () => {
  const [highlighted, setHighlighted] = useState(false);
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg">Academic Reading Passage</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" /> <span>20:00 remaining</span>
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          <button onClick={() => setHighlighted(!highlighted)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${highlighted ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            Highlight Mode
          </button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-muted text-muted-foreground">Underline Keywords</button>
        </div>
        <div className={`p-4 rounded-xl bg-muted text-sm leading-relaxed mb-6 ${highlighted ? "selection:bg-primary/30" : ""}`}>
          <p className="mb-3">
            <strong>The Impact of Urbanization on Wildlife</strong>
          </p>
          <p className="mb-3">
            As cities expand at an unprecedented rate, natural habitats are being transformed into urban landscapes. This process, known as urbanization, has profound effects on local wildlife populations. Species that once thrived in forests and grasslands must now adapt to concrete jungles or face displacement.
          </p>
          <p>
            Research conducted across multiple continents has shown that while some species — such as pigeons, rats, and certain insects — have adapted remarkably well to urban environments, many others have seen dramatic population declines. The fragmentation of habitats creates isolated populations that struggle to maintain genetic diversity.
          </p>
        </div>
        <div className="space-y-3">
          <div className="text-sm font-semibold mb-2">Questions 1-3: TRUE / FALSE / NOT GIVEN</div>
          {[
            "Urbanization only affects mammals.",
            "Some species have adapted well to urban environments.",
            "Habitat fragmentation reduces genetic diversity."
          ].map((q, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-background border border-border">
              <span className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
              <div className="flex-1">
                <p className="text-sm mb-2">{q}</p>
                <div className="flex gap-2">
                  {["TRUE", "FALSE", "NOT GIVEN"].map(opt => (
                    <button key={opt} className="px-3 py-1 rounded text-xs font-medium border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">{opt}</button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-6 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Submit & Check Score</button>
      </div>
    </div>
  );
};

const WritingTab = () => {
  const [text, setText] = useState("");
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold text-lg mb-4">Writing Task 2</h3>
          <div className="p-4 rounded-xl bg-muted text-sm leading-relaxed mb-4">
            <p className="font-medium mb-2">Essay Topic:</p>
            <p>Some people believe that technology has made our lives more complicated. Others argue it has made life simpler. Discuss both views and give your own opinion.</p>
            <p className="mt-2 text-xs text-muted-foreground">Write at least 250 words.</p>
          </div>
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start writing your essay here..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-muted-foreground">Words: {text.split(/\s+/).filter(Boolean).length}</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">Save Draft</button>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">Submit</button>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold text-lg mb-4">Band Descriptor Tips</h3>
          <div className="space-y-3">
            {[
              { band: "9", tip: "Fully addresses all parts. Presents a fully developed position with relevant, extended examples." },
              { band: "8", tip: "Sufficiently addresses all parts. Presents a well-developed response with relevant, extended examples." },
              { band: "7", tip: "Addresses all parts. Presents a clear position throughout with supported main ideas." },
              { band: "6", tip: "Addresses all parts but some parts may be more fully covered than others." },
            ].map((item) => (
              <div key={item.band} className="p-3 rounded-lg bg-muted">
                <span className="inline-block px-2 py-0.5 rounded bg-primary text-primary-foreground text-xs font-bold mb-1">Band {item.band}</span>
                <p className="text-sm text-muted-foreground">{item.tip}</p>
              </div>
            ))}
          </div>
          <h4 className="font-heading font-semibold mt-6 mb-3">Sample High-Band Essay Preview</h4>
          <div className="p-3 rounded-lg bg-muted text-sm text-muted-foreground italic">
            "In today's rapidly evolving world, the influence of technology on daily life has become a subject of considerable debate..."
          </div>
        </div>
      </div>
    </div>
  );
};

const SpeakingTab = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-6 rounded-2xl border border-border bg-card">
        <h3 className="font-heading font-semibold text-lg mb-4">Part 2: Cue Card</h3>
        <div className="p-4 rounded-xl bg-muted mb-4">
          <p className="font-medium text-sm mb-2">Describe a place you would like to visit in the future.</p>
          <p className="text-sm text-muted-foreground">You should say:</p>
          <ul className="text-sm text-muted-foreground mt-1 space-y-1 pl-4 list-disc">
            <li>where it is</li>
            <li>how you know about it</li>
            <li>what you would like to do there</li>
            <li>and explain why you want to visit this place</li>
          </ul>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-3xl font-heading font-bold text-primary">2:00</div>
            <div className="text-xs text-muted-foreground">Speaking Time</div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-1">
              <Play className="w-4 h-4" /> Start Timer
            </button>
          </div>
        </div>
        {/* Recording UI concept */}
        <div className="p-4 rounded-xl border border-border bg-background flex items-center justify-center gap-3">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Ready to record your answer</span>
        </div>
      </div>
      <div className="p-6 rounded-2xl border border-border bg-card">
        <h3 className="font-heading font-semibold text-lg mb-4">Part 1 Questions</h3>
        <div className="space-y-2 mb-6">
          {["Do you prefer living in a city or countryside?", "What kind of weather do you like?", "How often do you use public transport?", "Tell me about your hometown.", "What do you do in your free time?"].map((q, i) => (
            <div key={i} className="p-3 rounded-lg bg-muted text-sm flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              {q}
            </div>
          ))}
        </div>
        <h3 className="font-heading font-semibold text-lg mb-4">Speaking Tips</h3>
        <div className="space-y-2">
          {["Use a range of vocabulary and idioms naturally", "Develop your answers — don't give one-word responses", "Practice speaking for 2 minutes on any topic", "Record yourself and listen for errors"].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const CambridgeTab = () => (
  <div className="space-y-4">
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold text-lg mb-6">Cambridge IELTS Practice Library</h3>
      <div className="space-y-3">
        {[18, 17, 16, 15, 14, 13, 12, 11, 10].map((book) => (
          <details key={book} className="group rounded-xl border border-border overflow-hidden">
            <summary className="p-4 cursor-pointer flex items-center justify-between hover:bg-muted transition-colors list-none">
              <div className="flex items-center gap-3">
                <BookMarked className="w-5 h-5 text-primary" />
                <span className="font-heading font-semibold">Cambridge IELTS {book}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">4 Tests</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-open:rotate-90 transition-transform" />
              </div>
            </summary>
            <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((test) => (
                <div key={test} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm font-medium">Test {test}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Not started</span>
                    <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
                      Start
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
    <div className="p-6 rounded-2xl border border-border bg-card">
      <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" /> Progress Tracker
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[
          { label: "Tests Completed", value: "0" },
          { label: "Avg Score", value: "—" },
          { label: "Best Score", value: "—" },
          { label: "Study Hours", value: "0" },
        ].map(s => (
          <div key={s.label} className="p-3 rounded-lg bg-muted">
            <div className="text-2xl font-heading font-bold text-primary">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Practice = () => {
  const [activeTab, setActiveTab] = useState("listening");

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="Practice Materials"
            title="Your IELTS Exam Room"
            subtitle="Practice all four skills with Cambridge-style materials in a focused, exam-like environment."
          />

          {/* Tab navigation */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "listening" && <ListeningTab />}
            {activeTab === "reading" && <ReadingTab />}
            {activeTab === "writing" && <WritingTab />}
            {activeTab === "speaking" && <SpeakingTab />}
            {activeTab === "cambridge" && <CambridgeTab />}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Practice;
