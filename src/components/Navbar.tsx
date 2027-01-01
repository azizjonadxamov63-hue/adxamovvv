import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Snowflake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeLangSwitcher from "./ThemeLangSwitcher";
import { getSnowEnabled, toggleSnowEnabled, SNOW_EVENT } from "./WinterTheme";
import { useUser } from "@/contexts/UserContext";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [snowOn, setSnowOn] = useState(getSnowEnabled);
  const location = useLocation();
  const { user, logout } = useUser();
  const { t } = useLanguage();

  useEffect(() => {
    const sync = () => setSnowOn(getSnowEnabled());
    window.addEventListener(SNOW_EVENT, sync);
    return () => window.removeEventListener(SNOW_EVENT, sync);
  }, []);

  const publicLinks = [
    { label: t("nav.home"), path: "/" },
    { label: t("nav.about"), path: "/about" },
    { label: t("nav.pricing"), path: "/capabilities" },
    { label: t("nav.practice"), path: "/practice" },
  ];

  const navLinks = user ? [
    { label: t("nav.home"), path: "/" },
    { label: t("nav.pricing"), path: "/capabilities" },
    { label: t("nav.about"), path: "/about" },
    { label: t("nav.tools"), path: "/tools" },
    { label: t("nav.practice"), path: "/practice" },
    { label: t("nav.vocabulary"), path: "/vocabulary" },
    { label: t("nav.grammar"), path: "/grammar" },
    { label: t("nav.daily"), path: "/daily-challenge" },
    { label: t("nav.contact"), path: "/contact" },
  ] : publicLinks;

  const moreLinks = user ? [
    { label: t("nav.speaking_gen"), path: "/speaking-generator" },
    { label: t("nav.models"), path: "/model-answers" },
    { label: t("nav.shop"), path: "/shop" },
    { label: t("nav.analysis"), path: "/mistake-analysis" },
  ] : [];

  const adminLinks = user?.role === "admin" ? [{ label: "Admin Panel", path: "/admin" }] : [];
  const allLinks = [...navLinks, ...moreLinks, ...adminLinks];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass winter-nav-frost">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-18">
        <Link to="/" className="flex items-center gap-2 group">
          <Snowflake className="w-4 h-4 text-sky-400/90 shrink-0 winter-slow-spin" />
          <span className="font-heading font-bold text-lg tracking-tight">
            Adxamov's <span className="text-primary">IELTS</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0, 6).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {/* More dropdown (authorized users only) */}
          {user && (
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-colors flex items-center gap-1">
                More <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute right-0 top-full mt-1 w-52 rounded-xl border border-border bg-card shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="p-2">
                  {[...navLinks.slice(6), ...moreLinks, ...adminLinks].map(link => (
                    <Link key={link.path} to={link.path}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${location.pathname === link.path ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-muted"}`}
                    >{link.label}</Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => toggleSnowEnabled()}
            title={snowOn ? "Qorni o'chirish" : "Qorni yoqish"}
            aria-label={snowOn ? "Disable snow" : "Enable snow"}
            className={`p-2 rounded-lg transition-colors ${
              snowOn
                ? "text-sky-500 bg-sky-500/10 hover:bg-sky-500/20"
                : "text-foreground/50 hover:text-foreground hover:bg-muted"
            }`}
          >
            <Snowflake className="w-4 h-4" />
          </button>
          <ThemeLangSwitcher />
          {user ? (
            <div className="flex items-center gap-2 ml-2">
              {user.role === "admin" && (
                <Link to="/admin" className="px-3 py-2 rounded-lg text-xs font-semibold text-amber-600 dark:text-amber-400 hover:bg-muted transition-colors">
                  Admin Panel
                </Link>
              )}
              <Link to="/dashboard" className="px-3 py-2 rounded-lg text-xs font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                {t("nav.dashboard")}
              </Link>
              <button onClick={logout} className="px-3 py-2 rounded-lg text-xs font-medium text-foreground/70 hover:bg-muted transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="ml-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">
              Sign in
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => toggleSnowEnabled()}
            title={snowOn ? "Qorni o'chirish" : "Qorni yoqish"}
            aria-label={snowOn ? "Disable snow" : "Enable snow"}
            className={`p-2 rounded-lg transition-colors ${
              snowOn
                ? "text-sky-500 bg-sky-500/10 hover:bg-sky-500/20"
                : "text-foreground/50 hover:text-foreground hover:bg-muted"
            }`}
          >
            <Snowflake className="w-4 h-4" />
          </button>
          <ThemeLangSwitcher />
          <button
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border overflow-hidden"
          >
            <div className="container mx-auto py-4 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
              {allLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/70 hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <>
                  {user.role === "admin" && (
                    <Link to="/admin" onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-lg text-sm font-semibold text-amber-600 dark:text-amber-400 text-center"
                    >Admin Panel</Link>
                  )}
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-lg text-sm font-semibold bg-accent text-accent-foreground text-center mt-2"
                  >{t("nav.dashboard")}</Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-foreground/70 hover:bg-muted text-center"
                  >Logout</button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)}
                  className="mt-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold text-center"
                >Sign in</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
