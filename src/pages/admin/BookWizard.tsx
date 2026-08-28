import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, FileText, Image as ImageIcon, RefreshCw, Sparkles, Upload } from "lucide-react";
import type { Book } from "../../data/seed";
import { slugify, uid, useStore } from "../../store";
import { Btn, Field, Toggle, useReducedMotion } from "../../components/ui";
import { BookCard, BookCover } from "../../components/book";

/* ————— Analyse simulée du document ————— */

const CAT_HINTS: [RegExp, string][] = [
  [/guerre|strat|tactique/i, "strategie"],
  [/prince|politi|état|republ|démocr/i, "politique"],
  [/médit|philos|pensée|sages|stoïc|essai/i, "philosophie"],
  [/psych|foule|esprit|âme|comport/i, "psychologie"],
  [/finan|impôt|riches|capital|rent|budget/i, "finance"],
  [/écon|économ|nations|marché|travail/i, "economie"],
  [/proph|spirit|prière|âme|sacr/i, "spiritualite"],
  [/hist|vie|empire|antiqu|parall/i, "histoire"],
  [/marketing|propaganda|public|influenc|persu/i, "marketing"],
  [/entrepre|business|aide-toi|réuss|succès/i, "entrepreneuriat"],
  [/poèm|roman|littér|conte|nouvelle/i, "litterature"],
];

function guessCategoryId(text: string): string {
  for (const [re, id] of CAT_HINTS) if (re.test(text)) return id;
  return "developpement-personnel";
}

function parseFileName(name: string): { title: string; author: string } {
  const clean = name.replace(/\.pdf$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();
  const parts = clean.split(/\s[-–—]\s|\s\|\s/);
  const title = (parts[0] || clean)
    .split(" ")
    .map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
  const author = parts[1]
    ? parts[1].split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "";
  return { title, author };
}

const ANALYSIS_STEPS = [
  "Lecture du document…",
  "Extraction des métadonnées (titre, auteur)…",
  "Détection de la catégorie probable…",
  "Rédaction de la description courte…",
  "Génération du résumé et des mots-clés…",
  "Recherche d'une couverture exploitable…",
];

async function resizeImage(file: File, max = 700): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return url;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  } catch {
    return url;
  }
}

interface Draft {
  title: string;
  author: string;
  categoryId: string;
  shortDescription: string;
  longDescription: string;
  summary: string;
  keywords: string;
  pageCount: string;
  format: string;
  language: string;
  basePrice: string;
  promoActive: boolean;
  promoPrice: string;
  free: boolean;
  paymentUrl: string;
  status: Book["status"];
  featured: boolean;
}

export default function BookWizard() {
  const { id } = useParams();
  const { books, categories, settings, addBook, updateBook, toast } = useStore();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const editing = useMemo(() => books.find((b) => b.id === id) ?? null, [books, id]);
  const isEdit = Boolean(id);

  const emptyDraft: Draft = useMemo(
    () => ({
      title: "",
      author: "",
      categoryId: categories[0]?.id ?? "",
      shortDescription: "",
      longDescription: "",
      summary: "",
      keywords: "",
      pageCount: "",
      format: "PDF",
      language: "Français",
      basePrice: String(settings.defaultPrice),
      promoActive: false,
      promoPrice: "",
      free: false,
      paymentUrl: "",
      status: "published",
      featured: false,
    }),
    [categories, settings.defaultPrice]
  );

  const [step, setStep] = useState(isEdit ? 2 : 0);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<string | null>(null);
  const [coverData, setCoverData] = useState<string | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const pdfInput = useRef<HTMLInputElement>(null);
  const imgInput = useRef<HTMLInputElement>(null);
  const loadedRef = useRef(false);

  /* Pré-remplissage en édition */
  useEffect(() => {
    if (isEdit && editing && !loadedRef.current) {
      loadedRef.current = true;
      setDraft({
        title: editing.title,
        author: editing.author,
        categoryId: editing.categoryId,
        shortDescription: editing.shortDescription,
        longDescription: editing.longDescription,
        summary: editing.summary,
        keywords: editing.keywords.join(", "),
        pageCount: editing.pageCount ? String(editing.pageCount) : "",
        format: editing.format,
        language: editing.language,
        basePrice: String(editing.basePrice),
        promoActive: editing.promoActive,
        promoPrice: editing.promoPrice !== null ? String(editing.promoPrice) : "",
        free: editing.free,
        paymentUrl: editing.paymentUrl ?? "",
        status: editing.status,
        featured: editing.featured,
      });
      setPdfName(editing.fileName);
      setCoverData(editing.cover);
    }
  }, [isEdit, editing]);

  useEffect(() => {
    if (isEdit && id && !editing) navigate("/admin/livres", { replace: true });
  }, [isEdit, id, editing, navigate]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));

  /* ————— Lancement de l'analyse ————— */
  const runAnalysis = async () => {
    if (!pdfName) return;
    setAnalyzing(true);
    setAnalysisStep(0);
    const delay = reduced ? 60 : 620;
    for (let i = 0; i < ANALYSIS_STEPS.length; i++) {
      setAnalysisStep(i);
      await new Promise((r) => setTimeout(r, delay));
    }
    const parsed = parseFileName(pdfName);
    const hay = `${parsed.title} ${parsed.author} ${pdfName}`;
    const catId = guessCategoryId(hay);
    const catName = categories.find((c) => c.id === catId)?.name ?? "Développement personnel";
    const pages = 96 + (pdfName.length * 17) % 420;
    const kw = parsed.title.split(/\s+/).filter((w) => w.length > 3).slice(0, 5).map((w) => w.toLowerCase());
    setDraft((d) => ({
      ...d,
      title: d.title || parsed.title,
      author: d.author || parsed.author,
      categoryId: d.categoryId !== emptyDraft.categoryId ? d.categoryId : catId,
      shortDescription:
        d.shortDescription ||
        `Un ouvrage de ${catName.toLowerCase()} à (re)découvrir : « ${parsed.title} » ${parsed.author ? `de ${parsed.author}` : ""}, proposé pour nourrir votre réflexion.`,
      longDescription:
        d.longDescription ||
        `« ${parsed.title} » rejoint la collection Livre Delivre.\n\nCette fiche a été pré-remplie par l'analyse automatique du document : complétez-la avec la présentation de votre choix avant publication.`,
      summary: d.summary || `Les idées essentielles de « ${parsed.title} », dans une édition numérique soignée, lisible sur tous vos appareils.`,
      keywords: d.keywords || [...kw, catName.toLowerCase()].join(", "),
      pageCount: d.pageCount || String(pages),
    }));
    if (!coverData) setCoverData(null);
    setAnalyzing(false);
    setStep(2);
    toast("Analyse terminée — informations détectées, vérifiez chaque champ.");
  };

  /* ————— Validation & publication ————— */
  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!draft.title.trim()) e.title = "Le titre est requis.";
    if (!draft.author.trim()) e.author = "L'auteur est requis.";
    if (!draft.categoryId) e.categoryId = "Choisissez une catégorie.";
    if (!draft.shortDescription.trim()) e.shortDescription = "La description courte est requise.";
    const bp = Number(draft.basePrice);
    if (!draft.free && (!Number.isFinite(bp) || bp < 0)) e.basePrice = "Prix invalide.";
    if (draft.promoActive) {
      const pp = Number(draft.promoPrice);
      if (!Number.isFinite(pp) || pp <= 0 || pp >= bp) e.promoPrice = "Le prix promo doit être inférieur au prix normal.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildBook = (): Book => {
    const base: Book = editing ?? {
      id: uid(),
      slug: slugify(draft.title) || uid(),
      title: "",
      author: "",
      categoryId: "",
      shortDescription: "",
      longDescription: "",
      summary: "",
      keywords: [],
      pageCount: null,
      format: "PDF",
      language: "Français",
      fileSize: pdfSize,
      cover: null,
      fileName: pdfName,
      basePrice: settings.defaultPrice,
      promoPrice: null,
      promoActive: false,
      free: false,
      paymentUrl: null,
      status: "draft",
      featured: false,
      publishedAt: new Date().toISOString().slice(0, 10),
      views: 0,
      downloads: 0,
    };
    return {
      ...base,
      title: draft.title.trim(),
      author: draft.author.trim(),
      categoryId: draft.categoryId,
      shortDescription: draft.shortDescription.trim(),
      longDescription: draft.longDescription.trim(),
      summary: draft.summary.trim(),
      keywords: draft.keywords.split(",").map((k) => k.trim()).filter(Boolean),
      pageCount: draft.pageCount ? Number(draft.pageCount) : null,
      format: draft.format,
      language: draft.language,
      basePrice: draft.free ? 0 : Number(draft.basePrice),
      promoActive: draft.promoActive,
      promoPrice: draft.promoActive ? Number(draft.promoPrice) : null,
      free: draft.free,
      paymentUrl: draft.paymentUrl.trim() || null,
      status: draft.status,
      featured: draft.featured,
      cover: coverData,
      fileName: pdfName,
      fileSize: pdfSize ?? base.fileSize,
      publishedAt: !editing && draft.status === "published" ? new Date().toISOString().slice(0, 10) : base.publishedAt,
    };
  };

  const publish = () => {
    if (!validate()) {
      toast("Certains champs demandent votre attention.", "danger");
      return;
    }
    const b = buildBook();
    if (isEdit && editing) {
      updateBook(editing.id, b);
      toast(`« ${b.title} » mis à jour.`);
    } else {
      addBook(b);
      toast(b.status === "published" ? `« ${b.title} » publié — visible dans Nouveautés.` : `« ${b.title} » enregistré en brouillon.`);
    }
    navigate("/admin/livres");
  };

  const previewBase: Book =
    editing ??
    ({
      id: "preview",
      slug: slugify(draft.title) || "apercu",
      title: "",
      author: "",
      categoryId: draft.categoryId,
      shortDescription: "",
      longDescription: "",
      summary: "",
      keywords: [],
      pageCount: null,
      format: "PDF",
      language: "Français",
      fileSize: null,
      cover: null,
      fileName: null,
      basePrice: settings.defaultPrice,
      promoPrice: null,
      promoActive: false,
      free: false,
      paymentUrl: null,
      status: "published",
      featured: false,
      publishedAt: new Date().toISOString().slice(0, 10),
      views: 0,
      downloads: 0,
    } as Book);

  const previewBook: Book = {
    ...previewBase,
    title: draft.title || "Titre de l'ouvrage",
    author: draft.author || "Auteur",
    categoryId: draft.categoryId,
    shortDescription: draft.shortDescription || "La description courte apparaîtra ici.",
    basePrice: draft.free ? 0 : Number(draft.basePrice) || settings.defaultPrice,
    promoActive: draft.promoActive,
    promoPrice: draft.promoActive ? Number(draft.promoPrice) : null,
    free: draft.free,
    cover: coverData,
    status: "published",
  };

  const STEPS = ["Upload", "Analyse", "Informations", "Aperçu & publication"];

  /* ————— Rendu ————— */
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <Link to="/admin/livres" className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-dim transition hover:text-gold-300">
          <ArrowLeft size={13} /> Retour aux livres
        </Link>
        <h1 className="font-display mt-3 text-4xl font-medium text-cream">
          {isEdit ? "Modifier l'ouvrage" : "Ajouter un livre"}
        </h1>
      </div>

      {/* Étapes */}
      {!isEdit && (
        <ol className="flex flex-wrap items-center gap-2">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 border px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-all ${
                  i === step
                    ? "border-gold-500/70 bg-gold-500/10 text-gold-300"
                    : i < step
                    ? "border-okay/40 text-okay hover:border-okay/70"
                    : "border-ink-600 text-dim"
                }`}
              >
                {i < step ? <Check size={12} /> : <span>{i + 1}</span>}
                {s}
              </button>
              {i < STEPS.length - 1 && <span className="h-px w-4 bg-ink-600" />}
            </li>
          ))}
        </ol>
      )}

      {/* ——— Étape 0 : Upload ——— */}
      {step === 0 && (
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <button
              onClick={() => pdfInput.current?.click()}
              className={`group flex min-h-[220px] flex-col items-center justify-center gap-4 border-2 border-dashed p-8 text-center transition-all ${
                pdfName ? "border-okay/50 bg-okay/5" : "border-ink-500 hover:border-gold-500/60 hover:bg-gold-500/5"
              }`}
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-full border transition ${pdfName ? "border-okay/50 text-okay" : "border-gold-500/40 text-gold-400 group-hover:scale-110"}`}>
                {pdfName ? <Check size={22} /> : <FileText size={22} />}
              </span>
              {pdfName ? (
                <>
                  <span className="max-w-full truncate font-mono text-[0.74rem] text-cream">{pdfName}</span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-dim">{pdfSize} — cliquer pour remplacer</span>
                </>
              ) : (
                <>
                  <span className="font-display text-2xl font-semibold text-cream">Fichier du livre</span>
                  <span className="text-xs leading-relaxed text-dim">Glissez ou cliquez pour uploader le PDF.<br />Formats recommandés : PDF (600 × 600 px min. pour la couverture).</span>
                </>
              )}
              <input
                ref={pdfInput}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setPdfName(f.name);
                  setPdfSize(`${(f.size / 1024 / 1024).toFixed(1)} Mo`);
                }}
              />
            </button>

            <button
              onClick={() => imgInput.current?.click()}
              className={`group flex min-h-[220px] flex-col items-center justify-center gap-4 border-2 border-dashed p-8 text-center transition-all ${
                coverData ? "border-lagoon-500/50 bg-lagoon-500/5" : "border-ink-500 hover:border-lagoon-500/60 hover:bg-lagoon-500/5"
              }`}
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-full border transition ${coverData ? "border-lagoon-500/50 text-lagoon-400" : "border-lagoon-500/40 text-lagoon-400 group-hover:scale-110"}`}>
                {coverData ? <Check size={22} /> : <ImageIcon size={22} />}
              </span>
              {coverData ? (
                <>
                  <img src={coverData} alt="Couverture uploadée" className="h-24 w-auto rounded-sm shadow-book" />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-dim">Cliquer pour remplacer</span>
                </>
              ) : (
                <>
                  <span className="font-display text-2xl font-semibold text-cream">Couverture <span className="text-dim">(optionnelle)</span></span>
                  <span className="text-xs leading-relaxed text-dim">JPG ou PNG. À défaut, une couverture sera générée dans le style de la collection.</span>
                </>
              )}
              <input
                ref={imgInput}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const data = await resizeImage(f);
                  setCoverData(data);
                }}
              />
            </button>
          </div>

          <div className="border border-ink-600 bg-ink-800/60 p-4 text-xs leading-relaxed text-mist">
            <span className="font-mono uppercase tracking-[0.14em] text-gold-400">Sécurité</span> — dans cette maquette, seul le
            nom du fichier est conservé côté navigateur. En production, le PDF est stocké hors du code source, servi via des liens
            temporaires signés après validation du paiement.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button onClick={() => setStep(2)} className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim transition hover:text-gold-300">
              Saisir manuellement sans fichier →
            </button>
            <Btn onClick={runAnalysis} disabled={!pdfName} arrow>
              <span className="flex items-center gap-2"><Sparkles size={14} /> Analyser automatiquement</span>
            </Btn>
          </div>
        </div>
      )}

      {/* ——— Étape 1 : Analyse ——— */}
      {step === 1 && (
        <div className="border border-ink-700 bg-ink-850/60 p-8 sm:p-10">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
              <RefreshCw size={20} className={analyzing ? "animate-spin" : ""} />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-cream">Analyse du document</h2>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-dim">{pdfName}</p>
            </div>
          </div>
          <ul className="mt-8 space-y-3">
            {ANALYSIS_STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-sm">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.6rem] transition-all duration-300 ${
                    i < analysisStep ? "border-okay/60 bg-okay/10 text-okay" : i === analysisStep ? "border-gold-500 text-gold-300" : "border-ink-600 text-dim"
                  }`}
                >
                  {i < analysisStep ? <Check size={11} /> : i === analysisStep ? <span className="animate-blink">•</span> : i + 1}
                </span>
                <span className={i <= analysisStep ? "text-cream" : "text-dim"}>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ——— Étape 2 : Informations ——— */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Identité de l'ouvrage</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Titre *">
                <input className={`field-input ${errors.title ? "!border-danger/60" : ""}`} value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder="L'Art de la guerre" />
                {errors.title && <p className="mt-1.5 text-xs text-danger">{errors.title}</p>}
              </Field>
              <Field label="Auteur *">
                <input className={`field-input ${errors.author ? "!border-danger/60" : ""}`} value={draft.author} onChange={(e) => set("author", e.target.value)} placeholder="Nicolas Machiavel" />
                {errors.author && <p className="mt-1.5 text-xs text-danger">{errors.author}</p>}
              </Field>
              <Field label="Catégorie *">
                <select className={`field-input ${errors.categoryId ? "!border-danger/60" : ""}`} value={draft.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Mots-clés" hint="séparés par des virgules">
                <input className="field-input" value={draft.keywords} onChange={(e) => set("keywords", e.target.value)} placeholder="stratégie, pouvoir, classique" />
              </Field>
              <Field label="Description courte *" hint={`${draft.shortDescription.length}/180`}>
                <textarea className={`field-input min-h-[76px] ${errors.shortDescription ? "!border-danger/60" : ""}`} value={draft.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} placeholder="Une phrase qui donne envie d'ouvrir le livre." />
                {errors.shortDescription && <p className="mt-1.5 text-xs text-danger">{errors.shortDescription}</p>}
              </Field>
              <Field label="Résumé" hint="bloc « En résumé »">
                <textarea className="field-input min-h-[76px]" value={draft.summary} onChange={(e) => set("summary", e.target.value)} placeholder="Ce que le lecteur y trouvera." />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Description longue" hint="paragraphes séparés par une ligne vide">
                <textarea className="field-input min-h-[130px]" value={draft.longDescription} onChange={(e) => set("longDescription", e.target.value)} placeholder="Présentation complète de l'ouvrage…" />
              </Field>
            </div>
          </div>

          <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Document & métadonnées</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-4">
              <Field label="Format">
                <select className="field-input" value={draft.format} onChange={(e) => set("format", e.target.value)}>
                  {["PDF", "EPUB", "PDF + EPUB"].map((f) => <option key={f}>{f}</option>)}
                </select>
              </Field>
              <Field label="Langue">
                <input className="field-input" value={draft.language} onChange={(e) => set("language", e.target.value)} />
              </Field>
              <Field label="Nombre de pages">
                <input className="field-input" type="number" min={0} value={draft.pageCount} onChange={(e) => set("pageCount", e.target.value)} placeholder="240" />
              </Field>
              <Field label="Fichier">
                <div className="field-input flex items-center gap-2 overflow-hidden text-dim">
                  <Upload size={13} className="shrink-0" />
                  <span className="truncate text-xs">{pdfName ?? "aucun fichier"}</span>
                </div>
              </Field>
            </div>
          </div>

          <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Prix & accès</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label={`Prix normal (${settings.currency})`} hint={draft.free ? "désactivé — livre gratuit" : undefined}>
                <input className={`field-input ${errors.basePrice ? "!border-danger/60" : ""}`} type="number" min={0} value={draft.basePrice} onChange={(e) => set("basePrice", e.target.value)} disabled={draft.free} />
                {errors.basePrice && <p className="mt-1.5 text-xs text-danger">{errors.basePrice}</p>}
              </Field>
              <Field label={`Prix promotionnel (${settings.currency})`} hint={!draft.promoActive ? "activez la promotion" : undefined}>
                <input className={`field-input ${errors.promoPrice ? "!border-danger/60" : ""}`} type="number" min={0} value={draft.promoPrice} onChange={(e) => set("promoPrice", e.target.value)} disabled={!draft.promoActive} placeholder="2000" />
                {errors.promoPrice && <p className="mt-1.5 text-xs text-danger">{errors.promoPrice}</p>}
              </Field>
              <Field label="Lien de paiement spécifique" hint="laisser vide = lien global">
                <input className="field-input" value={draft.paymentUrl} onChange={(e) => set("paymentUrl", e.target.value)} placeholder="https://paiement.exemple.com/…" />
              </Field>
              <div className="space-y-4 pt-1">
                <Toggle checked={draft.promoActive} onChange={(v) => set("promoActive", v)} label="Promotion active (prix barré affiché)" />
                <Toggle checked={draft.free} onChange={(v) => set("free", v)} label="Livre gratuit (accès libre)" />
              </div>
            </div>
          </div>

          <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Publication</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Statut">
                <select className="field-input" value={draft.status} onChange={(e) => set("status", e.target.value as Book["status"])}>
                  <option value="published">Publié</option>
                  <option value="draft">Brouillon</option>
                  <option value="hidden">Masqué</option>
                  <option value="archived">Archivé</option>
                </select>
              </Field>
              <div className="pt-1">
                <Toggle checked={draft.featured} onChange={(v) => set("featured", v)} label="Mettre en avant dans « Sélection du moment »" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-4">
            {!isEdit ? (
              <Btn variant="line" onClick={() => setStep(0)}><span className="flex items-center gap-2"><ArrowLeft size={14} /> Upload</span></Btn>
            ) : (
              <Link to="/admin/livres" className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim transition hover:text-gold-300 self-center">← Annuler les modifications</Link>
            )}
            <Btn onClick={() => (validate() ? setStep(3) : toast("Certains champs demandent votre attention.", "danger"))} arrow>
              Prévisualiser
            </Btn>
          </div>
        </div>
      )}

      {/* ——— Étape 3 : Aperçu & publication ——— */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="border border-ink-700 bg-ink-850/50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Aperçu dans le catalogue</h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              <div className="mx-auto w-full max-w-[260px]">
                <BookCard book={previewBook} />
              </div>
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">Fiche ouvrage</p>
                <div className="mt-3 flex gap-4">
                  <span className="w-24 shrink-0"><BookCover book={previewBook} plate={false} /></span>
                  <div>
                    <p className="font-display text-xl font-semibold leading-tight text-cream">{previewBook.title}</p>
                    <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-dim">{previewBook.author}</p>
                    <p className="mt-2 text-xs leading-relaxed text-mist">{previewBook.shortDescription}</p>
                  </div>
                </div>
                <dl className="mt-5 space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4 border-t border-ink-700 pt-2"><dt className="text-dim">URL propre</dt><dd className="truncate font-mono text-[0.7rem] text-lagoon-300">/livres/{previewBook.slug}</dd></div>
                  <div className="flex justify-between gap-4 border-t border-ink-700 pt-2"><dt className="text-dim">Prix affiché</dt><dd className="text-gold-300">{previewBook.free ? "Gratuit" : `${Number(draft.promoActive ? draft.promoPrice : draft.basePrice).toLocaleString("fr-FR")} ${settings.currency}`}</dd></div>
                  <div className="flex justify-between gap-4 border-t border-ink-700 pt-2"><dt className="text-dim">Statut</dt><dd className="text-cream">{draft.status === "published" ? "Publié" : draft.status === "draft" ? "Brouillon" : draft.status === "hidden" ? "Masqué" : "Archivé"}</dd></div>
                </dl>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-4">
            <Btn variant="line" onClick={() => setStep(2)}><span className="flex items-center gap-2"><ArrowLeft size={14} /> Modifier les informations</span></Btn>
            <Btn onClick={publish} arrow>{isEdit ? "Enregistrer les modifications" : draft.status === "published" ? "Publier l'ouvrage" : "Enregistrer le brouillon"}</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
