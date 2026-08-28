import { useState } from "react";
import type { FormEvent } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  CreditCard,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutDashboard,
  Lock,
  LogOut,
  Settings,
  Tag,
  Users,
  Wallet,
} from "lucide-react";
import { DEMO_PASSWORD, useStore } from "../../store";
import { AmbientBackground, Logo, LogoMark } from "../../components/ui";

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/livres", label: "Livres", icon: BookOpen, end: false },
  { to: "/admin/categories", label: "Catégories", icon: Tag, end: false },
  { to: "/admin/commandes", label: "Commandes", icon: BarChart3, end: false },
  { to: "/admin/clients", label: "Clients", icon: Users, end: false },
  { to: "/admin/prix", label: "Prix", icon: Wallet, end: false },
  { to: "/admin/paiements", label: "Paiements", icon: CreditCard, end: false },
  { to: "/admin/parametres", label: "Paramètres", icon: Settings, end: false },
];

function Login() {
  const { login, toast } = useStore();
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState(false);
  const navigate = useNavigate();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (login(pw)) {
      toast("Bienvenue dans l'espace d'administration.");
      navigate("/admin");
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 600);
    }
  };

  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-16">
      <div className="grid w-full max-w-4xl overflow-hidden border border-ink-700 bg-ink-850/70 shadow-book lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-ink-700 bg-ink-950/60 p-10 lg:flex">
          <div className="animate-pulse-soft absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gold-500/10 blur-[80px]" aria-hidden="true" />
          <Logo />
          <div>
            <p className="font-display text-4xl font-medium leading-[1.1] text-cream">
              La salle des <em className="italic text-gold-300">machines</em>.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Livres, catégories, prix, commandes, paiements : tout se pilote d'ici, sans toucher une ligne de code.
            </p>
          </div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-dim">
            Accès réservé à l'équipe
          </p>
        </div>
        <div className="p-8 sm:p-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
            <Lock size={20} />
          </span>
          <h1 className="font-display mt-6 text-3xl font-semibold text-cream">Espace administrateur</h1>
          <p className="mt-2 text-sm text-mist">Authentifiez-vous pour gérer la plateforme.</p>
          <form onSubmit={submit} className={`mt-7 ${err ? "animate-[rise_0.3s_ease]" : ""}`}>
            <label htmlFor="pw" className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="pw"
                type={show ? "text" : "password"}
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                autoFocus
                className={`field-input pr-11 ${err ? "!border-danger/60" : ""}`}
                placeholder="••••••••••"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dim transition hover:text-gold-300"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {err && <p className="mt-2 text-xs text-danger">Mot de passe incorrect. Réessayez.</p>}
            <button
              type="submit"
              className="mt-5 w-full bg-gold-500 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(216,168,91,0.35)]"
            >
              Entrer
            </button>
          </form>
          <div className="mt-6 border border-ink-600 bg-ink-800/60 p-3.5 text-xs leading-relaxed text-mist">
            <span className="font-mono uppercase tracking-[0.14em] text-lagoon-400">Mode démo</span> — mot de passe :{" "}
            <code className="rounded bg-ink-700 px-1.5 py-0.5 font-mono text-gold-300">{DEMO_PASSWORD}</code>. En production,
            l'authentification sera branchée sur un service sécurisé.
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminGate() {
  const { authed, logout, toast } = useStore();
  const navigate = useNavigate();
  if (!authed) {
    return (
      <>
        <AmbientBackground dim />
        <Login />
      </>
    );
  }
  return (
    <>
      <AmbientBackground dim />
      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-ink-700 bg-ink-950/70 px-4 py-6 lg:flex">
          <div className="px-2">
            <Logo compact />
          </div>
          <nav className="mt-9 flex-1 space-y-1" aria-label="Administration">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `group flex items-center gap-3 border-l-2 px-4 py-2.5 text-[0.82rem] font-medium transition-all duration-300 ${
                    isActive
                      ? "border-gold-400 bg-gold-500/10 text-gold-300"
                      : "border-transparent text-mist hover:border-ink-500 hover:bg-ink-800/60 hover:text-cream"
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="space-y-2 px-2">
            <NavLink to="/" className="flex items-center gap-2.5 px-2 py-2 text-[0.78rem] text-dim transition hover:text-gold-300">
              <ExternalLink size={14} /> Voir le site
            </NavLink>
            <button
              onClick={() => {
                logout();
                toast("Déconnexion réussie.", "info");
                navigate("/");
              }}
              className="flex items-center gap-2.5 px-2 py-2 text-[0.78rem] text-dim transition hover:text-danger"
            >
              <LogOut size={14} /> Déconnexion
            </button>
          </div>
        </aside>

        {/* Colonne principale */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 border-b border-ink-700 bg-ink-900/85 backdrop-blur-md">
            <div className="flex h-16 items-center justify-between gap-4 px-5 lg:px-9">
              <div className="flex items-center gap-3 lg:hidden">
                <LogoMark className="h-8 w-8" />
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-400">Admin</span>
              </div>
              <p className="hidden font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim lg:block">
                Administration · Livre Delivre
              </p>
              <div className="flex items-center gap-2">
                <NavLink to="/" aria-label="Voir le site" className="rounded-full border border-ink-600 p-2 text-mist transition hover:border-gold-500/50 hover:text-gold-300">
                  <ExternalLink size={15} />
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    toast("Déconnexion réussie.", "info");
                    navigate("/");
                  }}
                  aria-label="Déconnexion"
                  className="rounded-full border border-ink-600 p-2 text-mist transition hover:border-danger/50 hover:text-danger"
                >
                  <LogOut size={15} />
                </button>
              </div>
            </div>
            {/* Nav mobile */}
            <nav className="flex gap-1 overflow-x-auto border-t border-ink-800 px-3 py-2 scrollbar-none lg:hidden" aria-label="Administration mobile">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.7rem] font-medium transition-all ${
                      isActive ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist"
                    }`
                  }
                >
                  <item.icon size={13} />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </header>
          <main className="px-5 py-8 lg:px-9 lg:py-10">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
