Atelier PowerPoint (MVC)

Ce fichier documente la source de travail dans `apps/powerpoint/`.
Le fichier `README-app.txt` documente, lui, la version distribuable destinée au poste utilisateur (copié en `app/README.txt` par `npm run sync:app`).

Application pédagogique PowerPoint issue du template Word.

Sources et adaptations des exercices :
- ressources initiales publiées sur Clic-formation : https://www.clic-formation.net/
- consignes, fichiers et aperçus modifiés, restructurés ou complétés pour cette application

Commandes principales depuis la racine :
- npm run powerpoint:test
- npm run powerpoint:build:data
- npm run powerpoint:sync:app

Source éditable des exercices :
- data/exercises.structured.json

Flux standard :
- modifier data/exercises.structured.json
- npm run powerpoint:build:data -> régénère data/exercises.js pour le navigateur
- npm run generate -> génère data/exercises.js, js/core/ et css/core/ (non versionnés) ; à lancer après un clone ou une modification de packages/atelier-core.
- npm run powerpoint:sync:app -> recopie les données vers app/data

Scripts présents dans `scripts/` :
- flux courant : `build-data-js`, `sync-app`, `validate-encoding`, `repair-encoding`
- publication : `run-release-all`, `release-all.sh`, `update-release-artifacts`, `validate-release-*`, `standard-version-*`
- maintenance de contenu : `npm run scrape:data`, `revise:data`, `audit:data` (scripts communs dans `packages/atelier-core/scripts/maintenance/`)
