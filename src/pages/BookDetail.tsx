import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Download, Eye, FileText, Languages, LibraryBig, Tag, Timer } from "lucide-react";
import { fmtDate, usePageMeta, useStore } from "../store";
import { Btn, Eyebrow, Reveal, SectionHead } from "../components/ui";
import { BookCard, BookCover, PriceTag, PurchaseModal } from "../components/book";

export default function BookDetail() {
  const { slug } = useParams();
  const { books, categories, incrementViews } = useStore();
  const [buying, setBuying] = useState(false);

  const book = useMemo(() => books.find((b) => b.slug === slug && b.status === "published"), [books, slug]);
  const cat = book ? categories.find((c) => c.id === book.categoryId) : undefined;

  usePageMeta(
    book ? `${book.title} — ${book.author} · Livre Delivre` : "Ouvrage introuvable · Livre Delivre",
    book?.shortDescription
  );

  useEffect(() => {
    if (!book) return;
    const key = `ld-viewed-${book.id}`;
    try {
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        incrementViews(book.id);
      }
    } catch {
      incrementViews(book.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book?.id]);

  if (!book) {
    return (
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-44 text-center sm:px-8">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.3em] text-gold-400">404</p>
        <h1 className="font-display mt-4 text-5xl text-cream">Cet ouvrage n'est pas exposé.</h1>
        <p className="mt-4 text-mist">Il a peut-être été retiré de la collection, ou l'adresse est erronée.</p>
        <div className="mt-8">
          <Btn to="/catalogue" arrow>
            Retour au catalogue
          </Btn>
        </div>
      </div>
    );
  }

  const similar = books
    .filter((b) => b.status === "published" && b.id !== book.id && (b.categoryId === book.categoryId || b.featured))
    .slice(0, 4);

  const infos: [typeof FileText, string, string][] = [
    [FileText, "Format", book.format],
    [LibraryBig, "Pages", book.pageCount ? `${book.pageCount} pages` : "—"],
    [Languages, "Langue", book.language],
    [Tag, "Référence", book.slug],
    [Timer, "Publié le", fmtDate(book.publishedAt)],
    [Eye, "Consultations", new Intl.NumberFormat("fr-FR").format(book.views)],
  ];

  return (
    <div className="relative overflow-hidden">
      {/* fil d'Ariane */}
      <nav className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 md:pt-32" aria-label="Fil d'Ariane">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
          <li><Link to="/" className="transition hover:text-gold-300">Accueil</Link></li>
          <ChevronRight size={11} />
          <li><Link to="/catalogue" className="transition hover:text-gold-300">Catalogue</Link></li>
          <ChevronRight size={11} />
          <li className="text-gold-400">{book.title}</li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* ——— Couverture en scène ——— */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="relative mx-auto w-64 sm:w-80 lg:w-[380px]">
              <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[80px]" aria-hidden="true" />
              <div className="animate-spin-slower absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold-500/25" aria-hidden="true" />
              <div className="animate-float-slow">
                <BookCover book={book} eager plate={false} className="shadow-book" />
              </div>
              <span className="animate-float absolute -left-6 top-10 border border-ink-600 bg-ink-950/85 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-lagoon-300 backdrop-blur-sm" style={{ ["--tilt" as never]: "-4deg" }}>
                {book.format}
              </span>
              {book.pageCount && (
                <span className="animate-float-slow absolute -right-5 bottom-16 border border-ink-600 bg-ink-950/85 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-gold-300 backdrop-blur-sm" style={{ ["--tilt" as never]: "3deg", animationDelay: "1.2s" }}>
                  {book.pageCount} pages
                </span>
              )}
            </div>
          </Reveal>
        </div>

        {/* ——— Informations ——— */}
        <div>
          <Reveal>
            <Eyebrow tone="lagoon">{cat?.name ?? "Ouvrage"}</Eyebrow>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="font-display mt-5 text-4xl font-medium leading-[1.04] text-cream sm:text-5xl lg:text-6xl">{book.title}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-mist">
              par <span className="text-gold-300">{book.author}</span>
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="font-display mt-6 text-xl italic leading-relaxed text-mist sm:text-[1.35rem]">{book.shortDescription}</p>
          </Reveal>

          <Reveal delay={290}>
            <div className="mt-8 border border-ink-700 bg-ink-850/60 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <PriceTag book={book} size="lg" />
                <span className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">
                  <Eye size={13} className="text-gold-500/70" />
                  {new Intl.NumberFormat("fr-FR").format(book.views)} consultations
                </span>
              </div>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Btn onClick={() => setBuying(true)} arrow className="flex-1">
                  <span className="flex items-center gap-2">
                    <Download size={15} />
                    {book.free ? "Obtenir gratuitement" : "Obtenir ce livre"}
                  </span>
                </Btn>
                <Btn to="/catalogue" variant="line" className="sm:flex-none">
                  Continuer l'exploration
                </Btn>
              </div>
              <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] leading-relaxed text-dim">
                Accès numérique immédiat après validation · Lecture hors connexion
              </p>
            </div>
          </Reveal>

          <Reveal delay={350}>
            <div className="mt-10">
              <h2 className="font-display text-3xl font-semibold text-cream">Présentation</h2>
              <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.85] text-mist">
                {book.longDescription.split("\n\n").map((p, i) => (
                  <p key={i} className={i === 0 ? "dropcap" : ""}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {book.summary && (
            <Reveal delay={120}>
              <div className="mt-10 border-l-2 border-gold-500/60 bg-gold-500/5 py-1 pl-6">
                <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-gold-400">En résumé</h2>
                <p className="font-display mt-3 text-xl italic leading-relaxed text-cream/90">{book.summary}</p>
              </div>
            </Reveal>
          )}

          <Reveal delay={160}>
            <div className="mt-10">
              <h2 className="font-display text-3xl font-semibold text-cream">Informations sur le document</h2>
              <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden border border-ink-700 bg-ink-700 sm:grid-cols-2">
                {infos.map(([Icon, k, v]) => (
                  <div key={k} className="flex items-center gap-3 bg-ink-850/80 px-5 py-4">
                    <Icon size={15} className="shrink-0 text-gold-500/80" />
                    <dt className="w-32 shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-dim">{k}</dt>
                    <dd className="truncate text-sm text-cream">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10">
              <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-dim">Mots-clés</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {book.keywords.map((k) => (
                  <Link
                    key={k}
                    to={`/catalogue?q=${encodeURIComponent(k)}`}
                    className="border border-ink-600 px-3.5 py-1.5 text-[0.74rem] text-mist transition-all hover:border-gold-500/60 hover:bg-gold-500/5 hover:text-gold-300"
                  >
                    #{k}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="border-t border-ink-700/70 bg-ink-950/40 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead
              eyebrow="Prolonger la lecture"
              title={<>Dans la même <em className="italic text-gold-300">veine</em>.</>}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((b, i) => (
                <Reveal key={b.id} delay={i * 80}>
                  <BookCard book={b} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <PurchaseModal book={book} open={buying} onClose={() => setBuying(false)} />
    </div>
  );
}
