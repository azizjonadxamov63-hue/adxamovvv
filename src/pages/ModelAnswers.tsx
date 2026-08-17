import { useState } from "react";
import { logActivity } from "@/lib/activityLog";
import { motion } from "framer-motion";
import { Search, BookOpen, MessageCircle, Headphones, Pen } from "lucide-react";
import { modelAnswers, modelCategories } from "@/data/modelAnswers";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const categoryMap: Record<string, string> = {
  "All": "all", "Speaking": "speaking", "Writing": "writing", "Reading Tips": "reading_tips", "Listening Tips": "listening_tips"
};
const iconMap: Record<string, any> = { speaking: MessageCircle, writing: Pen, reading_tips: BookOpen, listening_tips: Headphones };

const ModelAnswers = () => {
  const { t } = useLanguage();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = modelAnswers.filter(a => {
    const catMatch = category === "All" || a.category === categoryMap[category];
    const searchMatch = a.title.toLowerCase().includes(search.toLowerCase()) || a.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return catMatch && searchMatch;
  });

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading badge="Library" title={t("models.title")} subtitle="High-quality IELTS model answers and tips" />

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or tag..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {modelCategories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${category === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >{cat}</button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((item, i) => {
              const Icon = iconMap[item.category] || BookOpen;
              return (
                <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card overflow-hidden"
                >
                  <button onClick={() => { setExpanded(expanded === item.id ? null : item.id); if (expanded !== item.id) logActivity("models:review", item.title); }}
                    className="w-full p-5 text-left flex items-start gap-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-heading font-semibold">{item.title}</h3>
                        {item.band && <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-xs font-bold">Band {item.band}</span>}
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {item.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 rounded bg-muted text-xs font-medium text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                  {expanded === item.id && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-5">
                      <div className="p-4 rounded-xl bg-muted">
                        <pre className="text-sm leading-relaxed whitespace-pre-wrap font-body text-foreground">{item.content}</pre>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
          {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No results found</p>}
        </div>
      </section>
    </div>
  );
};

export default ModelAnswers;
