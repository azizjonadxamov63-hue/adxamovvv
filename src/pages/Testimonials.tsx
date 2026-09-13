import { motion } from "framer-motion";
import { Star, TrendingUp, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const testimonials = [
  { name: "Dilnoza M.", text: "I went from 5.5 to 7.5 in just 2 months! The practice tests and strategies were exactly what I needed. Highly recommend!", rating: 5, before: "5.5", after: "7.5" },
  { name: "Jasurbek A.", text: "Eng yaxshi IELTS platformasi! Barcha materiallar juda foydali va tushunarli. Har kuni practice qilaman va silagayam wuni maslaxat beraman.", rating: 5 },
  { name: "Madina K.", text: "The writing model answers alone helped me jump from 6.0 to 7.0. Adxamov really knows what examiners want.", rating: 5, before: "6.0", after: "7.0" },
  { name: "Shohruh B.", text: "Bu platforma orqali Speaking va Listening bo'yicha kuchli tayyorlangandim. Natijam 7.0 bo'ldi!", rating: 5, before: "5.0", after: "7.0" },
  { name: "Nargiza T.", text: "The vocabulary builder and essay topics helped me prepare effectively. My confidence grew every day.", rating: 5 },
  { name: "Sardor R.", text: "Real exam materiallaridan foydalanib, real examga o'xshash muhitda practice qildim. Band 7.5 oldim!", rating: 5, before: "6.0", after: "7.5" },
  { name: "Kamola F.", text: "This site helped me stay disciplined every day. The study planner and progress tracker kept me on track.", rating: 5 },
  { name: "Ulugbek N.", text: "Adxamov's IELTS made practice easier and more effective. The tools are incredibly well-designed.", rating: 5 },
  { name: "Feruza S.", text: "Reading bo'yicha strategiyalar juda foydali bo'ldi. Oldin 5.5 edi, endi 7.0 oldim. Rahmat!", rating: 5, before: "5.5", after: "7.0" },
  { name: "Bobur Y.", text: "The mock tests and timed practice sessions are amazing. I felt fully prepared on exam day and scored 8.0!", rating: 5, before: "6.5", after: "8.0" },
  { name: "Aziza K.", text: "Juda professional platform. Writing Task 2 uchun sample essaylar va tips menga katta yordam berdi.", rating: 5 },
  { name: "Otabek M.", text: "I was skeptical at first, but this platform genuinely delivers. The speaking cue card practice is brilliant!", rating: 5 },
  { name: "Malika J.", text: "Har bir section uchun alohida tayyorlov materiallari bor. Bu platformani barchaga tavsiya qilaman!", rating: 4 },
  { name: "Doniyor A.", text: "From 5.0 to 7.0 in 3 months. The strategies and consistent practice made all the difference.", rating: 5, before: "5.0", after: "7.0" },
  { name: "Nilufar H.", text: "Listening sectionda har doim qiynalardim. Bu platformadagi audio practice va tips tufayli 7.5 oldim!", rating: 5, before: "5.5", after: "7.5" },
];

const Testimonials = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding gradient-dark text-center">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-6">
              Student Voices
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Success <span className="text-primary">Stories</span>
            </h1>
            <p className="text-lg text-primary-foreground/60 max-w-xl mx-auto">
              Real feedback from real students who transformed their IELTS scores.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Score Improvements */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <SectionHeading badge="Score Improvements" title="Before & After" subtitle="See the real band score transformations our students achieved." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.filter(t => t.before && t.after).map((t, i) => (
              <motion.div key={t.name} {...stagger} transition={{ delay: i * 0.08 }} className="p-5 rounded-2xl bg-card border border-border text-center hover-lift">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 font-heading font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div className="font-medium text-sm mb-2">{t.name}</div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-lg font-heading font-bold text-muted-foreground">{t.before}</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span className="text-lg font-heading font-bold text-primary">{t.after}</span>
                </div>
                <div className="flex items-center justify-center gap-0.5 mt-2">
                  <TrendingUp className="w-3 h-3 text-primary" />
                  <span className="text-xs text-primary font-medium">+{(parseFloat(t.after) - parseFloat(t.before)).toFixed(1)} bands</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading badge="Testimonials" title="What Students Say" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: (i % 6) * 0.05 }} className="p-6 rounded-2xl border border-border bg-card hover-lift">
                <div className="flex items-center gap-1 mb-3">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                  {t.rating < 5 && Array(5 - t.rating).fill(0).map((_, j) => (
                    <Star key={`e${j}`} className="w-4 h-4 text-border" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{t.name}</div>
                    {t.before && t.after && (
                      <div className="text-xs text-muted-foreground">Band {t.before} → {t.after}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
