import { useMemo, useState } from "react";
import { CheckCircle2, ChevronRight, RotateCcw, Volume2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { type VocabWord } from "@/data/vocabularyData";
import { learningWords, quizOptions } from "@/lib/vocabularyLearning";
import { logActivity } from "@/lib/activityLog";

export function pronounce(word: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-GB";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function VocabularySession({ words, mode, onReview, uz }: { words: VocabWord[]; mode: "flashcards" | "quiz"; onReview: (word: string, known: boolean) => void; uz: boolean }) {
  const text = (en: string, local: string) => uz ? local : en;
  const makeDeck = () => [...words].map(value => ({value, order: Math.random()})).sort((a,b) => a.order-b.order).slice(0,10).map(item => item.value);
  const [deck, setDeck] = useState(makeDeck);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const current = deck[index];
  const options = useMemo(() => current ? quizOptions(current, learningWords) : [], [current]);
  const restart = () => { setDeck(makeDeck()); setIndex(0); setRevealed(false); setPicked(null); setScore(0); };
  const advance = (known: boolean, alreadyRecorded = false) => {
    if (!current) return;
    if (!alreadyRecorded) { onReview(current.word, known); if(known) setScore(value => value+1); }
    if(index+1 === deck.length) logActivity(`vocabulary:${mode}`, `Vocabulary ${mode} — ${deck.length} words`, score + Number(known && !alreadyRecorded), deck.length);
    setIndex(value => value+1); setRevealed(false); setPicked(null);
  };
  const pick = (option: string) => {
    if(picked || !current) return;
    setPicked(option);
    const known = option === current.meaning;
    onReview(current.word, known);
    if(known) setScore(value => value+1);
  };
  if(!deck.length) return <div className="py-16 text-center"><Layers className="mx-auto mb-4 text-primary"/><h2 className="text-xl font-semibold">{text("No words in this collection", "Bu to‘plamda so‘zlar yo‘q")}</h2></div>;
  if(!current) return <div className="mx-auto max-w-xl py-14 text-center learning-enter"><CheckCircle2 className="mx-auto mb-5 h-12 w-12 text-primary"/><h2 className="text-3xl font-bold">{text("Session complete", "Mashg‘ulot tugadi")}</h2><p className="my-6 text-5xl font-bold text-primary">{score}<span className="text-xl text-muted-foreground"> / {deck.length}</span></p><p className="mb-6 text-muted-foreground">{text("Review schedule updated", "Takrorlash jadvali yangilandi")} · {Math.round(score/deck.length*100)}%</p><Button onClick={restart}><RotateCcw/>{text("New session", "Yangi mashg‘ulot")}</Button></div>;
  return <div className="mx-auto max-w-2xl py-6">
    <div className="mb-3 flex justify-between text-sm text-muted-foreground"><span>{mode === "quiz" ? text("Meaning challenge", "Ma’no testi") : text("Recall & review", "Eslash va takrorlash")}</span><span>{index+1} / {deck.length}</span></div>
    <Progress value={index/deck.length*100} className="mb-6 h-1.5"/>
    <div key={current.word} className="learning-enter rounded-lg border border-border bg-card p-6 sm:p-10">
      <div className="mb-6 flex items-center justify-between"><span className="text-xs font-medium text-primary">{current.category} {current.cefr && `· ${current.cefr}`}</span><Button variant="ghost" size="icon" title={text("Pronounce", "Talaffuz")} aria-label={text("Pronounce", "Talaffuz")} onClick={() => pronounce(current.word)}><Volume2/></Button></div>
      <h2 className="break-words text-3xl font-bold sm:text-4xl">{current.word}</h2>
      {current.pronunciation && <p className="mt-2 text-sm text-muted-foreground">{current.pronunciation}</p>}
      {mode === "flashcards" ? <div className="mt-8 min-h-40">
        {revealed ? <div className="learning-enter space-y-4"><p className="font-semibold text-primary">{current.uzbek}</p><p>{current.meaning}</p><p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">{current.example}</p></div> : <Button variant="outline" onClick={() => setRevealed(true)}><Layers/>{text("Reveal meaning", "Ma’nosini ochish")}</Button>}
      </div> : <div className="mt-8 grid gap-3">{options.map((option,i) => <Button key={option} disabled={picked !== null} variant="outline" onClick={() => pick(option)} className={`h-auto min-h-14 justify-start whitespace-normal py-4 text-left ${picked && option === current.meaning ? "border-primary bg-primary/10" : picked === option ? "border-destructive bg-destructive/10" : ""}`}><span className="mr-2 text-muted-foreground">{String.fromCharCode(65+i)}</span>{option}</Button>)}</div>}
      {picked && <div className="mt-6 space-y-2 learning-enter" aria-live="polite"><p className="font-semibold text-primary">{picked === current.meaning ? text("Correct!", "To‘g‘ri!") : text("Keep learning — the correct meaning is highlighted.", "Takrorlang — to‘g‘ri ma’no belgilandi.")}</p><p className="text-sm">{current.uzbek}</p><p className="text-sm text-muted-foreground">{current.example}</p></div>}
    </div>
    <div className="mt-6 flex flex-wrap justify-end gap-3">{mode === "flashcards" && revealed ? <><Button variant="outline" onClick={() => advance(false)}><RotateCcw/>{text("Still learning", "Hali o‘rganyapman")}</Button><Button onClick={() => advance(true)}><CheckCircle2/>{text("I know it", "Bilaman")}</Button></> : mode === "quiz" && picked ? <Button onClick={() => advance(picked === current.meaning, true)}>{text("Next", "Keyingi")}<ChevronRight/></Button> : null}</div>
  </div>;
}