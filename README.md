# Ateliers Bureautique

Monorepo des ateliers bureautiques.

## Applications

- `apps/word`, `apps/excel`, `apps/powerpoint` : les trois ateliers, chacun versionne independamment, tous construits sur le socle `packages/atelier-core`.
- `pages/` : accueil commun et version produit globale affichee a l'utilisateur.

## URLs publiees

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
| Generer les fichiers non versionnes (`exercises.js`, `js/core/`, `css/core/`) apres un clone ou une modification du core | `npm run apps:generate` (ou `npm --prefix apps/<app> run generate`) |
| Regenerer seulement `exercises.js` depuis le JSON structure | `npm run <app>:build:data` |
| Regenerer `app/` d'un atelier / des trois | `npm run <app>:sync:app` / `npm run apps:sync` |
| Tout regenerer et valider (donnees + `app/`) | `npm run "do sync"` |
| Verifier `app/` | `npm run <app>:validate:app-sync` |
| Apercu local du site | `npm run pages:preview` |
| Commit cible | `npm run do:commit -- "fix(scope): description" [fichier...]` |
| Release des ateliers modifies puis release globale | `npm run release:all` (alias `npm run "do rel"`) |
| Assets : liens, non references, inventaires | `npm run assets:check-links`, `assets:verify-links`, `assets:unused`, `assets:inventory`... |

`do:commit` et `release:all` utilisent une syntaxe `cmd.exe` : sous Git Bash, appeler directement `bash scripts/do-commit.sh` / `bash scripts/release-all.sh`.

Depuis `apps/<app>`, les commandes locales restent disponibles (`npm test`, `npm run build:data`, etc.).

## Apercu local du site

- `npm run pages:preview` puis ouvrir http://localhost:4173/Ateliers-Bureautique/
- Reproduit l'artefact GitHub Pages (`pages/` + `apps/*/app`) dans `.pages-preview/` (ignore par git) et le sert avec `serve`.
- Affiche les versions distribuables : lancer `npm run "do sync"` avant si les exercices ont change.
- Port modifiable : `PORT=5000 npm run pages:preview`. Arret : Ctrl+C.

## Commit cible

- `npm run do:commit -- "fix(scope): description" [fichier...]`
- `npm run do:commit -- --dry-run "fix(scope): description" [fichier...]`
- Si tu passes des chemins de fichiers, seuls ces fichiers sont ajoutes puis commites.
- Si tu ne passes pas de fichiers, la commande commit uniquement ce qui est deja stage.
- Le message est valide par la meme regle que le hook `commit-msg`.
- La commande refuse de committer si d'autres fichiers deja `stage` sortent du perimetre demande.

## Architecture partagee

Le socle commun vit maintenant dans `packages/atelier-core` :

- `browser/` : runtime navigateur partage, copie dans `apps/*/js/core/` ; `browser/styles/` : CSS commun, copie dans `apps/*/css/core/` (copies generees, non versionnees)
- `scripts/` : sync, validation, release et helpers de build communs
- `tests/shared/` : contrats de test reutilises par les trois ateliers
- `cloud-resume/` : script Google de reprise depuis n'importe quel poste (hors runtime navigateur)
- `runtime-contract.mjs` : ordre de chargement des scripts partages

Chaque app garde seulement ce qui lui est propre :

- `apps/*/data/` pour les exercices et assets
- `apps/*/js/app-config.js` pour les noms globaux et la configuration de stockage
- quelques wrappers de scripts dans `apps/*/scripts/`

## Index de la documentation

Projet (`docs/`) :

- [Conventions du repo](docs/CONVENTIONS_REPO.md) — sources canoniques, artefacts generes, ce qui est ignore
- [Synchronisation du depot](docs/SYNCHRONISATION_DEPOT.md)
- [Assets de telechargement](docs/ASSETS_TELECHARGEMENTS.md)
- [Gestion actif / inactif](docs/GESTION_ACTIF_INACTIF.md)
- [Backlog transverse](docs/BACKLOG.md)
- [Suivi des audits](docs/AUDIT_RESTANT.md) — renvoie au dernier audit structurel
- [Revue des exercices (2026-10-23)](docs/REVUE_EXERCICES_2026-10-23.md)

Socle partage (`packages/atelier-core/`) :

- [Architecture](packages/atelier-core/ARCHITECTURE.md) — liste aussi les fiches `docs/FEATURE_*`
- [Contrat DOM](packages/atelier-core/browser/DOM_CONTRACT.md)
- [Version connectee](packages/atelier-core/docs/ARCHITECTURE_VERSION_CONNECTEE.md)
- [Reprise depuis n'importe quel poste](packages/atelier-core/cloud-resume/README.md) — script Google, securite et donnees personnelles

Par atelier (`apps/<atelier>/docs/`) :

- `README.md` (installation, maintenance), `TEMPLATE_CONSIGNES_FORMAT.md`
- Excel et PowerPoint : `AUDIT_GLOBAL.md`, `REVISION_COHERENCE_EXERCICES.md`
- Word : dossier [modernisation-2024/](apps/word/docs/modernisation-2024/) (audit de compatibilite, synthese, backlog, issues, plan de suivi, recapitulatif)

Travail en cours : [TODO.md](TODO.md) (pas de la documentation durable).

## Conventions de structure

- `docs/` contient la documentation durable du projet.
- `reports/` contient les inventaires, exports et rapports regenerables.
- `apps/*/app/` contient la version distribuable/publiee de chaque atelier ; il est **genere** (`npm run apps:sync`) et n'est plus versionne.
- `apps/*/js/core/`, `apps/*/css/core/` et `apps/*/data/exercises.js` sont aussi **generes** (`npm run apps:generate`, inclus dans `npm test` et `sync:app`) et non versionnes : apres un clone, lancer `npm run apps:generate` avant d'ouvrir un `index.html`.
- `apps/*/README.txt` documente la source de travail et le flux de developpement.
- `apps/*/README-app.txt` documente la version distribuable et son usage cote poste utilisateur ; il est copie en `app/README.txt`.

Le dossier `apps/*/app/` ne doit jamais etre modifie a la main : il est ignore par Git et regenere en CI avant chaque deploiement.
La source canonique reste `apps/*/{data/exercises.structured.json,data/assets,js/app-config.js,index.html,styles*.css,releases/,README-app.txt}` et `packages/atelier-core/browser/`, puis `npm run <app>:sync:app` recopie les elements publies vers `app/`.

La politique detaillee de versionnement et de generation est documentee dans `docs/CONVENTIONS_REPO.md`.

## Activation / desactivation

La V1 `actif / inactif` des modules et exercices est documentee dans :

- [docs/GESTION_ACTIF_INACTIF.md](docs/GESTION_ACTIF_INACTIF.md)

Fichiers utilises :

- `apps/word/data/availability-overrides.js`
- `apps/excel/data/availability-overrides.js`
- `apps/powerpoint/data/availability-overrides.js`

## Versionnement

- Une version produit globale est portee par la racine du monorepo et affichee sur `pages/index.html`.
- Les versions `word-v...`, `excel-v...` et `powerpoint-v...` restent des versions techniques par module.
- `npm run release:all` publie les modules necessaires puis termine par la release globale `bureautique-v...`.
- Chaque perimetre a son `.versionrc.json` (racine : `bureautique-v`, ateliers : `word-v`, `excel-v`, `powerpoint-v`) : sans lui, standard-version ne retrouve pas le dernier tag et recopie tout l'historique dans le CHANGELOG.

La note d'architecture detaillee est dans `packages/atelier-core/ARCHITECTURE.md`.

Pour la trajectoire `mode local + mode connecte via serveur local`, voir `packages/atelier-core/docs/ARCHITECTURE_VERSION_CONNECTEE.md`.

Etat actuel de la V1 connectee :

- fallback local conserve sans reseau local
- detection du serveur local par configuration `deployment-config.json`
- choix explicite `Dossier local` / `Dossier serveur` dans le parcours utilisateur
- priorite au dossier serveur quand il est disponible et autorise

## Flux recommande

Code partage :

1. Modifier la logique dans `packages/atelier-core` (nouveau module navigateur : le declarer dans `runtime-contract.mjs`)
2. Relancer `npm run apps:sync` (recopie runtime, CSS commun et balises `<script>` dans les 3 ateliers)
3. Verifier avec `npm run core:test` puis `npm run <app>:test` pour les 3 ateliers

Donnees d'exercices (meme flux pour les 3 ateliers) :

- la source editable est `apps/<app>/data/exercises.structured.json`
- `npm run <app>:build:data` regenere `apps/<app>/data/exercises.js` (non versionne ; aussi fait par `npm test` et `sync:app`)
- `npm run <app>:sync:app` copie les donnees et fichiers distribues vers `apps/<app>/app`

## Scripts par app

Chaque dossier `apps/*/scripts/` contient trois familles de scripts :

- scripts de flux courant : `build-data-js`, `sync-app`, `validate-encoding`, `repair-encoding`
- scripts de publication : `run-release-all`, `release-all.sh`, `update-release-artifacts`, `validate-release-*`, `standard-version-*`
- scripts de maintenance de contenu : `scripts/maintenance/*`

Etat par atelier :

- `apps/word/scripts/` : flux courant et publication seulement ; les anciens scripts de scraping/revision/audit ne sont plus conserves
- `apps/excel/scripts/` : flux courant, publication et scripts de maintenance (`scrape`, `revise`, `audit`)
- `apps/powerpoint/scripts/` : flux courant, publication et scripts de maintenance (`scrape`, `revise`, `audit`)

## Evolutions envisagees

- `packages/*` : autres codes communs a extraire au besoin (voir aussi [docs/AUDIT_RESTANT.md](docs/AUDIT_RESTANT.md)).
