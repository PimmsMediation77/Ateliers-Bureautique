# Conventions du repo

## Objectif

Ce document fixe ce qui doit etre :

- versionne comme source canonique
- versionne comme artefact publie assume
- genere localement ou en CI
- ignore et non conserve dans le depot

## A versionner

### Sources canoniques

- `apps/*/data/` sauf `exercises.js` (genere)
- `apps/*/js/app-config.js` (le reste de `js/` est genere)
- `apps/*/index.html` (le bloc de scripts partages est mis a jour par `sync:app`)
- `apps/*/styles.css`
- `apps/*/styles-redesign-v2.css` (specificites de l'atelier ; la base commune est dans `packages/atelier-core/browser/styles/`)
- `apps/*/deployment-config.json`
- `apps/*/releases/`
- `apps/*/README.txt`
- `apps/*/README-app.txt` (copie en `app/README.txt`)
- `apps/*/package.json`
- `apps/*/package-lock.json`
- `packages/atelier-core/`
- `pages/`
- `docs/`
- `reports/`
- scripts racine et scripts d'app necessaires au build, a la sync et a la release

### Artefacts publies generes (non versionnes)

- `apps/*/app/`

Ce dossier est ignore par Git depuis le 2026-11-04. Il est genere par `npm run apps:sync` (ou `<app>:sync:app`) :
- en CI, dans `deploy.yml`, avant la publication GitHub Pages ;
- en local, pour l'apercu (`pages:preview`) ou pour copier la version distribuable sur un poste.

### Fichiers de travail generes (non versionnes)

- `apps/*/js/core/` et `apps/*/css/core/` : copies de `packages/atelier-core/browser/` (liste dans `runtime-contract.mjs`)
- `apps/*/data/exercises.js` : `exercises.structured.json` enveloppe pour le navigateur

Ignores par Git depuis le 2026-11-30. Generes par `npm run apps:generate` (ou `npm --prefix apps/<app> run generate`), et automatiquement par `npm test` et `sync:app`. Apres un clone, les generer avant d'ouvrir un `index.html`.

## A regenerer plutot qu'editer a la main

- `apps/*/data/exercises.js`, `apps/*/js/core/*`, `apps/*/css/core/*`
- `apps/*/app/data/*`
- `apps/*/app/js/*`
- `apps/*/app/index.html`
- `apps/*/app/styles*.css`
- `apps/*/app/releases/*`
- `reports/*.json`
- `reports/*.md`
- `reports/*.xlsx`
- pages de releases generees

## A ne pas conserver dans le depot

- `backups/`
- `logs/`
- `**/logs/`
- `apps/*/app/` (genere)
- `apps/*/js/core/`, `apps/*/css/core/`, `apps/*/data/exercises.js` (generes)
- fichiers temporaires locaux
- exports intermediaires recreables non documentes

## Regles pratiques

1. Modifier d'abord la source canonique.
2. Regenerer ensuite les artefacts (`build:data`, `sync:app`, scripts de release).
3. Ne pas corriger manuellement `app/` pour contourner une source incorrecte.
4. Tout nouveau rapport regenerable va dans `reports/`, pas dans `docs/`.
5. Toute nouvelle documentation durable va dans `docs/`, pas dans `reports/`.
6. Tout nouveau dossier local de travail doit etre ajoute au `.gitignore` avant usage regulier.
7. Les listes de travail en cours vont dans `TODO.md` a la racine ; le backlog transverse est `docs/BACKLOG.md`.
8. Noms de fichiers de documentation sans espaces ni accents ; tout nouveau document est ajoute a l'index du `README.md`.

## Points actuellement assumes

- Les `package-lock.json` de la racine et des apps sont conserves pour figer les environnements par perimetre.
- Les assets pedagogiques dans `apps/*/data/assets/` sont conserves car ils font partie du contenu livre.
- Les fichiers `releases/*` sont conserves car ils sont publies et utilises par l'interface.

## Historique

- 2026-11-04 : `apps/*/app/` n'est plus versionne ; la CI le regenere et verifie que `sync:app` ne modifie aucune source versionnee.
- 2026-11-04 : documentation reorganisee (backlog dans `docs/`, todo a la racine, docs Word renommees dans `apps/word/docs/modernisation-2024/`, index dans `README.md`).
