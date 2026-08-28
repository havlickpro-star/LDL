import { useState } from "react";
import type { FormEvent } from "react";
import { BookOpen, Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { useStore } from "../../store";
import { Field } from "../../components/ui";

export default function CategoriesAdmin() {
  const { categories, books, addCategory, updateCategory, deleteCategory, toast } = useStore();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [err, setErr] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const count = (id: string) => books.filter((b) => b.categoryId === id).length;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Indiquez un nom de catégorie.");
      return;
    }
    if (!addCategory(name, desc.trim())) {
      setErr("Cette catégorie existe déjà.");
      return;
    }
    setErr("");
    setName("");
    setDesc("");
    toast(`Catégorie « ${name.trim()} » créée.`);
  };

  const saveEdit = (id: string) => {
    if (!editName.trim()) return;
    updateCategory(id, { name: editName.trim(), description: editDesc.trim() });
    setEditingId(null);
    toast("Catégorie mise à jour.");
  };

  const remove = (id: string, label: string) => {
    const n = count(id);
    if (n > 0) {
      toast(`Impossible : ${n} ouvrage${n > 1 ? "s" : ""} utilise${n > 1 ? "nt" : ""} « ${label} ». Réassignez-les d'abord.`, "danger");
      return;
    }
    if (deleteCategory(id)) toast(`Catégorie « ${label} » supprimée.`, "info");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="font-mono text-[0.64rem] uppercase tracking-[0.26em] text-gold-400">Organisation de la bibliothèque</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-cream">Catégories</h1>
        <p className="mt-2 text-sm text-mist">Elles structurent le catalogue et alimentent les filtres du site public.</p>
      </div>

      <form onSubmit={submit} className="border border-ink-700 bg-ink-850/50 p-6">
        <h2 className="font-display text-xl font-semibold text-cream">Nouvelle catégorie</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Nom *">
            <input className="field-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sciences" />
          </Field>
          <Field label="Description" hint="facultatif">
            <input className="field-input" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Comprendre le monde par la méthode." />
          </Field>
        </div>
        {err && <p className="mt-3 text-xs text-danger">{err}</p>}
        <button type="submit" className="mt-5 flex items-center gap-2 bg-gold-500 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-950 transition-all hover:bg-gold-300">
          <Plus size={14} /> Créer la catégorie
        </button>
      </form>

      <div className="space-y-2.5">
        {categories.map((c) => {
          const n = count(c.id);
          const isEdit = editingId === c.id;
          return (
            <div key={c.id} className={`border p-4 transition-all ${isEdit ? "border-gold-500/50 bg-ink-800/70" : "border-ink-700 bg-ink-850/40 hover:border-ink-500"}`}>
              {isEdit ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <input className="field-input" value={editName} onChange={(e) => setEditName(e.target.value)} aria-label="Nom de la catégorie" />
                  <div className="flex gap-2">
                    <input className="field-input" value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="Description" aria-label="Description" />
                    <button onClick={() => saveEdit(c.id)} aria-label="Enregistrer" className="shrink-0 border border-okay/50 px-3 text-okay transition hover:bg-okay/10"><Check size={15} /></button>
                    <button onClick={() => setEditingId(null)} aria-label="Annuler" className="shrink-0 border border-ink-600 px-3 text-mist transition hover:text-cream"><X size={15} /></button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-cream">{c.name}</p>
                    {c.description && <p className="mt-0.5 truncate text-xs text-dim">{c.description}</p>}
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-ink-600 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-mist">
                    <BookOpen size={11} className="text-gold-500/70" /> {n} ouvrage{n > 1 ? "s" : ""}
                  </span>
                  <button
                    onClick={() => {
                      setEditingId(c.id);
                      setEditName(c.name);
                      setEditDesc(c.description);
                    }}
                    aria-label={`Modifier ${c.name}`}
                    className="shrink-0 rounded-md border border-ink-600 p-2 text-mist transition hover:border-gold-500/60 hover:text-gold-300"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => remove(c.id, c.name)}
                    aria-label={`Supprimer ${c.name}`}
                    className={`shrink-0 rounded-md border p-2 transition ${n > 0 ? "cursor-not-allowed border-ink-700 text-dim/40" : "border-ink-600 text-mist hover:border-danger/60 hover:text-danger"}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
