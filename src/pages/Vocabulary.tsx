import { useState, useMemo, useEffect } from "react";
import { logActivity } from "@/lib/activityLog";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Search, Star, Volume2, ChevronRight, RotateCcw, Shuffle, Sparkles, CheckCircle2, XCircle, Brain, Layers, ListChecks, BookOpen } from "lucide-react";
import { vocabularyData, vocabCategories, VocabWord } from "@/data/vocabularyData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

type Mode = "browse" | "favourites" | "flashcards" | "quiz";

const speak = (text: string) => {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {}
};

const Vocabulary = () => {
  const { t } = useLanguage();
  const { user, toggleVocabulary } = useUser();
  const [mode, setMode] = useState<Mode>("browse");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [flipped, setFlipped] = useState<string | null>(null);

  const dailyWord = useMemo(() => {
    const day = Math.floor(Date.now() / 86400000) % vocabularyData.length;
    return vocabularyData[day];
  }, []);

  const isSaved = (word: string) => user?.progress.savedVocabulary.includes(word) ?? false;

  const favouriteWords = useMemo(
    () => vocabularyData.filter(w => isSaved(w.word)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.progress.savedVocabulary]
  );

  const filtered = useMemo(() => {
    const source = mode === "favourites" ? favouriteWords : vocabularyData;
    return source.filter(w => {
      const matchCat = category === "All" || w.category === category;
      const q = search.toLowerCase();
      const matchSearch = !q || w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q) || w.uzbek.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [mode, favouriteWords, category, search]);

  const tabs: { id: Mode; label: string; icon: any }[] = [
    { id: "browse", label: "Browse", icon: BookOpen },
    { id: "favourites", label: `My Favourites (${favouriteWords.length})`, icon: Heart },
    { id: "flashcards", label: "Flashcards", icon: Layers },
    { id: "quiz", label: "Quiz", icon: Brain },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading badge="Vocabulary" title={t("vocabulary.title")} subtitle="Learn, favourite, and master IELTS words with flashcards and quizzes" />

          {/* Daily Word */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto mb-8 p-6 rounded-2xl border-2 border-primary/20 bg-primary/5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <span className="text-sm font-semibold text-primary">Word of the Day</span>
              </div>
              <button onClick={() => speak(dailyWord.word)} className="p-2 rounded-lg hover:bg-primary/10 text-primary" title="Pronounce">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-2xl font-heading font-bold mb-1 text-foreground">{dailyWord.word}</h3>
            <p className="text-sm font-semibold text-primary mb-2">🇺🇿 {dailyWord.uzbek}</p>
            <p className="text-muted-foreground mb-2">{dailyWord.meaning}</p>
            <p className="text-sm italic text-muted-foreground">"{dailyWord.example}"</p>
          </motion.div>

          {/* Mode tabs */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {tabs.map(tb => {
              const Icon = tb.icon;
              const active = mode === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => setMode(tb.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors border ${
                    active
                      ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                      : "bg-card text-foreground border-border hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tb.label}
                </button>
              );
            })}
          </div>

          {(mode === "browse" || mode === "favourites") && (
            <>
              {/* Search */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder={t("common.search") + " vocabulary..."}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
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

              {mode === "favourites" && favouriteWords.length === 0 && (
                <div className="text-center py-16 max-w-md mx-auto">
                  <Heart className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-foreground font-semibold mb-1">No favourites yet</p>
                  <p className="text-sm text-muted-foreground">
                    Tap the heart on any word in Browse to save it here, then review with Flashcards or Quiz.
                  </p>
                </div>
              )}

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((word, i) => (
                  <motion.div
                    key={word.word}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.02, 0.4) }}
                    onClick={() => setFlipped(flipped === word.word ? null : word.word)}
                    className="p-5 rounded-2xl border border-border bg-card hover-lift cursor-pointer relative"
                  >
                    <div className="absolute top-3 right-3 flex items-center gap-1">
                      <button
                        onClick={e => { e.stopPropagation(); speak(word.word); }}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground"
                        title="Pronounce"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      {user && (
                        <button
                          onClick={e => { e.stopPropagation(); toggleVocabulary(word.word); }}
                          className="p-1.5 rounded-md hover:bg-muted"
                          title={isSaved(word.word) ? "Remove favourite" : "Add to favourites"}
                        >
                          <Heart className={`w-4 h-4 ${isSaved(word.word) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                        </button>
                      )}
                    </div>
                    <div className="flex gap-1 flex-wrap mb-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-muted text-xs font-medium text-muted-foreground">{word.category}</span>
                      {word.cefr && <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-xs font-medium text-primary">{word.cefr}</span>}
                      {word.pos && <span className="inline-block px-2 py-0.5 rounded bg-muted text-xs font-medium text-muted-foreground">{word.pos}</span>}
                    </div>
                    <h3 className="font-heading font-semibold text-lg leading-tight text-foreground pr-14">{word.word}</h3>
                    {word.pronunciation && <p className="text-xs text-muted-foreground font-mono">{word.pronunciation}</p>}
                    <p className="text-sm font-semibold text-primary mt-0.5 mb-2">🇺🇿 {word.uzbek}</p>
                    {flipped === word.word ? (
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">{word.meaning}</p>
                        <p className="text-sm italic text-muted-foreground">"{word.example}"</p>
                        {word.synonyms.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {word.synonyms.map(s => (
                              <span key={s} className="px-2 py-0.5 rounded bg-primary/10 text-xs text-primary font-medium">{s}</span>
                            ))}
                          </div>
                        )}
                        {word.collocations && word.collocations.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-foreground mb-1">Collocations</p>
                            <div className="flex gap-1 flex-wrap">
                              {word.collocations.map(c => (
                                <span key={c} className="px-2 py-0.5 rounded bg-muted text-xs text-muted-foreground">{c}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground">Tap to reveal meaning & example</p>
                    )}
                  </motion.div>
                ))}
              </div>
              {mode === "browse" && filtered.length === 0 && <p className="text-center text-muted-foreground py-12">{t("common.no_data")}</p>}
            </>
          )}

          {mode === "flashcards" && <Flashcards words={favouriteWords.length > 0 ? favouriteWords : vocabularyData} usingFavourites={favouriteWords.length > 0} />}
          {mode === "quiz" && <Quiz words={favouriteWords.length >= 4 ? favouriteWords : vocabularyData} usingFavourites={favouriteWords.length >= 4} />}
        </div>
      </section>
    </div>
  );
};

/* -------------------- Flashcards -------------------- */
const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const Flashcards = ({ words, usingFavourites }: { words: VocabWord[]; usingFavourites: boolean }) => {
  const [deck, setDeck] = useState<VocabWord[]>(() => shuffle(words));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [review, setReview] = useState<string[]>([]);

  useEffect(() => { setDeck(shuffle(words)); setIdx(0); setFlipped(false); setKnown([]); setReview([]); }, [words]);

  const current = deck[idx];
  const done = idx >= deck.length;

  useEffect(() => {
    if (done && deck.length > 0) {
      logActivity("vocabulary:flashcards", `Flashcards — ${deck.length} words`, known.length, deck.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const next = (mark: "known" | "review") => {
    if (!current) return;
    if (mark === "known") setKnown(k => [...k, current.word]);
    else setReview(r => [...r, current.word]);
    setFlipped(false);
    setIdx(i => i + 1);
  };

  const restart = (only: "all" | "review" = "all") => {
    const src = only === "review" ? words.filter(w => review.includes(w.word)) : words;
    setDeck(shuffle(src));
    setIdx(0); setFlipped(false); setKnown([]); setReview([]);
  };

  if (words.length === 0) {
    return (
      <div className="text-center py-16 max-w-md mx-auto">
        <Layers className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
        <p className="text-foreground font-semibold">No words available</p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto text-center p-8 rounded-3xl border border-border bg-card">
        <Sparkles className="w-10 h-10 mx-auto mb-3 text-primary" />
        <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Session complete!</h3>
        <p className="text-muted-foreground mb-6">
          You knew <span className="text-primary font-semibold">{known.length}</span> word{known.length !== 1 && "s"} and marked <span className="text-foreground font-semibold">{review.length}</span> for review.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={() => restart("all")} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium inline-flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Restart deck
          </button>
          {review.length > 0 && (
            <button onClick={() => restart("review")} className="px-5 py-2.5 rounded-xl border border-border bg-card text-foreground font-medium inline-flex items-center gap-2 hover:bg-muted">
              <Brain className="w-4 h-4" /> Review {review.length} tricky word{review.length !== 1 && "s"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
        <span>{usingFavourites ? "Reviewing your favourites" : "Reviewing all vocabulary"}</span>
        <span>{idx + 1} / {deck.length}</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted mb-6 overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${(idx / deck.length) * 100}%` }} />
      </div>

      <div className="relative [perspective:1200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.word}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative w-full min-h-[320px] cursor-pointer"
            onClick={() => setFlipped(f => !f)}
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.5 }}
              className="relative w-full min-h-[320px] [transform-style:preserve-3d]"
            >
              {/* Front */}
              <div className="absolute inset-0 [backface-visibility:hidden] rounded-3xl border-2 border-border bg-card p-8 flex flex-col items-center justify-center text-center shadow-lg">
                <span className="text-xs uppercase tracking-wider text-muted-foreground mb-4">{current.category}</span>
                <h3 className="text-4xl font-heading font-bold text-foreground mb-2">{current.word}</h3>
                <button
                  onClick={e => { e.stopPropagation(); speak(current.word); }}
                  className="mt-2 p-3 rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <p className="mt-6 text-sm text-muted-foreground">Tap the card to reveal meaning</p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl border-2 border-primary/30 bg-card p-8 flex flex-col justify-center shadow-lg">
                <p className="text-sm font-semibold text-primary mb-2">🇺🇿 {current.uzbek}</p>
                <p className="text-foreground mb-3">{current.meaning}</p>
                <p className="text-sm italic text-muted-foreground mb-4">"{current.example}"</p>
                <div className="flex gap-1.5 flex-wrap">
                  {current.synonyms.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded bg-primary/10 text-xs text-primary font-medium">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 mt-6">
        <button
          onClick={() => next("review")}
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-card text-foreground font-medium inline-flex items-center justify-center gap-2 hover:bg-muted"
        >
          <RotateCcw className="w-4 h-4" /> Still learning
        </button>
        <button
          onClick={() => setFlipped(f => !f)}
          className="px-4 py-3 rounded-xl border border-border bg-card text-foreground inline-flex items-center gap-2 hover:bg-muted"
          title="Flip"
        >
          <Shuffle className="w-4 h-4" />
        </button>
        <button
          onClick={() => next("known")}
          className="flex-1 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium inline-flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" /> I know it
        </button>
      </div>
    </div>
  );
};

/* -------------------- Quiz -------------------- */
const Quiz = ({ words, usingFavourites }: { words: VocabWord[]; usingFavourites: boolean }) => {
  const buildRound = () => shuffle(words).slice(0, Math.min(10, words.length));
  const [round, setRound] = useState<VocabWord[]>(() => buildRound());
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => { setRound(buildRound()); setIdx(0); setPicked(null); setScore(0); /* eslint-disable-next-line */ }, [words]);

  const current = round[idx];
  const done = idx >= round.length;

  useEffect(() => {
    if (done && round.length > 0) {
      logActivity("vocabulary:quiz", `Vocabulary quiz — ${round.length} questions`, score, round.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const options = useMemo(() => {
    if (!current) return [] as string[];
    const distractors = shuffle(vocabularyData.filter(w => w.word !== current.word)).slice(0, 3).map(w => w.meaning);
    return shuffle([current.meaning, ...distractors]);
  }, [current]);

  const pick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === current.meaning) setScore(s => s + 1);
  };

  const goNext = () => { setPicked(null); setIdx(i => i + 1); };
  const restart = () => { setRound(buildRound()); setIdx(0); setPicked(null); setScore(0); };

  if (words.length < 4) {
    return (
      <div className="text-center py-16 max-w-md mx-auto">
        <ListChecks className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
        <p className="text-foreground font-semibold mb-1">Not enough words</p>
        <p className="text-sm text-muted-foreground">Add at least 4 favourites, or use the full vocabulary quiz.</p>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / round.length) * 100);
    return (
      <div className="max-w-xl mx-auto text-center p-8 rounded-3xl border border-border bg-card">
        <Sparkles className="w-10 h-10 mx-auto mb-3 text-primary" />
        <h3 className="text-2xl font-heading font-bold text-foreground mb-1">Quiz complete!</h3>
        <p className="text-5xl font-heading font-black text-primary my-4">{score}<span className="text-2xl text-muted-foreground">/{round.length}</span></p>
        <p className="text-muted-foreground mb-6">Accuracy: {pct}%</p>
        <button onClick={restart} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> New quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
        <span>{usingFavourites ? "Favourites quiz" : "All vocabulary quiz"}</span>
        <span>Q {idx + 1} / {round.length} · Score {score}</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted mb-6 overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${(idx / round.length) * 100}%` }} />
      </div>

      <div className="p-6 rounded-3xl border border-border bg-card shadow-sm">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Choose the correct meaning</p>
        <div className="flex items-center gap-2 mb-6">
          <h3 className="text-3xl font-heading font-bold text-foreground">{current.word}</h3>
          <button onClick={() => speak(current.word)} className="p-2 rounded-md text-primary hover:bg-primary/10">
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <div className="grid gap-2.5">
          {options.map(opt => {
            const isCorrect = opt === current.meaning;
            const isPicked = picked === opt;
            const showState = picked !== null;
            const base = "text-left px-4 py-3 rounded-xl border text-sm transition-colors";
            const cls = !showState
              ? "bg-card border-border text-foreground hover:bg-muted"
              : isCorrect
                ? "bg-primary/10 border-primary text-foreground"
                : isPicked
                  ? "bg-destructive/10 border-destructive text-foreground"
                  : "bg-card border-border text-muted-foreground opacity-70";
            return (
              <button key={opt} onClick={() => pick(opt)} disabled={!!picked} className={`${base} ${cls} flex items-start gap-2`}>
                {showState && isCorrect && <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />}
                {showState && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground italic">"{current.example}"</p>
            <button onClick={goNext} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium inline-flex items-center gap-2 shrink-0">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vocabulary;
