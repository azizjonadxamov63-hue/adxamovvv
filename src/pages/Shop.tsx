import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, LockKeyhole, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import LearningHeader from "@/components/LearningHeader";

export default function Shop() {
  return <main className="learning-page min-h-screen pt-16">
    <LearningHeader eyebrow="Something worth working towards" title="Our Shop Is Launching Soon!" description="Coming Soon — a new chapter for your IELTS rewards." count="Learning continues. Your earned coins stay yours."/>
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="max-w-2xl"><ShoppingBag className="mb-6 h-12 w-12 text-primary"/><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Coming soon</p><h2 className="text-3xl font-bold">Good things are in preparation.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Our reward shop is taking a short break while we prepare what comes next. Keep practising, building your skills, and collecting coins.</p>
      <div className="my-8 flex flex-col gap-5 border-y border-border py-6 sm:flex-row"><p className="flex items-center gap-3 text-sm"><Coins className="h-5 w-5 text-primary"/>Existing coins are preserved</p><p className="flex items-center gap-3 text-sm"><LockKeyhole className="h-5 w-5 text-primary"/>Purchases and redemption paused</p></div>
      <Button asChild><Link to="/practice">Back to practice <ArrowRight className="ml-2 h-4 w-4"/></Link></Button></div>
    </section>
  </main>;
}
