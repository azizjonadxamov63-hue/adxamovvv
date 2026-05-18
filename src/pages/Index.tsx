import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Target, ArrowRight, BookOpen, Headphones, Pen, MessageCircle, 
  TrendingUp, Users, Award, CheckCircle, Star, ChevronDown,
  Zap, Brain, Clock, BarChart3, Sparkles, Shield
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative gradient-dark min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(0_85%_50%/0.08),transparent_60%)]" />
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-primary/3 blur-3xl" />
        
        <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary-foreground/80">Premium IELTS Preparation Platform</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-[1.1] mb-6"
            >
              Achieve Your Dream
              <br />
              <span className="text-primary">IELTS Score</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-foreground/60 max-w-2xl mx-auto mb-10"
            >
              Expert-led preparation with smart tools, Cambridge materials, and proven strategies. 
              Join thousands of students who improved their band score with Adxamov's IELTS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/practice"
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 flex items-center gap-2 animate-pulse-glow"
              >
                Start Practicing Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/tools"
                className="px-8 py-4 rounded-xl border border-primary-foreground/20 text-primary-foreground font-semibold text-lg hover:bg-primary-foreground/5 transition-colors"
              >
                Explore Tools
              </Link>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/40 text-sm"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-accent flex items-center justify-center text-xs font-bold text-primary-foreground/60">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span>500+ active students</span>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
                <span className="ml-1">4.9/5 rating</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-primary-foreground/30" />
        </motion.div>
      </section>

      {/* Skills overview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="All 4 Skills"
            title="Master Every IELTS Skill"
            subtitle="Comprehensive preparation across Listening, Reading, Writing, and Speaking with expert strategies for each module."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Headphones, title: "Listening", desc: "Cambridge-style audio practice with section navigation and instant scoring.", color: "bg-red-50 text-primary" },
              { icon: BookOpen, title: "Reading", desc: "Academic passages with text highlighting, keyword tools, and timed practice.", color: "bg-red-50 text-primary" },
              { icon: Pen, title: "Writing", desc: "Task 1 & 2 practice with word counter, band descriptors, and sample essays.", color: "bg-red-50 text-primary" },
              { icon: MessageCircle, title: "Speaking", desc: "Cue card database, Part 1-3 questions, recording interface, and Band 9 samples.", color: "bg-red-50 text-primary" },
            ].map((skill, i) => (
              <motion.div
                key={skill.title}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-2xl border border-border bg-card hover-lift cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <skill.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{skill.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 500, suffix: "+", label: "Active Students" },
              { value: 95, suffix: "%", label: "Score Improvement" },
              { value: 8, suffix: ".5+", label: "Avg Band Score" },
              { value: 50, suffix: "+", label: "Practice Tests" },
            ].map((stat, i) => (
              <motion.div key={stat.label} {...stagger} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-accent-foreground/60 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="Why Adxamov's IELTS"
            title="Your Unfair Advantage"
            subtitle="We combine expert mentorship with cutting-edge tools to give you the fastest path to your target score."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "Expert-Led Strategy", desc: "Learn from an IELTS 9.0 scorer who understands exactly what examiners look for." },
              { icon: Zap, title: "Smart Practice Tools", desc: "Score calculators, study planners, vocabulary builders — all designed for efficiency." },
              { icon: Clock, title: "Timed Test Simulation", desc: "Practice under real exam conditions with Cambridge-style tests and timers." },
              { icon: BarChart3, title: "Track Your Progress", desc: "Dashboard with score tracking, practice history, and improvement analytics." },
              { icon: Shield, title: "Proven Methodology", desc: "Strategies tested by hundreds of successful students achieving 7.0+ bands." },
              { icon: Target, title: "Personalized Path", desc: "Custom study plans based on your current level and target band score." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...stagger}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-border bg-card hover-lift"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Preview */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            badge="Smart Tools"
            title="Powerful IELTS Tools"
            subtitle="Everything you need to prepare smarter, not harder."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Study Planner", "Vocabulary Builder", "Essay Generator", "Mistake Analysis",
              "Practice Timer", "Paraphrasing Practice", "Progress Tracker", "Mock Test Checker"
            ].map((tool, i) => (
              <motion.div
                key={tool}
                {...stagger}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover-lift cursor-pointer"
              >
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium text-sm">{tool}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
              Explore All Tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="Student Success"
            title="Real Results, Real Stories"
            subtitle="Hear from students who achieved their target band scores."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Dilnoza M.", text: "I went from 5.5 to 7.5 in just 2 months! The practice tests and strategies were exactly what I needed.", rating: 5 },
              { name: "Jasurbek A.", text: "Eng yaxshi IELTS tayyorlov platformasi! Barcha materiallar juda foydali va tushunarli.", rating: 5 },
              { name: "Madina K.", text: "The writing tips alone helped me jump from 6.0 to 7.0. Adxamov really knows what examiners want.", rating: 5 },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-card hover-lift"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <span className="font-medium text-sm">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/testimonials" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
              View All Testimonials <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(0_85%_50%/0.1),transparent_60%)]" />
        <div className="container mx-auto relative z-10 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Ready to Get Your Target Score?
            </h2>
            <p className="text-lg text-primary-foreground/60 max-w-xl mx-auto mb-8">
              Start your IELTS journey today with expert guidance, smart tools, and Cambridge materials.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/practice" className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                Start Free Practice
              </Link>
              <Link to="/contact" className="px-8 py-4 rounded-xl border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/5 transition-colors">
                Get Free Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading badge="FAQ" title="Common Questions" />
          <div className="flex flex-col gap-3">
            {[
              { q: "Is this platform free to use?", a: "Yes! Many tools and practice materials are completely free. Premium features are available for students who want extra support." },
              { q: "How quickly can I improve my IELTS score?", a: "Most students see improvement within 4-8 weeks with consistent practice. Our tools help you study smarter, not harder." },
              { q: "Are the practice tests based on real IELTS exams?", a: "Our materials follow Cambridge IELTS format and difficulty level, giving you the most realistic preparation experience." },
              { q: "Can I track my progress?", a: "Yes! Our dashboard tracks your scores, practice sessions, and shows your improvement over time." },
            ].map((faq, i) => (
              <motion.details
                key={i}
                {...stagger}
                transition={{ delay: i * 0.05 }}
                className="group p-5 rounded-xl border border-border bg-card"
              >
                <summary className="font-heading font-medium cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <ChevronDown className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
