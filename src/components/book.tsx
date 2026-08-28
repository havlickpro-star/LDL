import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Download, Eye, Mail, Smartphone } from "lucide-react";
import type { Book } from "../data/seed";
import { fmtMoney, priceInfo, uid, useStore } from "../store";
import { Btn, Modal } from "./ui";

/* ————— Couverture (image ou générée) ————— */

const COVER_VARIANTS = [
  { bg: "linear-gradient(160deg,#0c1220 0%,#111a2c 55%,#0a101d 100%)", ring: "#d8a85b", glow: "rgba(216,168,91,0.35)" },
  { bg: "linear-gradient(200deg,#0a101d 0%,#0c1f24 60%,#070b15 100%)", ring: "#79c7b7", glow: "rgba(121,199,183,0.3)" },
  { bg: "linear-gradient(140deg,#10141f 0%,#1a1626 55%,#070b15 100%)", ring: "#e4bc77", glow: "rgba(228,188,119,0.3)" },
];

export function ProceduralCover({ book, className = "" }: { book: Book; className?: string }) {
  const h = useMemo(() => {
    let n = 0;
    for (const ch of book.slug) n = (n * 31 + ch.charCodeAt(0)) % 997;
    return n;
  }, [book.slug]);
  const v = COVER_VARIANTS[h % 3];
  const initial = book.title.replace(/^(le|la|les|l'|des|du|de)\s+/i, "").charAt(0).toUpperCase();
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: v.bg }}>
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx={70 + (h % 160)} cy={90 + (h % 120)} r={70 + (h % 40)} fill="none" stroke={v.ring} strokeWidth="0.8" opacity="0.55" />
        <circle cx={70 + (h % 160)} cy={90 + (h % 120)} r={44 + (h % 20)} fill="none" stroke={v.ring} strokeWidth="0.5" opacity="0.3" />
        <path d={`M-20 ${300 - (h % 80)} C 90 ${250 - (h % 60)}, 210 ${330 - (h % 70)}, 320 ${280 - (h % 50)}`} fill="none" stroke={v.ring} strokeWidth="1" opacity="0.4" />
        <circle cx={230 - (h % 60)} cy={330 - (h % 50)} r="2.4" fill={v.ring} opacity="0.9" />
        <circle cx={50 + (h % 40)} cy={210 - (h % 30)} r="1.6" fill="#ede7d9" opacity="0.7" />
      </svg>
      <div className="absolute inset-0" style={{ background: `radial-gradient(340px 340px at 70% 20%, ${v.glow}, transparent 65%)` }} />
      <span
        className="font-display absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 text-[7rem] font-medium leading-none"
        style={{ color: v.ring, opacity: 0.9, textShadow: `0 0 40px ${v.glow}` }}
      >
        {initial}
      </span>
      <span className="font-mono absolute bottom-3 left-0 right-0 text-center text-[0.5rem] uppercase tracking-[0.4em] text-cream/50">
        Livre Delivre
      </span>
    </div>
  );
}

export function BookCover({
  book,
  plate = true,
  eager = false,
  className = "",
}: {
  book: Book;
  plate?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);
  const hasImg = Boolean(book.cover) && !broken;
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-cream/10 ${className}`}>
      {hasImg ? (
        <img
          src={book.cover as string}
          alt={`Couverture — ${book.title}`}
          loading={eager ? "eager" : "lazy"}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <ProceduralCover book={book} />
      )}
      {plate && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/55 to-transparent px-3 pb-2.5 pt-10">
          <p className="font-display truncate text-[0.98rem] font-semibold leading-tight text-cream">{book.title}</p>
          <p className="font-mono mt-0.5 truncate text-[0.58rem] uppercase tracking-[0.18em] text-gold-300/90">{book.author}</p>
        </div>
      )}
    </div>
  );
}

/* ————— Prix ————— */

export function PriceTag({ book, size = "md" }: { book: Book; size?: "md" | "lg" }) {
  const { settings } = useStore();
  const p = priceInfo(book);
  if (p.free) {
    return (
      <span className={`inline-flex items-center gap-2 font-semibold ${size === "lg" ? "text-2xl" : "text-base"} text-lagoon-400`}>
        Gratuit
        <span className="rounded-full border border-lagoon-500/40 bg-lagoon-500/10 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em]">
          Accès libre
        </span>
      </span>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-baseline gap-2">
      <span className={`font-display font-semibold text-gold-300 ${size === "lg" ? "text-3xl" : "text-lg"}`}>
        {fmtMoney(p.amount, settings.currency)}
      </span>
      {p.old && (
        <>
          <span className={`text-dim line-through ${size === "lg" ? "text-base" : "text-xs"}`}>
            {fmtMoney(p.old, settings.currency)}
          </span>
          <span className="rounded-full border border-warn/40 bg-warn/10 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-warn">
            Offre
          </span>
        </>
      )}
    </span>
  );
}

/* ————— Carte livre ————— */

export function BookCard({ book, index = 0 }: { book: Book; index?: number }) {
  const { categories } = useStore();
  const [buying, setBuying] = useState(false);
  const cat = categories.find((c) => c.id === book.categoryId);
  const delay = (index % 4) * 80;
  return (
    <article
      className="group relative flex h-full flex-col border border-ink-700 bg-ink-850/60 p-3.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-600/50 hover:bg-ink-800/80 hover:shadow-[0_18px_50px_-18px_rgba(216,168,91,0.25)]"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Link to={`/livres/${book.slug}`} className="relative block overflow-hidden" aria-label={book.title}>
        <BookCover book={book} />
        {cat && (
          <span className="absolute left-2.5 top-2.5 rounded-full border border-cream/15 bg-ink-950/75 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-lagoon-300 backdrop-blur-sm">
            {cat.name}
          </span>
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-gold-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="font-display text-[1.28rem] font-semibold leading-snug text-cream">
          <Link to={`/livres/${book.slug}`} className="transition-colors hover:text-gold-300">
            {book.title}
          </Link>
        </h3>
        <p className="mt-0.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">{book.author}</p>
        <p className="mt-2.5 line-clamp-2 text-[0.82rem] leading-relaxed text-mist">{book.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <PriceTag book={book} />
        </div>
        <div className="mt-3.5 flex gap-2 border-t border-ink-700 pt-3.5">
          <Link
            to={`/livres/${book.slug}`}
            className="flex-1 border border-ink-600 px-3 py-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-mist transition-all hover:border-gold-500/60 hover:text-gold-300"
          >
            Découvrir
          </Link>
          <button
            onClick={() => setBuying(true)}
            className="flex flex-1 items-center justify-center gap-1.5 bg-gold-500 px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_24px_rgba(216,168,91,0.35)]"
          >
            <Download size={13} />
            Obtenir
          </button>
        </div>
      </div>
      <PurchaseModal book={book} open={buying} onClose={() => setBuying(false)} />
    </article>
  );
}

/* ————— Ligne "plus consultés" ————— */

export function BookRow({ book, rank }: { book: Book; rank: number }) {
  const { categories } = useStore();
  const cat = categories.find((c) => c.id === book.categoryId);
  return (
    <Link
      to={`/livres/${book.slug}`}
      className="group relative flex items-center gap-5 border border-ink-700/80 bg-ink-850/40 px-4 py-4 transition-all duration-400 hover:translate-x-1.5 hover:border-gold-600/50 hover:bg-ink-800/70 sm:gap-7 sm:px-6"
    >
      <span className="font-display w-14 shrink-0 text-5xl font-medium leading-none text-ink-600 transition-colors duration-400 group-hover:text-gold-500/60 sm:text-6xl">
        {String(rank).padStart(2, "0")}
      </span>
      <span className="hidden w-14 shrink-0 sm:block">
        <BookCover book={book} plate={false} className="shadow-book" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-display block truncate text-xl font-semibold text-cream transition-colors group-hover:text-gold-300 sm:text-2xl">
          {book.title}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-dim">
          <span>{book.author}</span>
          {cat && <span className="text-lagoon-400">{cat.name}</span>}
        </span>
      </span>
      <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[0.66rem] text-dim md:flex">
        <Eye size={13} className="text-gold-500/70" />
        {new Intl.NumberFormat("fr-FR").format(book.views)}
      </span>
      <span className="hidden shrink-0 sm:block">
        <PriceTag book={book} />
      </span>
      <ArrowUpRight size={20} className="shrink-0 text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-400" />
    </Link>
  );
}

/* ————— Modale d'obtention (parcours d'accès) ————— */

export function PurchaseModal({ book, open, onClose }: { book: Book; open: boolean; onClose: () => void }) {
  const { settings, addOrder, incrementDownloads, toast } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [ref, setRef] = useState("");
  const p = priceInfo(book);
  const paymentUrl = book.paymentUrl?.trim() || settings.paymentUrl.trim();

  const close = () => {
    onClose();
    setTimeout(() => {
      setStep(0);
      setEmail("");
      setErr("");
    }, 300);
  };

  const finalize = (paid: boolean) => {
    const r = `LD-2026-${String(Math.floor(Math.random() * 900) + 100)}`;
    setRef(r);
    addOrder({
      id: uid(),
      ref: r,
      bookId: book.id,
      bookTitle: `${book.title} — ${book.author}`,
      amount: p.amount,
      status: paid ? "pending" : book.free ? "completed" : "pending",
      date: new Date().toISOString().slice(0, 10),
      customer: email.split("@")[0] || "Lecteur",
      email: email || "non renseigné",
    });
    incrementDownloads(book.id);
    setStep(2);
  };

  const submit = () => {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setErr("Merci d'indiquer une adresse email valide.");
      return;
    }
    setErr("");
    if (paymentUrl) {
      window.open(paymentUrl, "_blank", "noopener,noreferrer");
      toast("Lien de paiement ouvert dans un nouvel onglet.", "info");
    }
    finalize(true);
  };

  return (
    <Modal open={open} onClose={close}>
      <div className="p-6 sm:p-8">
        {step === 0 && (
          <>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-gold-400">
              {p.free ? "Accès libre" : "Accès à l'ouvrage"}
            </p>
            <div className="mt-4 flex gap-4">
              <div className="w-20 shrink-0">
                <BookCover book={book} plate={false} className="shadow-book" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold leading-tight text-cream">{book.title}</h3>
                <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">{book.author}</p>
                <div className="mt-3">
                  <PriceTag book={book} size="lg" />
                </div>
              </div>
            </div>
            <ul className="mt-6 space-y-2.5 border-t border-ink-700 pt-5 text-sm text-mist">
              {[
                ["Download", `Format ${book.format} — lisible partout, hors connexion`],
                ["Smartphone", "Téléphone, tablette ou ordinateur"],
                ["Mail", "Lien de téléchargement envoyé par email"],
              ].map(([icon, txt]) => (
                <li key={txt} className="flex items-center gap-3">
                  {icon === "Download" ? (
                    <Download size={15} className="text-gold-400" />
                  ) : icon === "Smartphone" ? (
                    <Smartphone size={15} className="text-gold-400" />
                  ) : (
                    <Mail size={15} className="text-gold-400" />
                  )}
                  {txt}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-2.5">
              <Btn onClick={() => (p.free ? (setEmail("lecteur@livredelivre.com"), finalize(false)) : setStep(1))} arrow>
                {p.free ? "Obtenir gratuitement" : "Continuer"}
              </Btn>
              <button
                onClick={() => navigate(`/livres/${book.slug}`)}
                className="text-center font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim transition-colors hover:text-gold-300"
              >
                Voir la fiche complète
              </button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-gold-400">Étape 2 — Vos coordonnées</p>
            <h3 className="font-display mt-3 text-2xl font-semibold text-cream">Où envoyer votre ouvrage ?</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              Le lien de téléchargement de <em className="font-display text-cream">« {book.title} »</em> sera envoyé à cette adresse dès validation.
            </p>
            <div className="mt-5">
              <input
                type="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="vous@exemple.com"
                className="field-input"
                aria-label="Adresse email"
              />
              {err && <p className="mt-2 text-xs text-danger">{err}</p>}
            </div>
            <div className="mt-4 border border-ink-600 bg-ink-800/60 p-3.5 text-xs leading-relaxed text-mist">
              {paymentUrl ? (
                <>Vous serez redirigé vers la passerelle de paiement sécurisée pour finaliser l'accès ({fmtMoney(p.amount, settings.currency)}).</>
              ) : (
                <>
                  <span className="text-gold-300">Le paiement en ligne arrive bientôt.</span> Votre demande est enregistrée et vous recevrez les modalités d'accès par email. Montant : <strong className="text-cream">{fmtMoney(p.amount, settings.currency)}</strong>.
                </>
              )}
            </div>
            <div className="mt-6 flex flex-col gap-2.5">
              <Btn onClick={submit} arrow>
                {paymentUrl ? "Continuer vers le paiement" : "Confirmer ma demande"}
              </Btn>
              <button onClick={() => setStep(0)} className="text-center font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim transition-colors hover:text-gold-300">
                Retour
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="py-2 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-okay/40 bg-okay/10">
              <Check size={24} className="text-okay" />
            </span>
            <h3 className="font-display mt-5 text-3xl font-semibold text-cream">
              {book.free ? "Votre ouvrage vous attend" : "Demande enregistrée"}
            </h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-mist">
              {book.free
                ? `Le lien de téléchargement de « ${book.title} » vient d'être envoyé à votre adresse.`
                : `Vous recevrez « ${book.title} » par email dès validation de votre accès.`}
            </p>
            <p className="mt-4 inline-block border border-ink-600 bg-ink-800 px-4 py-2 font-mono text-[0.68rem] tracking-[0.2em] text-gold-300">
              Réf. {ref}
            </p>
            <div className="mt-7">
              <Btn onClick={close} variant="ghost" className="w-full">
                Fermer
              </Btn>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
