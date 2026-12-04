// Ready-made pieces with a modern look. Import what you need:
//   import { Button, Card, Badge, Input, Modal, Cover, Stat, Empty } from "./components/ui.jsx";
// Icons: import { Play, Search, X } from "lucide-react";  (https://lucide.dev)
import { useEffect } from "react";
import { X } from "lucide-react";

export const cx = (...parts) => parts.filter(Boolean).join(" ");

const BUTTON = {
  primary: "bg-accent text-accent-fg hover:brightness-110 shadow-glow",
  secondary: "bg-raised text-text hover:bg-line border border-line",
  ghost: "text-muted hover:text-text hover:bg-raised",
  light: "bg-white text-black hover:bg-white/85",
};
const SIZE = { sm: "h-8 px-3 text-sm", md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-base" };

export function Button({ variant = "primary", size = "md", className, children, ...props }) {
  return (
    <button
      className={cx("inline-flex items-center justify-center gap-2 rounded-xl font-semibold",
        "transition duration-150 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
        BUTTON[variant], SIZE[size], className)}
      {...props}>
      {children}
    </button>
  );
}

export function Card({ className, interactive, children, ...props }) {
  return (
    <div
      className={cx("rounded-2xl border border-line/70 bg-surface shadow-card",
        interactive && "cursor-pointer transition duration-200 hover:-translate-y-0.5 hover:border-line hover:bg-raised",
        className)}
      {...props}>
      {children}
    </div>
  );
}

const TONE = {
  neutral: "bg-raised text-muted",
  accent: "bg-accent/15 text-accent",
  good: "bg-good/15 text-good",
  warn: "bg-warn/15 text-warn",
  bad: "bg-bad/15 text-bad",
};

export function Badge({ tone = "neutral", className, children }) {
  return (
    <span className={cx("inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", TONE[tone], className)}>
      {children}
    </span>
  );
}

export function Input({ icon: Icon, className, ...props }) {
  return (
    <label className={cx("flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3",
      "text-sm transition focus-within:border-accent/70 focus-within:ring-2 focus-within:ring-accent/25", className)}>
      {Icon && <Icon size={16} className="text-muted" aria-hidden />}
      <input className="w-full bg-transparent outline-none placeholder:text-muted" {...props} />
    </label>
  );
}

// A dialog over the page. Closes on Escape, on the backdrop and on the X.
export function Modal({ open, onClose, title, children, className }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className={cx("relative w-full max-w-2xl animate-fade-up overflow-hidden rounded-t-2xl border border-line",
        "bg-surface shadow-card sm:rounded-2xl", className)} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/70">
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}

// Cover art when there is no picture: a gradient picked from the text, so the
// same title always gets the same colors. Put the title on top of it.
export function Cover({ seed = "", className, children }) {
  let h = 0;
  for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const a = h % 360;
  const b = (a + 40 + (h % 80)) % 360;
  const background =
    `radial-gradient(120% 90% at 20% 10%, hsl(${a} 70% 55% / .9), transparent 60%), ` +
    `linear-gradient(135deg, hsl(${a} 55% 28%), hsl(${b} 60% 16%))`;
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ background }}>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

// A number with its label, for the top of a dashboard.
export function Stat({ label, value, hint, tone = "neutral" }) {
  return (
    <Card className="p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</div>
      <div className="mt-2 text-3xl font-bold tabular-nums">{value}</div>
      {hint && <div className="mt-1"><Badge tone={tone}>{hint}</Badge></div>}
    </Card>
  );
}

// What to show when a list is empty: say what will be here and how to add it.
export function Empty({ icon: Icon, title, children }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line px-6 py-12 text-center">
      {Icon && <Icon size={28} className="text-muted" aria-hidden />}
      <div className="font-semibold">{title}</div>
      <div className="max-w-sm text-sm text-muted">{children}</div>
    </div>
  );
}
