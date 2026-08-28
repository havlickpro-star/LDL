import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, Clock, Mail, Send, ShieldCheck } from "lucide-react";
import { usePageMeta, useStore } from "../store";
import { Btn, Eyebrow, Field, Reveal, SectionHead } from "../components/ui";
import { PageHeader } from "../components/layout";

/* ————————————— À PROPOS ————————————— */

export function About() {
  usePageMeta("À propos — Livre Delivre", "La vision de Livre Delivre : faciliter l'accès à la connaissance par des ouvrages numériques à prix accessibles.");
  return (
    <div className="relative">
      <PageHeader
        eyebrow="À propos"
        title={
          <>
            Nous ne vendons pas des PDF. Nous <em className="italic text-gold-300">transmettons</em>.
          </>
        }
        sub="Livre Delivre est une passerelle entre les grandes œuvres de la pensée et celles et ceux qui veulent apprendre — sans que le prix ne fasse barrage."
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Eyebrow>La vision</Eyebrow>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="font-display mt-5 text-4xl font-medium leading-[1.08] text-cream md:text-5xl">
                Une idée simple, <em className="italic text-gold-300">obstinée</em>.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="dropcap mt-8 text-[0.98rem] leading-[1.85] text-mist">
                Partout, des esprits curieux renoncent à un livre pour une question de prix, de disponibilité ou d'accès. Nous trouvons cela dommageable — pour eux, et pour tous ceux que leurs idées auraient pu toucher. Livre Delivre existe pour réduire cette friction à presque rien.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p className="mt-5 text-[0.98rem] leading-[1.85] text-mist">
                Notre rôle : sélectionner des ouvrages qui méritent d'être lus, les rendre disponibles au format numérique, et les proposer à un tarif volontairement bas, identique pour presque toute la collection. Notre mesure du succès n'est pas un panier moyen : c'est le nombre de lecteurs qui ont ouvert un livre qu'ils n'auraient jamais ouvert autrement.
              </p>
            </Reveal>
          </div>
          <div className="space-y-5">
            {[
              ["Accessibilité de la connaissance", "Un tarif unique et réduit, des ouvrages gratuits, une plateforme légère qui fonctionne sur n'importe quel appareil — même avec une connexion modeste."],
              ["Transmission", "Derrière chaque ouvrage se trouve un auteur, une époque, un combat. Nous soignons la sélection et la présentation pour que la transmission se fasse dans les meilleures conditions."],
              ["Culture & éducation", "Stratégie, philosophie, économie, spiritualité : nous croyons aux œuvres qui structurent la pensée plus qu'aux contenus jetables."],
              ["Simplicité", "Pas de compte obligatoire pour explorer, pas de parcours d'achat labyrinthique : on découvre, on accède, on lit."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="group border border-ink-700 bg-ink-850/50 p-7 transition-all duration-500 hover:border-gold-600/50 hover:bg-ink-800/70 md:p-8">
                  <h3 className="font-display text-2xl font-semibold text-cream">{t}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-mist">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 border-y border-ink-700/70 bg-ink-950/40 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Comment ça marche"
            title={<>Trois temps, <em className="italic text-gold-300">rien de plus</em>.</>}
          />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["01", "Découvrez", "Parcourez la collection par catégorie, laissez-vous guider par la sélection du moment ou les ouvrages les plus consultés."],
              ["02", "Accédez", "Choisissez un ouvrage, validez votre accès en quelques clics. Le lien de téléchargement vous est transmis par email."],
              ["03", "Lisez", "Ouvrez le fichier sur téléphone, tablette ou ordinateur. Le livre est à vous, hors connexion, pour toujours."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120}>
                <div className="relative pt-8">
                  <span className="font-display absolute -top-2 left-0 text-7xl font-medium text-ink-600">{n}</span>
                  <h3 className="font-display relative text-3xl font-semibold text-gold-300">{t}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-mist">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center">
        <Reveal>
          <h2 className="font-display max-w-2xl text-4xl font-medium leading-[1.08] text-cream md:text-5xl">
            Découvrez. Apprenez. <em className="italic text-gold-300">Évoluez.</em>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <Btn to="/catalogue" arrow>Explorer les livres</Btn>
        </Reveal>
      </section>
    </div>
  );
}

/* ————————————— FAQ ————————————— */

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Comment vais-je recevoir mon livre après l'achat ?",
    a: "Une fois l'accès validé, le livre numérique peut être téléchargé directement selon les modalités prévues par la plateforme : vous recevez par email un lien de téléchargement sécurisé, valable sur tous vos appareils.",
  },
  {
    q: "Sous quel format sont disponibles les livres ?",
    a: "Les ouvrages proposés sur Livre Delivre sont principalement disponibles au format PDF et peuvent être consultés depuis un téléphone, une tablette ou un ordinateur — sans application spécifique ni connexion internet une fois le fichier téléchargé.",
  },
  {
    q: "Puis-je être remboursé après avoir obtenu un livre numérique ?",
    a: "Les modalités dépendent des conditions applicables aux contenus numériques. Une assistance est néanmoins disponible en cas de problème technique ou d'erreur liée à la commande : écrivez-nous, nous répondons sous 24 h ouvrées.",
  },
  {
    q: "Pourquoi les livres sont-ils proposés à un prix aussi accessible ?",
    a: "C'est le cœur du projet : le format numérique nous affranchit des coûts d'impression et de distribution. Nous en faisons profiter les lecteurs, afin que le prix ne soit jamais un obstacle à la découverte.",
  },
  {
    q: "Faut-il créer un compte pour accéder aux livres ?",
    a: "Non. L'exploration du catalogue est libre. Seule une adresse email est demandée au moment de l'accès, afin de vous transmettre le lien de téléchargement.",
  },
  {
    q: "Les ouvrages sont-ils complets ?",
    a: "Oui. Chaque fichier correspond à l'œuvre intégrale dans la traduction ou l'édition indiquée sur la fiche de l'ouvrage, avec les informations de format et de pagination.",
  },
  {
    q: "Puis-je lire mes livres hors connexion ?",
    a: "Absolument. Une fois le fichier téléchargé, il vous appartient : lisez-le dans l'avion, en brousse ou au sommet d'une montagne — aucune connexion n'est requise.",
  },
  {
    q: "Comment proposer un ouvrage à la bibliothèque ?",
    a: "Nous accueillons les suggestions avec plaisir. Écrivez-nous via la page contact en précisant le titre et l'auteur ; si l'œuvre s'accorde avec l'esprit de la collection, nous étudierons son entrée.",
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: ReactNode; open: boolean; onToggle: () => void }) {
  return (
    <div className={`border transition-colors duration-400 ${open ? "border-gold-600/50 bg-ink-850/70" : "border-ink-700 bg-ink-850/40 hover:border-ink-500"}`}>
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left md:px-8">
        <span className={`font-display text-xl font-semibold transition-colors md:text-2xl ${open ? "text-gold-300" : "text-cream"}`}>{q}</span>
        <ChevronDown size={19} className={`shrink-0 text-gold-400 transition-transform duration-400 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[0.92rem] leading-relaxed text-mist md:px-8">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  usePageMeta("FAQ — Livre Delivre", "Questions fréquentes : réception des livres, formats, remboursements, lecture hors connexion.");
  const [open, setOpen] = useState(0);
  return (
    <div className="relative">
      <PageHeader
        eyebrow="Questions fréquentes"
        title={
          <>
            Tout ce qu'il faut savoir, <em className="italic text-gold-300">avant de lire</em>.
          </>
        }
        sub="Une question sans réponse ici ? Notre assistance vous répond sous 24 h ouvrées."
      >
        <Btn to="/contact" variant="ghost">Poser une question</Btn>
      </PageHeader>
      <section className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <FaqItem {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10 flex flex-col items-center gap-4 border border-dashed border-ink-600 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-display text-2xl font-semibold text-cream">Un souci de téléchargement ?</p>
              <p className="mt-1 text-sm text-mist">Notre support technique intervient rapidement, promesse de lecteur à lecteur.</p>
            </div>
            <Btn to="/contact" variant="gold">Contacter le support</Btn>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/* ————————————— CONTACT ————————————— */

export function Contact() {
  usePageMeta("Contact — Livre Delivre", "Une question sur un ouvrage, un problème de téléchargement ? Contactez l'équipe Livre Delivre.");
  const { settings, toast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "Question sur un livre", book: "", message: "" });
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setErr("Merci de renseigner votre nom, un email valide et votre message.");
      return;
    }
    setErr("");
    setSent(true);
    toast("Message envoyé — nous revenons vers vous sous 24 h ouvrées.");
  };

  return (
    <div className="relative">
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Parlons <em className="italic text-gold-300">lecture</em>.
          </>
        }
        sub="Question sur un ouvrage, problème de téléchargement, suggestion, partenariat : l'équipe vous lit et vous répond."
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <Reveal>
            <a href={`mailto:${settings.contactEmail}`} className="group flex items-start gap-4 border border-ink-700 bg-ink-850/50 p-6 transition-all hover:border-gold-600/50">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
                <Mail size={18} />
              </span>
              <span>
                <span className="font-display block text-xl font-semibold text-cream">Écrivez-nous</span>
                <span className="mt-1 block text-sm text-gold-300 transition group-hover:text-gold-200">{settings.contactEmail}</span>
                <span className="mt-1 block text-xs text-dim">Réponse sous 24 h ouvrées, du lundi au samedi.</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={90}>
            <div className="flex items-start gap-4 border border-ink-700 bg-ink-850/50 p-6">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-lagoon-500/40 text-lagoon-400">
                <Clock size={18} />
              </span>
              <span>
                <span className="font-display block text-xl font-semibold text-cream">Assistance téléchargement</span>
                <span className="mt-1 block text-sm leading-relaxed text-mist">Lien expiré, fichier illisible, email non reçu : décrivez le problème avec votre référence de commande, nous rétablissons l'accès.</span>
              </span>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="flex items-start gap-4 border border-ink-700 bg-ink-850/50 p-6">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
                <ShieldCheck size={18} />
              </span>
              <span>
                <span className="font-display block text-xl font-semibold text-cream">Réseaux sociaux</span>
                <span className="mt-1 block text-sm text-mist">Suivez les nouvelles entrées de la collection et les citations de la semaine.</span>
                <span className="mt-3 flex gap-2">
                  {[settings.instagram, settings.facebook, settings.x, settings.youtube].map((u, i) => (
                    <a key={i} href={u || "#"} onClick={(e) => !u && e.preventDefault()} aria-label="Réseau social" className={`border px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition ${u ? "border-ink-600 text-mist hover:border-gold-500/50 hover:text-gold-300" : "border-ink-700 text-dim/50"}`}>
                      {["Insta", "FB", "X", "YT"][i]}
                    </a>
                  ))}
                </span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={120}>
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center border border-okay/30 bg-ink-850/60 p-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-okay/40 bg-okay/10">
                  <Check size={28} className="text-okay" />
                </span>
                <h3 className="font-display mt-6 text-3xl font-semibold text-cream">Message bien reçu.</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
                  Merci {form.name.split(" ")[0]}. Nous revenons vers vous à <span className="text-gold-300">{form.email}</span> sous 24 h ouvrées.
                </p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "Question sur un livre", book: "", message: "" }); }} className="mt-8 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-dim transition hover:text-gold-300">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="border border-ink-700 bg-ink-850/50 p-6 sm:p-9">
                <h3 className="font-display text-3xl font-semibold text-cream">Votre message</h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Nom complet">
                    <input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Awa Ndiaye" />
                  </Field>
                  <Field label="Email">
                    <input className="field-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.com" />
                  </Field>
                  <Field label="Sujet">
                    <select className="field-input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                      {["Question sur un livre", "Problème de téléchargement", "Suggestion d'ouvrage", "Partenariat", "Autre"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Ouvrage concerné" hint="facultatif">
                    <input className="field-input" value={form.book} onChange={(e) => setForm({ ...form, book: e.target.value })} placeholder="Ex. L'Art de la guerre" />
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="Message">
                    <textarea className="field-input min-h-[130px] resize-y" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Dites-nous tout…" />
                  </Field>
                </div>
                {err && <p className="mt-4 text-xs text-danger">{err}</p>}
                <div className="mt-7">
                  <Btn type="submit" arrow>
                    <span className="flex items-center gap-2"><Send size={14} /> Envoyer le message</span>
                  </Btn>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ————————————— LÉGAL ————————————— */

const LEGAL: Record<string, { title: string; updated: string; sections: { h: string; p: string }[] }> = {
  "conditions-generales": {
    title: "Conditions générales",
    updated: "Février 2026",
    sections: [
      { h: "Objet", p: "Les présentes conditions régissent l'accès aux ouvrages numériques proposés par la plateforme Livre Delivre. En validant un accès, le lecteur accepte les présentes conditions ainsi que les modalités spécifiques indiquées sur la fiche de chaque ouvrage." },
      { h: "Accès aux ouvrages", p: "Chaque ouvrage est fourni au format numérique (principalement PDF). Le lien de téléchargement est transmis par email après validation de l'accès. Ce lien est personnel et destiné à un usage privé." },
      { h: "Prix", p: "Les tarifs sont affichés en toutes lettres sur chaque fiche ouvrage. La plateforme privilégie volontairement des tarifs accessibles ; certains ouvrages peuvent être proposés gratuitement ou à tarif promotionnel pendant des périodes déterminées." },
      { h: "Usage des fichiers", p: "Les fichiers sont destinés à la lecture personnelle du lecteur. Toute redistribution, revente ou diffusion publique des fichiers sans autorisation est prohibée, sans préjudice des exceptions prévues par la loi." },
      { h: "Assistance", p: "En cas de difficulté technique (lien expiré, fichier corrompu, erreur de commande), l'assistance de la plateforme s'engage à rétablir l'accès dans les meilleurs délais via la page contact." },
    ],
  },
  confidentialite: {
    title: "Politique de confidentialité",
    updated: "Février 2026",
    sections: [
      { h: "Données collectées", p: "Livre Delivre collecte uniquement les données strictement nécessaires au service : adresse email (transmission du lien de téléchargement), référence de commande et historique d'accès. Aucune donnée n'est revendue à des tiers." },
      { h: "Usage des données", p: "Les données servent exclusivement à fournir les ouvrages demandés, assurer le support technique et, avec votre accord, vous informer des nouveautés de la collection." },
      { h: "Sécurité", p: "Les fichiers des ouvrages ne sont jamais exposés publiquement : l'accès s'effectue via des liens contrôlés. Les identifiants d'administration et les données sensibles ne sont jamais intégrés au code public du site." },
      { h: "Vos droits", p: "Vous pouvez demander la consultation, la rectification ou la suppression de vos données à tout moment en écrivant à l'adresse de contact de la plateforme." },
    ],
  },
  "mentions-legales": {
    title: "Mentions légales",
    updated: "Février 2026",
    sections: [
      { h: "Éditeur", p: "Livre Delivre — plateforme numérique de facilitation d'accès aux ouvrages. Contact : adresse email disponible sur la page contact du site." },
      { h: "Propriété intellectuelle", p: "Les œuvres proposées appartiennent au domaine public ou sont diffusées avec les autorisations requises. La marque Livre Delivre, son logotype et la direction artistique du site sont la propriété exclusive de l'éditeur." },
      { h: "Hébergement", p: "Le site est hébergé par un prestataire d'hébergement professionnel dont les coordonnées peuvent être obtenues sur simple demande." },
      { h: "Responsabilité", p: "La plateforme s'efforce d'assurer la disponibilité du service et l'exactitude des fiches ouvrages, sans que cela ne constitue une obligation de résultat." },
    ],
  },
};

export function Legal({ kind }: { kind: string }) {
  const doc = LEGAL[kind];
  usePageMeta(`${doc?.title ?? "Document"} — Livre Delivre`);
  if (!doc) return null;
  return (
    <div className="relative">
      <PageHeader eyebrow="Informations" title={<>{doc.title}.</>} sub={`Dernière mise à jour : ${doc.updated}.`} />
      <section className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="space-y-8">
          {doc.sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 70}>
              <div className="border-l-2 border-gold-500/50 pl-6">
                <h2 className="font-display text-2xl font-semibold text-cream">{s.h}</h2>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-mist">{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-12">
            <Btn to="/" variant="line">Retour à l'accueil</Btn>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/* ————————————— 404 ————————————— */

export function NotFound() {
  usePageMeta("Page introuvable — Livre Delivre");
  return (
    <div className="relative mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pt-24 text-center sm:px-8">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-lagoon-400">Erreur 404</p>
      <h1 className="font-display mt-5 text-6xl font-medium text-cream md:text-8xl">
        Page <em className="italic text-gold-300">égarée</em>.
      </h1>
      <p className="mt-6 max-w-md text-mist">Comme un marque-page tombé entre deux chapitres : cette page n'existe pas, ou plus.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Btn to="/" arrow>Retour à l'accueil</Btn>
        <Btn to="/catalogue" variant="ghost">Voir le catalogue</Btn>
      </div>
      <Link to="/faq" className="mt-8 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-dim transition hover:text-gold-300">
        Consulter la FAQ
      </Link>
    </div>
  );
}
