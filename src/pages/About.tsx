import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Award, BookOpen, Users, Star, Target, TrendingUp,
  Instagram, Send, CheckCircle, Quote, Zap, Heart
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import adxamovPortrait from "@/assets/adxamov-portrait.jpg";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(0_85%_50%/0.08),transparent_50%)]" />
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-6">
                Meet Your Mentor
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6">
                Adxamov
                <br />
                <span className="text-primary">IELTS Expert</span>
              </h1>
              <p className="text-lg text-primary-foreground/60 leading-relaxed mb-8">
                Adxamov Aziz's teaching approach focuses not only on understanding the IELTS format but also on building students' confidence and developing real language ability. I believe that every student has the potential to succeed if they receive clear guidance, consistent support, and the right learning methods.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/adxamovv_7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                  <Instagram className="w-4 h-4" /> Follow on Instagram
                </a>
                <a href="https://t.me/adxamovv7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/5 transition-colors">
                  <Send className="w-4 h-4" /> Telegram
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="w-full max-w-md sm:max-w-lg aspect-square md:w-[28rem] md:h-[28rem] lg:w-[34rem] lg:h-[34rem] rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
                <img 
                  src={adxamovPortrait} 
                  alt="Adxamov - IELTS Expert" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            badge="My Philosophy"
            title="Teaching That Transforms"
            subtitle="I don't just teach IELTS — I teach students how to think, strategize, and perform under pressure."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Target, title: "Strategic Approach", desc: "Every lesson is designed around what the IELTS exam actually tests. No wasted time, no irrelevant content." },
              { icon: Heart, title: "Student-Centered", desc: "I adapt my teaching to each student's weaknesses and goals. Your success is my success." },
              { icon: Zap, title: "Results-Driven", desc: "I focus on measurable improvement. Students track their progress and see real band score increases." },
            ].map((item, i) => (
              <motion.div key={item.title} {...stagger} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-border bg-card hover-lift text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Me */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading
            badge="Why Students Trust Me"
            title="Achievements & Authority"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, label: "Builder Sites", desc: "This site also created by himself" },
              { icon: Users, label: "500+ Students", desc: "Successfully mentored and guided" },
              { icon: TrendingUp, label: "95% Success Rate", desc: "Students achieving 7.0+ bands" },
              { icon: BookOpen, label: "Expert Content", desc: "Curated strategies and materials" },
            ].map((item, i) => (
              <motion.div key={item.label} {...stagger} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-card border border-border hover-lift text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-heading font-bold text-lg">{item.label}</h4>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl text-center">
          <SectionHeading badge="Social Proof" title="Trusted by Hundreds" subtitle="Students from across Uzbekistan and beyond trust Adxamov's IELTS for their exam preparation." />
          <motion.div {...stagger} className="p-8 rounded-2xl bg-muted border border-border">
            <Quote className="w-8 h-8 text-primary mx-auto mb-4" />
            <p className="text-lg italic text-muted-foreground mb-4">
              "Adxamov is not just a teacher — he's a mentor who genuinely cares about every student's success. His methods are practical, his strategies are proven, and his dedication is unmatched."
            </p>
            <div className="flex items-center justify-center gap-2">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
            </div>
          </motion.div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="https://instagram.com/adxamovv_7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover-lift">
              <Instagram className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="font-semibold text-sm">@adxamovv_7</div>
                <div className="text-xs text-muted-foreground">Instagram</div>
              </div>
            </a>
            <a href="https://t.me/adxamovv7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover-lift">
              <Send className="w-6 h-6 text-primary" />
              <div className="text-left">
                <div className="font-semibold text-sm">@adxamovv7</div>
                <div className="text-xs text-muted-foreground">Telegram</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-dark text-center">
        <div className="container mx-auto">
          <motion.div {...stagger}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Ready to Start Your IELTS Journey?
            </h2>
            <p className="text-primary-foreground/60 mb-8 max-w-lg mx-auto">
              Let me help you achieve the IELTS score you deserve.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all">
              Get in Touch <CheckCircle className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
