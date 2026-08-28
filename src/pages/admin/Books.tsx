import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, Copy, Eye, EyeOff, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { fmtDateShort, fmtMoney, priceInfo, useStore } from "../../store";
import { Btn, EmptyState, Modal, StatusBadge } from "../../components/ui";
import { BookCover } from "../../components/book";

const STATUS_FILTERS: [string, string][] = [
  ["tous", "Tous les statuts"],
  ["published", "Publié"],
  ["draft", "Brouillon"],
  ["hidden", "Masqué"],
  ["archived", "Archivé"],
];

export default function BooksAdmin() {
  const { books, categories, settings, deleteBook, duplicateBook, updateBook, toast } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("tous");
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [payFor, setPayFor] = useState<string | null>(null);
  const [payUrl, setPayUrl] = useState("");

  const payBook = books.find((b) => b.id === payFor) ?? null;
  const payActive = payBook ? payBook.paymentUrl || settings.paymentUrl || "" : "";

  const copyLink = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast("Lien copié dans le presse-papiers.");
    } catch {
      toast("Copie impossible sur ce navigateur.", "danger");
    }
  };

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return books.filter((b) => {
      const catName = categories.find((c) => c.id === b.categoryId)?.name.toLowerCase() ?? "";
      const match = !needle || `${b.title} ${b.author} ${catName}`.toLowerCase().includes(needle);
      return match && (status === "tous" || b.status === status);
    });
  }, [books, categories, q, status]);

  const del = books.find((b) => b.id === toDelete);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Gestion des ouvrages</p>
          <h1 className="font-display mt-2 text-4xl font-medium text-cream">Livres</h1>
        </div>
        <Link
          to="/admin/livres/nouveau"
          className="flex items-center gap-2 bg-gold-500 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_28px_rgba(216,168,91,0.35)]"
        >
          <Plus size={15} /> Ajouter un livre
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Titre, auteur, catégorie…" className="field-input pl-9" aria-label="Rechercher un livre" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="field-input w-auto" aria-label="Filtrer par statut">
          {STATUS_FILTERS.map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
        <p className="ml-auto font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">
          {filtered.length} / {books.length}
        </p>
      </div>

      {filtered.length === 0 ? (
        books.length === 0 ? (
          <EmptyState
            title="Votre bibliothèque vous attend"
            sub="Ajoutez votre premier ouvrage : upload du PDF, analyse automatique des informations et publication en quelques minutes."
            action={<Btn to="/admin/livres/nouveau" arrow>Ajouter un premier livre</Btn>}
          />
        ) : (
          <EmptyState title="Aucun livre trouvé" sub="Modifiez votre recherche ou ajoutez un nouvel ouvrage à la collection." action={<Btn to="/admin/livres/nouveau" arrow>Ajouter un livre</Btn>} />
        )
      ) : (
        <div className="overflow-x-auto border border-ink-700 bg-ink-850/50 scrollbar-none">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-700 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
                <th className="px-5 py-4 font-normal">Couverture</th>
                <th className="px-4 py-4 font-normal">Titre</th>
                <th className="px-4 py-4 font-normal">Auteur</th>
                <th className="px-4 py-4 font-normal">Catégorie</th>
                <th className="px-4 py-4 font-normal">Prix</th>
                <th className="px-4 py-4 font-normal">Statut</th>
                <th className="px-4 py-4 font-normal">Publié le</th>
                <th className="px-4 py-4 font-normal">Vues</th>
                <th className="px-5 py-4 text-right font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const p = priceInfo(b);
                const cat = categories.find((c) => c.id === b.categoryId);
                return (
                  <tr key={b.id} className="border-b border-ink-700/60 transition-colors last:border-0 hover:bg-ink-800/50">
                    <td className="px-5 py-3">
                      <span className="block w-11">
                        <BookCover book={b} plate={false} className="rounded-sm" />
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/livres/${b.slug}`} className="font-medium text-cream transition hover:text-gold-300">{b.title}</Link>
                      <span className="mt-0.5 block font-mono text-[0.58rem] text-dim">/{b.slug}</span>
                    </td>
                    <td className="px-4 py-3 text-mist">{b.author}</td>
                    <td className="px-4 py-3 text-mist">{cat?.name ?? "—"}</td>
                    <td className="px-4 py-3">
                      {p.free ? (
                        <span className="font-medium text-lagoon-400">Gratuit</span>
                      ) : (
                        <>
                          <span className="text-cream">{fmtMoney(p.amount, settings.currency)}</span>
                          {p.old && <span className="ml-1.5 text-xs text-dim line-through">{fmtMoney(p.old, settings.currency)}</span>}
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-4 py-3 text-dim">{fmtDateShort(b.publishedAt)}</td>
                    <td className="px-4 py-3 font-mono text-[0.72rem] text-gold-300">{new Intl.NumberFormat("fr-FR").format(b.views)}</td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1.5">
                        <button
                          aria-label={`Lien de paiement — ${b.title}`}
                          title="Lien de paiement"
                          onClick={() => {
                            setPayFor(b.id);
                            setPayUrl(b.paymentUrl ?? "");
                          }}
                          className={`rounded-md border p-2 transition ${
                            b.paymentUrl
                              ? "border-gold-500/60 bg-gold-500/10 text-gold-300"
                              : "border-ink-600 text-mist hover:border-gold-500/60 hover:text-gold-300"
                          }`}
                        >
                          <CreditCard size={13} />
                        </button>
                        <Link to={`/admin/livres/${b.id}/modifier`} aria-label="Modifier" title="Modifier" className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-gold-500/60 hover:text-gold-300">
                          <Pencil size={13} />
                        </Link>
                        <button
                          aria-label="Dupliquer"
                          title="Dupliquer"
                          onClick={() => {
                            duplicateBook(b.id);
                            toast(`« ${b.title} » dupliqué en brouillon.`);
                          }}
                          className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-lagoon-500/60 hover:text-lagoon-300"
                        >
                          <Copy size={13} />
                        </button>
                        <button
                          aria-label={b.status === "hidden" ? "Rendre visible" : "Masquer"}
                          title={b.status === "hidden" ? "Rendre visible" : "Masquer"}
                          onClick={() => {
                            const next = b.status === "hidden" ? "published" : "hidden";
                            updateBook(b.id, { status: next as typeof b.status });
                            toast(next === "hidden" ? `« ${b.title} » masqué du catalogue.` : `« ${b.title} » visible à nouveau.`, "info");
                          }}
                          className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-warn/60 hover:text-warn"
                        >
                          {b.status === "hidden" ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                        <button
                          aria-label="Supprimer"
                          title="Supprimer"
                          onClick={() => setToDelete(b.id)}
                          className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-danger/60 hover:text-danger"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={Boolean(toDelete)} onClose={() => setToDelete(null)}>
        <div className="p-7">
          <h3 className="font-display text-2xl font-semibold text-cream">Supprimer cet ouvrage ?</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            « <strong className="text-cream">{del?.title}</strong> » sera retiré définitivement de la bibliothèque. Cette action est irréversible — pensez à « Masquer » si vous souhaitez simplement le retirer du catalogue.
          </p>
          <div className="mt-7 flex gap-3">
            <Btn variant="line" className="flex-1" onClick={() => setToDelete(null)}>Annuler</Btn>
            <button
              onClick={() => {
                if (del) {
                  deleteBook(del.id);
                  toast(`« ${del.title} » supprimé.`, "info");
                }
                setToDelete(null);
              }}
              className="flex-1 border border-danger/50 bg-danger/10 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-danger transition hover:bg-danger/20"
            >
              Supprimer
            </button>
          </div>
        </div>
      </Modal>

      {/* ————— Lien de paiement par livre ————— */}
      <Modal open={Boolean(payFor)} onClose={() => setPayFor(null)}>
        {payBook && (
          <div className="p-7">
            <div className="flex items-start gap-4">
              <span className="w-12 shrink-0">
                <BookCover book={payBook} plate={false} className="rounded-sm" />
              </span>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-400">Lien de paiement</p>
                <h3 className="font-display mt-1 text-2xl font-semibold leading-tight text-cream">{payBook.title}</h3>
                <p className="mt-0.5 text-xs text-dim">{payBook.author}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-mist">
              Renseignez l'URL de paiement propre à cet ouvrage. Le bouton « Obtenir ce livre » de sa fiche redirigera les lecteurs vers ce lien.
            </p>
            <input
              className="field-input mt-4"
              value={payUrl}
              onChange={(e) => setPayUrl(e.target.value)}
              placeholder="https://pay.exemple.com/cet-ouvrage"
              aria-label="URL de paiement du livre"
            />
            <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] leading-relaxed text-dim">
              Laisser vide pour utiliser le lien global configuré dans « Paiements ».
            </p>

            <div className="mt-5 border border-ink-600 bg-ink-800/60 p-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-dim">Lien actuellement actif</p>
                {payActive && (
                  <button
                    onClick={() => copyLink(payActive)}
                    className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-gold-300 transition hover:text-gold-200"
                  >
                    <Copy size={12} /> Copier
                  </button>
                )}
              </div>
              {payActive ? (
                <p className="mt-2 break-all font-mono text-[0.72rem] text-lagoon-300">{payActive}</p>
              ) : (
                <p className="mt-2 font-mono text-[0.72rem] text-warn">Aucun lien configuré — l'accès sera enregistré comme commande en attente.</p>
              )}
            </div>

            <div className="mt-7 flex gap-3">
              <Btn variant="line" className="flex-1" onClick={() => setPayFor(null)}>Fermer</Btn>
              <button
                onClick={() => {
                  updateBook(payBook.id, { paymentUrl: payUrl.trim() || null });
                  toast(payUrl.trim() ? `Lien de paiement enregistré pour « ${payBook.title} ».` : `Lien spécifique retiré — le lien global s'appliquera.`, payUrl.trim() ? "ok" : "info");
                  setPayFor(null);
                }}
                className="flex-1 bg-gold-500 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(216,168,91,0.35)]"
              >
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
