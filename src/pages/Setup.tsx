import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, LogIn } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { bootstrapAdmin } from "@/lib/adminApi";

const Setup = () => {
  const { t } = useLanguage();
  const { user } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  if (user) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-muted-foreground">You are already signed in.</p>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
      setError("Username must be 3-32 letters, numbers, dots, dashes or underscores");
      return;
    }
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }
    if (password !== confirm) { setError("Passwords do not match"); return; }

    setBusy(true);
    const res = await bootstrapAdmin(username, password);
    setBusy(false);
    if (res.error) { setError(res.error); return; }
    setDone(true);
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="w-full max-w-md mx-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-2xl border border-border bg-card">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            <h1 className="font-heading font-bold text-2xl">Create Super Admin</h1>
            <p className="text-sm text-muted-foreground mt-1">
              One-time setup. This closes forever after the first admin is created.
            </p>
          </div>

          {done ? (
            <div className="text-center space-y-4">
              <p className="text-sm text-foreground">
                Super Admin account created. Sign in with your new credentials.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                <LogIn className="w-4 h-4" /> Go to sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Admin username</label>
                <input
                  type="text" value={username} onChange={e => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="superadmin"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Confirm password</label>
                <input
                  type={showPassword ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="••••••••"
                />
              </div>

              {error && <p className="text-sm text-destructive font-medium">{error}</p>}

              <button type="submit" disabled={busy} className="w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60">
                {busy ? "Creating..." : "Create Super Admin"}
              </button>
              <p className="text-xs text-muted-foreground text-center">Access is invite-only — accounts are created in the admin panel.</p>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Setup;
