# Architecture `atelier-core`

`atelier-core` est la source de verite technique partagee entre les ateliers Word et Excel.

## Ce qui vit ici

- `browser/` : runtime front partage, synchronise ensuite vers `apps/*/js/core/`
- `browser/styles/` : feuilles CSS communes (`base.css`, `redesign.css`), synchronisees vers `apps/*/css/core/` et chargees avant `styles.css` / `styles-redesign-v2.css` de chaque atelier, qui ne gardent que leurs specificites (theme, ecarts voulus)
- `scripts/` : outillage partage de build, sync, validation et release
- `tests/shared/` : contrats de test reutilises par chaque app
- `runtime-contract.mjs` : ordre et conventions de chargement du runtime navigateur

## Ce qui reste specifique a chaque app

- `apps/*/data/` : contenu pedagogique et assets
- `apps/*/js/app-config.js` : noms globaux, extensions de fichiers, configuration storage
- quelques scripts wrappers dans `apps/*/scripts/` qui injectent seulement le contexte d'app

## Flux attendu

1. Modifier la logique partagee dans `packages/atelier-core`
2. Relancer `sync:app` de l'app concernee pour recopier runtime et HTML partages
3. Verifier avec les tests de contrat HTML/runtime et les tests applicatifs

## Features partagees documentees

- [Accueil module graphique et page « Mes progrès »](./docs/FEATURE_ACCUEIL_PROGRES.md)
- [QCM de fin d'exercice et rapport d'usabilite](./docs/FEATURE_QCM_USABILITE.md)
- [Fiches d'aide « Détails » sur les étapes](./docs/FEATURE_FICHES_AIDE.md)
- [Visionneuse d'images et étape en cours](./docs/FEATURE_VISIONNEUSE_IMAGES.md) — la zone d'image par étape y est décrite comme évolution prévue
- [Architecture cible de la version connectee](./docs/ARCHITECTURE_VERSION_CONNECTEE.md)
- [Espace formateur (mode connecte)](./docs/FEATURE_ESPACE_FORMATEUR.md) — specification
- [Admin catalogue (CRUD modules et exercices)](./docs/FEATURE_ADMIN_CATALOGUE.md) — specification
- [Reprise du dernier exercice depuis n'importe quel poste](./cloud-resume/README.md) — script Google (`cloud-resume/Code.gs`) et module `browser/cloud-resume.js`

La note `ARCHITECTURE_VERSION_CONNECTEE.md` documente aussi l'etat reel de la V1 actuellement deployee :

- configuration editable `deployment-config.json`
- statut runtime local / serveur
- choix explicite du dossier local ou serveur
- gestion simple des divergences local / serveur

## Regles de maintenance

- Ne jamais modifier `apps/*/js/core/*` ni `apps/*/css/core/*` : ce sont des copies generees et non versionnees (`npm run apps:generate`), ecrasees a chaque `npm test` / `sync:app`
- Une regle CSS identique dans les 3 ateliers va dans `browser/styles/` ; ne pas la recopier dans les `styles*.css` des ateliers
- Toute evolution du HTML partage doit rester compatible avec [DOM_CONTRACT.md](./browser/DOM_CONTRACT.md)
- Si un comportement diverge entre apps, privilegier `app-config.js` avant de dupliquer du code runtime
- Les scripts de release et de validation communs doivent etre testes dans `packages/atelier-core/tests/`

## Validation minimale

- `npm run core:test`
- `npm run excel:test`
- `npm run word:test`
- smoke test navigateur sur `apps/excel` et `apps/word`
