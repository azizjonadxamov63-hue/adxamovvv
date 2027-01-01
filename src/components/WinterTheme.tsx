import { useEffect, useRef, useState } from "react";

const SNOW_KEY = "adxamov-winter-snow";
export const SNOW_EVENT = "adxamov-winter-snow-change";

export const getSnowEnabled = (): boolean => {
  try {
    const saved = localStorage.getItem(SNOW_KEY);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
  }
};

export const toggleSnowEnabled = (): boolean => {
  const next = !getSnowEnabled();
  try {
    localStorage.setItem(SNOW_KEY, String(next));
  } catch {
    // ignore storage failures
  }
  window.dispatchEvent(new Event(SNOW_EVENT));
  return next;
};

interface Flake {
  x: number;
  y: number;
  r: number;
  depth: number; // 0 = far, 1 = close
  speedY: number;
  speedX: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  spinSpeed: number;
}

const createFlake = (width: number, height: number, randomY: boolean): Flake => {
  const depth = Math.random();
  const r = 1.2 + depth * 3.4;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -14 - Math.random() * 40,
    r,
    depth,
    speedY: 0.55 + depth * 1.45 + Math.random() * 0.4,
    speedX: (Math.random() - 0.5) * 0.35 + 0.12,
    swayAmp: 0.35 + depth * 1.15,
    swaySpeed: 0.008 + Math.random() * 0.014,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + depth * 0.5,
    crystal: depth > 0.72 && Math.random() > 0.45,
    spinSpeed: (Math.random() - 0.5) * 0.02,
  };
};

const drawCrystal = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, angle: number) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const len = r * 1.65;
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    // Tiny crystal branches
    const bx = Math.cos(a) * (len * 0.6);
    const by = Math.sin(a) * (len * 0.6);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + 0.7) * (len * 0.32), by + Math.sin(a + 0.7) * (len * 0.32));
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.7) * (len * 0.32), by + Math.sin(a - 0.7) * (len * 0.32));
  }
  ctx.stroke();
  ctx.restore();
};

const WinterTheme = ({ disabled = false }: { disabled?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(getSnowEnabled);

  useEffect(() => {
    const sync = () => setEnabled(getSnowEnabled());
    window.addEventListener(SNOW_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SNOW_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Toggle global winter-mode class so every section picks up frosted styling
  useEffect(() => {
    const root = document.documentElement;
    if (!disabled && enabled) {
      root.classList.add("winter-mode");
    } else {
      root.classList.remove("winter-mode");
    }
    return () => root.classList.remove("winter-mode");
  }, [disabled, enabled]);

  useEffect(() => {
    if (disabled || !enabled) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = Math.min(155, Math.max(75, Math.floor(width / 11)));
    const flakes: Flake[] = Array.from({ length: flakeCount }, () =>
      createFlake(width, height, true),
    );

    let rafId = 0;
    let tick = 0;

    const render = () => {
      if (!document.hidden) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);
        const isDark = document.documentElement.classList.contains("dark");

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(tick * f.swaySpeed + f.phase) * f.swayAmp;

          if (f.y > height + 18) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }
          if (f.x > width + 20) f.x = -20;
          if (f.x < -20) f.x = width + 20;

          const fillColor = isDark
            ? `rgba(240, 248, 255, ${f.alpha})`
            : `rgba(125, 168, 212, ${Math.min(0.78, f.alpha * 0.85)})`;

          ctx.fillStyle = fillColor;
          ctx.strokeStyle = fillColor;
          ctx.lineWidth = f.depth > 0.75 ? 1.15 : 0.9;

          if (f.crystal) {
            drawCrystal(ctx, f.x, f.y, f.r, tick * f.spinSpeed + f.phase);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
            // Soft icy halo on closer snowflakes
            if (f.depth > 0.65) {
              ctx.fillStyle = isDark
                ? `rgba(200, 232, 255, ${f.alpha * 0.22})`
                : `rgba(186, 220, 252, ${f.alpha * 0.28})`;
              ctx.beginPath();
              ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [disabled, enabled]);

  if (disabled || !enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {/* Subtle polar aurora glow at top edge */}
      <div className="winter-aurora absolute inset-x-0 top-0 h-56" />

      {/* Full-viewport multi-depth snowfall canvas */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Delicate icicle frost fringe below top edge */}
      <svg
        className="absolute top-16 left-0 w-full h-7 text-sky-200/45 dark:text-sky-100/20"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,0 L1440,0 L1440,5 L1410,16 L1382,4 L1346,24 L1315,6 L1278,19 L1248,4 L1212,29 L1176,5 L1132,17 L1102,4 L1068,26 L1035,6 L992,15 L960,3 L922,22 L884,6 L840,32 L802,5 L765,18 L730,4 L690,26 L655,5 L612,17 L576,4 L535,28 L498,5 L458,18 L422,4 L382,25 L344,6 L300,19 L264,4 L224,30 L185,5 L146,18 L112,4 L74,23 L38,6 L0,14 Z"
        />
      </svg>

      {/* Corner rotating frost crystals */}
      <svg
        className="absolute -left-14 top-24 h-52 w-52 text-sky-400/22 dark:text-sky-200/14 winter-slow-spin"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="8" />
            <line x1="50" y1="22" x2="39" y2="14" />
            <line x1="50" y1="22" x2="61" y2="14" />
            <line x1="50" y1="34" x2="42" y2="27" />
            <line x1="50" y1="34" x2="58" y2="27" />
          </g>
        ))}
      </svg>

      <svg
        className="absolute -right-12 top-36 h-44 w-44 text-sky-400/20 dark:text-sky-200/14 winter-slow-spin-reverse"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="10" />
            <line x1="50" y1="24" x2="40" y2="16" />
            <line x1="50" y1="24" x2="60" y2="16" />
            <line x1="50" y1="36" x2="44" y2="30" />
            <line x1="50" y1="36" x2="56" y2="30" />
          </g>
        ))}
      </svg>

      {/* Soft twinkling winter sparkles */}
      <span className="winter-sparkle absolute left-[12%] top-[28%] h-2 w-2 rounded-full bg-sky-300/70 dark:bg-white/75" />
      <span className="winter-sparkle winter-sparkle-delay-1 absolute right-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-sky-300/70 dark:bg-sky-100/80" />
      <span className="winter-sparkle winter-sparkle-delay-2 absolute left-[78%] top-[62%] h-2 w-2 rounded-full bg-sky-300/60 dark:bg-white/70" />
      <span className="winter-sparkle winter-sparkle-delay-3 absolute left-[24%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-sky-300/65 dark:bg-sky-100/75" />

      {/* Layered snowdrift banks along bottom viewport edge */}
      <svg
        className="absolute inset-x-0 bottom-0 h-14 w-full text-sky-100/55 dark:text-sky-200/12"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,80 L0,46 Q180,14 360,42 T720,34 T1080,44 T1440,26 L1440,80 Z"
        />
      </svg>
      <svg
        className="absolute inset-x-0 bottom-0 h-10 w-full text-white/65 dark:text-sky-100/15"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,60 L0,36 Q160,12 340,34 T680,28 T1040,38 T1440,22 L1440,60 Z"
        />
      </svg>

      {/* Edge frost vignette */}
      <div className="winter-bottom-frost absolute inset-x-0 bottom-0 h-24" />
    </div>
  );
};

export default WinterTheme;
