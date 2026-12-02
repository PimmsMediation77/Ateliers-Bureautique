# Audit restant

Dernier audit structurel : **2026-11-27** → [AUDIT_STRUCTUREL_2026-11-27.md](AUDIT_STRUCTUREL_2026-11-27.md)
(audits précédents : 2026-11-04 → [AUDIT_STRUCTUREL_2026-11-04.md](AUDIT_STRUCTUREL_2026-11-04.md) ; 2026-07-15, dont ce fichier était la synthèse)

## Chantiers ouverts (audit 2026-11-27), par ordre de priorité

1. ~~**Rapide**~~ — fait le 2026-11-30 :
   - `.versionrc.json` racine (`tagPrefix: "bureautique-v"`) ; simulation `standard-version --dry-run` : seule la nouvelle entrée apparaît
   - CHANGELOG racine nettoyé : 483 Ko → 48 Ko, une section par version, 415 entrées distinctes conservées (4 498 doublons retirés), liens `bureautique-vPREV...bureautique-vX`
   - champ `repository` dans les 4 `package.json` ; liens `///compare/...` des CHANGELOG d'ateliers corrigés (anciens liens `karma-yrb/...` laissés tels quels)
   - `.gitattributes` (`* text=auto eol=lf`, `binary` pour les assets Office, images, zip, pdf) : aucun fichier versionné à renormaliser
   - `ARCHITECTURE.md` : index complet des fiches (accueil/progrès, admin catalogue, statuts « spécification ») ; `README.md` : applications, tableau des commandes, flux commun aux 3 ateliers, évolutions envisagées
   - `assets/` racine supprimé ; `docs/ASSETS_TELECHARGEMENTS.md` décrit l'arborescence réelle (`apps/<app>/data/assets/<app>/<section>-<ordre>-<slug>/`)
   - `TODO.md` gardé (gabarit de travail à remplir)
   - trouvé en cours de route : `release-global.mjs` créait des tags légers, ignorés par `git push --follow-tags` ; 27 tags globaux (`bureautique-v1.29.0` à `1.55.0`) n'étaient pas sur GitHub. Le script crée désormais des tags annotés ; les 27 anciens tags ont été poussés le 2026-11-30 (57 tags globaux sur GitHub)
   - ancien dépôt `karma-yrb/ateliers-Bureautique` (copie publique d'avant septembre, site Pages encore en ligne en v1.0.0) : à archiver et désactiver Pages depuis le compte `karma-yrb` (le compte `PimmsMediation77` n'a que la lecture)
2. ~~**Reprise distante (`cloud-resume`)**~~ — fait le 2026-11-30 (la fonction avait été commitée et activée entre-temps) :
   - logique sortie de `controller.js` dans `browser/cloud-resume.js` (déclaré dans `runtime-contract.mjs`)
   - accès ouvert sans jeton, documenté : un jeton serait lisible dans la page publiée ; vraie protection reportée au serveur réseau
   - `Code.gs` : liste blanche `word` / `excel` / `powerpoint`, purge puis nouvel essai si le stockage est plein, `installerPurgeMensuelle` pour programmer la purge
   - section RGPD (données, lieu, durée, suppression à la demande) dans `cloud-resume/README.md`, indexée dans `README.md` et `ARCHITECTURE.md`
   - côté Google : nouvelle version du script déployée et purge mensuelle programmée le 2026-11-30 (vérifié : l'atelier « Autre » est refusé) ; mention aux usagers à décider
3. **Moyen terme** :
   - ~~générer `apps/*/js/core/`, `apps/*/css/core/` et `apps/*/data/exercises.js` au lieu de les versionner~~ — fait le 2026-11-30 :
     - ignorés par Git (66 fichiers retirés de l'index) ; `scripts/generate.mjs` par atelier (construction des données + copie du runtime), appelé par `npm test` et `sync:app` ; `npm run apps:generate` à la racine
     - `runtime:validate` et `validate-browser-runtime-sync.mjs` supprimés : les copies sont régénérées à chaque test
     - CI inchangée : les tests génèrent les fichiers, puis `apps:sync` ; vérifié en rejouant la séquence de `deploy.yml` sans aucun fichier généré (tests verts, `index.html` inchangé, `validate:app-sync` OK)
     - après un clone : `npm run apps:generate` avant d'ouvrir un `index.html`
   - ~~trier les backlogs~~ — fait le 2026-11-30 : `docs/BACKLOG.md` réécrit en tableau de suivi (8 issues closes avec preuve, 3 ouvertes : vocabulaire `docxUrl`, découpage du contrôleur, fiche « ajouter un atelier ») ; les backlogs Word `modernisation-2024/` (contenu pédagogique) restent séparés et sont référencés
   - trouvé en cours de route : l'étape de lancement ajoutée automatiquement disait « Classeur vierge » pour PowerPoint (`exercise.js`) ; corrigé en « Nouvelle presentation »
   - ~~fichiers `apps/word/data/ex-00*.png|jpg`~~ — supprimés le 2026-11-30 (5 images d'exemple de juin, référencées par aucune donnée ; les tests n'en dépendent pas)
   - ~~5 assets non référencés~~ — tranchés et supprimés le 2026-11-30 après relecture des énoncés : Word Saisir du texte ex. 1 (`.docx` absent de la source, lien d'énoncé correct), Insérer une forme ex. 8, Smart Art ex. 1 et PowerPoint Animations et quiz ex. 2 (fichier inutile à l'énoncé), Insérer une image ex. 5 (image résultat corrompue, une seule image disponible) ; `npm run assets:unused` : 0 fichier non référencé
   - publier les releases par lots (4 versions globales le 27/11, 30 commits de release sur 45) : règle de pratique, rien à coder
   - documentation en français : accents rétablis le 2026-11-30 dans toutes les docs rédigées en ASCII ; règle : écrire la doc avec ses accents
4. ~~**Découper `controller.js` et `view.js`**~~ — fait les 2026-11-30 et 2026-12-01 : contrôleur 1 590 → 1 037 lignes (`alternate-progress.js`, `identity-check.js`, `exercise-feedback.js`, `reminder-modal.js`), vue 1 930 → 1 062 lignes (`view-helpers.js`, `view-progress.js`, `view-help-modal.js`, `view-image-viewer.js`) ; suite facultative dans le backlog #9
5. ~~**Vocabulaire `docxUrl`**~~ — fait le 2026-11-30 : champ renommé `workFileUrl` dans les données, scripts et tests ; alias retirés du core (backlog #6)
6. ~~**Autres gros fichiers**~~ — fait le 2026-12-02 : `base.css` (2 198 lignes) découpé en cinq feuilles communes chargées à la suite (`base`, `home-themes`, `exercise`, `modals`, `progress` ; mêmes 337 règles, même ordre) ; scripts de maintenance `scrape` et `audit` d'Excel et PowerPoint fusionnés dans `packages/atelier-core/scripts/maintenance/` ; `revise` supprimé le 2026-12-02 (il réécrivait `originalConsignes` et changeait le rôle des téléchargements sur un catalogue revu à la main). Restent volontairement en l'état : `model.js` (932), `storage.js` (800) et `user-setup.js` (794), dont le découpage rapporterait peu pour un risque réel (dossiers, reprise multi-postes)

## Chantiers de l'audit 2026-11-04 (clos)

1. ~~**Rapide**~~ — fait le 2026-11-04 :
   - `deploy.yml` lance `core:test`, les tests des 3 ateliers (runtime + encodage + tests) et `validate:app-sync` avant de publier ; Node 22 requis pour les globs de `node --test`
   - scripts orphelins : 7 scripts de migration ponctuelle supprimés ; `assets:source-inventory`, `assets:verify-links` et `assets:drive-missing:xlsx` exposés
   - `downloads-assets-source/` ajouté au `.gitignore`
   - test PowerPoint instable : non reproduit sur 6 passages (échec probablement lié au travail en cours sur le core pendant l'audit)
2. ~~**Assets**~~ — fait le 2026-11-04 :
   - toutes les références pointent vers les dossiers numérotés ; les anciens dossiers (`m*`, `bases-<nom>`, `avance-<nom>`...) sont supprimés
   - doublons supprimés : copies non référencées, puis copies identiques à l'intérieur d'un même exercice (`-scrape-*` fusionné vers `-image-*`)
   - `data/assets/` : 2 476 → 1 362 fichiers, ~118 → ~75 Mo (gain identique dans `app/`)
   - `npm run assets:unused` produit `reports/assets-unused-report.{md,json}` ; `assets:verify-links` ne compare plus à l'instantané `assetUrl` de juillet (0 échec sur 2 119 liens)
   - `excel-ex-00{1,2,3}-g19{1,2,3}.xlsx` : la copie du dossier numéroté était en fait un doublon de `g188`-`g190` ; la vraie version (ancien dossier) a été déplacée
   - reste à revoir à la main : 5 fichiers non référencés (voir `reports/assets-unused-report.md`) et 31 groupes de doublons partagés entre exercices différents, gardés séparés volontairement
3. ~~**Publication**~~ — fait le 2026-11-04 :
   - `apps/*/app/` est ignoré par Git ; `deploy.yml` le génère (`npm run apps:sync`), vérifie que la synchronisation ne modifie aucune source, puis valide et publie
   - `sync:app` copie aussi `releases/` et `README-app.txt` (ex-`app/README.txt`) ; les releases n'écrivent plus dans `app/`
   - contrôle d'encodage limité à `data/` (les copies `app/` sont vérifiées par `validate:app-sync`)
   - vérifié : le `app/` généré est identique octet pour octet à celui qui était versionné (509 / 874 / 78 fichiers)
   - l'historique Git garde son poids (pas de réécriture)
4. **CSS commun** (audit §8) — extraction faite le 2026-11-04 :
   - l'écart Word ↔ Excel de 1 664 lignes sur `styles-redesign-v2.css` venait surtout des fins de ligne (CRLF) ; l'écart réel était de ~160 lignes
   - `packages/atelier-core/browser/styles/{base,redesign}.css` (406 blocs communs aux 3 ateliers), copiés en `apps/*/css/core/` par `sync:app` et chargés avant les feuilles de l'atelier
   - extraction mécanique, sans changement visuel : styles calculés de tous les éléments identiques avant/après sur 48 écrans (7 à 9 routes par atelier, en largeur bureau et mobile), via Chrome headless
   - écarts Word tranchés le 2026-11-04 : mise en page Word (vignettes pleine largeur, introduction des étapes en texte normal) appliquée aux 3 ateliers ; onglets de variantes ajoutés à Word ; statut « fichier déjà existant » (inactif depuis juin) supprimé ; CSS inutilisé retiré
   - les `styles*.css` des ateliers ne contiennent plus que leur thème (couleurs, fond, en-tête)
5. ~~**Documentation**~~ — fait le 2026-11-04 (audit §9) :
   - `BACKLOG_GITHUB_ISSUES.md` → `docs/BACKLOG.md` ; la todo → `TODO.md` à la racine
   - docs Word au nom accentué regroupées et renommées dans `apps/word/docs/modernisation-2024/` (le backlog Word y reste : il fait partie de ce dossier)
   - fiches `FEATURE_*` laissées dans `packages/atelier-core/docs/` : elles documentent le core et pointent vers son code ; elles sont listées dans `ARCHITECTURE.md`
   - index de la documentation dans `README.md` ; liens absolus `C:/...` remplacés par des liens relatifs
   - `.cursor/rules/interpretation-enonces.mdc` renvoie à `AGENTS.md` au lieu de recopier la règle

Les assets passent avant la sortie de `app/` parce que chaque fichier supprimé de `data/` disparaît aussi de `app/`.

Question de suivi pour le prochain audit :

- « Le CHANGELOG racine ne contient-il plus qu'une section par version, et `apps/*/js/core/`, `apps/*/css/core/` et `exercises.js` sont-ils générés en CI ? »
- (question du 2026-11-04, réponse le 2026-11-27 : écarts CSS tranchés ; `js/core/` et `css/core/` toujours versionnés ; générés depuis le 2026-11-30)

## État acquis (vérifié le 2026-11-04, reconfirmé le 2026-11-27)

- `docs/` contient de la documentation durable (la todo est à la racine : `TODO.md`)
- `reports/` contient les inventaires et rapports régénérables
- `logs/` et `backups/` ne sont pas conservés dans le dépôt
- la validation détecte les fichiers orphelins à la racine de `app/`
- `validate:app-sync` est OK pour les 3 ateliers
- les scripts des apps sont des wrappers minces vers `atelier-core`

## Éléments gardés intentionnellement

- `apps/*/data/assets/`
  - raison : contenu pédagogique distribué
  - coût : volume important du dépôt, aggravé par les doublons (voir chantier 2)

- `apps/*/releases/` et `pages/releases/`
  - raison : historique de release exposé à l'utilisateur

- `package-lock.json` racine + apps
  - raison : reproductibilité par périmètre

## Éléments encore à surveiller

- `apps/*/scripts/maintenance/*`
  - à garder tant que le flux de scraping/révision reste utile
  - à supprimer si un atelier abandonne définitivement ce flux
  - ce flux est à l'origine des paires `-image-*` / `-scrape-*` en double

- `styles.css` / `styles-redesign-v2.css` des ateliers
  - ne contiennent plus que les spécificités ; la base est dans `packages/atelier-core/browser/styles/`
  - avant de mettre une règle en commun, vérifier qu'elle ne change pas l'ordre de cascade face à une règle spécifique

- `README.txt` vs `README-app.txt`
  - fonctions différentes : source de travail vs distribution (copie en `app/README.txt`)
