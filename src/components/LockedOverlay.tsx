import { Lock, Send } from "lucide-react";
import { motion } from "framer-motion";

export const TELEGRAM_URL = "https://t.me/adxamovv7";

interface LockedOverlayProps {
  title?: string;
  description?: string;
  compact?: boolean;
  children?: React.ReactNode;
}

export const LockedBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full bg-primary/15 border border-primary/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary ${className}`}
  >
    <Lock className="w-3 h-3" />
    LOCKED
  </span>
);

export const LockedSection = ({
  title = "LOCKED",
  description = "Get access from administrator.",
  children,
}: LockedOverlayProps) => (
  <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
    {children && (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none blur-[6px] opacity-40 max-h-[420px] overflow-hidden"
      >
        {children}
      </div>
    )}
    <div
      className={`${
        children ? "absolute inset-0" : "py-20 px-6"
      } flex items-center justify-center bg-background/60 backdrop-blur-[2px] p-6`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full rounded-2xl border border-border bg-card/95 p-7 text-center shadow-xl"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
          <Lock className="h-7 w-7" />
        </div>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
          {title}
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
        >
          <Send className="h-4 w-4" />
          Contact @adxamovv7
        </a>
      </motion.div>
    </div>
  </div>
);

export default LockedSection;
