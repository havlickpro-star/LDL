# Livre Delivre

> *La connaissance mérite d'être accessible.*

Bibliothèque numérique immersive : une plateforme de facilitation d'accès à des ouvrages numériques proposés à un tarif volontairement réduit (**3 000 FCFA par défaut**, entièrement paramétrable), avec un espace administrateur complet pour piloter le catalogue, les prix, les catégories, les commandes et les paiements — sans toucher une ligne de code.

Construite avec **React 18 · Vite · TypeScript · Tailwind CSS v4 · React Router**.

---

## ✨ Fonctionnalités

### Site public
- **Page d'accueil immersive** — univers abstrait animé (halos, particules, anneaux orbitaux), sections Philosophie, Sélection du moment, Nouveautés, Les plus consultés, Citations, Pourquoi Livre Delivre
- **Catalogue** — recherche instantanée (titre, auteur, mot-clé, catégorie), filtres par catégorie et par disponibilité, tri, vues grille / liste
- **Fiche ouvrage** — couverture en scène, descriptions, résumé, mots-clés, informations document, ouvrages similaires, compteur de consultations
- **À propos, FAQ, Contact** — avec formulaire de contact et assistance
- Pages légales : conditions générales, confidentialité, mentions légales
- SEO par page (titre, meta description), responsive mobile-first, `prefers-reduced-motion` respecté

### Espace administrateur (`/admin`)
- **Dashboard** — statistiques (livres, consultations, téléchargements, revenus), popularité, dernières publications et commandes
- **Livres** — table complète avec recherche, filtre par statut (Publié / Brouillon / Masqué / Archivé), actions : modifier, dupliquer, masquer, supprimer, **lien de paiement propre à chaque livre**
- **Ajout de livre assisté** — upload du PDF + couverture → analyse automatique simulée (titre, auteur, catégorie probable, descriptions, mots-clés, pagination) → vérification → prévisualisation → publication
- **Catégories** — création, renommage, suppression protégée
- **Commandes & clients** — validation / annulation des demandes d'accès
- **Prix** — prix global par défaut modifiable, devise, promotion / gratuité par livre
- **Paiements** — emplacement du lien de paiement global (à renseigner quand la passerelle sera choisie) + liens spécifiques par livre
- **Paramètres** — slogan, email de contact, réseaux sociaux

---

## 🚀 Démarrage rapide

```bash
# 1. Cloner le dépôt
git clone https://github.com/VOTRE-UTILISATEUR/livre-delivre.git
cd livre-delivre

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm run dev          # → http://localhost:3000

# 4. Construire pour la production
npm run build        # → dossier dist/
```

### Accès administrateur

- URL : `/admin` (ou icône cadenas dans la barre de navigation)
- Le mot de passe est défini dans `src/store.tsx` (constante `DEMO_PASSWORD`) — **personnalisez-le avant toute mise en ligne**, et en production déplacez l'authentification côté serveur.

### Brancher le paiement (quand vous serez prêt)

1. **Admin → Paiements** : collez l'URL de paiement globale.
2. Éventuellement, **Admin → Livres → bouton carte bancaire** sur une ligne : lien spécifique par ouvrage (prioritaire sur le lien global).
3. Le bouton « Obtenir ce livre » redirige automatiquement — aucune modification de code nécessaire.

Tant qu'aucun lien n'est configuré, chaque demande d'accès est enregistrée comme commande « en attente » dans **Admin → Commandes**.

---

## 🌐 Déployer sur GitHub Pages

Le dépôt inclut un workflow automatique (`.github/workflows/deploy.yml`).

1. Sur GitHub : **Settings → Pages → Source** : choisissez **« GitHub Actions »**.
2. Poussez sur la branche `main` :

```bash
git add .
git commit -m "Livre Delivre — première version"
git push origin main
```

3. Le site est publié en quelques minutes sur `https://VOTRE-UTILISATEUR.github.io/NOM-DU-DEPOT/`.

> Le build utilise `--base=./` (chemins relatifs) : le site fonctionne quel que soit le nom du dépôt, et le routage en hash (`/#/catalogue`) évite toute page 404 sur Pages.

### Alternatives (Vercel, Netlify)

```bash
npm run build
# Publiez le dossier dist/ — ou connectez le dépôt :
#   Build command : npm run build
#   Output dir    : dist
```

---

## 🗂 Structure du projet

```
├── index.html                  # Point d'entrée, SEO, polices (Cormorant Garamond · Outfit · Space Mono)
├── .github/workflows/
│   └── deploy.yml              # Déploiement automatique GitHub Pages
└── src/
    ├── App.tsx                 # Routage (site public + espace admin)
    ├── index.css               # Thème Tailwind v4 : palette encre/or/lagon, animations, révélations
    ├── store.tsx               # État global : livres, catégories, commandes, prix, auth, toasts
    ├── data/seed.ts            # Types + données initiales (catalogue vide au départ)
    ├── components/
    │   ├── ui.tsx              # Logo SVG, révélations au scroll, boutons, modales, toasts, fond ambiant
    │   ├── book.tsx            # Couvertures générées, cartes, prix, parcours d'achat
    │   └── layout.tsx          # Navigation, tiroir mobile, footer
    └── pages/
        ├── Home.tsx            # Accueil immersif
        ├── Catalog.tsx         # Catalogue filtrable
        ├── BookDetail.tsx      # Fiche ouvrage
        ├── StaticPages.tsx     # À propos · FAQ · Contact · Légal
        └── admin/              # Dashboard · Livres · Assistant d'ajout · Catégories
                                # Commandes · Clients · Prix · Paiements · Paramètres
```

> **Persistance** : dans cette version, les données (livres, prix, commandes) sont stockées dans le `localStorage` du navigateur. Pour une production multi-appareils, brancher un backend (Supabase est déjà présent dans les dépendances) — l'architecture du store est prête pour cette migration.

---

## 🔒 Sécurité

- Aucun PDF n'est exposé dans le code source : seul le nom de fichier est retenu côté navigateur ; la délivrance des documents passera par des liens signés temporaires après paiement.
- Le mot de passe admin n'est affiché nulle part à l'écran.
- Ne commitez jamais de fichiers `.env` ou de clés API (`.gitignore` en place).

---

## 📄 Licence

Propriétaire — © Livre Delivre. Tous droits réservés.
