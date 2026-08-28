/* ————————————————————————————————————————————
   Livre Delivre — modèle de données & contenus initiaux
   Toutes les données sont administrables (espace admin)
   et persistées localement pour cette maquette.
   ———————————————————————————————————————————— */

export type BookStatus = "draft" | "published" | "hidden" | "archived";

export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  categoryId: string;
  shortDescription: string;
  longDescription: string;
  summary: string;
  keywords: string[];
  pageCount: number | null;
  format: string;
  language: string;
  fileSize: string | null;
  cover: string | null;
  fileName: string | null;
  basePrice: number;
  promoPrice: number | null;
  promoActive: boolean;
  free: boolean;
  paymentUrl: string | null;
  status: BookStatus;
  featured: boolean;
  publishedAt: string;
  views: number;
  downloads: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Order {
  id: string;
  ref: string;
  bookId: string;
  bookTitle: string;
  amount: number;
  status: "pending" | "completed" | "cancelled";
  date: string;
  customer: string;
  email: string;
}

export interface Settings {
  defaultPrice: number;
  currency: string;
  paymentUrl: string;
  siteName: string;
  tagline: string;
  contactEmail: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  x: string;
  youtube: string;
}

export interface Quote {
  text: string;
  author: string;
  role: string;
}

export const DEFAULT_SETTINGS: Settings = {
  defaultPrice: 3000,
  currency: "FCFA",
  paymentUrl: "",
  siteName: "Livre Delivre",
  tagline: "La connaissance mérite d'être accessible.",
  contactEmail: "contact@livredelivre.com",
  whatsapp: "",
  instagram: "",
  facebook: "",
  x: "",
  youtube: "",
};

export const SEED_CATEGORIES: Category[] = [
  { id: "developpement-personnel", name: "Développement personnel", description: "Progresser, se construire, devenir." },
  { id: "business", name: "Business", description: "Bâtir, entreprendre, créer de la valeur." },
  { id: "finance", name: "Finance", description: "Comprendre l'argent et les mécanismes financiers." },
  { id: "strategie", name: "Stratégie", description: "Penser plusieurs coups à l'avance." },
  { id: "psychologie", name: "Psychologie", description: "Décrypter les comportements et les esprits." },
  { id: "philosophie", name: "Philosophie", description: "Questionner le monde et sa propre pensée." },
  { id: "histoire", name: "Histoire", description: "Comprendre le passé pour éclairer le présent." },
  { id: "politique", name: "Politique", description: "Le pouvoir, la cité, la gouvernance." },
  { id: "litterature", name: "Littérature", description: "Les grandes plumes et les textes fondateurs." },
  { id: "entrepreneuriat", name: "Entrepreneuriat", description: "Transformer une idée en projet réel." },
  { id: "marketing", name: "Marketing", description: "Influencer, positionner, convaincre." },
  { id: "leadership", name: "Leadership", description: "Guider les hommes et les organisations." },
  { id: "spiritualite", name: "Spiritualité", description: "Nourrir l'intériorité et le sens." },
  { id: "economie", name: "Économie", description: "Les lois qui régissent la richesse des nations." },
];

const C = (id: string) => `https://image.qwenlm.ai/generated-images/${id}/_result.png`;

export const SEED_BOOKS: Book[] = [
  {
    id: "bk-art-guerre",
    slug: "art-de-la-guerre-machiavel",
    title: "L'Art de la guerre",
    author: "Nicolas Machiavel",
    categoryId: "strategie",
    shortDescription:
      "Le traité fondateur de la stratégie moderne : discipliner le chaos, anticiper l'adversaire et transformer la préparation en avantage décisif.",
    longDescription:
      "Écrit au début du XVIe siècle, L'Art de la guerre de Nicolas Machiavel dépasse largement le cadre militaire. À travers un dialogue rigoureux, l'auteur y expose une méthode complète : organiser, préparer, anticiper, puis agir avec précision quand le moment l'exige.\n\nC'est une leçon de lucidité. Machiavel y défend l'idée que la victoire appartient à ceux qui refusent l'improvisation : la discipline, la connaissance du terrain et la maîtrise du temps font la différence entre ceux qui subissent les événements et ceux qui les provoquent. Un texte court, dense, étonnamment actuel pour quiconque dirige, entreprend ou négocie.",
    summary:
      "Une méthode de stratégie pure : préparation, discipline, lecture du terrain et sens du timing. À lire comme un manuel de décision en environnement incertain.",
    keywords: ["stratégie", "pouvoir", "tactique", "commandement", "Renaissance", "décision"],
    pageCount: 176,
    format: "PDF",
    language: "Français",
    fileSize: "2,1 Mo",
    cover: C("3a037802-425b-451f-8cd4-8ce6b064be06"),
    fileName: "art-de-la-guerre-machiavel.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: true,
    publishedAt: "2025-09-14",
    views: 1287,
    downloads: 312,
  },
  {
    id: "bk-prince",
    slug: "le-prince-machiavel",
    title: "Le Prince",
    author: "Nicolas Machiavel",
    categoryId: "politique",
    shortDescription:
      "Le manuel du pouvoir le plus commenté de l'histoire : comment conquérir, conserver et exercer l'autorité dans le monde réel.",
    longDescription:
      "Le Prince est un texte de rupture. Machiavel y décrit le pouvoir tel qu'il est, et non tel qu'on voudrait qu'il soit : rapports de force, légitimité, fortune et vertu s'y affrontent dans une prose chirurgicale.\n\nAu-delà de la politique, c'est une grille de lecture du réel. Comprendre comment se gagne la confiance, comment se perd l'autorité, pourquoi certaines décisions coûtent et d'autres sauvent — voilà ce que ce petit livre enseigne à tout dirigeant, stratège ou esprit libre.",
    summary:
      "Une analyse froide et brillante des mécanismes du pouvoir. Indispensable pour comprendre les dynamiques d'autorité, d'influence et de légitimité.",
    keywords: ["pouvoir", "politique", "influence", "autorité", "Machiavel", "classique"],
    pageCount: 148,
    format: "PDF",
    language: "Français",
    fileSize: "1,8 Mo",
    cover: C("1beb3332-33bb-46a9-83a7-2a178b91bbd8"),
    fileName: "le-prince-machiavel.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: true,
    publishedAt: "2025-09-28",
    views: 976,
    downloads: 264,
  },
  {
    id: "bk-meditations",
    slug: "meditations-marc-aurele",
    title: "Méditations",
    author: "Marc-Aurèle",
    categoryId: "philosophie",
    shortDescription:
      "Le journal intime d'un empereur stoïcien : maîtriser son esprit, accepter ce qui ne dépend pas de nous, agir avec justesse.",
    longDescription:
      "Marc-Aurèle n'écrivait pas pour être lu. Ces notes, rédigées au fil des campagnes militaires, sont un exercice quotidien de lucidité : distinguer ce qui dépend de nous de ce qui n'en dépend pas, rester droit dans l'adversité, ne jamais céder à l'agitation intérieure.\n\nDeux mille ans plus tard, le texte reste d'une précision troublante. C'est l'un des ouvrages les plus puissants qui soient pour apprendre à penser calmement dans un monde bruyant — une école de maîtrise de soi, page après page.",
    summary:
      "Douze livres de pensée stoïcienne à l'état pur. Une discipline mentale complète : attention, tempérance, courage et sens du devoir.",
    keywords: ["stoïcisme", "sagesse", "maîtrise de soi", "philosophie antique", "esprit", "calme"],
    pageCount: 264,
    format: "PDF",
    language: "Français",
    fileSize: "3,0 Mo",
    cover: C("c378dc50-7b49-46b6-bdf8-b49806728783"),
    fileName: "meditations-marc-aurele.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: true,
    publishedAt: "2025-10-11",
    views: 861,
    downloads: 231,
  },
  {
    id: "bk-foules",
    slug: "psychologie-des-foules-le-bon",
    title: "Psychologie des foules",
    author: "Gustave Le Bon",
    categoryId: "psychologie",
    shortDescription:
      "Pourquoi les individus pensent-ils autrement en groupe ? L'ouvrage fondateur de la psychologie collective, toujours cité, jamais égalé.",
    longDescription:
      "Publié en 1895, Psychologie des foules analyse la transformation qui s'opère lorsque des individus fusionnent en collectif : contagion des émotions, suggestibilité, disparition de l'esprit critique au profit de l'instinct grégaire.\n\nLe Bon ne juge pas : il décortique. Ses observations sur l'influence des images, des affirmations répétées et des meneurs éclairent encore la publicité, la politique et les réseaux sociaux. Un livre clé pour comprendre son époque sans en être le jouet.",
    summary:
      "Les mécanismes de l'influence collective : contagion, prestige, suggestion. Essentiel pour quiconque s'intéresse à l'opinion et aux mouvements de masse.",
    keywords: ["foule", "influence", "opinion", "psychologie sociale", "suggestibilité", "masse"],
    pageCount: 192,
    format: "PDF",
    language: "Français",
    fileSize: "2,4 Mo",
    cover: C("8d499462-a883-443a-b654-3589c468f5ab"),
    fileName: "psychologie-des-foules-le-bon.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2025-10-25",
    views: 742,
    downloads: 187,
  },
  {
    id: "bk-richesse",
    slug: "richesse-des-nations-adam-smith",
    title: "La Richesse des nations",
    author: "Adam Smith",
    categoryId: "economie",
    shortDescription:
      "L'ouvrage qui a fondé l'économie moderne : division du travail, marché, valeur — les idées qui structurent encore notre monde.",
    longDescription:
      "En 1776, Adam Smith publie une enquête monumentale sur l'origine de la prospérité. La célèbre image de la manufacture d'épingles y montre comment la division du travail multiplie la productivité, et pourquoi l'intérêt bien compris des individus peut servir l'intérêt général.\n\nAu-delà des idées reçues, Smith est un moraliste subtil : il parle de confiance, d'institutions, d'éducation. Lire La Richesse des nations, c'est comprendre le socle conceptuel sur lequel reposent nos économies — et en percevoir les limites comme les promesses.",
    summary:
      "Le texte fondateur de la science économique. Division du travail, main invisible, rôle des institutions : une architecture intellectuelle complète.",
    keywords: ["économie", "marché", "valeur", "travail", "prospérité", "classique"],
    pageCount: 412,
    format: "PDF",
    language: "Français",
    fileSize: "4,6 Mo",
    cover: C("a90d425a-0764-4202-814a-84d9706cf40e"),
    fileName: "richesse-des-nations-smith.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2025-11-08",
    views: 534,
    downloads: 141,
  },
  {
    id: "bk-prophete",
    slug: "le-prophete-khalil-gibran",
    title: "Le Prophète",
    author: "Khalil Gibran",
    categoryId: "spiritualite",
    shortDescription:
      "Un poème philosophique intemporel sur l'amour, le travail, la joie et la liberté. L'un des livres les plus offerts au monde.",
    longDescription:
      "Avant de quitter la ville d'Orphalèse, le prophète Almustafa répond aux questions des habitants : l'amour, le mariage, les enfants, le don, la prière, la mort. Chaque réponse est un poème qui condense une sagesse vécue plutôt qu'apprise.\n\nGibran écrit avec la limpidité des textes sacrés et la douceur d'une confidence. On y revient à chaque étape de la vie, et l'on y trouve à chaque fois autre chose. Un livre que l'on n'achève jamais vraiment de lire.",
    summary:
      "Vingt-six poèmes en prose sur l'essentiel : aimer, donner, travailler, partir. Une nourriture intérieure d'une rare délicatesse.",
    keywords: ["poésie", "sagesse", "amour", "spiritualité", "sens de la vie", "recueil"],
    pageCount: 118,
    format: "PDF",
    language: "Français",
    fileSize: "1,4 Mo",
    cover: C("f3d9eb2d-308b-4812-8232-2dc88876e3fe"),
    fileName: "le-prophete-gibran.pdf",
    basePrice: 3000,
    promoPrice: 2000,
    promoActive: true,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: true,
    publishedAt: "2025-11-22",
    views: 655,
    downloads: 203,
  },
  {
    id: "bk-propaganda",
    slug: "propaganda-edward-bernays",
    title: "Propaganda",
    author: "Edward Bernays",
    categoryId: "marketing",
    shortDescription:
      "Le père des relations publiques expose sans détour comment se fabrique le consentement. Vertigineux, dérangeant, indispensable.",
    longDescription:
      "En 1928, Edward Bernays — neveu de Freud et pionnier des relations publiques — décrit les techniques qui orientent les opinions et les comportements : symboles, stéréotypes, leaders d'opinion, mise en scène de l'événement.\n\nCe manuel, assumé comme tel, se lit aujourd'hui comme une clé de déchiffrement du monde médiatique et commercial. Le comprendre, c'est se donner les moyens de garder son jugement propre face aux machines à façonner le désir.",
    summary:
      "Comment se fabrique l'opinion : les mécanismes de l'influence moderne exposés par leur inventeur. À lire comme un manuel de self-défense intellectuelle.",
    keywords: ["influence", "médias", "opinion", "communication", "persuasion", "Bernays"],
    pageCount: 168,
    format: "PDF",
    language: "Français",
    fileSize: "2,0 Mo",
    cover: C("cdaad8c3-9b1a-44a6-b108-3791350ac61d"),
    fileName: "propaganda-bernays.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2025-12-06",
    views: 598,
    downloads: 158,
  },
  {
    id: "bk-selfhelp",
    slug: "aide-toi-le-ciel-taidera-smiles",
    title: "Aide-toi, le ciel t'aidera",
    author: "Samuel Smiles",
    categoryId: "developpement-personnel",
    shortDescription:
      "Self-Help, le best-seller victorien qui a inventé le développement personnel : travail, persévérance et caractère forgent la destinée.",
    longDescription:
      "Publié en 1859, Self-Help de Samuel Smiles a inspiré des générations d'entrepreneurs et d'autodidactes. À travers des centaines d'exemples réels — ingénieurs, artisans, écrivains partis de rien —, Smiles montre que la réussite tient moins aux circonstances qu'à l'énergie, à l'ordre et à la constance.\n\nCe n'est pas un livre de recettes miracles : c'est un plaidoyer pour l'effort intelligent et la dignité du travail bien fait. Une lecture tonique, qui rend à chacun la responsabilité — et la liberté — de sa trajectoire.",
    summary:
      "L'acte de naissance du développement personnel. Persévérance, discipline, apprentissage continu : les fondations du progrès individuel.",
    keywords: ["effort", "persévérance", "réussite", "autodidacte", "caractère", "travail"],
    pageCount: 302,
    format: "PDF",
    language: "Français",
    fileSize: "3,5 Mo",
    cover: C("e9d9ec06-ffd0-4dcc-8b11-b2a60a304816"),
    fileName: "self-help-smiles.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2025-12-20",
    views: 487,
    downloads: 129,
  },
  {
    id: "bk-essais",
    slug: "essais-montaigne",
    title: "Essais",
    author: "Michel de Montaigne",
    categoryId: "litterature",
    shortDescription:
      "« Que sais-je ? » — Montaigne invente l'essai en se racontant, et nous apprend à penser librement. L'œuvre la plus moderne du XVIe siècle.",
    longDescription:
      "Montaigne s'est pris lui-même comme sujet d'étude, et c'est toute l'humanité qu'il a découverte. Les Essais vagabondent de l'amitié à la peur, de l'éducation à la mort, sans système ni dogme — seulement l'observation honnête de ce que nous sommes.\n\nC'est une école du jugement : douter sans renoncer, nuancer sans mollir, rire de soi sans se mépriser. Peu de livres donnent autant le sentiment de converser avec un esprit libre.",
    summary:
      "La pensée en mouvement : scepticisme, honnêteté, humour. Un compagnon de réflexion inépuisable, à lire lentement et toute une vie.",
    keywords: ["essai", "scepticisme", "liberté de penser", "classique français", "réflexion", "humanisme"],
    pageCount: 512,
    format: "PDF",
    language: "Français",
    fileSize: "5,2 Mo",
    cover: C("e74c3465-34b2-4461-8e39-d3e95d5efda5"),
    fileName: "essais-montaigne.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2026-01-05",
    views: 421,
    downloads: 96,
  },
  {
    id: "bk-pensees",
    slug: "pensees-pascal",
    title: "Pensées",
    author: "Blaise Pascal",
    categoryId: "philosophie",
    shortDescription:
      "Des fragments fulgurants sur la condition humaine : le divertissement, la foi, le pari. Pascal, géomètre de l'âme.",
    longDescription:
      "Les Pensées sont un chantier laissé ouvert : des fragments de feu, écrits par un esprit qui tenait ensemble la géométrie et l'abîme. Pascal y sonde la misère et la grandeur de l'homme, son besoin de divertissement, son inquiétude devant le silence des espaces infinis.\n\nC'est une lecture qui secoue. Chaque fragment est une lame courte : il entre, il éclaire, il oblige à se situer. Rarement un texte aura si bien parlé de ce que nous faisons pour éviter de penser — et de ce qui nous attend quand nous cessons de fuir.",
    summary:
      "Fragments sur la condition humaine : divertissement, grandeur, misère, pari. Une intensité philosophique et littéraire unique.",
    keywords: ["fragments", "condition humaine", "foi", "divertissement", "classique", "Pascal"],
    pageCount: 384,
    format: "PDF",
    language: "Français",
    fileSize: "3,9 Mo",
    cover: null,
    fileName: "pensees-pascal.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: true,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2026-01-18",
    views: 366,
    downloads: 214,
  },
  {
    id: "bk-ricardo",
    slug: "principes-economie-politique-ricardo",
    title: "Des principes de l'économie politique et de l'impôt",
    author: "David Ricardo",
    categoryId: "finance",
    shortDescription:
      "Avantages comparatifs, rente, valeur : Ricardo bâtit l'analyse économique moderne avec la rigueur d'un géomètre.",
    longDescription:
      "David Ricardo a donné à l'économie sa première architecture déductive. Sa théorie des avantages comparatifs reste le fondement du raisonnement sur l'échange ; sa théorie de la rente éclaire encore les débats sur la terre, l'immobilier et les positions dominantes.\n\nC'est une lecture exigeante et récompensante : on y apprend à raisonner en économiste, c'est-à-dire à suivre une hypothèse jusqu'au bout de ses conséquences, sans illusion ni slogan.",
    summary:
      "La méthode ricardienne : quelques principes nets, poussés jusqu'au bout. Idéal pour structurer une pensée économique rigoureuse.",
    keywords: ["avantage comparatif", "rente", "valeur", "échange", "théorie économique", "Ricardo"],
    pageCount: 340,
    format: "PDF",
    language: "Français",
    fileSize: "3,7 Mo",
    cover: null,
    fileName: "principes-ricardo.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2026-02-01",
    views: 214,
    downloads: 47,
  },
  {
    id: "bk-plutarque",
    slug: "vies-paralleles-plutarque",
    title: "Vies parallèles",
    author: "Plutarque",
    categoryId: "histoire",
    shortDescription:
      "Alexandre et César, Démosthène et Cicéron : Plutarque met les grands hommes face à face pour sonder le caractère et la destinée.",
    longDescription:
      "Plutarque ne fait pas de l'histoire : il fait des portraits. En comparant deux à deux les grandes figures grecques et romaines, il cherche ce qui fait un caractère — et ce qui fait une vie. Les Vies parallèles ont formé des générations de dirigeants, de Montaigne aux fondateurs des démocraties modernes.\n\nOn y apprend que les décisions privées révèlent les destinées publiques, et que l'exemple des grands hommes est une école du jugement. Un monument de culture générale, vivant comme un roman.",
    summary:
      "Biographies comparées des grands hommes de l'Antiquité. Une méditation sur le caractère, la vertu et la fortune — fondatrice de la pensée du leadership.",
    keywords: ["Antiquité", "biographie", "leadership", "caractère", "Grèce", "Rome"],
    pageCount: 620,
    format: "PDF",
    language: "Français",
    fileSize: "6,1 Mo",
    cover: null,
    fileName: "vies-paralleles-plutarque.pdf",
    basePrice: 3000,
    promoPrice: null,
    promoActive: false,
    free: false,
    paymentUrl: null,
    status: "published",
    featured: false,
    publishedAt: "2026-02-10",
    views: 189,
    downloads: 38,
  },
];

export const SEED_ORDERS: Order[] = [
  { id: "or-1", ref: "LD-2026-0148", bookId: "bk-pensees", bookTitle: "Pensées — Blaise Pascal", amount: 0, status: "completed", date: "2026-02-18", customer: "Awa Ndiaye", email: "awa.n@example.com" },
  { id: "or-2", ref: "LD-2026-0147", bookId: "bk-prince", bookTitle: "Le Prince — Nicolas Machiavel", amount: 3000, status: "pending", date: "2026-02-17", customer: "Jean-Marc Kouassi", email: "jm.kouassi@example.com" },
  { id: "or-3", ref: "LD-2026-0145", bookId: "bk-art-guerre", bookTitle: "L'Art de la guerre — Nicolas Machiavel", amount: 3000, status: "completed", date: "2026-02-15", customer: "Fatou Sylla", email: "fatou.sylla@example.com" },
  { id: "or-4", ref: "LD-2026-0141", bookId: "bk-prophete", bookTitle: "Le Prophète — Khalil Gibran", amount: 2000, status: "completed", date: "2026-02-12", customer: "Moussa Diallo", email: "m.diallo@example.com" },
  { id: "or-5", ref: "LD-2026-0136", bookId: "bk-propaganda", bookTitle: "Propaganda — Edward Bernays", amount: 3000, status: "completed", date: "2026-02-08", customer: "Clarisse Mbarga", email: "c.mbarga@example.com" },
  { id: "or-6", ref: "LD-2026-0130", bookId: "bk-meditations", bookTitle: "Méditations — Marc-Aurèle", amount: 3000, status: "cancelled", date: "2026-02-02", customer: "Ibrahim Touré", email: "i.toure@example.com" },
  { id: "or-7", ref: "LD-2026-0122", bookId: "bk-selfhelp", bookTitle: "Aide-toi, le ciel t'aidera — Samuel Smiles", amount: 3000, status: "completed", date: "2026-01-25", customer: "Awa Ndiaye", email: "awa.n@example.com" },
  { id: "or-8", ref: "LD-2026-0117", bookId: "bk-foules", bookTitle: "Psychologie des foules — Gustave Le Bon", amount: 3000, status: "completed", date: "2026-01-19", customer: "Didier Anoh", email: "d.anoh@example.com" },
];

export const QUOTES: Quote[] = [
  { text: "Lire, c'est boire et manger. L'esprit qui ne lit pas maigrit, comme le corps qui ne mange pas.", author: "Victor Hugo", role: "Écrivain" },
  { text: "La connaissance est la seule richesse qui grandit lorsqu'on la partage.", author: "Proverbe ancien", role: "Sagesse populaire" },
  { text: "Un lecteur vit mille vies avant de mourir. Celui qui ne lit pas n'en vit qu'une.", author: "George R. R. Martin", role: "Romancier" },
  { text: "La stratégie sans tactique est le chemin le plus lent vers la victoire. La tactique sans stratégie est le bruit qui précède la défaite.", author: "Sun Tzu", role: "Stratège" },
  { text: "La lecture est une amitié silencieuse, qui ne trahit jamais et ne lasse point.", author: "Marcel Proust", role: "Écrivain" },
  { text: "Ce que nous connaissons est peu de chose ; ce que nous ignorons est immense.", author: "Pierre-Simon Laplace", role: "Mathématicien" },
];
