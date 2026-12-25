import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { useUser } from "@/contexts/UserContext";

const TestingMode = () => (
  <div className="min-h-screen flex items-center justify-center bg-background px-4">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md w-full text-center p-10 rounded-2xl border border-border bg-card"
    >
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
        <ShieldAlert className="w-8 h-8 text-destructive" />
      </div>
      <h1 className="font-heading font-bold text-2xl mb-3">
        Website is currently in testing mode. Access is temporarily restricted.
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        Sign in with an authorized account to continue.
      </p>
      <Link
        to="/login"
        className="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
      >
        Sign in
      </Link>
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
