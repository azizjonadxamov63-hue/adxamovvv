import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Headphones, BookOpen, BarChart3 } from "lucide-react";
import { getListeningBand, getReadingBand, getOverallBand } from "@/data/bandCalculators";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

const Calculators = () => {
  const { t } = useLanguage();
  const [listeningCorrect, setListeningCorrect] = useState("");
  const [readingCorrect, setReadingCorrect] = useState("");
  const [lBand, setLBand] = useState<number | null>(null);
  const [rBand, setRBand] = useState<number | null>(null);

  const [oL, setOL] = useState("");
  const [oR, setOR] = useState("");
  const [oW, setOW] = useState("");
  const [oS, setOS] = useState("");
  const [overall, setOverall] = useState<number | null>(null);

  const calcListening = () => {
    const n = parseInt(listeningCorrect);
    if (isNaN(n) || n < 0 || n > 40) { setLBand(-1); return; }
    setLBand(getListeningBand(n));
  };

  const calcReading = () => {
    const n = parseInt(readingCorrect);
    if (isNaN(n) || n < 0 || n > 40) { setRBand(-1); return; }
    setRBand(getReadingBand(n));
  };

  const calcOverall = () => {
    const vals = [oL, oR, oW, oS].map(Number);
    if (vals.some(v => isNaN(v) || v < 0 || v > 9)) { setOverall(-1); return; }
    setOverall(getOverallBand(vals[0], vals[1], vals[2], vals[3]));
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading badge="Calculators" title={t("nav.calculators")} subtitle="Calculate your IELTS band scores instantly" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Listening Calculator */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg">{t("calculator.listening")}</h3>
              </div>
              <label className="text-sm text-muted-foreground mb-2 block">Correct answers (0-40)</label>
              <input
                type="number" min="0" max="40" value={listeningCorrect}
                onChange={e => { setListeningCorrect(e.target.value); setLBand(null); }}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30 mb-3"
                placeholder="Enter number of correct answers"
              />
              <button onClick={calcListening} className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                Calculate Band
              </button>
              {lBand !== null && (
                <div className={`mt-4 p-4 rounded-xl text-center ${lBand === -1 ? "bg-destructive/10 text-destructive" : "bg-primary/10"}`}>
                  {lBand === -1 ? (
                    <p className="font-medium">Please enter a valid number between 0 and 40</p>
                  ) : (
                    <>
                      <p className="text-sm text-muted-foreground">Your Listening Band</p>
                      <p className="text-4xl font-heading font-bold text-primary">{lBand}</p>
                    </>
                  )}
                </div>
              )}
            </motion.div>

            {/* Reading Calculator */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg">{t("calculator.reading")}</h3>
              </div>
              <label className="text-sm text-muted-foreground mb-2 block">Correct answers (0-40)</label>
              <input
                type="number" min="0" max="40" value={readingCorrect}
                onChange={e => { setReadingCorrect(e.target.value); setRBand(null); }}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30 mb-3"
                placeholder="Enter number of correct answers"
              />
              <button onClick={calcReading} className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                Calculate Band
              </button>
              {rBand !== null && (
                <div className={`mt-4 p-4 rounded-xl text-center ${rBand === -1 ? "bg-destructive/10 text-destructive" : "bg-primary/10"}`}>
                  {rBand === -1 ? (
                    <p className="font-medium">Please enter a valid number between 0 and 40</p>
                  ) : (
                    <>
                      <p className="text-sm text-muted-foreground">Your Reading Band</p>
                      <p className="text-4xl font-heading font-bold text-primary">{rBand}</p>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          </div>

          {/* Overall Calculator */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg">{t("calculator.overall")}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {[
                { label: "Listening", val: oL, set: setOL },
                { label: "Reading", val: oR, set: setOR },
                { label: "Writing", val: oW, set: setOW },
                { label: "Speaking", val: oS, set: setOS },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-xs text-muted-foreground mb-1 block">{f.label} Band</label>
                  <input
                    type="number" min="0" max="9" step="0.5" value={f.val}
                    onChange={e => { f.set(e.target.value); setOverall(null); }}
                    className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-center font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="0-9"
                  />
                </div>
              ))}
            </div>
            <button onClick={calcOverall} className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
              Calculate Overall Band
            </button>
            {overall !== null && (
              <div className={`mt-4 p-6 rounded-xl text-center ${overall === -1 ? "bg-destructive/10 text-destructive" : "bg-primary/10"}`}>
                {overall === -1 ? (
                  <p className="font-medium">Please enter valid band scores (0-9, in 0.5 increments)</p>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground mb-1">Your Overall IELTS Band</p>
                    <p className="text-5xl font-heading font-bold text-primary">{overall}</p>
                  </>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Calculators;
