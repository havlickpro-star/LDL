import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Check, CreditCard, RefreshCw, Wallet } from "lucide-react";
import { fmtMoney, useStore } from "../../store";
import { Btn, Field, Modal } from "../../components/ui";

function AdminCard({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-cream">{title}</h2>
      <p className="mt-1.5 text-sm text-mist">{sub}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

/* ————— PRIX ————— */

function PricingAdmin() {
  const { settings, books, saveSettings, toast } = useStore();
  const [price, setPrice] = useState(String(settings.defaultPrice));
  const [currency, setCurrency] = useState(settings.currency);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = Number(price);
    if (!Number.isFinite(n) || n < 0) {
      toast("Prix par défaut invalide.", "danger");
      return;
    }
    saveSettings({ defaultPrice: n, currency });
    toast(`Prix par défaut mis à jour : ${fmtMoney(n, currency)}.`);
  };

  const overridden = books.filter((b) => !b.free && (b.basePrice !== settings.defaultPrice || b.promoActive)).length;
  const freeCount = books.filter((b) => b.free).length;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Politique tarifaire</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Prix</h1>
      </div>

      <form onSubmit={submit}>
        <AdminCard title="Prix global par défaut" sub="Appliqué automatiquement à chaque nouvel ouvrage ajouté — modifiable ensuite livre par livre.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Prix par défaut">
              <input className="field-input" type="number" min={0} step="100" value={price} onChange={(e) => setPrice(e.target.value)} />
            </Field>
            <Field label="Devise">
              <select className="field-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {["FCFA", "EUR", "USD", "GNF", "CDF"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">
              Aperçu : <span className="text-gold-300">{fmtMoney(Number(price) || 0, currency)}</span>
            </p>
            <Btn type="submit" arrow>Enregistrer</Btn>
          </div>
        </AdminCard>
      </form>

      <AdminCard title="Tarifs spécifiques" sub="Chaque ouvrage peut déroger au tarif global depuis sa fiche (bouton Modifier → Prix & accès).">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border border-ink-600 bg-ink-800/50 p-4">
            <p className="font-display text-3xl font-semibold text-gold-300">{overridden}</p>
            <p className="mt-1 text-xs text-mist">ouvrages avec un tarif spécifique ou une promotion</p>
          </div>
          <div className="border border-ink-600 bg-ink-800/50 p-4">
            <p className="font-display text-3xl font-semibold text-lagoon-400">{freeCount}</p>
            <p className="mt-1 text-xs text-mist">ouvrages en accès libre (gratuits)</p>
          </div>
          <div className="border border-ink-600 bg-ink-800/50 p-4">
            <p className="font-display text-3xl font-semibold text-cream">{books.length - overridden - freeCount}</p>
            <p className="mt-1 text-xs text-mist">ouvrages au tarif de référence</p>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}

/* ————— PAIEMENTS ————— */

function PaymentsAdmin() {
  const { settings, saveSettings, toast } = useStore();
  const [url, setUrl] = useState(settings.paymentUrl);
  const configured = Boolean(settings.paymentUrl.trim());

  const submit = (e: FormEvent) => {
    e.preventDefault();
    saveSettings({ paymentUrl: url.trim() });
    toast(url.trim() ? "Lien de paiement global enregistré." : "Lien de paiement global retiré.", url.trim() ? "ok" : "info");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Monétisation</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Paiements</h1>
      </div>

      <div className={`flex items-center gap-4 border p-5 ${configured ? "border-okay/40 bg-okay/5" : "border-warn/40 bg-warn/5"}`}>
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${configured ? "border-okay/50 text-okay" : "border-warn/50 text-warn"}`}>
          <CreditCard size={18} />
        </span>
        <div>
          <p className="font-medium text-cream">{configured ? "Paiement connecté" : "En attente du lien de paiement"}</p>
          <p className="mt-0.5 text-xs text-mist">
            {configured
              ? "Le bouton « Obtenir ce livre » redirige désormais les lecteurs vers votre passerelle."
              : "Le parcours d'accès fonctionne : les demandes sont enregistrées dans Commandes, puis validées manuellement."}
          </p>
        </div>
      </div>

      <form onSubmit={submit}>
        <AdminCard title="URL de paiement globale" sub="Renseignez ici le lien fourni par votre prestataire : il sera automatiquement appelé par le bouton « Obtenir ce livre » sur tout le site, sans autre modification.">
          <Field label="Lien de paiement global" hint="https://…">
            <input className="field-input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://pay.exemple.com/livre-delivre" />
          </Field>
          <div className="mt-6">
            <Btn type="submit" arrow>Enregistrer le lien</Btn>
          </div>
        </AdminCard>
      </form>

      <AdminCard title="Liens spécifiques par ouvrage" sub="Certains ouvrages peuvent pointer vers leur propre lien de paiement : éditez le livre → section « Prix & accès » → Lien de paiement spécifique. Il prend la priorité sur le lien global.">
        <ul className="space-y-2 text-sm text-mist">
          <li className="flex items-start gap-2.5"><Check size={15} className="mt-0.5 shrink-0 text-okay" /> Architecture prête : aucune refonte nécessaire pour activer les paiements.</li>
          <li className="flex items-start gap-2.5"><Check size={15} className="mt-0.5 shrink-0 text-okay" /> Les livres gratuits contournent le paiement et délivrent l'accès directement.</li>
          <li className="flex items-start gap-2.5"><Check size={15} className="mt-0.5 shrink-0 text-okay" /> Les fichiers ne sont jamais publics : la délivrance passera par des liens signés temporaires.</li>
        </ul>
      </AdminCard>
    </div>
  );
}

/* ————— PARAMÈTRES ————— */

function ParamsAdmin() {
  const { settings, saveSettings, toast, resetDemo } = useStore();
  const [form, setForm] = useState({
    tagline: settings.tagline,
    contactEmail: settings.contactEmail,
    whatsapp: settings.whatsapp,
    instagram: settings.instagram,
    facebook: settings.facebook,
    x: settings.x,
    youtube: settings.youtube,
  });
  const [confirmReset, setConfirmReset] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    saveSettings(form);
    toast("Paramètres du site enregistrés.");
  };

  const socials: [keyof typeof form, string][] = [
    ["instagram", "Instagram"],
    ["facebook", "Facebook"],
    ["x", "X (Twitter)"],
    ["youtube", "YouTube"],
    ["whatsapp", "WhatsApp"],
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Identité & contact</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Paramètres</h1>
      </div>

      <form onSubmit={submit}>
        <AdminCard title="Informations du site" sub="Ces informations alimentent le pied de page et la page contact.">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Signature / slogan">
                <input className="field-input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
              </Field>
            </div>
            <Field label="Email de contact">
              <input className="field-input" type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
            </Field>
            {socials.map(([k, l]) => (
              <Field key={k} label={l} hint="URL complète">
                <input className="field-input" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} placeholder="https://…" />
              </Field>
            ))}
          </div>
          <div className="mt-6">
            <Btn type="submit" arrow>Enregistrer</Btn>
          </div>
        </AdminCard>
      </form>

      <AdminCard title="Réinitialisation" sub="Vide le catalogue et les commandes, puis restaure les catégories et paramètres initiaux de la plateforme.">
        <button
          onClick={() => setConfirmReset(true)}
          className="flex items-center gap-2.5 border border-danger/50 bg-danger/10 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-danger transition hover:bg-danger/20"
        >
          <RefreshCw size={14} /> Réinitialiser les données
        </button>
      </AdminCard>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)}>
        <div className="p-7">
          <h3 className="font-display text-2xl font-semibold text-cream">Réinitialiser toutes les données ?</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Livres, catégories, commandes et paramètres reviendront à l'état initial de la maquette. Vos modifications seront perdues.
          </p>
          <div className="mt-7 flex gap-3">
            <Btn variant="line" className="flex-1" onClick={() => setConfirmReset(false)}>Annuler</Btn>
            <button
              onClick={() => {
                resetDemo();
                setConfirmReset(false);
                toast("Données de démonstration restaurées.", "info");
              }}
              className="flex-1 border border-danger/50 bg-danger/10 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-danger transition hover:bg-danger/20"
            >
              Réinitialiser
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export { PricingAdmin, PaymentsAdmin, ParamsAdmin };
export const WalletIcon = Wallet;
