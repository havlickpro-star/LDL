/* ————————————————————————————————————————————
   Livre Delivre — modèle de données & contenus initiaux
   Toutes les données sont administrables (espace admin)
   et persistées localement pour cette maquette.
   Le catalogue démarre volontairement vide : chaque
   ouvrage est ajouté depuis l'espace administrateur.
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

/* ————— Catégories initiales (administrables) ————— */

export const SEED_CATEGORIES: Category[] = [
  { id: "developpement-personnel", name: "Développement personnel", description: "Grandir, mieux se connaître, progresser pas à pas." },
  { id: "business", name: "Business", description: "Construire, développer et pérenniser une activité." },
  { id: "finance", name: "Finance", description: "Comprendre l'argent, l'épargne et l'investissement." },
  { id: "strategie", name: "Stratégie", description: "Penser plusieurs coups à l'avance." },
  { id: "psychologie", name: "Psychologie", description: "Décrypter les comportements et les mécanismes de l'esprit." },
  { id: "philosophie", name: "Philosophie", description: "Les grandes questions, la sagesse et la pensée critique." },
  { id: "histoire", name: "Histoire", description: "Comprendre le présent à la lumière du passé." },
  { id: "politique", name: "Politique", description: "Le pouvoir, les institutions et la cité." },
  { id: "litterature", name: "Littérature", description: "Les œuvres qui ont façonné les lettres." },
  { id: "entrepreneuriat", name: "Entrepreneuriat", description: "Lancer, oser et faire vivre un projet." },
  { id: "marketing", name: "Marketing", description: "Comprendre les marchés et toucher les esprits." },
  { id: "leadership", name: "Leadership", description: "Guider, inspirer et décider." },
  { id: "spiritualite", name: "Spiritualité", description: "Sens, intériorité et élévation." },
  { id: "economie", name: "Économie", description: "Les lois qui régissent la production et les échanges." },
];

/* ————— Citations (section immersive de la page d'accueil) ————— */

export const QUOTES: Quote[] = [
  { text: "Un lecteur vit un millier de vies avant de mourir. Celui qui ne lit pas n'en vit qu'une.", author: "George R. R. Martin", role: "Écrivain" },
  { text: "La connaissance est la seule richesse qui s'accroît quand on la partage.", author: "Proverbe africain", role: "Sagesse populaire" },
  { text: "Lire, c'est boire et manger. L'esprit qui ne lit pas maigrit, comme le corps qui ne mange pas.", author: "Victor Hugo", role: "Écrivain" },
  { text: "Le savoir n'a de valeur que s'il circule.", author: "Sénèque", role: "Philosophe" },
  { text: "Une bibliothèque est un hôpital pour l'esprit.", author: "Papyrus d'Oxyrhynque", role: "Inscription antique" },
  { text: "Apprendre, c'est la seule chose dont l'esprit ne se lasse jamais.", author: "Léonard de Vinci", role: "Polymathe" },
];
