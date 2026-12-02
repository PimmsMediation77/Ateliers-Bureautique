# Ajouter un atelier

Liste de contrôle pour créer un 4ᵉ atelier (par exemple Access ou Outlook) à côté de Word, Excel et PowerPoint. Établie le 2026-11-30 en relisant l'ajout de PowerPoint (commit `ab2eebb`) et l'état actuel du dépôt.

Dans la suite, `<app>` est la clé de l'atelier en minuscules (`access`), `<App>` son nom affiché (`Access`) et `<APP>` sa forme majuscule (`ACCESS`).

## Principe

Un atelier ne contient **pas de code applicatif** : tout le runtime vit dans `packages/atelier-core/`. L'atelier n'apporte que :

- ses données (`data/`) ;
- sa configuration (`js/app-config.js`, `deployment-config.json`) ;
- son habillage (`index.html`, `styles.css`, `styles-redesign-v2.css`) ;
- de petits scripts « wrappers » qui appellent le socle avec le contexte de l'atelier ;
- des tests qui rejouent les contrats partagés.

Le plus simple est donc de **copier un atelier existant** (PowerPoint, le plus récent et le plus léger) puis de remplacer les noms.

## 1. Créer le dossier `apps/<app>/`

Copier depuis `apps/powerpoint/`, **sans** les dossiers et fichiers générés ou propres à PowerPoint :

| À copier puis adapter | À ne pas copier |
|---|---|
| `index.html`, `styles.css`, `styles-redesign-v2.css` | `app/`, `js/core/`, `css/core/` (générés) |
| `js/app-config.js` | `data/exercises.js` (généré) |
| `deployment-config.json` | `data/assets/` (contenu PowerPoint) |
| `package.json`, `.versionrc.json` | `CHANGELOG.md` (repart de zéro) |
| `scripts/` (sauf `maintenance/`, à reprendre seulement si besoin) | `logs/` |
| `tests/` | `releases/releases.js(on)` : à repartir vides |
| `README.txt`, `README-app.txt`, `docs/README.md` | |
| `progression-powerpoint.json` → `progression-<app>.json` (modèle de fichier de progression vide) | |

Puis remplacer partout `powerpoint` / `PowerPoint` / `POWERPOINT` par `<app>` / `<App>` / `<APP>`. Points à vérifier un par un :

- **`js/app-config.js`** : les 6 noms globaux (`<APP>_ATELIER_DATA`, `<APP>_ATELIER_AVAILABILITY_OVERRIDES`, `<App>AtelierModel`, `View`, `FileStorage`, `Controller`), `storage.dbName`, les 4 `pickerIds`, `progressFileName`, le type de fichier de travail (`workFilePickerDescription`, `workFileAccept`, `defaultWorkFileName`) et `controller.officeAppName` / `completedFileExtension`.
- **`deployment-config.json`** : `environment.label` ; garder `cloudResume.endpoint` (le même script Google sert tous les ateliers, voir § 4).
- **`package.json`** : `name` (`<app>-atelier`), `version` (`0.1.0`), `description`. Les scripts restent identiques.
- **`.versionrc.json`** : `tagPrefix` à `<app>-v`. Sans lui, standard-version ne retrouve pas le dernier tag et recopie tout l'historique dans le CHANGELOG.
- **`scripts/build-data-js.mjs`** et **`scripts/encoding-guard.mjs`** : `globalName` = `<APP>_ATELIER_DATA`.
- **`scripts/sync-app.mjs`** : `appName: "<App>"`.
- **`tests/*.test.mjs`** : `controllerGlobalName`, `modelGlobalName`, `appKey`, `appLabel`.
- **`index.html`** : titre, libellés, logo. Ne pas toucher au bloc de scripts partagés : `sync:app` le réécrit.

## 2. Les données

- `data/exercises.structured.json` : la source éditable (voir le format dans `apps/<atelier>/docs/TEMPLATE_CONSIGNES_FORMAT.md`).
- `data/availability-overrides.js` : modules et exercices actifs / inactifs (voir [GESTION_ACTIF_INACTIF.md](GESTION_ACTIF_INACTIF.md)).
- `data/assets/<app>/` : fichiers à télécharger, nommés selon [ASSETS_TELECHARGEMENTS.md](ASSETS_TELECHARGEMENTS.md) (`<app>-ex-001.xxx`, dossiers `<section>-<ordre>-<slug>`).
- Rappel : un exercice n'a pas toujours de fichier à télécharger (voir `AGENTS.md`).

**Remplir le catalogue.** Deux façons, selon la source :

- **À la main** (cas de PowerPoint, 6 exercices) : écrire `exercises.structured.json` exercice par exercice à partir des pages clic-formation, en suivant `TEMPLATE_CONSIGNES_FORMAT.md` et les règles d'`AGENTS.md`. C'est la voie recommandée pour un petit catalogue.
- **Par aspiration** (cas d'Excel) : `npm run scrape:data` dans `apps/<app>` lit une page sommaire clic-formation, liste modules et exercices, puis récupère consignes, images et fichiers de chaque page.
  1. Ajouter l'atelier dans `packages/atelier-core/scripts/maintenance/maintenance-app-config.mjs` : `label`, `officeExtension` et `indexUrl` (la page sommaire, par exemple `tableur.html` pour Excel). Sans `indexUrl`, le script refuse de tourner.
  2. Le script a été écrit pour la page sommaire Excel : vérifier sur le résultat que modules et exercices sont bien reconnus, et adapter le découpage si la page est construite autrement.
  3. **Il écrase `data/exercises.structured.json`** : ne le lancer que sur un atelier neuf, ou après avoir commité, pour comparer avec `git diff`.
  4. Relire ensuite chaque exercice à la main (titres d'étapes, fichiers obligatoires ou non) : l'aspiration donne une base, pas des consignes prêtes.
- `npm run audit:data` produit `logs/audit-report.json` : consignes trop courtes, fichiers ou images de résultat manquants, modules vides. Utile à chaque étape de la relecture.

## 3. Les endroits du dépôt qui listent les ateliers

Ces fichiers contiennent la liste `word` / `excel` / `powerpoint` en dur : y ajouter `<app>`.

**Racine et publication**

- `package.json` (racine) : les scripts `<app>:build:data`, `<app>:sync:app`, `<app>:validate:app-sync`, `<app>:repair:encoding`, `<app>:validate:encoding`, `<app>:test`, `<app>:release`, `<app>:release:all` (copier le bloc `powerpoint:*`), et compléter `do sync`, `apps:sync`, `apps:generate`.
- `.github/workflows/deploy.yml` : `npm run <app>:test`, `<app>:validate:app-sync`, `mkdir -p dist/<app>` et `cp -R apps/<app>/app/. dist/<app>/`.
- `scripts/release-all.sh` : test, `build:data`, `sync:app`, `validate:app-sync`, la détection `release_needed "<app>-v" "apps/<app>" "packages/atelier-core"` et la condition finale.
- `scripts/preview-pages.mjs` : liste des ateliers de l'aperçu local.
- `pages/index.html` : la carte de l'atelier (couleur `--<app>`, classe `.atelier-<app>`, lien `<app>/`).
- `README.md` : la liste des applications et des URLs publiées.

**Socle `packages/atelier-core/`**

- `scripts/sync-app-html.mjs` : `CLIC_FORMATION_HOME_URLS`, le lien de secours vers le sommaire Clic-formation de l'atelier.
- `tests/shared/exercise-integrity.contract.mjs` : une entrée vide dans `KNOWN_MISSING_RESULT_VISUALS`.
- `browser/exercise.js` (`buildLaunchStep`) et `browser/controller.js` (nom du document vierge, `Présentation1` pour PowerPoint) : libellés propres à chaque logiciel, à compléter si l'atelier en a besoin.
- `cloud-resume/Code.gs` : ajouter `"<app>"` à `ALLOWED_APPS`, puis **redéployer une nouvelle version** du script (voir [cloud-resume/README.md](../packages/atelier-core/cloud-resume/README.md)). Sans cela, la reprise depuis un autre poste est refusée pour le nouvel atelier.

**Scripts d'assets** (racine `scripts/`)

- `apply-download-assets-inventory.mjs`, `check-download-asset-links.mjs`, `generate-download-assets-inventory.mjs` (dont l'extension du fichier principal), `generate-source-assets-inventory.mjs`, `prepare-download-assets-github-primary.mjs`, `report-unused-assets.mjs`, `verify-exercise-asset-links.mjs`.

Pour vérifier qu'aucun endroit n'a été oublié :

```bash
grep -rliI "powerpoint" --exclude-dir={node_modules,app,core,.git,.pages-preview,reports,releases} \
  --exclude="*.md" --exclude=package-lock.json . | grep -v "^./apps/"
```

Chaque fichier listé doit aussi mentionner `<app>` (au 2026-11-30 : `deploy.yml`, `package.json`, `release-all.sh`, `pages/index.html`, `Code.gs`, `sync-app-html.mjs`, `controller.js`, `exercise.js`, `exercise-integrity.contract.mjs` et les 8 scripts d'assets et d'aperçu de `scripts/`).

## 4. Vérifier

```bash
npm install            # à la racine : apps/* est un workspace npm, le package-lock.json racine est mis à jour
npm run apps:generate
npm run core:test
npm run <app>:test
npm run <app>:sync:app
npm run <app>:validate:app-sync
npm run assets:check-links
npm run pages:preview
```

Puis, dans l'aperçu (http://localhost:4173/Ateliers-Bureautique/) :

- la carte du nouvel atelier apparaît sur l'accueil ;
- l'atelier démarre, choisit un dossier, crée un profil, ouvre un exercice ;
- la progression est enregistrée dans `progression-<app>.json` ;
- un fichier à télécharger porte le bon nom.

## 5. Première release

- `npm run <app>:release -- --first-release` (ou `npm --prefix apps/<app> run release:first`) crée le tag `<app>-v0.1.0`.
- Les releases suivantes passent par `npm run release:all`, qui détecte les ateliers modifiés.

## Pistes pour simplifier

Le nombre d'endroits du § 3 vient de listes d'ateliers recopiées dans chaque script. Une liste unique (par exemple `ATELIERS` exportée par `packages/atelier-core/runtime-contract.mjs` ou un `ateliers.json` à la racine), lue par les scripts d'assets et `preview-pages.mjs`, ramènerait l'ajout d'un atelier à la copie du dossier, au `package.json` racine, à la CI et à la page d'accueil.
