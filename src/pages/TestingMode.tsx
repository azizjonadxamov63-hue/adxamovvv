import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Send, LogIn, ArrowRight } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { TELEGRAM_URL } from "@/components/LockedOverlay";

const TestingMode = () => (
  <div className="min-h-screen flex items-center justify-center bg-background px-4 py-24">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md w-full text-center p-9 rounded-3xl border border-border bg-card shadow-lg"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
        <Lock className="w-8 h-8 text-primary" />
      </div>
      <span className="inline-block mb-3 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
        Invite-Only Platform
      </span>
      <h1 className="font-heading font-bold text-2xl mb-3">
        Access Restricted
      </h1>
      <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
        This page is available to authorized members only. Sign in with an approved account or request access from the administrator.
      </p>
      <div className="flex flex-col gap-3">
        <Link
          to="/login"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
        >
          <LogIn className="w-4 h-4" />
          Sign in
        </Link>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-background text-foreground font-semibold text-sm hover:bg-muted transition-colors"
        >
          <Send className="w-4 h-4 text-primary" />
          Get access from @adxamovv7
        </a>
        <Link
          to="/practice"
          className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Try free preview tests <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  </div>
);

export const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!user) return <TestingMode />;
  return <>{children}</>;
};

export default TestingMode;
