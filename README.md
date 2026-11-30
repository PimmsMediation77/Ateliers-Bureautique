# Ateliers Bureautique

Monorepo des ateliers bureautiques.

## Applications

- `apps/word`, `apps/excel`, `apps/powerpoint` : les trois ateliers, chacun versionné indépendamment, tous construits sur le socle `packages/atelier-core`.
- `pages/` : accueil commun et version produit globale affichée à l'utilisateur.

## URLs publiées

- `/word/` : atelier Word.
- `/excel/` : atelier Excel.
- `/powerpoint/` : atelier PowerPoint.
- `/` : choix de l'atelier.
- `/releases/` : releases globales Ateliers Bureautique.

## Commandes

Depuis la racine (`<app>` = `word`, `excel` ou `powerpoint`) :

| Besoin | Commande |
|--------|----------|
| Tests du socle | `npm run core:test` |
| Tests d'un atelier (runtime + encodage + tests) | `npm run <app>:test` |
| Générer les fichiers non versionnés (`exercises.js`, `js/core/`, `css/core/`) après un clone ou une modification du core | `npm run apps:generate` (ou `npm --prefix apps/<app> run generate`) |
| Régénérer seulement `exercises.js` depuis le JSON structuré | `npm run <app>:build:data` |
| Régénérer `app/` d'un atelier / des trois | `npm run <app>:sync:app` / `npm run apps:sync` |
| Tout régénérer et valider (données + `app/`) | `npm run "do sync"` |
| Vérifier `app/` | `npm run <app>:validate:app-sync` |
| Aperçu local du site | `npm run pages:preview` |
| Commit ciblé | `npm run do:commit -- "fix(scope): description" [fichier...]` |
| Release des ateliers modifiés puis release globale | `npm run release:all` (alias `npm run "do rel"`) |
| Assets : liens, non référencés, inventaires | `npm run assets:check-links`, `assets:verify-links`, `assets:unused`, `assets:inventory`... |

`do:commit` et `release:all` utilisent une syntaxe `cmd.exe` : sous Git Bash, appeler directement `bash scripts/do-commit.sh` / `bash scripts/release-all.sh`.

Depuis `apps/<app>`, les commandes locales restent disponibles (`npm test`, `npm run build:data`, etc.).

## Aperçu local du site

- `npm run pages:preview` puis ouvrir http://localhost:4173/Ateliers-Bureautique/
- Reproduit l'artefact GitHub Pages (`pages/` + `apps/*/app`) dans `.pages-preview/` (ignoré par git) et le sert avec `serve`.
- Affiche les versions distribuables : lancer `npm run "do sync"` avant si les exercices ont changé.
- Port modifiable : `PORT=5000 npm run pages:preview`. Arrêt : Ctrl+C.

## Commit ciblé

- `npm run do:commit -- "fix(scope): description" [fichier...]`
- `npm run do:commit -- --dry-run "fix(scope): description" [fichier...]`
- Si tu passes des chemins de fichiers, seuls ces fichiers sont ajoutés puis commités.
- Si tu ne passes pas de fichiers, la commande commit uniquement ce qui est déjà stagé.
- Le message est validé par la même règle que le hook `commit-msg`.
- La commande refuse de committer si d'autres fichiers déjà `stage` sortent du périmètre demandé.

## Architecture partagée

Le socle commun vit maintenant dans `packages/atelier-core` :

- `browser/` : runtime navigateur partagé, copié dans `apps/*/js/core/` ; `browser/styles/` : CSS commun, copié dans `apps/*/css/core/` (copies générées, non versionnées)
- `scripts/` : sync, validation, release et helpers de build communs
- `tests/shared/` : contrats de test réutilisés par les trois ateliers
- `cloud-resume/` : script Google de reprise depuis n'importe quel poste (hors runtime navigateur)
- `runtime-contract.mjs` : ordre de chargement des scripts partagés

Chaque app garde seulement ce qui lui est propre :

- `apps/*/data/` pour les exercices et assets
- `apps/*/js/app-config.js` pour les noms globaux et la configuration de stockage
- quelques wrappers de scripts dans `apps/*/scripts/`

## Index de la documentation

Projet (`docs/`) :

- [Conventions du repo](docs/CONVENTIONS_REPO.md) — sources canoniques, artefacts générés, ce qui est ignoré
- [Synchronisation du dépôt](docs/SYNCHRONISATION_DEPOT.md)
- [Assets de téléchargement](docs/ASSETS_TELECHARGEMENTS.md)
- [Gestion actif / inactif](docs/GESTION_ACTIF_INACTIF.md)
- [Ajouter un atelier](docs/AJOUTER_UN_ATELIER.md) — liste de contrôle des fichiers à copier et des listes d'ateliers à compléter
- [Backlog transverse](docs/BACKLOG.md)
- [Suivi des audits](docs/AUDIT_RESTANT.md) — renvoie au dernier audit structurel
- [Revue des exercices (2026-10-23)](docs/REVUE_EXERCICES_2026-10-23.md)

Socle partagé (`packages/atelier-core/`) :

- [Architecture](packages/atelier-core/ARCHITECTURE.md) — liste aussi les fiches `docs/FEATURE_*`
- [Contrat DOM](packages/atelier-core/browser/DOM_CONTRACT.md)
- [Version connectée](packages/atelier-core/docs/ARCHITECTURE_VERSION_CONNECTEE.md)
- [Reprise depuis n'importe quel poste](packages/atelier-core/cloud-resume/README.md) — script Google, sécurité et données personnelles

Par atelier (`apps/<atelier>/docs/`) :

- `README.md` (installation, maintenance), `TEMPLATE_CONSIGNES_FORMAT.md`
- Excel : `AUDIT_GLOBAL.md` ; Excel et PowerPoint : `REVISION_COHERENCE_EXERCICES.md`
- Word : dossier [modernisation-2024/](apps/word/docs/modernisation-2024/) (audit de compatibilité, synthèse, backlog, issues, plan de suivi, récapitulatif)

Travail en cours : [TODO.md](TODO.md) (pas de la documentation durable).

## Conventions de structure

- `docs/` contient la documentation durable du projet.
- `reports/` contient les inventaires, exports et rapports régénérables.
- `apps/*/app/` contient la version distribuable/publiée de chaque atelier ; il est **généré** (`npm run apps:sync`) et n'est plus versionné.
- `apps/*/js/core/`, `apps/*/css/core/` et `apps/*/data/exercises.js` sont aussi **générés** (`npm run apps:generate`, inclus dans `npm test` et `sync:app`) et non versionnés : après un clone, lancer `npm run apps:generate` avant d'ouvrir un `index.html`.
- `apps/*/README.txt` documente la source de travail et le flux de développement.
- `apps/*/README-app.txt` documente la version distribuable et son usage côté poste utilisateur ; il est copié en `app/README.txt`.

Le dossier `apps/*/app/` ne doit jamais être modifié à la main : il est ignoré par Git et régénéré en CI avant chaque déploiement.
La source canonique reste `apps/*/{data/exercises.structured.json,data/assets,js/app-config.js,index.html,styles*.css,releases/,README-app.txt}` et `packages/atelier-core/browser/`, puis `npm run <app>:sync:app` recopie les éléments publiés vers `app/`.

La politique détaillée de versionnement et de génération est documentée dans `docs/CONVENTIONS_REPO.md`.

## Activation / désactivation

La V1 `actif / inactif` des modules et exercices est documentée dans :

- [docs/GESTION_ACTIF_INACTIF.md](docs/GESTION_ACTIF_INACTIF.md)

Fichiers utilisés :

- `apps/word/data/availability-overrides.js`
- `apps/excel/data/availability-overrides.js`
- `apps/powerpoint/data/availability-overrides.js`

## Versionnement

- Une version produit globale est portée par la racine du monorepo et affichée sur `pages/index.html`.
- Les versions `word-v...`, `excel-v...` et `powerpoint-v...` restent des versions techniques par module.
- `npm run release:all` publie les modules nécessaires puis termine par la release globale `bureautique-v...`.
- Chaque périmètre a son `.versionrc.json` (racine : `bureautique-v`, ateliers : `word-v`, `excel-v`, `powerpoint-v`) : sans lui, standard-version ne retrouve pas le dernier tag et recopie tout l'historique dans le CHANGELOG.

La note d'architecture détaillée est dans `packages/atelier-core/ARCHITECTURE.md`.

Pour la trajectoire `mode local + mode connecte via serveur local`, voir `packages/atelier-core/docs/ARCHITECTURE_VERSION_CONNECTEE.md`.

État actuel de la V1 connectée :

- fallback local conservé sans réseau local
- détection du serveur local par configuration `deployment-config.json`
- choix explicite `Dossier local` / `Dossier serveur` dans le parcours utilisateur
- priorité au dossier serveur quand il est disponible et autorisé

## Flux recommandé

Code partagé :

1. Modifier la logique dans `packages/atelier-core` (nouveau module navigateur : le déclarer dans `runtime-contract.mjs`)
2. Relancer `npm run apps:sync` (recopie runtime, CSS commun et balises `<script>` dans les 3 ateliers)
3. Vérifier avec `npm run core:test` puis `npm run <app>:test` pour les 3 ateliers

Données d'exercices (même flux pour les 3 ateliers) :

- la source éditable est `apps/<app>/data/exercises.structured.json`
- `npm run <app>:build:data` régénère `apps/<app>/data/exercises.js` (non versionné ; aussi fait par `npm test` et `sync:app`)
- `npm run <app>:sync:app` copie les données et fichiers distribués vers `apps/<app>/app`

## Scripts par app

Chaque dossier `apps/*/scripts/` contient trois familles de scripts :

- scripts de flux courant : `build-data-js`, `sync-app`, `validate-encoding`, `repair-encoding`
- scripts de publication : `run-release-all`, `release-all.sh`, `update-release-artifacts`, `validate-release-*`, `standard-version-*`
- scripts de maintenance de contenu : `scripts/maintenance/*`

État par atelier :

- `apps/word/scripts/` : flux courant et publication seulement ; les anciens scripts de scraping/révision/audit ne sont plus conservés
- `apps/excel/scripts/` : flux courant, publication et scripts de maintenance (`scrape`, `revise`, `audit`)
- `apps/powerpoint/scripts/` : flux courant, publication et scripts de maintenance (`scrape`, `revise`, `audit`)

## Évolutions envisagées

- `packages/*` : autres codes communs à extraire au besoin (voir aussi [docs/AUDIT_RESTANT.md](docs/AUDIT_RESTANT.md)).
