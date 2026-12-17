# WaveCMDB — Démo CMDB

POC de CMDB (référentiel d'éléments de configuration et de leurs relations) pour la démo
d'itérations live.

V1 manuelle servant de base aux itérations live via la plateforme agentique
**waveagentdev**.

## Stack

- Vite 8 + React 19 (JS)
- Tailwind CSS 4 (config CSS-first)
- React Router 7 (Data Router)

## Lancer en local

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:5173

## Build production

```bash
pnpm build
pnpm preview
```

## Structure

```
src/
├── main.jsx              # entrée + RouterProvider
├── routes.jsx            # createBrowserRouter
├── index.css             # @import "tailwindcss" + tokens @theme
├── data/cmdb.js          # 11 CI et 10 relations (données en dur) + helpers
├── components/           # RootLayout, Header, Footer, Badge, CiCard, RelationList
└── pages/                # HomePage, ItemDetailPage
```

## Modèle de données

- **CI** (`items`) : `id` (slug lisible, aussi le nom), `type` (application / service / database /
  server), `environment` (prod / staging / dev), `status` (planned / active / retired), `owner`,
  `description`.
- **Relation** (`relations`) : `source` → `target`, avec un `type` (`depends_on`, `hosted_on`,
  `connects_to`). Les libellés (« dépend de », « est utilisé par »…) sont dans `src/data/cmdb.js`.
- Helpers : `getItemById(id)`, `getRelationsOf(id)`.

## Hors-scope (à ajouter via waveagentdev pendant la démo)

- Filtres / recherche
- Analyse d'impact (« que casse l'arrêt de ce CI ? »)
- Vue graphe des relations
- Contrôles de santé des données (CI sans responsable, application sans hôte…)
- Création / édition de CI et de relations, persistance
- Attributs libres par type de CI
- Export CSV
- i18n FR/EN
- Tests Vitest
