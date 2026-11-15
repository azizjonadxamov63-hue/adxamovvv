import { useRef, useState } from "react";
import { BookOpen, ArrowRight, ArrowLeft, CheckCircle2, RotateCcw, Search, Target, Clock3, Sparkles } from "lucide-react";
import LearningHeader from "@/components/LearningHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { grammarLessons } from "@/data/grammarLessons";
import { questionsFor, normaliseAnswer, curriculumQuestions } from "@/data/grammarCurriculum";
import { useGrammarProgress } from "@/hooks/useGrammarProgress";
import { useLearningStorage } from "@/hooks/useLearningStorage";
import { useUser } from "@/contexts/UserContext";
import { logActivity } from "@/lib/activityLog";
import { awardCoins } from "@/lib/coins";

export default function Grammar() {
  const { stats, recordSession } = useGrammarProgress();
  const { user, addPoints, addPracticeHistory } = useUser();
  const [completed, setCompleted] = useLearningStorage<string[]>("grammar-lessons", []);
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All levels");
  const [topic, setTopic] = useState<string | null>(null);
  const [view, setView] = useState<"lesson" | "quiz" | "results">("lesson");
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const startTime = useRef(Date.now());
  const saved = useRef(false);
  const lesson = grammarLessons.find(l => l.topic === topic);
  const questions = topic ? questionsFor(topic) : [];
  const question = questions[index];
  const totals = Object.values(stats).reduce((a,s) => ({ attempts:a.attempts+s.attempts, correct:a.correct+s.correct }),{attempts:0,correct:0});
  function start() { setView("quiz"); setIndex(0); setInput(""); setChecked(false); setAnswers([]); saved.current=false; startTime.current=Date.now(); }
  function check(value = input) {
    if (checked || !value.trim() || !question) return;
    setInput(value); setChecked(true);
    const correct = normaliseAnswer(value) === normaliseAnswer(question.correctAnswer);
    setAnswers(a => [...a,correct]);
    if (correct) { awardCoins(`grammar:${question.id}`); if(user) addPoints(2); }
  }
  function persist() {
    if(saved.current || !answers.length || !topic) return;
    saved.current=true;
    const correct = answers.filter(Boolean).length;
    recordSession(topic,{attempts:answers.length,correct,timeSpent:Math.round((Date.now()-startTime.current)/1000)});
    logActivity("grammar:session",`Grammar drill — ${topic}`,correct,answers.length);
    if(answers.length===questions.length && user) addPracticeHistory({type:"Grammar",score:correct,total:questions.length});
  }
  function next() { if(index===questions.length-1) { persist(); setView("results"); } else { setIndex(i=>i+1); setInput(""); setChecked(false); } }
  return <main className="learning-page min-h-screen pt-16">
    <LearningHeader eyebrow="The grammar studio" title="Grammar, with purpose." description="Build accurate sentences. Develop your range. Put every rule to work in IELTS." count={`${grammarLessons.length} lessons · ${curriculumQuestions.length}+ exercises · Foundation to advanced`} />
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-10">
      {!lesson ? <>
        <div className="mb-10 grid grid-cols-3 divide-x divide-border border-b border-border pb-7">
          {[{icon:BookOpen,value:completed.length,label:"Lessons studied"},{icon:Target,value:`${totals.attempts ? Math.round(totals.correct/totals.attempts*100):0}%`,label:"Practice accuracy"},{icon:CheckCircle2,value:totals.attempts,label:"Answers checked"}].map(({icon:Icon,value,label})=><div key={label} className="px-3 first:pl-0"><Icon className="mb-2 h-4 w-4 text-primary"/><p className="text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-muted-foreground">{label}</p></div>)}
        </div>
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row"><div><h2 className="text-2xl font-semibold">Your learning path</h2><p className="mt-1 text-sm text-muted-foreground">Accuracy first. Complexity next.</p></div><div className="flex gap-2"><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/><Input aria-label="Search grammar lessons" placeholder="Find a topic" value={search} onChange={e=>setSearch(e.target.value)} className="pl-9"/></div><select aria-label="Grammar level" value={level} onChange={e=>setLevel(e.target.value)} className="rounded-md border border-input bg-background px-3 text-sm">{["All levels","Foundation","Developing","Advanced"].map(l=><option key={l}>{l}</option>)}</select></div></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {grammarLessons.filter(l=>(level==="All levels"||l.level===level)&&l.topic.toLowerCase().includes(search.toLowerCase())).map((l,i)=><article key={l.topic} className="learning-enter group flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"><div className="mb-5 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{l.level}</span><span className="text-xs text-primary">{completed.includes(l.topic)?<CheckCircle2 className="h-4 w-4"/>:String(i+1).padStart(2,"0")}</span></div><h3 className="text-lg font-semibold">{l.topic}</h3><p className="mb-5 mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{l.form}</p><div className="flex items-center justify-between border-t border-border pt-4"><span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="h-3 w-3"/>{questionsFor(l.topic).length} exercises</span><Button variant="ghost" size="sm" onClick={()=>{setTopic(l.topic);setView("lesson");}}>Open lesson <ArrowRight className="ml-2 h-4 w-4"/></Button></div></article>)}
        </div>
      </> : <div className="mx-auto max-w-3xl learning-enter">
        <Button variant="ghost" className="mb-6" onClick={()=>{if(view==="quiz") persist();setTopic(null);}}><ArrowLeft className="mr-2 h-4 w-4"/>All lessons</Button>
        <div className="mb-6 flex items-center justify-between gap-4"><div><p className="text-xs font-semibold uppercase text-primary">{lesson.level}</p><h2 className="mt-2 text-3xl font-bold">{lesson.topic}</h2></div><BookOpen className="h-8 w-8 text-primary"/></div>
        {view==="lesson" ? <>
          <div className="border-y border-border py-6"><h3 className="mb-3 text-lg font-semibold">The rule</h3><p className="mb-4 font-mono text-sm text-primary">{lesson.form}</p><p className="leading-relaxed">{lesson.rule}</p></div>
          <div className="py-6"><h3 className="mb-4 text-lg font-semibold">IELTS in context</h3><blockquote className="border-l-2 border-primary bg-muted/40 p-5 text-lg leading-relaxed">{lesson.example}</blockquote></div>
          <div className="border-y border-border py-6"><h3 className="mb-3 text-lg font-semibold">A common mistake</h3><p className="mb-2 text-destructive line-through">{lesson.mistake}</p><p className="flex items-start gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary"/>{lesson.example}</p><p className="mt-3 text-sm text-muted-foreground">{lesson.rule}</p></div>
          <div className="py-6"><h3 className="mb-4 text-lg font-semibold">From clear to sophisticated</h3><div className="grid gap-4 sm:grid-cols-2"><div><p className="mb-2 text-xs font-semibold text-muted-foreground">BAND 6-STYLE SENTENCE</p><p className="leading-relaxed">{lesson.example}</p></div><div className="border-l-2 border-primary pl-4"><p className="mb-2 text-xs font-semibold text-primary">BAND 9-STYLE SENTENCE</p><p className="leading-relaxed">{lesson.advanced}</p></div></div><p className="mt-4 text-xs text-muted-foreground">Illustrative sentence comparisons, not official scores. A full response is judged across all criteria; complexity alone does not raise a band.</p></div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-6"><Button variant="outline" onClick={()=>setCompleted(a=>a.includes(lesson.topic)?a:[...a,lesson.topic])}><CheckCircle2 className="mr-2 h-4 w-4"/>{completed.includes(lesson.topic)?"Lesson studied":"Mark lesson studied"}</Button><Button onClick={start}>Practise this topic <ArrowRight className="ml-2 h-4 w-4"/></Button></div>
        </> : view==="results" ? <div className="border-y border-border py-10 text-center"><Sparkles className="mx-auto mb-4 h-10 w-10 text-primary"/><h3 className="text-2xl font-bold">Practice complete</h3><p className="my-5 text-5xl font-bold text-primary">{answers.filter(Boolean).length}/{questions.length}</p><p>{Math.round(answers.filter(Boolean).length/questions.length*100)}% accuracy · {answers.filter(Boolean).length} correct · {answers.filter(a=>!a).length} incorrect</p><p className="mx-auto my-6 max-w-md text-muted-foreground">{answers.every(Boolean)?"Excellent accuracy. Try a more advanced topic, then apply these structures in a full IELTS answer.":"Revisit the rule and common mistake before retrying. Aim for accuracy before adding more complex structures."}</p><div className="flex justify-center gap-3"><Button variant="outline" onClick={()=>setView("lesson")}>Review lesson</Button><Button onClick={start}><RotateCcw className="mr-2 h-4 w-4"/>Retry</Button></div></div> : question ? <>
          <div className="mb-3 flex justify-between text-sm text-muted-foreground"><span>Question {index+1} of {questions.length}</span><span>{answers.filter(Boolean).length} correct</span></div><Progress value={index/questions.length*100} className="mb-7 h-1.5"/>
          <div key={question.id} className="learning-enter rounded-lg border border-border bg-card p-6 md:p-8"><p className="mb-3 text-xs uppercase text-primary">{question.type.replace(/_/g," ")}</p><h3 className="mb-6 text-xl leading-relaxed">{question.question}</h3>{question.options ? <div className="grid gap-3">{question.options.map((option,i)=><Button key={option} disabled={checked} variant="outline" onClick={()=>check(option)} className={`h-auto min-h-12 justify-start whitespace-normal py-3 text-left ${checked&&option===question.correctAnswer?"border-primary bg-primary/10":checked&&option===input?"border-destructive bg-destructive/10":""}`}><span className="mr-3 text-muted-foreground">{String.fromCharCode(65+i)}.</span>{option}</Button>)}</div>:<><Input aria-label="Your corrected sentence" placeholder="Write the corrected sentence" value={input} onChange={e=>setInput(e.target.value)} disabled={checked}/><Button className="mt-4" onClick={()=>check()} disabled={checked||!input.trim()}>Check answer</Button></>}
          {checked&&<div className="learning-enter mt-6 border-t border-border pt-5" role="status"><p className="mb-2 font-semibold text-primary">{answers[answers.length-1]?"Correct — well done.":`Correct answer: ${question.correctAnswer}`}</p><p className="text-sm leading-relaxed text-muted-foreground">{question.explanation}</p><Button onClick={next} className="mt-5">{index===questions.length-1?"See results":"Next question"}<ArrowRight className="ml-2 h-4 w-4"/></Button></div>}</div>
        </> : null}
      </div>}
    </div>
  </main>;
}
