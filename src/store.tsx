import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  DEFAULT_SETTINGS,
  SEED_BOOKS,
  SEED_CATEGORIES,
  SEED_ORDERS,
} from "./data/seed";
import type { Book, Category, Order, Settings } from "./data/seed";

/* ————— Helpers ————— */

export const uid = () =>
  Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const fmtMoney = (n: number, currency: string) =>
  `${new Intl.NumberFormat("fr-FR").format(n)} ${currency}`;

export const fmtDate = (iso: string) =>
  new Date(iso + (iso.length === 10 ? "T12:00:00" : "")).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const fmtDateShort = (iso: string) =>
  new Date(iso + (iso.length === 10 ? "T12:00:00" : "")).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export interface PriceInfo {
  amount: number;
  old: number | null;
  free: boolean;
  promo: boolean;
}

export const priceInfo = (b: Book): PriceInfo => {
  if (b.free) return { amount: 0, old: null, free: true, promo: false };
  const promo = b.promoActive && b.promoPrice !== null && b.promoPrice < b.basePrice;
  return {
    amount: promo ? (b.promoPrice as number) : b.basePrice,
    old: promo ? b.basePrice : null,
    free: false,
    promo,
  };
};

export const isRecent = (b: Book, days = 75) =>
  Date.now() - new Date(b.publishedAt).getTime() < days * 86400000;

/* ————— State ————— */

interface DataState {
  books: Book[];
  categories: Category[];
  orders: Order[];
  settings: Settings;
}

export interface Toast {
  id: string;
  message: string;
  kind: "ok" | "info" | "danger";
}

interface StoreApi extends DataState {
  toasts: Toast[];
  authed: boolean;
  login: (pw: string) => boolean;
  logout: () => void;
  toast: (message: string, kind?: Toast["kind"]) => void;
  addBook: (b: Book) => void;
  updateBook: (id: string, patch: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  duplicateBook: (id: string) => void;
  incrementViews: (id: string) => void;
  incrementDownloads: (id: string) => void;
  addCategory: (name: string, description: string) => boolean;
  updateCategory: (id: string, patch: Partial<Category>) => void;
  deleteCategory: (id: string) => boolean;
  addOrder: (o: Order) => void;
  setOrderStatus: (id: string, status: Order["status"]) => void;
  saveSettings: (patch: Partial<Settings>) => void;
  resetDemo: () => void;
}

const DATA_KEY = "livredelivre:data:v1";
const SESSION_KEY = "livredelivre:session";
const PW_KEY = "livredelivre:pw";
export const DEMO_PASSWORD = "admin-delivre";

const seedState = (): DataState => ({
  books: SEED_BOOKS,
  categories: SEED_CATEGORIES,
  orders: SEED_ORDERS,
  settings: { ...DEFAULT_SETTINGS },
});

const loadState = (): DataState => {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as DataState;
    if (!Array.isArray(parsed.books) || !Array.isArray(parsed.categories)) return seedState();
    return { ...seedState(), ...parsed, settings: { ...DEFAULT_SETTINGS, ...parsed.settings } };
  } catch {
    return seedState();
  }
};

const getStoredPassword = () => {
  try {
    const raw = localStorage.getItem(PW_KEY);
    return raw ? atob(raw) : DEMO_PASSWORD;
  } catch {
    return DEMO_PASSWORD;
  }
};

const StoreCtx = createContext<StoreApi | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DataState>(loadState);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(state));
    } catch {
      /* stockage saturé : on continue en mémoire */
    }
  }, [state]);

  const toast = useCallback((message: string, kind: Toast["kind"] = "ok") => {
    const id = uid();
    setToasts((t) => [...t.slice(-3), { id, message, kind }]);
    timers.current[id] = setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
      delete timers.current[id];
    }, 4200);
  }, []);

  const login = useCallback((pw: string) => {
    if (pw === getStoredPassword()) {
      setAuthed(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAuthed(false);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const api = useMemo<StoreApi>(() => {
    return {
      ...state,
      toasts,
      authed,
      login,
      logout,
      toast,
      addBook: (b) => setState((s) => ({ ...s, books: [b, ...s.books] })),
      updateBook: (id, patch) =>
        setState((s) => ({
          ...s,
          books: s.books.map((b) => (b.id === id ? { ...b, ...patch } : b)),
        })),
      deleteBook: (id) =>
        setState((s) => ({ ...s, books: s.books.filter((b) => b.id !== id) })),
      duplicateBook: (id) =>
        setState((s) => {
          const src = s.books.find((b) => b.id === id);
          if (!src) return s;
          const copy: Book = {
            ...src,
            id: uid(),
            slug: `${src.slug}-copie-${Math.floor(Math.random() * 900 + 100)}`,
            title: `${src.title} (copie)`,
            status: "draft",
            featured: false,
            publishedAt: new Date().toISOString().slice(0, 10),
            views: 0,
            downloads: 0,
          };
          return { ...s, books: [copy, ...s.books] };
        }),
      incrementViews: (id) =>
        setState((s) => ({
          ...s,
          books: s.books.map((b) => (b.id === id ? { ...b, views: b.views + 1 } : b)),
        })),
      incrementDownloads: (id) =>
        setState((s) => ({
          ...s,
          books: s.books.map((b) => (b.id === id ? { ...b, downloads: b.downloads + 1 } : b)),
        })),
      addCategory: (name, description) => {
        const id = slugify(name);
        if (!id) return false;
        let ok = true;
        setState((s) => {
          if (s.categories.some((c) => c.id === id)) {
            ok = false;
            return s;
          }
          return { ...s, categories: [...s.categories, { id, name: name.trim(), description }] };
        });
        return ok;
      },
      updateCategory: (id, patch) =>
        setState((s) => ({
          ...s,
          categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),
      deleteCategory: (id) => {
        if (state.books.some((b) => b.categoryId === id)) return false;
        setState((s) => ({ ...s, categories: s.categories.filter((c) => c.id !== id) }));
        return true;
      },
      addOrder: (o) => setState((s) => ({ ...s, orders: [o, ...s.orders] })),
      setOrderStatus: (id, status) =>
        setState((s) => ({
          ...s,
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      saveSettings: (patch) =>
        setState((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
      resetDemo: () => {
        setState(seedState());
      },
    };
  }, [state, toasts, authed, login, logout, toast]);

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore(): StoreApi {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore doit être utilisé dans <StoreProvider>");
  return ctx;
}

/* ————— SEO par page (SPA) ————— */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", "description");
        document.head.appendChild(m);
      }
      m.setAttribute("content", description);
    }
  }, [title, description]);
}
