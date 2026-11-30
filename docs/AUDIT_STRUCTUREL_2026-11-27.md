# Audit structurel du dépôt — 2026-11-27

Audit précédent : 2026-11-04 (`docs/AUDIT_STRUCTUREL_2026-11-04.md`).
Depuis : 45 commits, dont 30 de release (24 `chore(release)`, 6 `chore: prepare monorepo release`).

## Synthèse

| # | Constat | Gravité | Évolution depuis le 04/11 |
|---|---------|---------|---------------------------|
| 1 | CHANGELOG racine cumulatif (483 Ko) et liens de comparaison cassés | Haute | Nouveau constat |
| 2 | Rythme de release très élevé (4 versions globales le 27/11, 351 tags) | Moyenne | Nouveau constat |
| 3 | Reprise distante (`cloud-resume`) sans authentification | Moyenne | Nouveau (commité et activé après l'audit) |
| 4 | Fichiers du runtime volumineux (`view.js`, `controller.js`) | Moyenne | S'aggrave avec chaque feature |
| 5 | Copies et artefacts générés encore versionnés | Basse | Inchangé (question de suivi ouverte) |
| 6 | Documentation : index incomplets, sections obsolètes, 3 backlogs | Basse | Partiellement résolu le 04/11 |
| 7 | Outillage : pas de `.gitattributes`, scripts npm Windows uniquement | Basse | Inchangé en partie |

Réponse à la question de suivi de l'audit précédent :
« Les écarts CSS restants entre ateliers ont-ils été tranchés, et `apps/*/js/core/` / `apps/*/css/core/` peuvent-ils à leur tour devenir générés ? » → Écarts CSS tranchés le 04/11 ; **`js/core/` et `css/core/` sont toujours versionnés** (voir §5).

## État vérifié le 2026-11-27

- Tests : core 6/6, Word 261/261, Excel 283/283, PowerPoint 53/53.
- `runtime:validate` : OK pour les 3 ateliers (copies alignées sur `atelier-core`, y compris le travail en cours).
- `validate:app-sync` : OK pour les 3 ateliers.
- Validation d'encodage : OK.
- Taille : `.git` 75 Mo (115 Mo au 04/11, après `git gc`) ; `data/` : Word 34 Mo, Excel 37 Mo, PowerPoint 9,5 Mo.
- Travail alors non commité : reprise distante (`packages/atelier-core/cloud-resume/`, +548 lignes sur 12 fichiers), commitée ensuite (`1a4ed76`), URL du script ajoutée aux `deployment-config.json`.

## 1. CHANGELOG racine cumulatif

- `CHANGELOG.md` pèse **483 Ko** pour 54 versions ; chaque section compare depuis `v0.1.27` et fait ~235 lignes : la 1.53.0 reprend tout le contenu de la 1.52.0, etc.
- Cause : la racine n'a pas de `.versionrc.json`. standard-version cherche des tags `v*` et ignore les tags `bureautique-v*`, posés à la main par `scripts/release-global.mjs` (release lancée avec `--skip.tag`).
- Tous les CHANGELOG (racine et ateliers) contiennent des liens `///compare/...` cassés : `package.json` n'a pas de champ `repository`.

Correction :

1. créer `.versionrc.json` à la racine avec `"tagPrefix": "bureautique-v"` (et les mêmes `types` que les ateliers) ;
2. ajouter `"repository": "https://github.com/PimmsMediation77/Ateliers-Bureautique"` dans les `package.json` ;
3. réécrire une fois le CHANGELOG racine (une section par version, sans répétition).

## 2. Rythme de release

- 30 des 45 commits depuis le 04/11 sont des commits de release.
- 4 versions globales le seul 27/11 (1.50.0 → 1.53.0), chacune accompagnée de 3 tags d'atelier ; 351 tags au total.
- Recommandation : regrouper les corrections et publier par lots ; l'historique et les CHANGELOG redeviennent lisibles.

## 3. Reprise distante (`cloud-resume`)

Principe : un script Google Apps Script mémorise le dernier exercice de chaque dossier utilisateur ; désactivé tant que `cloudResume.endpoint` est vide.

Au moment de l'audit, ce travail n'était pas commité. Il l'a été juste après (`1a4ed76`), et l'URL du script a été renseignée dans les 3 `deployment-config.json` : la fonction est donc active en production.

Points de vigilance :

- **Pas d'authentification** : le déploiement « Tout le monde » permet à quiconque possède l'URL de lire ou d'écraser l'entrée de n'importe quel dossier. Au minimum, un jeton partagé dans la requête.
- **URL publique** : elle sera écrite dans `deployment-config.json`, publié sur GitHub Pages.
- **Collisions** : la clé est le nom de dossier normalisé ; deux « Fatima » partagent la même reprise.
- **Donnée personnelle** : le nom de dossier est souvent un prénom, stocké chez Google → information des usagers (RGPD).
- **Quota** : les propriétés de script sont limitées (~500 Ko au total, soit ~1 500 entrées) ; `purgerAnciennesEntrees` doit être programmée par un déclencheur.
- **Organisation du code** : la logique ajoute 106 lignes à `controller.js` (×4 copies) ; elle serait mieux dans un module dédié (`cloud-resume.js`, comme `progress.js` / `home.js`). Le dossier `cloud-resume/` (Apps Script) n'est pas du runtime navigateur et n'est indexé ni dans `README.md` ni dans `ARCHITECTURE.md`.

## 4. Fichiers du runtime volumineux

| Fichier | Lignes |
|---------|-------:|
| `browser/view.js` | 1 889 |
| `browser/controller.js` | 1 518 (~1 620 avec cloud-resume) |
| `browser/model.js` | 933 |
| `browser/storage.js` | 761 |
| `browser/styles/base.css` | 2 176 |

Les modules communiquent par globales `window.*` (37 occurrences dans le contrôleur). Pas bloquant, mais chaque nouvelle feature alourdit le contrôleur : poursuivre le découpage amorcé avec `home.js`, `progress.js`, `session.js`.

## 5. Copies et artefacts générés encore versionnés

- `apps/*/js/core/` et `apps/*/css/core/` : copies du core, toujours versionnées ; chaque modification du runtime apparaît 4 fois dans les diffs. `sync:app` pourrait lire directement `packages/atelier-core/`, comme pour `app/`.
- `apps/*/data/exercises.js` est généré depuis `exercises.structured.json` mais versionné : ~1,5 Mo en double (Excel 966 Ko × 2). Candidat à la génération en CI.
- `scrapeSummary` subsiste dans les données Word et Excel (résidu du flux de scraping).
- `apps/word/data/ex-001a/b/c.png`, `ex-003.png`, `ex-004-2.jpg` à la racine de `data/` : cités uniquement dans `packages/atelier-core/tests/shared/model.contract.mjs` ; vérifier s'ils servent de fixtures, sinon les supprimer.
- `assets/{word,excel,powerpoint}/.gitkeep` à la racine : dossier vide, déjà signalé le 04/11.
- `reports/assets-unused-report.md` date du 04/11 (5 fichiers non référencés) : relancer `npm run assets:unused`.

## 6. Documentation

- `packages/atelier-core/ARCHITECTURE.md` :
  - les fiches `FEATURE_ACCUEIL_PROGRES` et `FEATURE_ADMIN_CATALOGUE` manquent à l'index ;
  - la visionneuse y est marquée « (prévue) » alors qu'elle est livrée.
- `README.md` :
  - « Flux recommandé » ne cite que Word et Excel ;
  - « contrats réutilisés par Word et Excel » oublie PowerPoint ;
  - « Organisation cible » parle de PowerPoint au futur ;
  - la liste des commandes omet `do sync`, `pages:preview`, `release:all`, `assets:*`, `runtime:validate`.
- `docs/BACKLOG.md` : 11 issues de juin (dont une P0 sur le `refresh` Word/Excel), non revues depuis le 2026-06-24.
- Trois backlogs coexistent : `docs/BACKLOG.md`, `apps/word/docs/modernisation-2024/BACKLOG.md`, `apps/word/docs/modernisation-2024/ISSUES_GITHUB.md`.
- `TODO.md` n'est qu'un gabarit vide (`xxxxx`, `ex-0xx`).
- Docs d'atelier non revues depuis juin–juillet : `AUDIT_GLOBAL.md` (Excel, PowerPoint), `TEMPLATE_CONSIGNES_FORMAT.md` (3 ateliers), `REVISION_COHERENCE_EXERCICES.md` (Excel).
- Accentuation hétérogène : `README.md` et `CONVENTIONS_REPO.md` sans accents, fiches `FEATURE_*` accentuées (mineur).

## 7. Outillage

- Pas de `.gitattributes` : avertissements LF → CRLF sur chaque fichier modifié ; les fins de ligne avaient déjà gonflé l'écart CSS mesuré au dernier audit. Ajouter `* text=auto eol=lf` (et `binary` pour les assets Office/images).
- Scripts npm `"do sync"` et `"do rel"` avec espace ; `do:commit` et `release:all` en syntaxe `cmd.exe` (Windows uniquement).
- La CI ne se déclenche que sur push vers `main` : les tests ne tournent qu'au moment de publier. Acceptable pour un développeur seul.

## Plan proposé

1. **Rapide (~1 h)** : `.versionrc.json` racine + `repository` + nettoyage du CHANGELOG (§1) ; `.gitattributes` (§7) ; index `ARCHITECTURE.md` et sections obsolètes du `README.md` (§6) ; suppression de `assets/` et du `TODO.md` vide.
2. **Avant de commiter cloud-resume** : module dédié, jeton ou acceptation explicite de l'accès ouvert, mention RGPD, purge programmée (§3).
3. **Moyen terme** : générer `js/core/`, `css/core/` et `exercises.js` en CI (§5) ; trier les backlogs (§6) ; publier par lots (§2).
4. **Plus tard** : découper `view.js` et `controller.js` (§4).
