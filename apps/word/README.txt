Atelier Word (MVC)

Ce fichier documente la source de travail dans `apps/word/`.
Le fichier `README-app.txt` documente, lui, la version distribuable destinée au poste utilisateur (copié en `app/README.txt` par `npm run sync:app`).

But
- Application autonome pour les utilisateurs.
- Parcours complet: thème -> exercice -> étapes -> progression.
- Le site externe n'est utilisé que pour les assets (docx, images).

Sources et adaptations des exercices :
- ressources initiales publiées sur Clic-formation : https://www.clic-formation.net/
- consignes, fichiers et aperçus modifiés, restructurés ou complétés pour cette application

Structure
- index.html
- styles.css
- js/model.js
- js/view.js
- js/controller.js
- js/storage.js
- js/app.js
- data/exercises.structured.json
- data/exercises.js (généré, non versionné)
- scripts/
- tests/

Utilisation
0) Après un clone : npm run generate (crée data/exercises.js, js/core/ et css/core/, non versionnés).
1) Ouvrir index.html dans le navigateur.
2) Aller sur Thèmes et lancer un exercice.
3) Suivre les étapes, télécharger le .docx si besoin, comparer avec les images.
4) Marquer l'exercice comme fait.
5) Voir la courbe dans Progression.
6) Aller dans Profil:
   - "Réinitialiser progression" efface uniquement l'avancement des exercices.
   - "Réinitialiser profil local" oublie le prénom et le dossier utilisateur mémorisé sur l'appareil.

Scripts npm
- npm run build:data -> régénère data/exercises.js pour le navigateur à partir de data/exercises.structured.json.
- npm run generate -> génère data/exercises.js, js/core/ et css/core/ (non versionnés) ; à lancer après un clone ou une modification de packages/atelier-core.
- npm run repair:encoding -> corrige automatiquement les chaînes en mojibake dans les données.
- npm run validate:encoding -> vérifie parse JSON/JS, absence BOM et absence de mojibake.
- npm test -> lance les tests unitaires.
- npm run release / npm run release:first -> versioning standard-version (nécessite un dépôt git).
- npm run release:all -> flux publication complet (test + commit auto si worktree dirty + release + push tags).
- npm run "do rel" -> alias de npm run release:all.
  - `release:all` limite le blocage "worktree non propre" en committant d'abord les changements.
  - met à jour automatiquement la version dans `package*.json`, `CHANGELOG.md`, `index.html`, `app/index.html`.
  - met à jour automatiquement la page `releases/index.html` via `releases/releases.json` (+ copie `app/releases/`).
  - valide les commits depuis le dernier tag (Conventional Commits obligatoires).
  - bloque la release si le worktree git n'est pas propre (publication ciblée uniquement).

Conventions de commit (obligatoire pour release)
- Format: `type(scope): description` (ou `type: description`).
- Types recommandés: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `chore`.
- Exemple: `feat(profile): ajouter la reconfiguration utilisateur`.
- Si changement incompatible: ajouter `!` ou `BREAKING CHANGE:` dans le body.

Notes
- La progression est conservée dans le dossier utilisateur via File System Access API.
- Les contenus à modifier à la main se trouvent dans data/exercises.structured.json.
- Le versioning automatique est configuré via standard-version.
