import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Menu, X, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TestViewerProps {
  src: string;
  topic: string;
  allowAutoplay?: boolean;
}

const STORAGE_KEY = "test-reader-settings";
const STYLE_ID = "__reader_injected_styles__";

const TestViewer = ({ src, topic, allowAutoplay = false }: TestViewerProps) => {
  const navigate = useNavigate();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(0);

  // Always start fresh on each load — no persistence, no auto-apply.
  const [scale, setScale] = useState<number>(1);
  const [touched, setTouched] = useState(false);

  const updateScale = (next: number) => {
    setTouched(true);
    setScale(next);
  };

  // Only inject styles after the user has changed the text size.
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

    let style = doc.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!style) {
      style = doc.createElement("style");
      style.id = STYLE_ID;
      doc.head.appendChild(style);
    }
    style.textContent = `
      body {
        font-size: ${scale * 100}% !important;
      }
    `;
  }, [scale, loaded, touched]);

  // Drop any previously stored reader settings from older versions
  useEffect(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  return (
    <div className="w-full flex flex-col bg-background text-foreground" style={{ height: "100vh" }}>
      {/* Top toolbar */}
      <div
        className="flex items-center justify-between gap-3 px-4 py-2 border-b shrink-0"
        style={{ borderColor: "rgba(127,127,127,0.25)" }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              let target = "/practice";
              try {
                const prev = sessionStorage.getItem("ielts-prev-page");
                if (prev && prev.startsWith("/")) target = prev;
              } catch {
                // fallback to /practice
              }
              navigate(target);
            }}
            className="p-2 rounded-md hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
            aria-label="Back to previous page"
            title="Back to previous page"
          >
            <ArrowLeft size={18} />
          </button>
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
          style={{ borderColor: "rgba(127,127,127,0.25)" }}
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
