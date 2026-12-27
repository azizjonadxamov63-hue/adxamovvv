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
  speedY: number;
  speedX: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  crystal: boolean;
}

const createFlake = (width: number, height: number, randomY: boolean): Flake => {
  const r = Math.random() * 2.8 + 1.1;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 30,
    r,
    speedY: 0.45 + r * 0.28 + Math.random() * 0.35,
    speedX: (Math.random() - 0.5) * 0.25,
    swayAmp: 0.4 + Math.random() * 0.9,
    swaySpeed: 0.008 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.45,
    crystal: r > 3.1 && Math.random() > 0.55,
  };
};

const drawCrystal = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, angle: number) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45);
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

    const flakeCount = Math.min(95, Math.max(42, Math.floor(width / 18)));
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

          if (f.y > height + 16) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }
          if (f.x > width + 16) f.x = -16;
          if (f.x < -16) f.x = width + 16;

          const fillColor = isDark
            ? `rgba(235, 245, 255, ${f.alpha})`
            : `rgba(148, 179, 214, ${Math.min(0.65, f.alpha * 0.72)})`;

          ctx.fillStyle = fillColor;
          ctx.strokeStyle = fillColor;
          ctx.lineWidth = 0.9;

          if (f.crystal) {
            drawCrystal(ctx, f.x, f.y, f.r, tick * 0.006 + f.phase);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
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
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Subtle corner frost accents */}
      <svg
        className="absolute -left-10 top-20 h-40 w-40 text-sky-400/15 dark:text-sky-200/10 winter-slow-spin"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="10" />
            <line x1="50" y1="24" x2="41" y2="16" />
            <line x1="50" y1="24" x2="59" y2="16" />
            <line x1="50" y1="36" x2="44" y2="30" />
            <line x1="50" y1="36" x2="56" y2="30" />
          </g>
        ))}
      </svg>

      <svg
        className="absolute -right-8 top-32 h-32 w-32 text-sky-400/15 dark:text-sky-200/10 winter-slow-spin-reverse"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="12" />
            <line x1="50" y1="26" x2="42" y2="19" />
            <line x1="50" y1="26" x2="58" y2="19" />
          </g>
        ))}
      </svg>

      {/* Subtle frosted bottom edge glow */}
      <div className="winter-bottom-frost absolute inset-x-0 bottom-0 h-14" />
    </div>
  );
};

export default WinterTheme;
