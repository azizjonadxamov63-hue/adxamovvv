import { useMemo, useState } from "react";
import { Search, Bookmark, BookmarkCheck, Copy, Check, Volume2, Square, Columns2, PenLine, Lightbulb, ArrowLeft, Star, Sparkles } from "lucide-react";
import LearningHeader from "@/components/LearningHeader";
import { libraryAnswers, categoryLabels, type LibraryAnswer, type MACategory, type Phrase } from "@/data/modelAnswerLibrary";
import { modelAnswers as legacyTips } from "@/data/modelAnswers";
import { useLearningStorage } from "@/hooks/useLearningStorage";
import { logActivity } from "@/lib/activityLog";

type Tab = "all" | MACategory | "saved" | "tips";
const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  ...(Object.keys(categoryLabels) as MACategory[]).map(id => ({ id, label: categoryLabels[id] })),
  { id: "saved", label: "Bookmarked" },
  { id: "tips", label: "Strategy Tips" },
];
const phraseColor: Record<Phrase["type"], string> = {
  vocabulary: "bg-primary/15 text-foreground",
  linking: "bg-accent text-accent-foreground",
  grammar: "bg-secondary text-secondary-foreground",
  topic: "bg-muted text-foreground",
};
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function Highlighted({ text, phrases, onPick }: { text: string; phrases: Phrase[]; onPick: (p: Phrase) => void }) {
  const sorted = [...phrases].sort((a, b) => b.text.length - a.text.length);
  if (!sorted.length) return <>{text}</>;
  const esc = sorted.map(p => p.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${esc.join("|")})`, "gi"));
  return <>{parts.map((part, i) => {
    const p = sorted.find(x => x.text.toLowerCase() === part.toLowerCase());
    return p ? <button key={i} type="button" onClick={() => onPick(p)} className={`rounded px-0.5 underline decoration-primary/50 decoration-dotted underline-offset-4 ${phraseColor[p.type]}`}>{part}</button> : <span key={i}>{part}</span>;
  })}</>;
}

export default function ModelAnswers() {
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [band, setBand] = useState<number | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [compare, setCompare] = useState(false);
  const [practice, setPractice] = useState(false);
  const [phrase, setPhrase] = useState<Phrase | null>(null);
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [bookmarks, setBookmarks] = useLearningStorage<string[]>("model-bookmarks", []);
  const [savedPhrases, setSavedPhrases] = useLearningStorage<Phrase[]>("model-phrases", []);
  const [viewed, setViewed] = useLearningStorage<string[]>("model-viewed", []);
  const [drafts, setDrafts] = useLearningStorage<Record<string, string>>("model-drafts", {});

  const list = useMemo(() => libraryAnswers.filter(a => {
    if (tab === "saved" && !bookmarks.includes(a.id)) return false;
    if (tab !== "all" && tab !== "saved" && tab !== "tips" && a.category !== tab) return false;
    if (band !== "all" && a.band !== band) return false;
    const q = query.toLowerCase();
    return !q || [a.topic, a.questionType, a.question, categoryLabels[a.category]].some(s => s.toLowerCase().includes(q));
  }), [tab, band, query, bookmarks]);

  const open = libraryAnswers.find(a => a.id === openId) ?? null;
  const siblings = open ? libraryAnswers.filter(a => a.group === open.group).sort((a, b) => a.band - b.band) : [];
  const toggle = (id: string) => setBookmarks(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);
  const openAnswer = (a: LibraryAnswer) => {
    setOpenId(a.id); setCompare(false); setPractice(false); setPhrase(null);
    if (!viewed.includes(a.id)) setViewed(v => [...v, a.id]);
    logActivity("models:review", `${categoryLabels[a.category]} – ${a.topic} (Band ${a.band})`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const copy = async (t: string) => { await navigator.clipboard?.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const speak = (t: string) => {
    if (!("speechSynthesis" in window)) return;
    if (speaking) { speechSynthesis.cancel(); setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = 0.95; u.onend = () => setSpeaking(false);
    speechSynthesis.speak(u); setSpeaking(true);
  };
  const savePhrase = (p: Phrase) => setSavedPhrases(s => s.some(x => x.text === p.text) ? s : [...s, p]);
  const progress = Math.round((viewed.length / libraryAnswers.length) * 100);

  return <div className="learning-page min-h-screen pt-16">
    <LearningHeader eyebrow="Model answer library" title="Learn from answers at every band" description="Compare Band 6 to Band 9 answers, tap highlighted phrases, bookmark favourites and practise writing your own version." count={`${libraryAnswers.length} model answers · ${legacyTips.length} strategy guides`} />
    <main className="mx-auto max-w-6xl px-5 py-8">
      <section className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["Studied", `${viewed.length}/${libraryAnswers.length}`], ["Progress", `${progress}%`], ["Bookmarked", bookmarks.length], ["Saved phrases", savedPhrases.length]].map(([l, v]) =>
          <div key={l as string} className="rounded-xl border border-border bg-card p-4"><p className="text-xs text-muted-foreground">{l}</p><p className="mt-1 text-2xl font-bold">{v}</p></div>)}
      </section>

      {open ? <article className="learning-enter">
        <button onClick={() => { setOpenId(null); speechSynthesis?.cancel(); setSpeaking(false); }} className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Back to library</button>
        <div className="rounded-2xl border border-border bg-card p-5 md:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">Band {open.band}</span>
            <span className="rounded-full bg-muted px-3 py-1">{categoryLabels[open.category]}</span>
            <span className="rounded-full bg-muted px-3 py-1">{open.questionType}</span>
            <span className="rounded-full bg-muted px-3 py-1">{open.topic}</span>
            <span className="text-muted-foreground">{words(open.answer)} words</span>
          </div>
          <p className="mt-4 rounded-xl border-l-4 border-primary bg-muted/60 p-4 text-sm leading-relaxed"><strong>Question: </strong>{open.question}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => toggle(open.id)} className="btn-tool">{bookmarks.includes(open.id) ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}{bookmarks.includes(open.id) ? "Bookmarked" : "Bookmark"}</button>
            <button onClick={() => copy(open.answer)} className="btn-tool">{copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy"}</button>
            <button onClick={() => speak(open.answer)} className="btn-tool">{speaking ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}{speaking ? "Stop" : "Listen"}</button>
            {siblings.length > 1 && <button onClick={() => { setCompare(!compare); setPractice(false); }} className={`btn-tool ${compare ? "border-primary text-primary" : ""}`}><Columns2 className="h-4 w-4" />Compare bands</button>}
            <button onClick={() => { setPractice(!practice); setCompare(false); }} className={`btn-tool ${practice ? "border-primary text-primary" : ""}`}><PenLine className="h-4 w-4" />Practise it</button>
          </div>

          {compare ? <div className={`mt-6 grid gap-4 ${siblings.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {siblings.map(s => <div key={s.id} className={`rounded-xl border p-4 ${s.id === open.id ? "border-primary" : "border-border"}`}>
              <p className="mb-2 text-sm font-bold text-primary">Band {s.band} · {words(s.answer)} words</p>
              <p className="whitespace-pre-line text-sm leading-relaxed">{s.answer}</p>
              <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">{s.feedback}</p>
            </div>)}
          </div> : practice ? <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold">Your answer <span className="font-normal text-muted-foreground">· {words(drafts[open.id] ?? "")} words · saved automatically</span></p>
              <textarea value={drafts[open.id] ?? ""} onChange={e => setDrafts(d => ({ ...d, [open.id]: e.target.value }))} rows={16} placeholder="Write your own answer, then compare it with the model and try to use the key phrases…" className="w-full rounded-xl border border-border bg-background p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary/30" />
              <p className="mt-2 text-xs text-muted-foreground">Key phrases used: {open.phrases.filter(p => (drafts[open.id] ?? "").toLowerCase().includes(p.text.toLowerCase())).length}/{open.phrases.length}</p>
            </div>
            <div className="rounded-xl border border-border p-4"><p className="mb-2 text-sm font-bold text-primary">Model · Band {open.band}</p><p className="whitespace-pre-line text-sm leading-relaxed">{open.answer}</p></div>
          </div> : <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
            <div>
              <p className="whitespace-pre-line text-[15px] leading-8"><Highlighted text={open.answer} phrases={open.phrases} onPick={setPhrase} /></p>
              <div className="mt-6 rounded-xl bg-muted/60 p-4"><p className="mb-1 flex items-center gap-2 text-sm font-bold"><Star className="h-4 w-4 text-primary" />Examiner feedback</p><p className="text-sm leading-relaxed text-muted-foreground">{open.feedback}</p></div>
              {open.criteria && <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {([["Task Response", open.criteria.taskResponse], ["Coherence & Cohesion", open.criteria.coherence], ["Lexical Resource", open.criteria.lexical], ["Grammar", open.criteria.grammar]] as const).map(([k, v]) => <div key={k} className="rounded-xl border border-border p-3"><p className="text-xs font-bold text-primary">{k}</p><p className="mt-1 text-sm text-muted-foreground">{v}</p></div>)}
              </div>}
            </div>
            <aside className="space-y-3">
              <div className="rounded-xl border border-primary/40 p-4">
                {phrase ? <>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{phrase.type}</p>
                  <p className="mt-1 font-bold">{phrase.text}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{phrase.meaning}</p>
                  <p className="mt-2 text-sm italic">“{phrase.example}”</p>
                  <button onClick={() => savePhrase(phrase)} className="btn-tool mt-3 w-full justify-center">{savedPhrases.some(x => x.text === phrase.text) ? <><Check className="h-4 w-4 text-primary" />Saved</> : <><Sparkles className="h-4 w-4" />Save phrase</>}</button>
                </> : <p className="text-sm text-muted-foreground"><Lightbulb className="mb-2 h-5 w-5 text-primary" />Tap any highlighted phrase to see its meaning, an extra example, and save it to your phrase bank.</p>}
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="mb-2 text-sm font-bold">Key phrases ({open.phrases.length})</p>
                <div className="flex flex-wrap gap-1.5">{open.phrases.map(p => <button key={p.text} onClick={() => setPhrase(p)} className={`rounded-md px-2 py-1 text-xs ${phraseColor[p.type]}`}>{p.text}</button>)}</div>
              </div>
            </aside>
          </div>}
        </div>
      </article> : <>
        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          {tabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${tab === t.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{t.label}</button>)}
        </div>
        {tab === "tips" ? <div className="grid gap-4 md:grid-cols-2">
          {legacyTips.map(t => <details key={t.id} className="rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer font-semibold">{t.title}{t.band && <span className="ml-2 rounded bg-primary px-2 py-0.5 text-xs text-primary-foreground">Band {t.band}</span>}</summary>
            <pre className="mt-3 whitespace-pre-wrap font-body text-sm leading-relaxed text-muted-foreground">{t.content}</pre>
          </details>)}
        </div> : <>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search topic, question type or keyword…" className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" /></div>
            <div className="flex gap-1.5">{(["all", 6, 7, 8, 9] as const).map(b => <button key={b} onClick={() => setBand(b)} className={`rounded-lg px-3 py-2 text-sm font-medium ${band === b ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>{b === "all" ? "Any band" : b}</button>)}</div>
          </div>
          {savedPhrases.length > 0 && tab === "saved" && <div className="mb-6 rounded-xl border border-border bg-card p-4">
            <p className="mb-2 text-sm font-bold">My phrase bank</p>
            <div className="flex flex-wrap gap-2">{savedPhrases.map(p => <span key={p.text} className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs ${phraseColor[p.type]}`} title={p.meaning}>{p.text}<button aria-label={`Remove ${p.text}`} onClick={() => setSavedPhrases(s => s.filter(x => x.text !== p.text))} className="ml-1 text-muted-foreground hover:text-primary">×</button></span>)}</div>
          </div>}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map(a => <div key={a.id} className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">Band {a.band}</span>
                <button aria-label="Bookmark" onClick={() => toggle(a.id)}>{bookmarks.includes(a.id) ? <BookmarkCheck className="h-5 w-5 text-primary" /> : <Bookmark className="h-5 w-5 text-muted-foreground" />}</button>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{categoryLabels[a.category]} · {a.questionType}</p>
              <h3 className="mt-1 font-bold">{a.topic}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{a.question}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{words(a.answer)} words · {a.phrases.length} phrases{viewed.includes(a.id) && " · ✓ studied"}</span>
                <button onClick={() => openAnswer(a)} className="font-semibold text-primary">Open →</button>
              </div>
            </div>)}
          </div>
          {list.length === 0 && <p className="py-12 text-center text-muted-foreground">{tab === "saved" ? "No bookmarks yet — tap the bookmark icon on any answer." : "No answers match your filters."}</p>}
        </>}
      </>}
    </main>
  </div>;
}
