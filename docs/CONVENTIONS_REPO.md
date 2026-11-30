# Conventions du repo

## Objectif

Ce document fixe ce qui doit être :

- versionné comme source canonique
- versionné comme artefact publié assumé
- généré localement ou en CI
- ignoré et non conservé dans le dépôt

## À versionner

### Sources canoniques

- `apps/*/data/` sauf `exercises.js` (généré)
- `apps/*/js/app-config.js` (le reste de `js/` est généré)
- `apps/*/index.html` (le bloc de scripts partagés est mis à jour par `sync:app`)
- `apps/*/styles.css`
- `apps/*/styles-redesign-v2.css` (spécificités de l'atelier ; la base commune est dans `packages/atelier-core/browser/styles/`)
- `apps/*/deployment-config.json`
- `apps/*/releases/`
- `apps/*/README.txt`
- `apps/*/README-app.txt` (copié en `app/README.txt`)
- `apps/*/package.json`
- `apps/*/package-lock.json`
- `packages/atelier-core/`
- `pages/`
- `docs/`
- `reports/`
- scripts racine et scripts d'app nécessaires au build, à la sync et à la release

### Artefacts publiés générés (non versionnés)

- `apps/*/app/`

Ce dossier est ignoré par Git depuis le 2026-11-04. Il est généré par `npm run apps:sync` (ou `<app>:sync:app`) :
- en CI, dans `deploy.yml`, avant la publication GitHub Pages ;
- en local, pour l'aperçu (`pages:preview`) ou pour copier la version distribuable sur un poste.

### Fichiers de travail générés (non versionnés)

- `apps/*/js/core/` et `apps/*/css/core/` : copies de `packages/atelier-core/browser/` (liste dans `runtime-contract.mjs`)
- `apps/*/data/exercises.js` : `exercises.structured.json` enveloppé pour le navigateur

Ignorés par Git depuis le 2026-11-30. Générés par `npm run apps:generate` (ou `npm --prefix apps/<app> run generate`), et automatiquement par `npm test` et `sync:app`. Après un clone, les générer avant d'ouvrir un `index.html`.

## À régénérer plutôt qu'éditer à la main

- `apps/*/data/exercises.js`, `apps/*/js/core/*`, `apps/*/css/core/*`
- `apps/*/app/data/*`
- `apps/*/app/js/*`
- `apps/*/app/index.html`
- `apps/*/app/styles*.css`
- `apps/*/app/releases/*`
- `reports/*.json`
- `reports/*.md`
- `reports/*.xlsx`
- pages de releases générées

## À ne pas conserver dans le dépôt

- `backups/`
- `logs/`
- `**/logs/`
- `apps/*/app/` (généré)
- `apps/*/js/core/`, `apps/*/css/core/`, `apps/*/data/exercises.js` (générés)
- fichiers temporaires locaux
- exports intermédiaires recréables non documentés

## Règles pratiques

1. Modifier d'abord la source canonique.
2. Régénérer ensuite les artefacts (`build:data`, `sync:app`, scripts de release).
3. Ne pas corriger manuellement `app/` pour contourner une source incorrecte.
4. Tout nouveau rapport régénérable va dans `reports/`, pas dans `docs/`.
5. Toute nouvelle documentation durable va dans `docs/`, pas dans `reports/`.
6. Tout nouveau dossier local de travail doit être ajouté au `.gitignore` avant usage régulier.
7. Les listes de travail en cours vont dans `TODO.md` à la racine ; le backlog transverse est `docs/BACKLOG.md`.
8. Noms de fichiers de documentation sans espaces ni accents ; tout nouveau document est ajouté à l'index du `README.md`.

## Points actuellement assumés

- Les `package-lock.json` de la racine et des apps sont conservés pour figer les environnements par périmètre.
- Les assets pédagogiques dans `apps/*/data/assets/` sont conservés car ils font partie du contenu livré.
- Les fichiers `releases/*` sont conservés car ils sont publiés et utilisés par l'interface.

## Historique

- 2026-11-04 : `apps/*/app/` n'est plus versionné ; la CI le régénère et vérifie que `sync:app` ne modifie aucune source versionnée.
- 2026-11-04 : documentation réorganisée (backlog dans `docs/`, todo à la racine, docs Word renommées dans `apps/word/docs/modernisation-2024/`, index dans `README.md`).
