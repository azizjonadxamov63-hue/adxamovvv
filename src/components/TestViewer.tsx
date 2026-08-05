import { useEffect, useRef, useState } from "react";
import { Menu, X, Minus, Plus, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type Theme = "day" | "night" | "midnight";

interface TestViewerProps {
  src: string;
  topic: string;
  allowAutoplay?: boolean;
}

const STORAGE_KEY = "test-reader-settings";
const STYLE_ID = "__reader_injected_styles__";

const themeStyles: Record<Theme, { bg: string; color: string; label: string; surface: string; muted: string }> = {
  day: { bg: "#ffffff", color: "#111111", label: "Day", surface: "rgba(0,0,0,0.03)", muted: "#4b5563" },
  night: { bg: "#1a1a1a", color: "#f2f2f2", label: "Night", surface: "#262626", muted: "#c9c9c9" },
  midnight: { bg: "#0b1020", color: "#e8ecff", label: "Midnight", surface: "#141c33", muted: "#b9c2e0" },
};


const TestViewer = ({ src, topic, allowAutoplay = false }: TestViewerProps) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(0);

  // Always start fresh on each load — no persistence, no auto-apply.
  const [scale, setScale] = useState<number>(1);
  const [theme, setTheme] = useState<Theme>("day");
  const [touched, setTouched] = useState(false);

  const updateScale = (next: number) => {
    setTouched(true);
    setScale(next);
  };
  const updateTheme = (next: Theme) => {
    setTouched(true);
    setTheme(next);
  };

  // Always propagate the selected theme to the test document so the
  // results panel can theme itself, even before any style injection.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      iframe.contentDocument?.documentElement.setAttribute("data-reader-theme", theme);
    } catch {}
  }, [theme, loaded]);

  // Only inject styles after the user has interacted with a setting.
  useEffect(() => {
    if (!touched) return;
    const iframe = iframeRef.current;
    if (!iframe) return;
    let doc: Document | null = null;
    try {
      doc = iframe.contentDocument;
    } catch {
      return;
    }
    if (!doc || !doc.body) return;

    const t = themeStyles[theme];
    let style = doc.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!style) {
      style = doc.createElement("style");
      style.id = STYLE_ID;
      doc.head.appendChild(style);
    }
    const isDark = theme !== "day";
    // The redesigned results panel styles itself — never restyle it here.
    const skipPanel = ":not([data-rr])";
    style.textContent = `
      html, body {
        background: ${t.bg} !important;
        color: ${t.color} !important;
      }
      body {
        font-size: ${scale * 100}% !important;
      }
      body *${skipPanel}:not([data-highlight-id]):not(.highlight):not(.bg-yellow-300):not(.bg-yellow-200):not(.bg-yellow-100):not(mark) {
        background-color: transparent !important;
        border-color: rgba(127,127,127,0.3) !important;
      }
      body *${skipPanel}:not(input):not(textarea):not(select):not(button):not(option):not([data-highlight-id]):not(.highlight):not(.bg-yellow-300):not(.bg-yellow-200):not(.bg-yellow-100):not(mark) {
        color: ${t.color} !important;
      }
      /* keep secondary text readable but distinguishable */
      .text-gray-400${skipPanel}, .text-gray-500${skipPanel}, .text-gray-600${skipPanel} { color: ${t.muted} !important; }
      /* highlights: always high contrast, independent of theme */
      [data-highlight-id], .highlight, .bg-yellow-300, .bg-yellow-200, .bg-yellow-100, mark {
        background-color: ${isDark ? "#ffd54a" : "#fde047"} !important;
        color: #111111 !important;
        border-radius: 2px;
        box-shadow: ${isDark ? "0 0 0 1px rgba(0,0,0,0.35)" : "none"};
      }
      [data-highlight-id] *, .highlight *, mark * { color: #111111 !important; background-color: transparent !important; }
      /* answers / inputs / selects stay legible in dark themes */
      input${skipPanel}, textarea${skipPanel}, select${skipPanel}, option${skipPanel} {
        background: ${isDark ? t.surface : "#ffffff"} !important;
        color: ${t.color} !important;
        border: 1px solid rgba(127,127,127,0.45) !important;
        -webkit-text-fill-color: ${t.color} !important;
        opacity: 1 !important;
      }
      input::placeholder, textarea::placeholder { color: ${t.muted} !important; opacity: 1 !important; }
      input[type="radio"], input[type="checkbox"] { accent-color: #dc2626; }
      button${skipPanel}, a${skipPanel} { color: ${t.color} !important; }
      /* modals, cards and floating panels need a surface, not transparency */
      [class*="shadow"]${skipPanel}, [role="dialog"]${skipPanel}, .fixed > div${skipPanel}, [id$="-modal"] > div${skipPanel}, [id$="-button"]${skipPanel} {
        background-color: ${isDark ? t.surface : "#ffffff"} !important;
      }
      table, th, td { border-color: rgba(127,127,127,0.35) !important; }
      img, svg, video, audio, canvas { background: transparent !important; }
    `;

  }, [scale, theme, loaded, touched]);


  // Drop any previously stored reader settings from older versions
  useEffect(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  const toolbarBg = touched ? themeStyles[theme].bg : undefined;
  const toolbarFg = touched ? themeStyles[theme].color : undefined;

  return (
    <div
      className="w-full flex flex-col bg-background text-foreground"
      style={{ height: "100vh", background: toolbarBg }}
    >
      {/* Top toolbar */}
      <div
        className="flex items-center justify-between gap-3 px-4 py-2 border-b shrink-0"
        style={{
          background: toolbarBg,
          color: toolbarFg,
          borderColor: "rgba(127,127,127,0.25)",
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/practice"
            className="p-2 rounded-md hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </Link>
          <h1 className="font-heading font-semibold text-base md:text-lg truncate">
            {topic}
          </h1>
        </div>
        <button
          onClick={() => setOpen(o => !o)}
          className="p-2 rounded-md hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
          aria-label="Reader settings"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Settings panel */}
      {open && (
        <div
          className="border-b shrink-0 px-4 py-3 flex flex-wrap items-center gap-6"
          style={{
            background: themeStyles[theme].bg,
            color: themeStyles[theme].color,
            borderColor: "rgba(127,127,127,0.25)",
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Text Size</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => updateScale(Math.max(0.7, +(scale - 0.1).toFixed(2)))}
                className="px-3 py-1.5 rounded-md border text-sm font-semibold hover:bg-black/10 dark:hover:bg-white/10"
                style={{ borderColor: "rgba(127,127,127,0.4)" }}
                aria-label="Decrease text size"
              >
                <Minus size={14} className="inline" /> A
              </button>
              <span className="px-2 text-xs opacity-70 w-12 text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={() => updateScale(Math.min(1.8, +(scale + 0.1).toFixed(2)))}
                className="px-3 py-1.5 rounded-md border text-sm font-semibold hover:bg-black/10 dark:hover:bg-white/10"
                style={{ borderColor: "rgba(127,127,127,0.4)" }}
                aria-label="Increase text size"
              >
                A <Plus size={14} className="inline" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Theme</span>
            <div className="flex items-center gap-2">
              {(["day", "night", "midnight"] as Theme[]).map(t => (
                <button
                  key={t}
                  onClick={() => updateTheme(t)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    theme === t ? "scale-110 ring-2 ring-offset-2 ring-primary" : ""
                  }`}
                  style={{
                    background: themeStyles[t].bg,
                    borderColor: t === "day" ? "#ccc" : themeStyles[t].bg,
                  }}
                  aria-label={`${themeStyles[t].label} theme`}
                  title={themeStyles[t].label}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Iframe */}
      <iframe
        ref={iframeRef}
        src={src}
        title={topic}
        className="w-full flex-1 border-0"
        allow={allowAutoplay ? "autoplay; encrypted-media" : undefined}
        onLoad={() => setLoaded(n => n + 1)}
      />
    </div>
  );
};

export default TestViewer;
