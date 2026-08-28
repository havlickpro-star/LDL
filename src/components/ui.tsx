import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { useStore } from "../store";
import type { Toast } from "../store";

/* ————— Logo ————— */

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="8" y1="10" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f1d6a0" />
          <stop offset="1" stopColor="#b07e33" />
        </linearGradient>
      </defs>
      <path
        d="M8 36c5.4-3.7 10.6-3.7 16 .3 5.4-4 10.6-4 16-.3V16c-5.4-3.7-10.6-3.7-16 .3C18.6 12.3 13.4 12.3 8 16v20Z"
        stroke={`url(#${gid})`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M24 16.5V36" stroke={`url(#${gid})`} strokeWidth="1.4" opacity="0.75" />
      <path d="M24 12.5V7" stroke="#f1d6a0" strokeWidth="1.2" opacity="0.8" />
      <path
        d="M24 1.6l1.35 3 3 .95-3 1.45L24 10l-1.35-3-3-1.45 3-.95L24 1.6Z"
        fill="#f1d6a0"
      />
      <circle cx="12" cy="25" r="0.9" fill="#79c7b7" opacity="0.9" />
      <circle cx="36" cy="23" r="0.9" fill="#f1d6a0" opacity="0.9" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="Livre Delivre — accueil">
      <span className="transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
        <LogoMark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      </span>
      <span className="leading-none">
        <span className="font-display block text-[1.05rem] font-semibold tracking-[0.18em] text-cream">
          LIVRE <span className="text-gold-400">DELIVRE</span>
        </span>
        {!compact && (
          <span className="mt-1 block font-mono text-[0.56rem] uppercase tracking-[0.32em] text-dim">
            Bibliothèque numérique
          </span>
        )}
      </span>
    </Link>
  );
}

/* ————— Révélation au scroll ————— */

export function Reveal({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("rv-on");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ————— Titre décodé (scramble) ————— */

const GLYPHS = "◈◇·—/\\|≡ΔΞΦΨλ§";

export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOut(text);
      return;
    }
    let frame = 0;
    let raf = 0;
    const total = Math.max(18, text.length + 10);
    const tick = () => {
      frame++;
      const revealed = Math.floor((frame / total) * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") s += " ";
        else if (i < revealed) s += text[i];
        else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (frame < total) raf = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);
  return (
    <span ref={ref} className={className} aria-label={text}>
      {out}
    </span>
  );
}

/* ————— Eyebrow / entête de section ————— */

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "lagoon" }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.3em] ${
        tone === "gold" ? "text-gold-400" : "text-lagoon-400"
      }`}
    >
      <span className={`h-px w-8 ${tone === "gold" ? "bg-gold-500/70" : "bg-lagoon-500/70"}`} />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={90}>
          <h2 className="font-display mt-4 text-4xl font-medium leading-[1.05] text-cream md:text-5xl">
            {title}
          </h2>
        </Reveal>
        {sub && (
          <Reveal delay={170}>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-mist">{sub}</p>
          </Reveal>
        )}
      </div>
      {right && <Reveal delay={220}>{right}</Reveal>}
    </div>
  );
}

/* ————— Boutons ————— */

type BtnVariant = "gold" | "ghost" | "line" | "dark";

export function Btn({
  to,
  onClick,
  children,
  variant = "gold",
  className = "",
  arrow = false,
  type,
  disabled,
}: {
  to?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  arrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-sm px-6 py-3 text-[0.82rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40";
  const variants: Record<BtnVariant, string> = {
    gold: "bg-gold-500 text-ink-950 hover:bg-gold-300 shadow-[0_0_30px_rgba(216,168,91,0.25)] hover:shadow-[0_0_44px_rgba(216,168,91,0.4)]",
    ghost:
      "border border-gold-500/40 text-gold-300 hover:border-gold-400 hover:bg-gold-500/10 hover:text-gold-200",
    line: "border border-ink-600 text-mist hover:border-gold-500/50 hover:text-cream",
    dark: "bg-ink-700 text-cream hover:bg-ink-600 border border-ink-600",
  };
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowRight
          size={15}
          className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      )}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {inner}
    </button>
  );
}

/* ————— Fond ambiant (particules + halos) ————— */

export function AmbientBackground({ dim = false }: { dim?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.6);
    type P = { x: number; y: number; r: number; vy: number; sway: number; phase: number; c: string; a: number };
    const COLORS = ["216,168,91", "121,199,183", "237,231,217"];
    let parts: P[] = [];
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(72, Math.floor((w * h) / 26000));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.4,
        vy: Math.random() * 0.22 + 0.05,
        sway: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * 0.5 + 0.12,
      }));
    };
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 0.008;
      for (const p of parts) {
        p.y -= p.vy;
        p.phase += 0.01;
        const x = p.x + Math.sin(p.phase) * p.sway * 14;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const tw = 0.6 + 0.4 * Math.sin(t * 3 + p.phase * 5);
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${(p.a * tw).toFixed(3)})`;
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-ink-900" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 85% -10%, rgba(216,168,91,0.10), transparent 60%), radial-gradient(900px 650px at -10% 30%, rgba(79,169,150,0.07), transparent 60%), radial-gradient(1000px 800px at 50% 115%, rgba(176,126,51,0.08), transparent 60%)",
        }}
      />
      <canvas ref={canvasRef} className={`absolute inset-0 ${dim ? "opacity-40" : ""}`} />
      <div className="noise-layer" />
    </div>
  );
}

/* ————— Badge de statut ————— */

const STATUS_LABEL: Record<string, string> = {
  draft: "Brouillon",
  published: "Publié",
  hidden: "Masqué",
  archived: "Archivé",
  pending: "En attente",
  completed: "Validée",
  cancelled: "Annulée",
};

const STATUS_STYLE: Record<string, string> = {
  draft: "border-warn/40 bg-warn/10 text-warn",
  published: "border-okay/40 bg-okay/10 text-okay",
  hidden: "border-dim/40 bg-dim/10 text-mist",
  archived: "border-ink-500 bg-ink-700/60 text-dim",
  pending: "border-warn/40 bg-warn/10 text-warn",
  completed: "border-okay/40 bg-okay/10 text-okay",
  cancelled: "border-danger/40 bg-danger/10 text-danger",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${
        STATUS_STYLE[status] ?? STATUS_STYLE.draft
      }`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

/* ————— Modale ————— */

export function Modal({
  open,
  onClose,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="animate-fade-in fixed inset-0 z-[90] flex items-end justify-center bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`animate-rise relative max-h-[92vh] w-full overflow-y-auto border border-ink-600 bg-ink-850 shadow-book ${
          wide ? "sm:max-w-2xl" : "sm:max-w-md"
        } rounded-t-2xl border-b-0 sm:rounded-xl sm:border-b`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3.5 top-3.5 z-10 rounded-full border border-ink-600 bg-ink-800 p-1.5 text-mist transition hover:border-gold-500/50 hover:text-gold-300"
        >
          <X size={15} />
        </button>
        {children}
      </div>
    </div>
  );
}

/* ————— Champs de formulaire ————— */

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
        {label}
        {hint && <span className="normal-case tracking-normal text-dim/70">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3 text-left"
    >
      <span
        className={`relative h-[22px] w-10 shrink-0 rounded-full border transition-colors duration-300 ${
          checked ? "border-gold-500 bg-gold-500/30" : "border-ink-500 bg-ink-700"
        }`}
      >
        <span
          className={`absolute top-[2px] h-4 w-4 rounded-full transition-all duration-300 ${
            checked ? "left-[19px] bg-gold-400" : "left-[3px] bg-dim"
          }`}
        />
      </span>
      <span className="text-sm text-mist">{label}</span>
    </button>
  );
}

/* ————— Toasts ————— */

export function Toasts() {
  const { toasts } = useStore();
  const tone: Record<Toast["kind"], string> = {
    ok: "border-okay/40 text-okay",
    info: "border-gold-500/40 text-gold-300",
    danger: "border-danger/40 text-danger",
  };
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-rise flex items-start gap-2.5 border bg-ink-850/95 px-4 py-3 text-sm shadow-book backdrop-blur ${tone[t.kind]} rounded-lg`}
        >
          <Check size={15} className="mt-0.5 shrink-0" />
          <span className="text-cream">{t.message}</span>
        </div>
      ))}
    </div>
  );
}

/* ————— État vide ————— */

export function EmptyState({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-ink-600 px-6 py-20 text-center">
      <svg viewBox="0 0 48 48" className="mb-5 h-12 w-12 opacity-50" fill="none" aria-hidden="true">
        <path
          d="M8 36c5.4-3.7 10.6-3.7 16 .3 5.4-4 10.6-4 16-.3V16c-5.4-3.7-10.6-3.7-16 .3-5.4-4-10.6-4-16 .3v20Z"
          stroke="#7c8698"
          strokeWidth="1.6"
        />
        <path d="M24 16.5V36" stroke="#7c8698" strokeWidth="1.2" />
      </svg>
      <h3 className="font-display text-2xl text-cream">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-dim">{sub}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ————— Utilitaire hook ————— */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener?.("change", fn);
    return () => mq.removeEventListener?.("change", fn);
  }, []);
  return reduced;
}
