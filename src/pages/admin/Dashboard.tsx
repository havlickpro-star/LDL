import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Download, Eye, Plus, Wallet } from "lucide-react";
import { fmtDateShort, fmtMoney, useStore } from "../../store";
import { StatusBadge } from "../../components/ui";
import { BookCover } from "../../components/book";

export default function Dashboard() {
  const { books, orders, settings } = useStore();
  const published = books.filter((b) => b.status === "published");
  const totalViews = books.reduce((s, b) => s + b.views, 0);
  const totalDownloads = books.reduce((s, b) => s + b.downloads, 0);
  const revenue = orders.filter((o) => o.status === "completed").reduce((s, o) => s + o.amount, 0);
  const paymentReady = Boolean(settings.paymentUrl.trim());

  const topViews = [...books].sort((a, b) => b.views - a.views).slice(0, 6);
  const maxViews = topViews[0]?.views || 1;
  const latestBooks = [...books].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 5);
  const latestOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const stats = [
    { icon: BookOpen, label: "Livres publiés", value: String(published.length), sub: `${books.length - published.length} en préparation` },
    { icon: Eye, label: "Consultations", value: new Intl.NumberFormat("fr-FR").format(totalViews), sub: "toutes fiches confondues" },
    { icon: Download, label: "Téléchargements", value: new Intl.NumberFormat("fr-FR").format(totalDownloads), sub: `${orders.length} commandes enregistrées` },
    { icon: Wallet, label: "Revenus", value: paymentReady ? fmtMoney(revenue, settings.currency) : "—", sub: paymentReady ? "paiement connecté" : "en attente du lien de paiement" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Vue d'ensemble</p>
          <h1 className="font-display mt-2 text-4xl font-medium text-cream">Bonjour, la bibliothèque vit bien.</h1>
        </div>
        <Link
          to="/admin/livres/nouveau"
          className="flex items-center gap-2 bg-gold-500 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300 hover:shadow-[0_0_28px_rgba(216,168,91,0.35)]"
        >
          <Plus size={15} /> Ajouter un livre
        </Link>
      </div>

      {/* Statistiques */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group border border-ink-700 bg-ink-850/60 p-5 transition-all hover:border-gold-600/50 hover:bg-ink-800/70">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">{s.label}</p>
              <s.icon size={16} className="text-gold-500/70 transition-colors group-hover:text-gold-400" />
            </div>
            <p className="font-display mt-3 text-4xl font-semibold text-cream">{s.value}</p>
            <p className="mt-1 text-xs text-dim">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        {/* Popularité */}
        <div className="border border-ink-700 bg-ink-850/50 p-6 xl:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-cream">Consultations par ouvrage</h2>
            <Link to="/admin/livres" className="flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-400 transition hover:text-gold-300">
              Gérer <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {topViews.length === 0 ? (
              <p className="border border-dashed border-ink-600 px-5 py-10 text-center text-sm text-dim">
                Les consultations apparaîtront dès la publication de votre premier ouvrage.
              </p>
            ) : (
              topViews.map((b) => (
                <div key={b.id}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <p className="truncate text-sm text-cream">{b.title}</p>
                    <p className="shrink-0 font-mono text-[0.64rem] text-gold-300">{new Intl.NumberFormat("fr-FR").format(b.views)}</p>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-1000"
                      style={{ width: `${Math.max(4, (b.views / maxViews) * 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Dernières publications */}
        <div className="border border-ink-700 bg-ink-850/50 p-6 xl:col-span-2">
          <h2 className="font-display text-2xl font-semibold text-cream">Dernières publications</h2>
          {latestBooks.length === 0 ? (
            <div className="mt-5 border border-dashed border-ink-600 px-5 py-10 text-center">
              <p className="text-sm text-dim">Aucun ouvrage publié pour l'instant.</p>
              <Link to="/admin/livres/nouveau" className="mt-3 inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-400 transition hover:text-gold-300">
                Ajouter un livre <ArrowUpRight size={12} />
              </Link>
            </div>
          ) : (
          <div className="mt-5 space-y-3">
            {latestBooks.map((b) => (
              <Link
                key={b.id}
                to={`/admin/livres/${b.id}/modifier`}
                className="group flex items-center gap-3.5 border border-ink-700/70 bg-ink-800/40 p-2.5 transition-all hover:border-gold-600/50 hover:bg-ink-800/80"
              >
                <span className="w-10 shrink-0">
                  <BookCover book={b} plate={false} className="rounded-sm" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-cream group-hover:text-gold-300">{b.title}</span>
                  <span className="mt-0.5 block font-mono text-[0.58rem] uppercase tracking-[0.14em] text-dim">
                    {fmtDateShort(b.publishedAt)}
                  </span>
                </span>
                <StatusBadge status={b.status} />
              </Link>
            ))}
          </div>
          )}
        </div>
      </div>

      {/* Dernières commandes */}
      <div className="border border-ink-700 bg-ink-850/50 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-cream">Dernières commandes</h2>
          <Link to="/admin/commandes" className="flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold-400 transition hover:text-gold-300">
            Tout voir <ArrowUpRight size={12} />
          </Link>
        </div>
        {latestOrders.length === 0 ? (
          <p className="mt-5 border border-dashed border-ink-600 px-5 py-10 text-center text-sm text-dim">
            Aucune commande pour le moment — elles apparaîtront dès le premier accès demandé.
          </p>
        ) : (
        <div className="mt-5 overflow-x-auto scrollbar-none">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
                <th className="pb-3 pr-4 font-normal">Référence</th>
                <th className="pb-3 pr-4 font-normal">Date</th>
                <th className="pb-3 pr-4 font-normal">Client</th>
                <th className="pb-3 pr-4 font-normal">Ouvrage</th>
                <th className="pb-3 pr-4 font-normal">Montant</th>
                <th className="pb-3 font-normal">Statut</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((o) => (
                <tr key={o.id} className="border-t border-ink-700/70 transition-colors hover:bg-ink-800/50">
                  <td className="py-3 pr-4 font-mono text-[0.72rem] text-gold-300">{o.ref}</td>
                  <td className="py-3 pr-4 text-dim">{fmtDateShort(o.date)}</td>
                  <td className="py-3 pr-4 text-cream">{o.customer}</td>
                  <td className="max-w-[220px] truncate py-3 pr-4 text-mist">{o.bookTitle}</td>
                  <td className="py-3 pr-4 text-cream">{o.amount === 0 ? "Gratuit" : fmtMoney(o.amount, settings.currency)}</td>
                  <td className="py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </div>
  );
}
