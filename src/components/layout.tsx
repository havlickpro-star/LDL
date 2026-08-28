import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Lock, Mail, Menu, Search, X } from "lucide-react";
import { useStore } from "../store";
import { Eyebrow, Logo, LogoMark, Reveal } from "./ui";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/a-propos", label: "À propos" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? "border-b border-ink-700/80 bg-ink-900/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `relative text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold-400 after:transition-all after:duration-300 ${
                    isActive ? "text-gold-300 after:w-full" : "text-mist after:w-0 hover:text-cream hover:after:w-full"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate("/catalogue?focus=1")}
              aria-label="Rechercher un ouvrage"
              className="hidden rounded-full border border-ink-600 p-2.5 text-mist transition-all hover:border-gold-500/50 hover:text-gold-300 sm:block"
            >
              <Search size={16} />
            </button>
            <Link
              to="/admin"
              aria-label="Espace administrateur"
              className="hidden rounded-full border border-ink-600 p-2.5 text-mist transition-all hover:border-gold-500/50 hover:text-gold-300 sm:block"
            >
              <Lock size={16} />
            </Link>
            <Link
              to="/catalogue"
              className="hidden bg-gold-500 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(216,168,91,0.35)] md:block"
            >
              Explorer
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              className="rounded-full border border-ink-600 p-2.5 text-mist transition hover:border-gold-500/50 hover:text-gold-300 lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Tiroir mobile */}
      <div
        className={`fixed inset-0 z-[95] transition-opacity duration-400 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-xs flex-col border-l border-ink-700 bg-ink-900 px-7 py-6 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <LogoMark className="h-9 w-9" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="rounded-full border border-ink-600 p-2 text-mist transition hover:border-gold-500/50 hover:text-gold-300"
            >
              <X size={17} />
            </button>
          </div>
          <nav className="mt-12 flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV.map((n, i) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={({ isActive }) =>
                  `font-display border-b border-ink-800 py-3.5 text-3xl font-medium transition-all duration-500 ${
                    open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  } ${isActive ? "text-gold-300" : "text-cream hover:text-gold-300"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto space-y-3">
            <Link
              to="/admin"
              className="flex items-center justify-center gap-2 border border-ink-600 px-4 py-3 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-mist transition hover:border-gold-500/50 hover:text-gold-300"
            >
              <Lock size={13} /> Espace administrateur
            </Link>
            <p className="text-center font-mono text-[0.58rem] uppercase tracking-[0.24em] text-dim">
              Le savoir ne devrait pas être inaccessible
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export function PageHeader({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-36 md:pb-16 md:pt-44">
      <svg
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.14]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        {[90, 70, 50, 30].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="#d8a85b" strokeWidth="0.5" strokeDasharray={r === 70 ? "3 6" : undefined} />
        ))}
      </svg>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={90}>
          <h1 className="font-display mt-5 max-w-3xl text-5xl font-medium leading-[1.02] text-cream md:text-7xl">{title}</h1>
        </Reveal>
        {sub && (
          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-mist">{sub}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={260}>
            <div className="mt-8">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  const { settings } = useStore();
  const socials = [
    { label: "Instagram", url: settings.instagram },
    { label: "Facebook", url: settings.facebook },
    { label: "X", url: settings.x },
    { label: "YouTube", url: settings.youtube },
  ];
  return (
    <footer className="relative z-10 mt-24 border-t border-ink-700 bg-ink-950/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              Une bibliothèque numérique pensée pour faciliter l'accès aux ouvrages qui font grandir — à des tarifs volontairement accessibles.
            </p>
            <p className="font-display mt-6 text-xl italic text-gold-300/90">« Le savoir ne devrait pas être inaccessible. »</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url || "#"}
                  onClick={(e) => !s.url && e.preventDefault()}
                  aria-label={s.label}
                  className={`rounded-full border border-ink-600 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-all ${
                    s.url ? "text-mist hover:border-gold-500/60 hover:text-gold-300" : "cursor-default text-dim/60"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim">Découvrir</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["/catalogue", "Catalogue"],
                ["/catalogue?tri=recents", "Nouveautés"],
                ["/catalogue?tri=populaires", "Les plus consultés"],
                ["/a-propos", "À propos"],
              ].map(([to, label]) => (
                <li key={label}>
                  <Link to={to} className="group inline-flex items-center gap-1 text-mist transition-colors hover:text-gold-300">
                    {label}
                    <ArrowUpRight size={12} className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim">Informations</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["/faq", "FAQ"],
                ["/conditions-generales", "Conditions générales"],
                ["/confidentialite", "Politique de confidentialité"],
                ["/mentions-legales", "Mentions légales"],
              ].map(([to, label]) => (
                <li key={label}>
                  <Link to={to} className="text-mist transition-colors hover:text-gold-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim">Contact</p>
            <a href={`mailto:${settings.contactEmail}`} className="mt-4 inline-flex items-center gap-2.5 text-sm text-mist transition-colors hover:text-gold-300">
              <Mail size={15} className="text-gold-400" /> {settings.contactEmail}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-dim">
              Une question sur un ouvrage, un souci de téléchargement ? Notre assistance vous répond sous 24 h ouvrées.
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-7 sm:flex-row">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
            © 2026 Livre Delivre — Tous droits réservés
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim/70">
            Pour les esprits curieux · Accès facilité au savoir
          </p>
        </div>
      </div>
    </footer>
  );
}
