# Feature: Admin catalogue (CRUD modules et exercices)

## Objectif

Donner à l'équipe contenu un outil d'administration pour gérer le catalogue de chaque atelier (Word, Excel, PowerPoint) sans éditer les fichiers JSON à la main :

- lister, créer, modifier, réordonner, activer / désactiver et supprimer des **modules** ;
- faire de même pour les **exercices** d'un module ;
- gérer les **assets** associés (fichier de travail, images énoncé / résultat, annexes) ;
- garantir la cohérence du catalogue à chaque modification ;
- publier le résultat par le flux existant (`build:data` → `sync:app` → commit → GitHub Pages).

Dans ce document, **module** désigne un thème de contenu (`m1`, `bases-prise-en-main`, ...) tel que défini dans `apps/<atelier>/data/exercises.structured.json`, et non l'atelier lui-même.

## Contexte et dépendances

### État actuel du produit

| Élément | État |
|---------|------|
| Catalogue source `exercises.structured.json` par atelier | Livré, édité à la main |
| Masquage global `availability-overrides.js` | Livré, édité à la main |
| Contrat de test `exercise-integrity` | Livré, contrôle partiel |
| Flag `features.trainerAdmin` | Déclaré, désactivé, non consommé |
| Espace formateur (usagers / progression) | Spécifié, non livré |
| Interface d'administration du catalogue | Absente |

Volumes au moment de la rédaction :

| Atelier | Modules | Exercices | Taille JSON |
|---------|---------|-----------|-------------|
| Word | 31 | 212 | ~465 Ko |
| Excel | 45 | 236 | ~940 Ko |
| PowerPoint | 3 | 6 | ~32 Ko |

### Positionnement par rapport à l'espace formateur

Les deux features sont distinctes et ne doivent pas être fusionnées :

| | Admin catalogue (ce document) | [Espace formateur](./FEATURE_ESPACE_FORMATEUR.md) |
|---|---|---|
| Objet | Contenu pédagogique (modules, exercices, assets) | Usagers, progressions, QCM |
| Source de vérité | Dépôt Git | Serveur local LAN |
| Portée d'un réglage | Global à l'atelier, pour tous les postes | Par usager |
| Utilisateur | Équipe contenu / mainteneur du dépôt | Formateur / médiateur sur site |
| Infrastructure | Aucune (outil local au poste de dev) | Serveur local à déployer |

L'espace formateur exclut explicitement un « CMS d'édition du catalogue d'exercices ». Cette feature couvre ce besoin par un outil séparé.

Documents liés :

- [Gestion actif / inactif](../../../docs/GESTION_ACTIF_INACTIF.md) — format des overrides, repris tel quel par l'admin ;
- [Assets de téléchargement](../../../docs/ASSETS_TELECHARGEMENTS.md) — nomenclature des fichiers ;
- [Conventions du repo](../../../docs/CONVENTIONS_REPO.md) — sources canoniques vs artefacts régénérés ;
- [AGENTS.md](../../../AGENTS.md) — règles d'interprétation des énoncés (fichier à télécharger ou non).

## Constat technique

### Flux de données actuel

```text
apps/<atelier>/data/exercises.structured.json   (source editable)
apps/<atelier>/data/availability-overrides.js   (masquage global)
apps/<atelier>/data/assets/<atelier>/<dossier-module>/...
        │
        │ npm run <atelier>:build:data   (enveloppe le JSON dans window.<APP>_ATELIER_DATA)
        ▼
apps/<atelier>/data/exercises.js
        │
        │ npm run <atelier>:sync:app     (copie data/, js/, index.html, ... vers app/)
        ▼
apps/<atelier>/app/                      (artefact publie, versionne)
        │
        │ push sur main → .github/workflows/deploy.yml
        ▼
GitHub Pages (/word/, /excel/, /powerpoint/)
```

Le site est 100 % statique : toute modification de catalogue passe par un commit.

### Conventions d'identifiants observées

| Atelier | Id module | Id exercice |
|---------|-----------|-------------|
| Word | `m<N>` (`m1` ... `m31`) | `ex-<NNN>` |
| Excel | `<section>-<slug>` (`bases-prise-en-main`) | `excel-ex-<NNN>` |
| PowerPoint | `<section>-<slug>` (`bases-diaporamas`) | `powerpoint-ex-<NNN>` |

Sections : `bases` (1), `avance` (2), `complets` (3) pour Word ; `bases` (1), `avance` (2), `asca` (4), `complets` (5) pour Excel ; `bases` (1) pour PowerPoint.

### Champs dénormalisés

Plusieurs champs sont stockés alors qu'ils se déduisent d'autres données :

| Champ | Déductible de |
|-------|---------------|
| `module.exerciseCount` | nombre d'exercices ayant ce `moduleId` |
| `totals.modules`, `totals.exercises` | longueur des tableaux |
| `exercise.moduleName`, `moduleNameClean`, `moduleSlug`, `section` | module parent |
| `exercise.globalIndex` | ordre section → module → `num` |

Toute opération CRUD faite à la main doit aujourd'hui les mettre à jour une par une. Les oublis sont visibles dans les données actuelles :

- Word `m7` : `exerciseCount: 5` pour 4 exercices, numérotation `1, 3, 4, 5` (suppression de `ex-037`, commit `63b37f7`) ;
- Word `totals.exercises: 213` pour 212 exercices ;
- Excel `avance-controles-de-formulaire` : trou dans la numérotation ;
- Word : 2 assets locaux référencés mais absents du dépôt.

### Assets : deux conventions coexistent

- Dossiers de module : `m5-puces-et-numeros/` (convention `ASSETS_TELECHARGEMENTS.md`, dite « legacy » dans `scripts/lib/module-folder.mjs`) et `bases-03-saisir-du-texte/` (dite « canonique » dans le même script) coexistent, parfois pour le **même** module (ex. Word `m3` : fichier de travail sous `m3-saisir-du-texte/`, images sous `bases-03-saisir-du-texte/`).
- Noms de fichiers : le numéro porté par le fichier est le `num` **dans le module**, pas l'id global. Exemple : Word `ex-027` (`num: 6`, module `m5`) → `word-ex-006.docx`.
- Nom proposé à l'usager au téléchargement : calculé par le runtime (`workfile.js`, `ex-<num>-<module>-<type>.<ext>`), indépendamment du nom stocké ; il dépend aussi de `num`.

Conséquence : réordonner les exercices d'un module change leur `num`, donc le nom des fichiers stockés **et** le nom proposé à l'usager au téléchargement.

### Niveaux hétérogènes

Chaque exercice porte `level` (1 à 4) et `levelLabel` (texte). Constat :

- le runtime charge `level` mais ne l'affiche nulle part ; `levelLabel` n'est pas lu ;
- Word mélange deux échelles : `🟢 Débutant ⭐` / `🟡 Intermédiaire ⭐⭐` / `🟠 Avancé ⭐⭐⭐` / `🔴 Expert ⭐⭐⭐⭐` et `Débutant` / `Moyen` / `Intermédiaire` / `Expert` ;
- Excel a des libellés contradictoires avec le chiffre (`level: 3` → `Debutant`, `level: 1` → `Avance`) et 67 libellés `null`.

### Types de champs hétérogènes

Les champs image ne sont pas tous du même type. Sur Word :

- `imageEnonce` : `string` (205), `null` (5), absent (1), `array` (1) ;
- `workFileUrl` : `string` (162) ou `null` (50) ;
- `downloadUrl` : absent, `null` ou `string`.

Excel ajoute `exerciseTabs`, `etapes`, `extraImages`, `exerciseTextPreamble`. Le modèle navigateur tolère ces variations ; l'admin doit les préserver sans les normaliser silencieusement.

### Risque bloquant : perte de progression

`AtelierModel.#sanitizeProgress()` ([model.js](../browser/model.js)) est appelé par `importProgressObject()` et retire de la progression :

- `completedIds` ;
- `history` ;
- `feedback`

pour tout exercice absent de `exById`. Or `exById` exclut les exercices **désactivés** (module ou exercice inactif via overrides), et pas seulement les exercices supprimés.

Scénario de perte :

1. un usager a terminé `ex-040` ;
2. le module `m7` est désactivé ;
3. l'usager ouvre l'atelier : `ex-040` est retiré de sa progression en mémoire ;
4. à la prochaine sauvegarde, le fichier `progression-word.json` est réécrit sans `ex-040` ;
5. le module est réactivé : la progression est perdue.

Ce comportement existe déjà avec les overrides manuels. Un outil CRUD rendrait ces opérations fréquentes : **la correction est un prérequis** (phase 0).

## Périmètre V1

### Inclus

- outil local lancé depuis le dépôt (`npm run admin`), ouvert dans le navigateur du poste de dev ;
- sélection de l'atelier (Word / Excel / PowerPoint) ;
- CRUD des modules : création, édition (nom, section), réordonnancement, activation / désactivation, suppression ;
- CRUD des exercices d'un module : création, édition des champs pédagogiques, réordonnancement, déplacement vers un autre module, activation / désactivation, suppression ;
- gestion des assets d'un exercice : ajout, remplacement, suppression, renommage automatique ;
- validation du catalogue avant chaque écriture ;
- prévisualisation de l'exercice avec le rendu de l'atelier ;
- publication locale : build, sync, tests, commit ciblé.

### Exclus (hors scope V1)

- édition depuis le site publié GitHub Pages ;
- édition multi-utilisateurs simultanée ;
- push Git automatique ;
- réglages par usager (relèvent de l'espace formateur) ;
- édition des champs issus du scraping (`scrape`, `originalInstructions`, `originalConsignes`, `pageUrl`) ;
- re-scraping depuis clic-formation (scripts de maintenance existants) ;
- création d'un nouvel atelier (nouvelle app) ;
- affichage du niveau aux apprenants (évolution ultérieure validée, voir Référentiel des niveaux) ;
- édition de `deployment-config.json`, `app-config.js`, styles, runtime.

## Principes produits

1. **Git reste la source de vérité.** L'admin écrit dans les mêmes fichiers qu'un humain ; un commit reste nécessaire pour publier.
2. **Les identifiants sont immuables.** Un id de module ou d'exercice n'est jamais renommé ni réutilisé : la progression des usagers y est rattachée.
3. **Désactiver plutôt que supprimer.** La suppression par défaut est une désactivation réversible via overrides.
4. **Rien d'incohérent n'est écrit.** Toute écriture passe par la validation ; un catalogue invalide est refusé avec un message explicite.
5. **Diffs lisibles.** L'ordre des clés, l'indentation et l'encodage existants sont préservés.
6. **Pas de nouvelle infrastructure.** Aucun serveur à déployer, aucun jeton GitHub dans un navigateur.
7. **Le contenu suit les règles d'énoncé.** Pas de fichier à télécharger imposé quand l'énoncé fait créer le document depuis zéro.

## Architecture

### Option retenue : outil local Node lié au dépôt

```text
Poste mainteneur (depot clone)
  npm run admin
        │
        ▼
  packages/atelier-admin/server.mjs  (http://127.0.0.1:8790)
    ├─ sert l'UI admin (HTML/CSS/JS vanilla)
    ├─ API JSON /api/*
    ├─ lit / ecrit apps/<atelier>/data/exercises.structured.json
    ├─ lit / ecrit apps/<atelier>/data/availability-overrides.js
    ├─ ecrit apps/<atelier>/data/assets/<atelier>/...
    ├─ appelle packages/atelier-core/catalog (regles + validation)
    └─ lance build:data, sync:app, tests, do:commit
```

### Options écartées

| Option | Raison de l'écart |
|--------|-------------------|
| Admin intégrée au site publié, écriture via l'API GitHub | Jeton GitHub exposé côté navigateur ; `build:data` et `sync:app` ne tournent pas en CI ; tests non exécutés avant publication |
| CMS Git tiers (Decap, TinaCMS, ...) | Schéma hétérogène difficile à décrire ; invariants métier (ids, renommage d'assets, overrides) non exprimables ; dépendance externe |
| Serveur local LAN de l'espace formateur | Infrastructure à déployer pour du contenu versionné ; mélange contenu et données usagers |

Le module de règles `catalog` est conçu pour être réutilisable plus tard par le serveur de l'espace formateur (par exemple pour exposer la liste des modules à affecter par usager).

### Emplacement dans le monorepo

| Pièce | Emplacement |
|-------|-------------|
| Règles métier, validation, calcul des champs dérivés | `packages/atelier-core/catalog/` (pur Node, sans I/O réseau) |
| Lecture / écriture fichiers, renommage d'assets | `packages/atelier-core/catalog/fs-store.mjs` |
| Serveur HTTP local + UI | `packages/atelier-admin/` (nouveau package workspace) |
| Script de validation CLI | `packages/atelier-core/scripts/validate-catalog.mjs` |
| Commandes | `package.json` racine : `admin`, `<atelier>:validate:catalog`, `catalog:validate` |

`apps/*/app/` n'est jamais écrit directement par l'admin : uniquement via `sync:app`.

## Modèle de données

### Module (source)

Champs saisis :

```json
{
  "id": "bases-prise-en-main",
  "name": "Prise en main",
  "cleanName": "Prise en main",
  "section": "bases",
  "sectionOrder": 1,
  "orderInSection": 1
}
```

| Champ | Édition | Règle |
|-------|---------|-------|
| `id` | création seulement | généré selon la convention de l'atelier, immuable |
| `name` | oui | libellé affiché, emoji autorisé (Word) |
| `cleanName` | oui | libellé sans emoji ; proposé automatiquement depuis `name` |
| `section` | oui | parmi les sections existantes de l'atelier |
| `sectionOrder` | non | dérivé de la section |
| `orderInSection` | via réordonnancement | entier continu à partir de 1 dans la section |
| `exerciseCount` | non | **recalculé automatiquement** (voir Champs dérivés) |

### Champs dérivés : conservés et recalculés

Décision : les champs dérivés (`exerciseCount`, `totals`, `globalIndex`, `moduleName`, `moduleNameClean`, `moduleSlug`, `section` de l'exercice) **restent dans le JSON** mais ne sont plus jamais saisis : ils sont recalculés par `catalog/deriveFields()` à chaque écriture de l'admin et au `build:data`, et la CI échoue s'ils sont faux.

| Option | Bénéfice | Risque |
|--------|----------|--------|
| Retirer du JSON | Désynchronisation impossible, JSON plus léger | ~20 fichiers les lisent directement (runtime : tri par `globalIndex`, nom du thème ; tests ; scripts d'inventaire d'assets `scripts/lib/module-folder.mjs` ; maintenance Excel / PowerPoint) : adaptation de tous ces lecteurs, risque de régression |
| **Conserver + recalculer** (retenu) | Même protection contre la désynchronisation, aucun lecteur à modifier | Redondance dans le JSON |

Le retrait pourra être reconsidéré une fois tous les lecteurs passés par une fonction partagée.

### Référentiel des niveaux

Un référentiel unique remplace la saisie libre de `levelLabel` :

| `level` | `levelLabel` (décidé) |
|---------|------------------------|
| 1 | `🟢 Débutant ⭐` |
| 2 | `🟡 Intermédiaire ⭐⭐` |
| 3 | `🟠 Avancé ⭐⭐⭐` |
| 4 | `🔴 Expert ⭐⭐⭐⭐` |

Échelle reprise de la variante majoritaire de Word, avec emojis et étoiles, appliquée aux trois ateliers.

- l'admin propose `level` dans une liste déroulante ; `levelLabel` est dérivé du référentiel (champ dérivé, comme ci-dessus) ;
- le référentiel est partagé par les trois ateliers (`catalog/levels.mjs`) ;
- la normalisation des libellés existants est faite en phase 0 : le chiffre `level` fait foi, `levelLabel` est réécrit depuis le référentiel. Les exercices dont le chiffre semble lui-même faux (ex. Excel `level: 1` libellé `Avance`) sont listés pour revue manuelle avant réécriture ; les exercices `level: 0` (3 sur Word) reçoivent un niveau ;
- l'affichage du niveau aux apprenants est **validé comme évolution ultérieure**, séparée de l'admin V1 (le référentiel en est le prérequis).

### Exercice (source)

| Groupe | Champs | Édition |
|--------|--------|---------|
| Identité | `id` | création seulement, immuable |
| Rattachement | `moduleId`, `num` | via déplacement / réordonnancement |
| Dérivés | `moduleName`, `moduleNameClean`, `moduleSlug`, `section`, `globalIndex` | non, recalculés |
| Affichage | `title`, `level` | oui (`level` via le référentiel) |
| Dérivé du niveau | `levelLabel` | non, dérivé du référentiel |
| Contenu (schéma) | `description`, `preamble`, `instructions[]`, `criteria[]` | oui |
| Contenu Excel | `exerciseTabs[]`, `etapes`, `exerciseTextPreamble` | oui (éditeur dédié) |
| Assets | `workFileUrl`, `downloadUrl`, `downloadLabel`, `extraDownloadUrls[]`, `imageEnonce`, `imageResultat`, `imageEnonceCaption`, `imageResultatCaption`, `extraImages[]` | via gestion d'assets |
| Historique scraping | `pageUrl`, `scrape`, `originalInstructions`, `originalConsignes`, `consignes`, `paragraphMode` | lecture seule |

Les champs inconnus de l'admin sont conservés tels quels à l'écriture.

### Overrides de disponibilité

Format inchangé (voir [GESTION_ACTIF_INACTIF.md](../../../docs/GESTION_ACTIF_INACTIF.md)) :

```js
window.WORD_ATELIER_AVAILABILITY_OVERRIDES = {
  modules: {
    "m29": { active: false },
  },
  exercises: {
    "ex-001": { active: false },
  },
};
```

L'admin régénère ce fichier en conservant le bloc de commentaires d'exemple en tête. Une entrée `active: true` est supprimée plutôt qu'écrite.

## Règles métier

### Identifiants

Pourquoi : la progression d'un apprenant est une liste d'ids d'exercices terminés. Si `ex-037` est supprimé puis qu'un nouvel exercice reçoit `ex-037`, tous les apprenants ayant fait l'ancien verraient le nouveau comme déjà terminé.

Règle : un id d'exercice supprimé n'est **jamais** réattribué. Mécanisme retenu : un compteur « dernier numéro attribué » stocké dans le catalogue.

```json
{
  "idCounters": {
    "exercise": 213,
    "module": 31
  }
}
```

- Initialisation (phase 0) : maximum des ids existants (Word : 213 alors qu'il y a 212 exercices, `ex-037` ayant été supprimé).
- Nouvel id exercice : `<prefixe>-<compteur+1>` sur 3 chiffres, puis le compteur est incrémenté, même si des exercices ont été supprimés entre-temps.
- Nouvel id module :
  - Word : `m<compteur module+1>` ;
  - Excel / PowerPoint : `<section>-<slug(cleanName)>`, suffixe `-2`, `-3` si collision. La réutilisation d'un slug de module supprimé est tolérée : la progression n'est pas indexée par module, et les overrides du module supprimé sont nettoyés à la suppression.

### Ordre et numérotation

- `orderInSection` : continu `1..n` dans chaque section après toute opération.
- `num` : continu `1..n` dans chaque module après toute opération.
- `globalIndex` : recalculé (tri section → module → `num`), continu `1..N`.
- Un changement de `num` déclenche le renommage des assets concernés (voir Assets).

### Suppression d'un module

| Cas | Action proposée |
|-----|-----------------|
| Module avec exercices | Désactivation uniquement (override). Suppression définitive refusée. |
| Module vide | Suppression définitive possible après confirmation ; overrides du module retirés. |

### Suppression d'un exercice

- Par défaut : désactivation (override `exercises.<id>.active: false`).
- Suppression définitive : confirmation explicite listant les assets supprimés ; l'id n'est plus jamais attribué (compteur) ; renumérotation des exercices suivants du module et renommage de leurs assets.

### Déplacement d'un exercice vers un autre module

- `moduleId` change, l'exercice prend `num = n+1` dans le module cible ;
- assets déplacés dans le dossier du module cible et renommés ;
- module source renuméroté.

### Activation / désactivation

- Écrite exclusivement dans `availability-overrides.js` ; le catalogue n'est pas modifié.
- Un module désactivé affiche ses exercices en grisé dans l'admin.
- Avertissement si la désactivation masque un exercice référencé ailleurs (ex. ancre de reprise).

### Règles d'énoncé (reprises d'AGENTS.md)

- Pas de `workFileUrl` / `downloadUrl` obligatoire : un exercice « création depuis zéro » n'a pas d'asset de travail.
- Si les consignes contiennent des formulations de téléchargement obligatoire (« ouvrez le fichier téléchargé », « décompressez », ...), un asset de travail est exigé.
- Si l'asset est optionnel (« vous pouvez télécharger ... »), l'admin laisse l'asset vide et le signale.
- Les heuristiques sont celles du contrat `exercise-integrity` ; elles sont déplacées dans `catalog/` pour être partagées.

## Assets

### Convention cible

```text
apps/<atelier>/data/assets/<atelier>/<dossier-module>/
  <atelier>-ex-<NNN>.<ext>                 fichier de travail principal
  <atelier>-ex-<NNN>-annexe-<k>.<ext>      fichiers supplementaires
  <atelier>-ex-<NNN>-image-enonce.<ext>
  <atelier>-ex-<NNN>-image-resultat.<ext>
  <atelier>-ex-<NNN>-scrape-*.<ext>        (historique, non cree par l'admin)
```

**Noms de fichiers — décidé** : format `<atelier>-ex-<NNN>.<ext>` (ex. `word-ex-006.docx`), conforme à l'existant.

- `<NNN>` = `num` de l'exercice **dans son module**, sur 3 chiffres (convention actuelle, aucune migration).
- Contrepartie : un réordonnancement ou un déplacement renomme les fichiers ; l'admin le fait automatiquement.
- Alternative écartée : `<NNN>` = numéro de l'id global (`word-ex-027`), qui éviterait tout renommage mais imposerait de renommer d'un coup l'ensemble des assets existants.

**Dossier de module — décidé** : convention canonique `<section>-<NN>-<slug>` (ex. `bases-03-saisir-du-texte`).

- `<NN>` = `orderInSection` sur 2 chiffres, `<slug>` = `cleanName` normalisé (`slugify` de `scripts/lib/module-folder.mjs`) ;
- le dossier est renommé par l'admin si le module change de place dans sa section ;
- les dossiers legacy (`m3-saisir-du-texte`, documentés dans `ASSETS_TELECHARGEMENTS.md`) sont migrés une fois en phase 0, et `ASSETS_TELECHARGEMENTS.md` est mis à jour.

### Opérations

| Opération | Effet fichier | Effet catalogue |
|-----------|---------------|-----------------|
| Ajout | copie dans le dossier du module, nom normalisé | champ correspondant renseigné |
| Remplacement | écrasement du fichier, même nom | inchangé |
| Suppression | fichier supprimé si plus référencé ailleurs | champ mis à `null` |
| Renumérotation | `git mv` des fichiers `<atelier>-ex-<ancien>*` vers `<nouveau>*` | chemins mis à jour |
| Réordonnancement de module | `git mv` du dossier si le `<NN>` change | chemins mis à jour |
| Renommage de module | aucun déplacement de dossier en V1 | inchangé |

Le renommage passe par un fichier temporaire pour éviter les collisions lors d'une permutation (`003 → 004` et `004 → 003`).

### Formats acceptés

- travail : `.docx`, `.doc`, `.xlsx`, `.xls`, `.pptx`, `.ppt`, `.zip`, `.pdf`, `.txt`, `.csv` ;
- images : `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp` ;
- taille maximale par fichier : 15 Mo (GitHub Pages), avertissement au-delà de 5 Mo.

## Validation

Un module `catalog/validate.mjs` produit une liste de diagnostics `{ level, code, path, message }`. Il est utilisé par l'admin (avant chaque écriture) et par la CLI / les tests.

| Code | Niveau | Règle |
|------|--------|-------|
| `MODULE_ID_DUPLICATE` | erreur | id module unique |
| `MODULE_SECTION_UNKNOWN` | erreur | section connue de l'atelier |
| `MODULE_ORDER_GAP` | erreur | `orderInSection` continu par section |
| `MODULE_EMPTY` | avertissement | module sans exercice (masqué par le runtime) |
| `EXERCISE_ID_DUPLICATE` | erreur | id exercice unique |
| `ID_COUNTER_BEHIND` | erreur | `idCounters` inférieur au plus grand id existant |
| `LEVEL_UNKNOWN` | erreur | `level` absent du référentiel des niveaux |
| `DERIVED_FIELD_STALE` | erreur | champ dérivé différent de sa valeur recalculée |
| `EXERCISE_ORPHAN` | erreur | `moduleId` existant |
| `EXERCISE_NUM_GAP` | erreur | `num` continu `1..n` par module |
| `EXERCISE_TITLE_MISSING` | erreur | `title` non vide |
| `EXERCISE_CONTENT_MISSING` | erreur | au moins description, preamble, instructions ou criteria |
| `ASSET_MISSING` | erreur | chemin local référencé existant sur disque |
| `ASSET_REQUIRED_BY_TEXT` | erreur | consigne de téléchargement obligatoire sans asset |
| `ASSET_OPTIONAL_LINKED` | avertissement | téléchargement optionnel avec asset lié |
| `ASSET_NAME_NONSTANDARD` | avertissement | nom hors convention |
| `ASSET_UNREFERENCED` | info | fichier présent dans `assets/` mais référencé nulle part |
| `OVERRIDE_UNKNOWN_ID` | avertissement | override sur un id inexistant |
| `ENCODING_SUSPECT` | erreur | mojibake détecté (`encoding-guard`) |

Les erreurs bloquent l'écriture ; les avertissements sont affichés et n'empêchent pas l'enregistrement.

Une fois la phase 0 terminée, `catalog:validate` est ajouté à `npm test` de chaque atelier et au workflow `deploy.yml` (avant `Setup Pages`).

## API locale

HTTP JSON, écoute uniquement sur `127.0.0.1`. Toutes les routes d'écriture renvoient `422` avec la liste des diagnostics si la validation échoue, `409` si le fichier a changé sur disque depuis la lecture (comparaison d'empreinte).

| Méthode | Chemin | Rôle |
|---------|--------|------|
| `GET` | `/api/apps` | Ateliers disponibles, sections, conventions d'id |
| `GET` | `/api/apps/:app/catalog` | Modules + exercices + overrides + empreinte |
| `GET` | `/api/apps/:app/diagnostics` | Validation complète |
| `POST` | `/api/apps/:app/modules` | Création module |
| `PATCH` | `/api/apps/:app/modules/:id` | Édition nom / section |
| `PUT` | `/api/apps/:app/modules/order` | Réordonnancement (`{ section, ids[] }`) |
| `PUT` | `/api/apps/:app/modules/:id/active` | Activation / désactivation (`{ active }`) |
| `DELETE` | `/api/apps/:app/modules/:id` | Suppression définitive (module vide uniquement) |
| `POST` | `/api/apps/:app/modules/:id/exercises` | Création exercice |
| `GET` | `/api/apps/:app/exercises/:id` | Détail exercice (tous champs) |
| `PATCH` | `/api/apps/:app/exercises/:id` | Édition champs éditables |
| `PUT` | `/api/apps/:app/modules/:id/exercises/order` | Réordonnancement (`{ ids[] }`) |
| `POST` | `/api/apps/:app/exercises/:id/move` | Déplacement (`{ targetModuleId }`) |
| `PUT` | `/api/apps/:app/exercises/:id/active` | Activation / désactivation |
| `DELETE` | `/api/apps/:app/exercises/:id` | Suppression définitive |
| `POST` | `/api/apps/:app/exercises/:id/assets/:slot` | Upload (`slot` : `work`, `annexe`, `image-enonce`, `image-resultat`) |
| `DELETE` | `/api/apps/:app/exercises/:id/assets/:slot` | Retrait d'un asset |
| `GET` | `/api/apps/:app/preview/:exerciseId` | Aperçu : redirige vers `apps/<atelier>/index.html` sur l'exercice (catalogue déjà régénéré à l'enregistrement) |
| `GET` | `/api/git/status` | Fichiers modifiés par l'admin |
| `POST` | `/api/apps/:app/publish` | Build + sync + tests + commit ciblé |

Chaque réponse d'écriture renvoie le catalogue mis à jour, la nouvelle empreinte et la liste des fichiers touchés.

## UI admin V1

### 1. Accueil

- choix de l'atelier ;
- compteurs : modules, exercices, inactifs ;
- état de validation (erreurs / avertissements) ;
- fichiers modifiés non commités.

### 2. Liste des modules

- regroupement par section, glisser-déposer pour l'ordre ;
- colonnes : nom, id, nombre d'exercices, statut actif / inactif ;
- actions : ouvrir, activer / désactiver, supprimer (si vide), créer un module.

### 3. Fiche module

- édition nom / nom propre / section ;
- liste des exercices avec glisser-déposer, statut, niveau, icônes d'assets présents ;
- actions par exercice : éditer, déplacer, activer / désactiver, supprimer ;
- créer un exercice.

### 4. Édition d'exercice

- champs d'identité et d'affichage ;
- éditeurs de listes pour `instructions` et `criteria` (ajout, suppression, réordonnancement) ;
- éditeur d'onglets pour `exerciseTabs` (Excel) ;
- zone assets : un emplacement par slot, glisser-déposer, aperçu image ;
- panneau lecture seule « Source scraping » (`pageUrl`, `originalInstructions`) ;
- diagnostics en direct pour l'exercice ;
- bouton « Prévisualiser » (rendu atelier dans un nouvel onglet).

### Aperçu

Le bouton « Aperçu » ouvre l'exercice dans l'atelier, tel que l'apprenant le verra, avant toute publication. Il n'y a aucune étape manuelle : l'admin relance `build:data` automatiquement après chaque enregistrement, l'aperçu est donc toujours à jour. Il ne s'agit ni d'un zoom ni d'une vue des étapes.

### 5. Publication

- récapitulatif des fichiers modifiés (catalogue, overrides, assets, `exercises.js`, `app/`) ;
- exécution séquentielle avec journal : `build:data` → `sync:app` → `validate:app-sync` → tests de l'atelier ;
- message de commit proposé, validé par `validate-commit-message` ;
- commit via `npm run do:commit -- "<message>" <fichiers>` ;
- rappel : le push reste manuel et déclenche le déploiement.

## Publication

Message de commit proposé selon l'opération (types autorisés par `validate-release-commits.mjs`) :

| Opération | Exemple |
|-----------|---------|
| Ajout de contenu | `feat(word): ajouter le module « Signets »` |
| Correction de contenu | `fix(excel): corriger les consignes de excel-ex-041` |
| Désactivation | `chore(powerpoint): desactiver le module bases-animations` |

Le commit n'inclut que les fichiers touchés par l'admin depuis le dernier commit ; les autres modifications du working tree sont signalées et laissées de côté, conformément à `do:commit`.

## Sécurité

- serveur lié à `127.0.0.1` uniquement, port configurable ;
- écritures limitées à `apps/<atelier>/data/` (vérification de chemin après résolution, refus de `..`) ;
- noms de fichiers d'upload ignorés : le nom est toujours généré ;
- vérification d'extension et de signature (magic bytes) des fichiers uploadés ;
- jeton aléatoire généré au lancement, passé dans l'URL ouverte, exigé sur les routes d'écriture (protection contre les requêtes d'autres pages du navigateur) ;
- aucune commande shell construite à partir d'une saisie utilisateur ; arguments passés en tableau à `spawn`.

## Feuille de route d'implémentation

### Phase 0 — Fiabiliser le catalogue (prérequis)

- corriger `#sanitizeProgress` : conserver dans le fichier les ids inconnus du catalogue chargé, les ignorer seulement pour l'affichage et les compteurs ;
- créer `packages/atelier-core/catalog/` avec `deriveFields()` et `validateCatalog()` ;
- créer `deriveFields()` : recalcul de `exerciseCount`, `totals`, `globalIndex`, `moduleName*`, `section`, `levelLabel`, appelé par `build-data-js.mjs` ;
- initialiser `idCounters` dans les trois catalogues ;
- adopter le référentiel des niveaux et normaliser `level` / `levelLabel` existants ;
- migrer les dossiers d'assets legacy vers la convention canonique et mettre à jour `ASSETS_TELECHARGEMENTS.md` ;
- extraire les heuristiques de téléchargement du contrat `exercise-integrity` vers `catalog/` ;
- corriger les données : Word `m7`, `totals` Word, Excel `avance-controles-de-formulaire`, 2 assets Word manquants ;
- ajouter `catalog:validate` aux tests et à la CI.

Critère de done : `catalog:validate` passe sans erreur sur les trois ateliers ; désactiver puis réactiver un module ne fait perdre aucune progression (test dédié).

### Phase 1 — Admin en lecture + modules (édition, ordre, activation)

- package `atelier-admin`, serveur local, UI accueil + liste modules + fiche module (lecture des exercices) ;
- écriture JSON préservant format et ordre des clés ;
- édition nom / section, réordonnancement, activation / désactivation ;
- diagnostics affichés.

Critère de done : renommer et réordonner un module produit un diff limité aux lignes concernées ; l'atelier rechargé affiche le nouvel ordre.

### Phase 2 — Création / suppression de modules

- génération d'id selon convention et compteur `idCounters` ;
- suppression définitive d'un module vide, désactivation sinon.

Critère de done : un module créé apparaît dans l'atelier dès qu'il contient un exercice ; un module supprimé ne peut pas être recréé avec le même id.

### Phase 3 — CRUD exercices + assets

- création / édition / réordonnancement / déplacement / suppression ;
- gestion des assets par slot, renommage automatique à la renumérotation ;
- aperçu (build automatique après enregistrement) ;
- éditeur `exerciseTabs` pour Excel.

Critère de done : créer un exercice avec fichier de travail et images, le déplacer dans un autre module, puis le supprimer, sans aucun diagnostic d'erreur ni fichier orphelin.

### Phase 4 — Publication assistée

- enchaînement build / sync / tests ;
- commit ciblé avec message validé.

Critère de done : une modification faite dans l'admin est publiée sur GitHub Pages après un simple `git push`.

### Ordre et dépendances

```text
Phase 0 ──▶ Phase 1 ──▶ Phase 2
                  └──▶ Phase 3 ──▶ Phase 4
```

La phase 0 a de la valeur seule (fiabilité des données, correction de perte de progression) et peut être livrée indépendamment.

## Tests

| Niveau | Contenu |
|--------|---------|
| Unitaires `catalog/` | dérivation des champs, génération d'id, renumérotation, chaque code de validation |
| Contrat partagé | `catalog:validate` exécuté par `npm test` de chaque atelier |
| Modèle | progression conservée après désactivation / réactivation (nouveau cas dans `model.contract.mjs`) |
| `fs-store` | écriture idempotente (lire puis écrire sans modification = diff vide), renommage avec permutation, refus de chemin hors `data/` |
| API | scénarios CRUD sur une copie temporaire d'un catalogue (fixtures PowerPoint, le plus petit) |
| Bout en bout | création module + exercice + asset, build, sync, chargement du modèle généré |

## Risques et mitigations

| Risque | Mitigation |
|--------|------------|
| Perte de progression des usagers | Correction `#sanitizeProgress` en phase 0 ; ids immuables ; désactivation par défaut |
| Diffs JSON illisibles | Sérialisation préservant ordre des clés et indentation ; test d'idempotence |
| Assets désynchronisés après réordonnancement | Renommage automatique ; validation `ASSET_MISSING` / `ASSET_UNREFERENCED` |
| Nom de téléchargement changé après réordonnancement (basé sur `num`) | Avertissement dans l'admin avant réordonnancement d'un module déjà utilisé ; vérifier que la reprise du fichier de travail reste indexée par id d'exercice |
| Réattribution d'un id supprimé | Compteur `idCounters` ; validation `ID_COUNTER_BEHIND` |
| Écrasement entre admin et édition manuelle | Empreinte de fichier, réponse `409` et rechargement |
| Mojibake (emojis, accents) | Écriture UTF-8 sans BOM, passage par `encoding-guard` |
| Dérive vers un CMS généraliste | Périmètre limité aux modules / exercices / assets ; config et runtime exclus |
| `app/` modifié à la main par erreur | L'admin n'écrit jamais dans `app/` ; `validate:app-sync` dans la publication |
| Fichiers volumineux dans le dépôt | Limite 15 Mo, avertissement à 5 Mo |

## Décisions et questions ouvertes

| # | Sujet | Statut | Décision / recommandation |
|---|-------|--------|---------------------------|
| 1a | Nom des fichiers d'assets | **Décidé** | `<atelier>-ex-<NNN>.<ext>`, `<NNN>` = `num` dans le module, renommage automatique |
| 1b | Nom des dossiers de module | **Décidé** | Canonique `<section>-<NN>-<slug>` + migration des dossiers legacy en phase 0 |
| 2 | Non-réutilisation des ids | **Décidé (technique)** | Compteur `idCounters` dans le catalogue |
| 3 | Champs dérivés | **Décidé** | Conservés dans le JSON, recalculés automatiquement, contrôlés en CI |
| 4a | Échelle des niveaux | **Décidé** | `🟢 Débutant ⭐`, `🟡 Intermédiaire ⭐⭐`, `🟠 Avancé ⭐⭐⭐`, `🔴 Expert ⭐⭐⭐⭐`, commune aux trois ateliers |
| 4b | Affichage du niveau aux apprenants | **Validé, plus tard** | Évolution ultérieure, hors V1 admin |
| 5 | Aperçu | **Décidé (technique)** | Build automatique après enregistrement, bouton « Aperçu » sans étape manuelle |

## Résumé

L'admin catalogue est un **outil local lié au dépôt**, distinct de l'espace formateur : il remplace l'édition manuelle de `exercises.structured.json`, des overrides et des assets par un CRUD guidé, validé et publié par le flux Git existant. Son prérequis est la phase 0, qui fiabilise le catalogue et corrige une perte de progression déjà présente lors des désactivations.
