Atelier Excel (MVC)

Ce fichier documente la source de travail dans `apps/excel/`.
Le fichier `README-app.txt` documente, lui, la version distribuable destinee au poste utilisateur (copie en `app/README.txt` par `npm run sync:app`).

Application pedagogique Excel issue du template Word.

Sources et adaptations des exercices :
- ressources initiales publiees sur Clic-formation : https://www.clic-formation.net/
- consignes, fichiers et apercus modifies, restructures ou completes pour cette application

Commandes principales depuis la racine :
- npm run excel:test
- npm run excel:build:data
- npm run excel:sync:app

Source editable des exercices :
- data/exercises.structured.json

Flux standard :
- modifier data/exercises.structured.json
- npm run excel:build:data -> regenere data/exercises.js pour le navigateur
- npm run generate -> genere data/exercises.js, js/core/ et css/core/ (non versionnes) ; a lancer apres un clone ou une modification de packages/atelier-core.
- npm run excel:sync:app -> recopie les donnees vers app/data

Scripts presents dans `scripts/` :
- flux courant : `build-data-js`, `sync-app`, `validate-encoding`, `repair-encoding`
- publication : `run-release-all`, `release-all.sh`, `update-release-artifacts`, `validate-release-*`, `standard-version-*`
- maintenance de contenu : `maintenance/scrape-exercises.mjs`, `maintenance/revise-exercises.mjs`, `maintenance/audit-exercises.mjs`
