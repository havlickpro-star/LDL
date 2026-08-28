import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Download, Filter, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { Book } from "../data/seed";
import { priceInfo, usePageMeta, useStore } from "../store";
import { Btn, EmptyState, Reveal } from "../components/ui";
import { BookCard, BookCover, PriceTag, PurchaseModal } from "../components/book";
import { PageHeader } from "../components/layout";

function ListCard({ book }: { book: Book }) {
  const { categories } = useStore();
  const [buying, setBuying] = useState(false);
  const cat = categories.find((c) => c.id === book.categoryId);
  return (
    <article className="group flex gap-5 border border-ink-700 bg-ink-850/60 p-4 transition-all duration-500 hover:border-gold-600/50 hover:bg-ink-800/80 sm:gap-7 sm:p-5">
      <Link to={`/livres/${book.slug}`} className="w-24 shrink-0 sm:w-32">
        <BookCover book={book} plate={false} className="shadow-book transition-transform duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2.5">
          {cat && (
            <span className="rounded-full border border-lagoon-500/30 bg-lagoon-500/10 px-2.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-lagoon-300">
              {cat.name}
            </span>
          )}
        </div>
        <h3 className="font-display mt-2 text-2xl font-semibold leading-snug text-cream">
          <Link to={`/livres/${book.slug}`} className="transition-colors hover:text-gold-300">
            {book.title}
          </Link>
        </h3>
        <p className="mt-0.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">{book.author}</p>
        <p className="mt-2 hidden text-[0.85rem] leading-relaxed text-mist sm:line-clamp-2">{book.shortDescription}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <PriceTag book={book} />
          <div className="flex gap-2">
            <Link
              to={`/livres/${book.slug}`}
              className="border border-ink-600 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-mist transition-all hover:border-gold-500/60 hover:text-gold-300"
            >
              Découvrir
            </Link>
            <button
              onClick={() => setBuying(true)}
              className="flex items-center gap-1.5 bg-gold-500 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300"
            >
              <Download size={12} /> Obtenir
            </button>
          </div>
        </div>
      </div>
      <PurchaseModal book={book} open={buying} onClose={() => setBuying(false)} />
    </article>
  );
}

export default function Catalog() {
  const { books, categories, settings } = useStore();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const tri = params.get("tri") ?? "recents";
  const dispo = params.get("dispo") ?? "tous";
  const vue = params.get("vue") ?? "grille";

  usePageMeta(
    `Catalogue — Livre Delivre`,
    `Explorez ${books.filter((b) => b.status === "published").length} ouvrages numériques : stratégie, philosophie, psychologie, économie… à ${settings.defaultPrice} ${settings.currency}.`
  );

  const setParam = (key: string, value: string, def: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === def) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  useEffect(() => {
    if (params.get("focus")) {
      const t = setTimeout(() => searchRef.current?.focus(), 150);
      const next = new URLSearchParams(params);
      next.delete("focus");
      setParams(next, { replace: true });
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const published = useMemo(() => books.filter((b) => b.status === "published"), [books]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = published.filter((b) => {
      const catName = categories.find((c) => c.id === b.categoryId)?.name.toLowerCase() ?? "";
      const hay = `${b.title} ${b.author} ${b.keywords.join(" ")} ${catName}`.toLowerCase();
      const matchQ = !needle || hay.includes(needle);
      const matchCat = !cat || b.categoryId === cat;
      const p = priceInfo(b);
      const matchDispo = dispo === "tous" || (dispo === "promo" && p.promo) || (dispo === "gratuit" && p.free);
      return matchQ && matchCat && matchDispo;
    });
    list = [...list].sort((a, b) => {
      if (tri === "populaires") return b.views - a.views;
      if (tri === "prix-asc") return priceInfo(a).amount - priceInfo(b).amount;
      if (tri === "prix-desc") return priceInfo(b).amount - priceInfo(a).amount;
      return b.publishedAt.localeCompare(a.publishedAt);
    });
    return list;
  }, [published, categories, q, cat, tri, dispo]);

  const catCount = (id: string) => published.filter((b) => b.categoryId === id).length;
  const usedCats = categories.filter((c) => catCount(c.id) > 0);

  const Filters = (
    <div className="space-y-8">
      <div>
        <label htmlFor="q" className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
          Recherche
        </label>
        <div className="relative">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" />
          <input
            id="q"
            ref={searchRef}
            value={q}
            onChange={(e) => setParam("q", e.target.value, "")}
            placeholder="Titre, auteur, mot-clé…"
            className="field-input pl-10"
          />
          {q && (
            <button
              onClick={() => setParam("q", "", "")}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dim transition hover:text-gold-300"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">Catégories</p>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
          <button
            onClick={() => setParam("cat", "", "")}
            className={`flex items-center justify-between gap-3 border px-3 py-2 text-left text-[0.78rem] transition-all ${
              !cat ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist hover:border-gold-600/40 hover:text-cream"
            }`}
          >
            Toutes les catégories
            <span className="font-mono text-[0.6rem] text-dim">{published.length}</span>
          </button>
          {usedCats.map((c) => (
            <button
              key={c.id}
              onClick={() => setParam("cat", c.id === cat ? "" : c.id, "")}
              className={`flex items-center justify-between gap-3 border px-3 py-2 text-left text-[0.78rem] transition-all ${
                cat === c.id ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist hover:border-gold-600/40 hover:text-cream"
              }`}
            >
              {c.name}
              <span className="font-mono text-[0.6rem] text-dim">{catCount(c.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">Disponibilité</p>
        <div className="flex gap-2">
          {[
            ["tous", "Tous"],
            ["promo", "En offre"],
            ["gratuit", "Gratuits"],
          ].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setParam("dispo", v, "tous")}
              className={`flex-1 border px-3 py-2 text-[0.72rem] font-medium uppercase tracking-[0.1em] transition-all ${
                dispo === v ? "border-lagoon-500/60 bg-lagoon-500/10 text-lagoon-300" : "border-ink-600 text-mist hover:border-lagoon-500/40"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="tri" className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
          Trier par
        </label>
        <select id="tri" value={tri} onChange={(e) => setParam("tri", e.target.value, "recents")} className="field-input">
          <option value="recents">Plus récents</option>
          <option value="populaires">Plus consultés</option>
          <option value="prix-asc">Prix croissant</option>
          <option value="prix-desc">Prix décroissant</option>
        </select>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">Présentation</p>
        <div className="flex gap-2">
          <button
            onClick={() => setParam("vue", "grille", "grille")}
            aria-label="Vue grille"
            className={`flex flex-1 items-center justify-center gap-2 border py-2 text-[0.7rem] uppercase tracking-[0.1em] transition-all ${
              vue === "grille" ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist hover:border-gold-600/40"
            }`}
          >
            <LayoutGrid size={13} /> Grille
          </button>
          <button
            onClick={() => setParam("vue", "liste", "grille")}
            aria-label="Vue liste"
            className={`flex flex-1 items-center justify-center gap-2 border py-2 text-[0.7rem] uppercase tracking-[0.1em] transition-all ${
              vue === "liste" ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist hover:border-gold-600/40"
            }`}
          >
            <List size={13} /> Liste
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative">
      <PageHeader
        eyebrow="Le catalogue"
        title={
          <>
            Une bibliothèque, <em className="italic text-gold-300">pas un entrepôt</em>.
          </>
        }
        sub={`${published.length} ouvrages sélectionnés · ${usedCats.length} catégories · un tarif de référence à ${settings.defaultPrice} ${settings.currency}, volontairement accessible.`}
      />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[264px_1fr]">
          {/* Sidebar desktop */}
          <aside className="sticky top-28 hidden max-h-[calc(100vh-9rem)] overflow-y-auto border border-ink-700 bg-ink-850/40 p-6 lg:block scrollbar-none">
            {Filters}
          </aside>

          <div>
            {/* Barre mobile */}
            <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`flex items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-all ${
                  filtersOpen ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist"
                }`}
              >
                <SlidersHorizontal size={14} />
                Filtres
                {(q || cat || dispo !== "tous") && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
              </button>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim">
                {filtered.length} ouvrage{filtered.length > 1 ? "s" : ""}
              </p>
            </div>
            {filtersOpen && (
              <div className="animate-fade-in mb-8 border border-ink-700 bg-ink-850/60 p-5 lg:hidden">{Filters}</div>
            )}

            <p className="mb-5 hidden font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim lg:block">
              {filtered.length} ouvrage{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
              {q && <> pour « <span className="text-gold-300">{q}</span> »</>}
            </p>

            {filtered.length === 0 ? (
              <EmptyState
                title="Aucun ouvrage trouvé"
                sub="Essayez d'élargir votre recherche ou de retirer certains filtres — la bibliothèque grandit chaque semaine."
                action={
                  <Btn
                    variant="ghost"
                    onClick={() => {
                      setParams(new URLSearchParams(), { replace: true });
                      setFiltersOpen(false);
                    }}
                  >
                    Réinitialiser les filtres
                  </Btn>
                }
              />
            ) : vue === "grille" ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((b, i) => (
                  <Reveal key={b.id} delay={(i % 3) * 80}>
                    <BookCard book={b} index={i} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((b, i) => (
                  <Reveal key={b.id} delay={(i % 3) * 60}>
                    <ListCard book={b} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
