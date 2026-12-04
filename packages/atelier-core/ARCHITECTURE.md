# Architecture `atelier-core`

`atelier-core` est la source de vérité technique partagée entre les ateliers Word et Excel.

## Ce qui vit ici

- `browser/` : runtime front partagé, synchronisé ensuite vers `apps/*/js/core/`
- `browser/styles/` : feuilles CSS communes (`base.css`, `home-themes.css`, `exercise.css`, `modals.css`, `progress.css` — tranches successives de l'ancien `base.css`, chargées dans cet ordre — et `redesign.css`), synchronisées vers `apps/*/css/core/` et chargées avant `styles.css` / `styles-redesign-v2.css` de chaque atelier, qui ne gardent que leurs spécificités (thème, écarts voulus)
- `scripts/` : outillage partagé de build, sync, validation et release
- `tests/shared/` : contrats de test réutilisés par chaque app
- `runtime-contract.mjs` : ordre et conventions de chargement du runtime navigateur

## Ce qui reste spécifique à chaque app

- `apps/*/data/` : contenu pédagogique et assets
- `apps/*/js/app-config.js` : noms globaux, extensions de fichiers, configuration storage
- quelques scripts wrappers dans `apps/*/scripts/` qui injectent seulement le contexte d'app

## Flux attendu

1. Modifier la logique partagée dans `packages/atelier-core`
2. Relancer `sync:app` de l'app concernée pour recopier runtime et HTML partagés
3. Vérifier avec les tests de contrat HTML/runtime et les tests applicatifs

## Features partagées documentées

- [Accueil module graphique et page « Mes progrès »](./docs/FEATURE_ACCUEIL_PROGRES.md)
- [QCM de fin d'exercice et rapport d'usabilité](./docs/FEATURE_QCM_USABILITE.md)
- [Fiches d'aide « Détails » sur les étapes](./docs/FEATURE_FICHES_AIDE.md)
- [Visionneuse d'images et étape en cours](./docs/FEATURE_VISIONNEUSE_IMAGES.md) — la zone d'image par étape y est décrite comme évolution prévue
- [Architecture cible de la version connectée](./docs/ARCHITECTURE_VERSION_CONNECTEE.md)
- [Espace formateur (mode connecté)](./docs/FEATURE_ESPACE_FORMATEUR.md) — spécification
- [Admin catalogue (CRUD modules et exercices)](./docs/FEATURE_ADMIN_CATALOGUE.md) — spécification
- [Niveaux de difficulté et tableau de contrôle](./docs/FEATURE_NIVEAUX_DIFFICULTE.md) — premier écran de l'admin livré (`npm run admin`)
- [Reprise du dernier exercice depuis n'importe quel poste](./cloud-resume/README.md) — script Google (`cloud-resume/Code.gs`) et module `browser/cloud-resume.js`

La note `ARCHITECTURE_VERSION_CONNECTEE.md` documente aussi l'état réel de la V1 actuellement déployée :

- configuration éditable `deployment-config.json`
- statut runtime local / serveur
- choix explicite du dossier local ou serveur
- gestion simple des divergences local / serveur

## Règles de maintenance

- Ne jamais modifier `apps/*/js/core/*` ni `apps/*/css/core/*` : ce sont des copies générées et non versionnées (`npm run apps:generate`), écrasées à chaque `npm test` / `sync:app`
- Une règle CSS identique dans les 3 ateliers va dans `browser/styles/` ; ne pas la recopier dans les `styles*.css` des ateliers
- Toute évolution du HTML partagé doit rester compatible avec [DOM_CONTRACT.md](./browser/DOM_CONTRACT.md)
- Si un comportement diverge entre apps, privilégier `app-config.js` avant de dupliquer du code runtime
- Les scripts de release et de validation communs doivent être testés dans `packages/atelier-core/tests/`

## Validation minimale

- `npm run core:test`
- `npm run excel:test`
- `npm run word:test`
- smoke test navigateur sur `apps/excel` et `apps/word`
