import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Brain, ChevronLeft, ChevronRight, Heart, Layers, Search, Sparkles, Volume2, Clock, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import LearningHeader from "@/components/LearningHeader";
import VocabularySession, { pronounce } from "@/components/VocabularySession";
import { vocabCategories, type VocabWord } from "@/data/vocabularyData";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLearningStorage } from "@/hooks/useLearningStorage";
import { dictionaryDefinition, useEnglishDictionary } from "@/hooks/useEnglishDictionary";
import { dueWords, learningWords, searchWords, wordKey } from "@/lib/vocabularyLearning";
import { scheduleReview, type ReviewState } from "@/lib/spacedReview";

type Mode = "explore" | "dictionary" | "saved" | "flashcards" | "quiz";
const PAGE_SIZE = 24;
export default function Vocabulary() {
  const { lang } = useLanguage();
  const uz = lang === "uz";
  const text = (en: string, local: string) => uz ? local : en;
  const { user, toggleVocabulary } = useUser();
  const [mode, setMode] = useState<Mode>("explore");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [letter, setLetter] = useState("All");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [definition, setDefinition] = useState("");
  const [definitionError, setDefinitionError] = useState(false);
  const [sessionSource, setSessionSource] = useState("topic");
  const [reviews, setReviews] = useLearningStorage<Record<string, ReviewState>>("vocabulary-review", {});
  const [guestSaved, setGuestSaved] = useLearningStorage<string[]>("vocabulary-saved", []);
  const dictionary = useEnglishDictionary(mode === "dictionary" || mode === "saved");
  const saved = user?.progress.savedVocabulary ?? guestSaved;
  const savedSet = useMemo(() => new Set(saved.map(wordKey)), [saved]);
  const isSaved = (word: string) => savedSet.has(wordKey(word));
  const toggle = (word: string) => { if(user) toggleVocabulary(word); else setGuestSaved(previous => previous.includes(word) ? previous.filter(item => item !== word) : [...previous,word]); };
  const favourites = useMemo(() => learningWords.filter(word => savedSet.has(wordKey(word.word))), [savedSet]);
  const due = dueWords(learningWords, reviews);
  const studied = Object.keys(reviews).length;
  const mastered = Object.values(reviews).filter(review => review.interval >= 4).length;
  const filtered = useMemo(() => learningWords.filter(word => (category === "All" || word.category === category) && (level === "All" || word.cefr === level) && (!query.trim() || [word.word,word.meaning,word.uzbek,...word.synonyms].some(value => value.toLowerCase().includes(query.trim().toLowerCase())))), [category,level,query]);
  const listed = mode === "dictionary" ? searchWords(dictionary.words,query,letter) : mode === "saved" ? saved.filter(word => word.toLowerCase().includes(query.toLowerCase())) : filtered.map(word => word.word);
  const sessionWords = sessionSource === "saved" ? favourites : sessionSource === "due" ? due : filtered;
  const dailyWord = learningWords[Math.floor(Date.now()/86400000) % learningWords.length];
  const detail = selected ? learningWords.find(word => wordKey(word.word) === wordKey(selected)) : undefined;
  useEffect(() => { setPage(0); }, [query,mode,category,level,letter]);
  useEffect(() => {
    setDefinition(""); setDefinitionError(false);
    if(!selected || detail) return;
    let active = true;
    dictionaryDefinition(selected).then(result => { if(active) { setDefinition(result ?? ""); setDefinitionError(!result); } }).catch(() => { if(active) setDefinitionError(true); });
    return () => {active = false;};
  }, [selected,detail]);
  const review = (word: string, known: boolean) => setReviews(previous => ({...previous,[wordKey(word)]:scheduleReview(previous[wordKey(word)],known)}));
  const start = (next: "flashcards" | "quiz", source = "topic") => {setSessionSource(source);setMode(next);};
  const tabs = [
    {id:"explore" as const, icon:BookOpen,label:text("IELTS collections","IELTS to‘plamlari")},
    {id:"dictionary" as const,icon:Globe2,label:text("English dictionary","Inglizcha lug‘at")},
    {id:"saved" as const,icon:Heart,label:text("Saved words","Saqlangan so‘zlar")},
    {id:"flashcards" as const,icon:Layers,label:text("Flashcards","Kartochkalar")},
    {id:"quiz" as const,icon:Brain,label:text("Quiz","Test")},
  ];
  return <main className="learning-page min-h-screen bg-background pt-20 text-foreground">
    <LearningHeader eyebrow={text("THE WORD STUDIO","SO‘ZLAR OLAMI")} title={text("Vocabulary","Lug‘at")} description={text("A new word. A stronger voice.","Yangi so‘z. Kuchliroq ifoda.")} count={text("102,118 dictionary entries · IELTS topic collections","102 118 lug‘at so‘zi · IELTS mavzu to‘plamlari")}/>
    <div className="mx-auto max-w-6xl px-5">
      <div className="grid grid-cols-2 gap-y-5 border-b border-border py-6 sm:grid-cols-4">{[{value:learningWords.length,label:text("IELTS words","IELTS so‘zlari")},{value:saved.length,label:text("Saved words","Saqlangan so‘zlar")},{value:studied,label:text("Words reviewed","Takrorlangan so‘zlar")},{value:mastered,label:text("Mastered","O‘zlashtirilgan")}].map(stat => <div key={stat.label} className="border-l-2 border-primary pl-4"><p className="text-2xl font-bold">{stat.value}</p><p className="mt-1 text-xs text-muted-foreground">{stat.label}</p></div>)}</div>
      {mode === "explore" && <div className="grid gap-8 border-b border-border py-8 md:grid-cols-[1.3fr_1fr]">
        <div><p className="mb-3 flex items-center gap-2 text-xs font-semibold text-primary"><Sparkles className="h-4 w-4"/>{text("WORD OF THE DAY","KUN SO‘ZI")}</p><div className="flex items-center gap-3"><h2 className="break-words text-3xl font-bold">{dailyWord.word}</h2><Button size="icon" variant="ghost" title="Pronounce" aria-label="Pronounce daily word" onClick={() => pronounce(dailyWord.word)}><Volume2/></Button></div><p className="mt-2 font-medium text-primary">{dailyWord.uzbek}</p><p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{dailyWord.meaning}</p><Button variant="link" className="mt-3 px-0" onClick={() => setSelected(dailyWord.word)}>{text("Explore this word","So‘zni o‘rganish")}<ArrowUpRight/></Button></div>
        <div className="border-l-2 border-border pl-5"><p className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Clock className="h-4 w-4"/>{text("YOUR NEXT SESSION","KEYINGI MASHG‘ULOT")}</p><h2 className="mt-3 text-xl font-semibold">{due.length ? text(`${due.length} words ready for review`,`${due.length} so‘z takrorlashga tayyor`) : text("Ten words. Fresh momentum.","O‘nta so‘z. Yangi qadam.")}</h2><div className="mt-5 flex flex-wrap gap-3"><Button onClick={() => start("flashcards",due.length ? "due":"topic")}><Layers/>{text("Start review","Takrorlashni boshlash")}</Button><Button variant="outline" onClick={() => start("quiz")}><Brain/>{text("Quick quiz","Tezkor test")}</Button></div></div>
      </div>}
      <div role="tablist" aria-label={text("Vocabulary modes","Lug‘at bo‘limlari")} className="flex gap-1 overflow-x-auto border-b border-border py-4">{tabs.map(({id,icon:Icon,label}) => <Button role="tab" aria-selected={mode === id} key={id} variant={mode === id ? "default":"ghost"} className="shrink-0" onClick={() => {setMode(id);setQuery("");}}><Icon/>{label}{id === "saved" && ` (${saved.length})`}</Button>)}</div>
      {(mode === "flashcards" || mode === "quiz") ? <><div className="flex flex-wrap items-center justify-between gap-3 pt-6"><Select value={sessionSource} onValueChange={setSessionSource}><SelectTrigger aria-label="Session collection" className="w-56"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="topic">{text("Current IELTS collection","Joriy IELTS to‘plami")}</SelectItem><SelectItem value="saved">{text("Saved IELTS words","Saqlangan IELTS so‘zlari")} ({favourites.length})</SelectItem><SelectItem value="due">{text("Due for review","Takrorlash vaqti keldi")} ({due.length})</SelectItem></SelectContent></Select><span className="text-xs text-muted-foreground">{text("10 words per session","Har mashg‘ulotda 10 so‘z")}</span></div><VocabularySession key={`${mode}:${sessionSource}:${category}:${level}:${user?.id ?? "guest"}`} words={sessionWords} mode={mode} onReview={review} uz={uz}/></> : <>
        <div className="flex flex-col gap-3 py-6 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/><Input aria-label="Search vocabulary" value={query} onChange={event => setQuery(event.target.value)} placeholder={text(mode === "dictionary" ? "Search 102,118 English entries…":"Search words, meanings or Uzbek…", "So‘z yoki ma’nosini qidiring…")} className="pl-10"/></div>{mode === "explore" && <><Select value={category} onValueChange={setCategory}><SelectTrigger aria-label="Topic" className="sm:w-44"><SelectValue/></SelectTrigger><SelectContent>{vocabCategories.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select><Select value={level} onValueChange={setLevel}><SelectTrigger aria-label="Level" className="sm:w-36"><SelectValue/></SelectTrigger><SelectContent>{["All","B1","B2","C1","C2"].map(item => <SelectItem key={item} value={item}>{item === "All" ? text("All levels","Barcha darajalar"):item}</SelectItem>)}</SelectContent></Select></>}</div>
        {mode === "dictionary" && <><p className="mb-4 text-xs leading-relaxed text-muted-foreground">{text("Webster’s historical English dictionary. Some entries are dated; IELTS collections include modern examples and Uzbek meanings. This is a large dictionary, not every English word.","Webster tarixiy inglizcha lug‘ati. Ayrim izohlar eskirgan; IELTS to‘plamlarida zamonaviy misollar va o‘zbekcha ma’nolar bor. Lug‘at barcha inglizcha so‘zlarni qamramaydi.")}</p><div className="mb-5 flex flex-wrap gap-1">{["All",..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(item => <Button key={item} size="sm" variant={letter === item ? "default":"ghost"} onClick={() => setLetter(item)} aria-label={`Letter ${item}`}>{item}</Button>)}</div>{dictionary.error ? <div className="py-8 text-center"><p>{text("Dictionary could not load.","Lug‘at yuklanmadi.")}</p><Button variant="outline" onClick={dictionary.retry}>{text("Try again","Qayta urinish")}</Button></div> : !dictionary.words.length ? <p className="py-10 text-center" role="status">{text("Loading dictionary…","Lug‘at yuklanmoqda…")}</p> : null}</>}
        {mode === "explore" && !query && category === "All" && level === "All" && <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">{["Academic","Environment","Technology","Daily English"].map((topic,i) => <Button key={topic} variant="outline" onClick={() => setCategory(topic)} className="h-auto min-h-24 flex-col items-start gap-2 whitespace-normal p-4 text-left"><span className="text-xs text-primary">0{i+1} / {learningWords.filter(word => word.category === topic).length} {text("words","so‘z")}</span><span className="flex w-full items-center justify-between gap-2 font-semibold">{topic}<ArrowUpRight className="shrink-0"/></span></Button>)}</div>}
        <div className="mb-4 flex items-center justify-between gap-3"><p className="text-xs text-muted-foreground">{listed.length.toLocaleString()} {text("words","so‘z")}</p>{mode === "explore" && <Button size="sm" variant="ghost" onClick={() => start("flashcards")}><Layers/>{text("Study collection","To‘plamni o‘rganish")}</Button>}</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{listed.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(word => {
          const entry = learningWords.find(item => wordKey(item.word) === wordKey(word));
          return <article key={word} className="learning-enter group flex min-h-40 flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"><div className="mb-2 flex items-center justify-between"><span className="text-xs text-muted-foreground">{entry ? `${entry.category}${entry.cefr ? ` · ${entry.cefr}`:""}` : text("ENGLISH DICTIONARY","INGLIZCHA LUG‘AT")}</span><Button size="icon" variant="ghost" className={`h-8 w-8 ${isSaved(word) ? "text-primary":"text-muted-foreground"}`} title={isSaved(word) ? "Remove favourite":"Add to favourites"} aria-label={`${isSaved(word) ? "Unsave":"Save"} ${word}`} onClick={() => toggle(word)}><Heart className={isSaved(word) ? "fill-primary":""}/></Button></div><Button variant="link" onClick={() => setSelected(word)} className="h-auto justify-start whitespace-normal break-words px-0 text-left text-xl font-semibold text-foreground">{word}</Button>{entry && <p className="mt-2 text-sm text-primary">{entry.uzbek}</p>}<div className="mt-auto flex items-center justify-between gap-3 pt-4"><Button variant="ghost" size="sm" className="px-0 text-xs text-muted-foreground" onClick={() => setSelected(word)}>{text("Word details","So‘z tafsilotlari")}<ArrowUpRight/></Button><Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground" title="Pronounce" aria-label={`Pronounce ${word}`} onClick={() => pronounce(word)}><Volume2/></Button></div></article>;
        })}</div>
        {!listed.length && mode !== "dictionary" && <div className="py-16 text-center"><BookOpen className="mx-auto mb-4 text-primary"/><h2 className="text-xl font-semibold">{text(mode === "saved" ? "Your collection starts here":"No matching words",mode === "saved" ? "To‘plamingiz shu yerdan boshlanadi":"So‘z topilmadi")}</h2><Button variant="link" onClick={() => {setMode("explore");setQuery("");setCategory("All");setLevel("All");}}>{text("Explore IELTS words","IELTS so‘zlarini ko‘rish")}</Button></div>}
        {listed.length > PAGE_SIZE && <div className="flex items-center justify-center gap-5 py-8"><Button variant="outline" size="icon" title="Previous page" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(value => value-1)}><ChevronLeft/></Button><span className="text-sm text-muted-foreground">{page+1} / {Math.ceil(listed.length/PAGE_SIZE)}</span><Button variant="outline" size="icon" title="Next page" aria-label="Next page" disabled={(page+1)*PAGE_SIZE >= listed.length} onClick={() => setPage(value => value+1)}><ChevronRight/></Button></div>}
      </>}
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground"><a href="https://www.gutenberg.org/ebooks/29765" target="_blank" rel="noreferrer" className="hover:text-primary">{text("Dictionary source: Webster / Project Gutenberg","Lug‘at manbasi: Webster / Project Gutenberg")}</a>{!user && <Link to="/login" className="text-primary">{text("Sign in for your personal collection","Shaxsiy to‘plam uchun kiring")}</Link>}</div>
    </div>
    <Dialog open={selected !== null} onOpenChange={open => {if(!open) setSelected(null);}}><DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg"><DialogTitle className="pr-8 text-3xl leading-tight break-words">{selected}</DialogTitle><DialogDescription>{detail ? `${detail.category} · ${detail.pos ?? "IELTS vocabulary"}` : text("Webster’s English dictionary","Webster inglizcha lug‘ati")}</DialogDescription><div className="flex items-center gap-2"><Button variant="outline" size="sm" onClick={() => selected && pronounce(selected)}><Volume2/>{text("Pronounce","Talaffuz")}</Button><Button variant={selected && isSaved(selected) ? "default":"outline"} size="sm" onClick={() => selected && toggle(selected)}><Heart/>{selected && isSaved(selected) ? text("Saved","Saqlandi"):text("Save word","Saqlash")}</Button></div>{detail ? <WordDetails word={detail} uz={uz}/> : <p className="whitespace-pre-line text-sm leading-relaxed">{definitionError ? text("This definition could not load. Close and reopen to retry.","Izoh yuklanmadi. Qayta ochib ko‘ring.") : definition || text("Loading definition…","Izoh yuklanmoqda…")}</p>}</DialogContent></Dialog>
  </main>;
}
function WordDetails({word,uz}: {word:VocabWord;uz:boolean}) {
  return <div className="space-y-5"><p className="text-sm text-muted-foreground">{word.pronunciation}</p><p className="text-lg font-semibold text-primary">{word.uzbek}</p><p className="leading-relaxed">{word.meaning}</p><div className="border-l-2 border-primary pl-4"><p className="mb-2 text-xs font-semibold text-muted-foreground">{uz ? "KONTEKSTDA":"IN CONTEXT"}</p><p className="text-sm leading-relaxed">{word.example}</p></div>{[{label:uz ? "Sinonimlar":"Synonyms",items:word.synonyms},{label:uz ? "Birikmalar":"Collocations",items:word.collocations},{label:uz ? "So‘z oilasi":"Word family",items:word.wordFamily?.filter(item => !["noun","verb","adjective","adverb"].includes(item))}].map(group => group.items?.length ? <div key={group.label}><h3 className="mb-2 text-sm font-semibold">{group.label}</h3><p className="text-sm leading-relaxed text-muted-foreground">{group.items.join(" · ")}</p></div>:null)}</div>;
}
