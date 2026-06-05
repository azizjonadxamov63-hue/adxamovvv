import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookOpen, Heart, Search, Star } from "lucide-react";
import { vocabularyData, vocabCategories, VocabWord } from "@/data/vocabularyData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const Vocabulary = () => {
  const { t } = useLanguage();
  const { user, toggleVocabulary } = useUser();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [flipped, setFlipped] = useState<string | null>(null);

  const dailyWord = useMemo(() => {
    const day = Math.floor(Date.now() / 86400000) % vocabularyData.length;
    return vocabularyData[day];
  }, []);

  const filtered = vocabularyData.filter(w => {
    const matchCat = category === "All" || w.category === category;
    const q = search.toLowerCase();
    const matchSearch = w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q) || w.uzbek.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const isSaved = (word: string) => user?.progress.savedVocabulary.includes(word) ?? false;

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading badge="Vocabulary" title={t("vocabulary.title")} subtitle="Build your academic IELTS vocabulary with flashcards" />

          {/* Daily Word */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto mb-10 p-6 rounded-2xl border-2 border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-primary fill-primary" />
              <span className="text-sm font-semibold text-primary">Word of the Day</span>
            </div>
            <h3 className="text-2xl font-heading font-bold mb-1">{dailyWord.word}</h3>
            <p className="text-sm font-semibold text-primary mb-2">🇺🇿 {dailyWord.uzbek}</p>
            <p className="text-muted-foreground mb-2">{dailyWord.meaning}</p>
            <p className="text-sm italic text-muted-foreground">"{dailyWord.example}"</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {dailyWord.synonyms.map(s => (
                <span key={s} className="px-2 py-1 rounded-md bg-muted text-xs font-medium">{s}</span>
              ))}
            </div>
          </motion.div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={t("common.search") + " vocabulary..."}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {vocabCategories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${category === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >{cat}</button>
            ))}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((word, i) => (
              <motion.div
                key={word.word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => setFlipped(flipped === word.word ? null : word.word)}
                className="p-5 rounded-2xl border border-border bg-card hover-lift cursor-pointer relative"
              >
                {user && (
                  <button
                    onClick={e => { e.stopPropagation(); toggleVocabulary(word.word); }}
                    className="absolute top-4 right-4"
                  >
                    <Heart className={`w-4 h-4 ${isSaved(word.word) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  </button>
                )}
                <span className="inline-block px-2 py-0.5 rounded bg-muted text-xs font-medium text-muted-foreground mb-2">{word.category}</span>
                <h3 className="font-heading font-semibold text-lg leading-tight">{word.word}</h3>
                <p className="text-sm font-semibold text-primary mt-0.5 mb-2">🇺🇿 {word.uzbek}</p>
                {flipped === word.word ? (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{word.meaning}</p>
                    <p className="text-sm italic text-muted-foreground">"{word.example}"</p>
                    <div className="flex gap-1 flex-wrap">
                      {word.synonyms.map(s => (
                        <span key={s} className="px-2 py-0.5 rounded bg-primary/10 text-xs text-primary font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">Tap to reveal meaning & example</p>
                )}
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">{t("common.no_data")}</p>}
        </div>
      </section>
    </div>
  );
};

export default Vocabulary;
