import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

const ThemeLangSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg hover:bg-muted transition-colors"
        title={theme === "light" ? "Dark mode" : "Light mode"}
      >
        {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>
      <button
        onClick={() => setLang(lang === "en" ? "uz" : "en")}
        className="p-2 rounded-lg hover:bg-muted transition-colors flex items-center gap-1"
        title={lang === "en" ? "O'zbekcha" : "English"}
      >
        <Globe className="w-4 h-4" />
        <span className="text-xs font-bold uppercase">{lang}</span>
      </button>
    </div>
  );
};

export default ThemeLangSwitcher;
