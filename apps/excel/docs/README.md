# Atelier Excel

Application Excel initialisée depuis le template Word.

## Source cible

- https://www.clic-formation.net/tableur.html

## Commandes

- `npm run excel:test` depuis la racine
- `npm test` depuis `apps/excel`
- `npm run excel:build:data` régénère `data/exercises.js` à partir de `data/exercises.structured.json`
- `npm run generate` -> génère `data/exercises.js`, `js/core/` et `css/core/` (non versionnés) ; à lancer après un clone ou une modification de `packages/atelier-core`.
- `npm run excel:sync:app` copie l'application et les données vers `app/`

## Source de contenu

- La source éditable des exercices Excel est `data/exercises.structured.json`.
- Après modification, lancer `npm run excel:build:data` pour régénérer `data/exercises.js`.

## Actif / inactif

- Le pilotage de disponibilité se fait dans `data/availability-overrides.js`.
- Le mode d'emploi complet est dans [docs/GESTION_ACTIF_INACTIF.md](../../../docs/GESTION_ACTIF_INACTIF.md).
