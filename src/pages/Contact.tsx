import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, Instagram, MapPin, MessageCircle, ChevronDown, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding gradient-dark text-center">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-6">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Let's <span className="text-primary">Connect</span>
            </h1>
            <p className="text-lg text-primary-foreground/60 max-w-xl mx-auto">
              Have questions about IELTS preparation? Want personalized guidance? Reach out and let's start your journey to success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-background -mt-8 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto -mt-16">
            {[
              { icon: Mail, label: "Email", value: "azizjonadxamov63@gmail.com", href: "mailto:azizjonadxamov63@gmail.com" },
              { icon: Phone, label: "Phone", value: "+998 90 347 13 10", href: "tel:+998903471310" },
              { icon: Instagram, label: "Instagram", value: "@adxamovv_7", href: "https://instagram.com/adxamovv_7" },
              { icon: Send, label: "Telegram", value: "@adxamovv7", href: "https://t.me/adxamovv7" },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-card border border-border hover-lift text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="font-heading font-semibold text-sm">{item.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.value}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + FAQ */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <motion.div {...stagger}>
              <h2 className="text-2xl font-heading font-bold mb-6">Send a Message</h2>
              {submitted ? (
                <div className="p-8 rounded-2xl border border-border bg-card text-center">
                  <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-lg mb-2">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground">We'll get back to you as soon as possible.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="mt-4 px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input required type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="px-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    <input required type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="px-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <textarea required rows={5} placeholder="Your Message" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  <button type="submit" className="w-full px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </motion.div>

            {/* FAQ */}
            <motion.div {...stagger} transition={{ delay: 0.2 }}>
              <h2 className="text-2xl font-heading font-bold mb-6">Quick FAQ</h2>
              <div className="space-y-3">
                {[
                  { q: "How can I start preparing with this platform?", a: "Simply explore our tools and practice materials — most features are free. For personalized guidance, contact us directly." },
                  { q: "Do you offer one-on-one mentoring?", a: "Yes! Reach out via Telegram or email for personalized IELTS coaching sessions." },
                  { q: "What IELTS score can I realistically achieve?", a: "With consistent practice and the right strategy, most students improve by 1-2 bands within 2-3 months." },
                  { q: "Is the platform suitable for beginners?", a: "Absolutely! Our materials cover everything from band 5.0 basics to band 9.0 advanced strategies." },
                  { q: "How quickly will you respond to messages?", a: "We typically respond within 24 hours. For urgent queries, reach out on Telegram for faster replies." },
                ].map((faq, i) => (
                  <details key={i} className="group p-4 rounded-xl border border-border bg-card">
                    <summary className="font-medium text-sm cursor-pointer list-none flex items-center justify-between">
                      {faq.q}
                      <ChevronDown className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform shrink-0" />
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground">{faq.a}</p>
                  </details>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted text-center">
        <div className="container mx-auto">
          <motion.div {...stagger}>
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Get Your Free IELTS Consultation</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Not sure where to start? Let's discuss your goals and create a personalized study plan.</p>
            <a href="https://t.me/adxamovv7" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all">
              <Send className="w-5 h-5" /> Message on Telegram
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
