import { useMemo, useState } from "react";
import { Check, Clock, RotateCcw } from "lucide-react";
import type { Order } from "../../data/seed";
import { fmtDateShort, fmtMoney, useStore } from "../../store";
import { EmptyState, StatusBadge } from "../../components/ui";

function OrdersAdmin() {
  const { orders, settings, setOrderStatus, toast } = useStore();
  const [filter, setFilter] = useState("tous");
  const sorted = useMemo(
    () => [...orders].sort((a, b) => b.date.localeCompare(a.date)).filter((o) => filter === "tous" || o.status === filter),
    [orders, filter]
  );
  const chips: [string, string, string][] = [
    ["tous", `${orders.length}`, "Toutes"],
    ["pending", `${orders.filter((o) => o.status === "pending").length}`, "En attente"],
    ["completed", `${orders.filter((o) => o.status === "completed").length}`, "Validées"],
    ["cancelled", `${orders.filter((o) => o.status === "cancelled").length}`, "Annulées"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Suivi des accès</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Commandes</h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {chips.map(([v, n, l]) => (
          <button
            key={v}
            onClick={() => setFilter(v)}
            className={`border px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.1em] transition-all ${
              filter === v ? "border-gold-500/60 bg-gold-500/10 text-gold-300" : "border-ink-600 text-mist hover:border-gold-600/40"
            }`}
          >
            {l} <span className="ml-1.5 font-mono text-gold-400">{n}</span>
          </button>
        ))}
      </div>

      {sorted.length === 0 ? (
        <EmptyState title="Aucune commande" sub="Les demandes d'accès des lecteurs apparaîtront ici." />
      ) : (
        <div className="overflow-x-auto border border-ink-700 bg-ink-850/50 scrollbar-none">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-700 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
                <th className="px-5 py-4 font-normal">Référence</th>
                <th className="px-4 py-4 font-normal">Date</th>
                <th className="px-4 py-4 font-normal">Client</th>
                <th className="px-4 py-4 font-normal">Ouvrage</th>
                <th className="px-4 py-4 font-normal">Montant</th>
                <th className="px-4 py-4 font-normal">Statut</th>
                <th className="px-5 py-4 text-right font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((o) => (
                <tr key={o.id} className="border-b border-ink-700/60 transition-colors last:border-0 hover:bg-ink-800/50">
                  <td className="px-5 py-3.5 font-mono text-[0.72rem] text-gold-300">{o.ref}</td>
                  <td className="px-4 py-3.5 text-dim">{fmtDateShort(o.date)}</td>
                  <td className="px-4 py-3.5">
                    <span className="text-cream">{o.customer}</span>
                    <span className="block text-xs text-dim">{o.email}</span>
                  </td>
                  <td className="max-w-[240px] truncate px-4 py-3.5 text-mist">{o.bookTitle}</td>
                  <td className="px-4 py-3.5 text-cream">{o.amount === 0 ? "Gratuit" : fmtMoney(o.amount, settings.currency)}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={o.status} /></td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-1.5">
                      {o.status !== "completed" && (
                        <button
                          onClick={() => {
                            setOrderStatus(o.id, "completed");
                            toast(`Commande ${o.ref} validée.`);
                          }}
                          aria-label="Valider"
                          title="Valider la commande"
                          className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-okay/60 hover:text-okay"
                        >
                          <Check size={13} />
                        </button>
                      )}
                      {o.status === "pending" && (
                        <button
                          onClick={() => {
                            setOrderStatus(o.id, "cancelled");
                            toast(`Commande ${o.ref} annulée.`, "info");
                          }}
                          aria-label="Annuler"
                          title="Annuler la commande"
                          className="rounded-md border border-ink-600 p-2 text-mist transition hover:border-danger/60 hover:text-danger"
                        >
                          <RotateCcw size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-dim">
        <Clock size={12} /> Les commandes « en attente » passent en « validées » manuellement tant que le paiement automatisé n'est pas connecté.
      </p>
    </div>
  );
}

function ClientsAdmin() {
  const { orders, settings } = useStore();
  const clients = useMemo(() => {
    const map = new Map<string, { name: string; email: string; count: number; total: number; last: string; orders: Order[] }>();
    for (const o of orders) {
      const key = o.email.toLowerCase();
      const c = map.get(key) ?? { name: o.customer, email: o.email, count: 0, total: 0, last: o.date, orders: [] };
      c.count += 1;
      c.total += o.status === "cancelled" ? 0 : o.amount;
      c.orders.push(o);
      if (o.date > c.last) c.last = o.date;
      map.set(key, c);
    }
    return [...map.values()].sort((a, b) => b.last.localeCompare(a.last));
  }, [orders]);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Lecteurs</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Clients</h1>
        <p className="mt-2 text-sm text-mist">Chaque lecteur identifié par son email, avec son historique d'accès.</p>
      </div>
      <div className="overflow-x-auto border border-ink-700 bg-ink-850/50 scrollbar-none">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-700 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
              <th className="px-5 py-4 font-normal">Lecteur</th>
              <th className="px-4 py-4 font-normal">Email</th>
              <th className="px-4 py-4 font-normal">Commandes</th>
              <th className="px-4 py-4 font-normal">Total</th>
              <th className="px-5 py-4 font-normal">Dernier accès</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.email} className="border-b border-ink-700/60 transition-colors last:border-0 hover:bg-ink-800/50">
                <td className="px-5 py-3.5 text-cream">{c.name}</td>
                <td className="px-4 py-3.5 font-mono text-[0.72rem] text-mist">{c.email}</td>
                <td className="px-4 py-3.5">
                  <span className="rounded-full border border-ink-600 px-2.5 py-0.5 font-mono text-[0.62rem] text-gold-300">{c.count}</span>
                </td>
                <td className="px-4 py-3.5 text-cream">{c.total === 0 ? "Gratuits" : fmtMoney(c.total, settings.currency)}</td>
                <td className="px-5 py-3.5 text-dim">{fmtDateShort(c.last)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { OrdersAdmin, ClientsAdmin };
