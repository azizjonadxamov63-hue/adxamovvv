import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Coins, Send, Lock, CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/contexts/UserContext";
import SectionHeading from "@/components/SectionHeading";
import { COINS_EVENT, fetchBalance } from "@/lib/coins";

const COST = 1000;
const ITEM = "telegram_premium";

const Shop = () => {
  const { user } = useUser();
  const [balance, setBalance] = useState<number | null>(null);
  const [redeemed, setRedeemed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    try {
      setBalance(await fetchBalance(user.email));
      const { data } = await supabase.rpc("has_redeemed", { p_user: user.email, p_item: ITEM });
      setRedeemed(!!data);
    } catch (e: any) { setError(e.message); }
  }, [user]);

  useEffect(() => {
    load();
    window.addEventListener(COINS_EVENT, load);
    return () => window.removeEventListener(COINS_EVENT, load);
  }, [load]);

  const redeem = async () => {
    if (!user || busy || redeemed || (balance ?? 0) < COST) return;
    setBusy(true); setError(null);
    const { data, error } = await supabase.rpc("redeem_reward", { p_user: user.email, p_item: ITEM });
    if (error) { setError(error.message); setBusy(false); load(); return; }
    setBalance(data as number); setRedeemed(true);
    window.location.href = "https://t.me/adxamovv7";
  };

  const enough = (balance ?? 0) >= COST;

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-2xl">
          <SectionHeading badge="Shop" title="Shop" subtitle="Earn coins by practising and spend them on rewards." />

          {!user ? (
            <div className="p-6 rounded-2xl border border-border bg-card text-center">
              <p className="text-muted-foreground mb-4">Sign in to earn and spend coins.</p>
              <Link to="/login" className="inline-block px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold">Sign in</Link>
            </div>
          ) : (
            <>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-3 mb-8 p-5 rounded-2xl border-2 border-primary/20 bg-card">
                <Coins className="w-7 h-7 text-primary" />
                <span className="text-3xl font-heading font-bold text-primary">{balance ?? "…"}</span>
                <span className="text-muted-foreground font-medium">coins</span>
              </motion.div>

              <div className="grid gap-2 mb-8 text-sm text-muted-foreground p-4 rounded-2xl border border-border bg-card">
                <p className="font-heading font-semibold text-foreground">How to earn</p>
                <p>• Completed IELTS test (Reading, Listening, Writing, Speaking): <b className="text-foreground">10 coins</b></p>
                <p>• Daily Question correct answer: <b className="text-foreground">5 coins</b></p>
                <p>• Grammar exercise correct answer: <b className="text-foreground">5 coins</b></p>
              </div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Send className="w-6 h-6 text-primary" /></div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg">Telegram Premium</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1"><Coins className="w-4 h-4" /> 1,000 coins</p>
                  </div>
                </div>
                {redeemed ? (
                  <a href="https://t.me/adxamovv7" className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border font-semibold">
                    <CheckCircle className="w-4 h-4 text-primary" /> Redeemed — contact @adxamovv7
                  </a>
                ) : enough ? (
                  <button onClick={redeem} disabled={busy}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-60">
                    {busy && <Loader2 className="w-4 h-4 animate-spin" />} Redeem
                  </button>
                ) : (
                  <button disabled className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-muted text-muted-foreground font-semibold cursor-not-allowed">
                    <Lock className="w-4 h-4" /> Not enough coins
                  </button>
                )}
                {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
              </motion.div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Shop;
