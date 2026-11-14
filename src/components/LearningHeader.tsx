import { NavLink } from "react-router-dom";
import { BookOpen, Layers, PenLine, ArrowUpRight } from "lucide-react";
import workspace from "@/assets/learning-workspace.jpg";

export default function LearningHeader({ title, eyebrow, description, count }: { title: string; eyebrow: string; description: string; count: string }) {
  return <>
    <header className="learning-masthead relative overflow-hidden border-b border-border">
      <img src={workspace} width={1536} height={512} alt="Open study notebook with a red pencil" className="absolute inset-0 h-full w-full object-cover" />
      <div className="learning-photo-cover absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 py-10 md:py-14">
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{eyebrow}</p>
        <h1 className="max-w-lg text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{description}</p>
        <p className="mt-6 flex items-center gap-2 text-xs font-semibold"><ArrowUpRight className="h-4 w-4 text-primary" />{count}</p>
      </div>
    </header>
    <nav aria-label="Learning sections" className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl gap-5 overflow-x-auto px-5">
        {[{ to: "/grammar", label: "Grammar", icon: BookOpen }, { to: "/vocabulary", label: "Vocabulary", icon: Layers }, { to: "/model-answers", label: "Model Answers", icon: PenLine }].map(({to,label,icon: Icon}) => <NavLink key={to} to={to} className={({isActive}) => `flex shrink-0 items-center gap-2 border-b-2 py-4 text-sm font-medium ${isActive ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}><Icon className="h-4 w-4" />{label}</NavLink>)}
      </div>
    </nav>
  </>;
}