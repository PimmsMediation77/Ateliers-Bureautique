# Atelier PowerPoint

Application PowerPoint initialisée depuis le template Excel et alignée sur le socle partagé.

## Source cible

- https://www.clic-formation.net/exercice-ppt-1.html
- https://www.clic-formation.net/exercice-ppt-2.html
- https://www.clic-formation.net/exercice-ppt-3.html
- https://www.clic-formation.net/exercice-ppt-5.html
- https://www.clic-formation.net/exercice-ppt-6.html
- https://www.clic-formation.net/exercice-ppt-7.html

## Commandes

- `npm run powerpoint:test` depuis la racine
- `npm test` depuis `apps/powerpoint`
- `npm run powerpoint:build:data` régénère `data/exercises.js` à partir de `data/exercises.structured.json`
- `npm run generate` -> génère `data/exercises.js`, `js/core/` et `css/core/` (non versionnés) ; à lancer après un clone ou une modification de `packages/atelier-core`.
- `npm run powerpoint:sync:app` copie l'application et les données vers `app/`

## Source de contenu

- La source éditable des exercices PowerPoint est `data/exercises.structured.json`.
- Après modification, lancer `npm run powerpoint:build:data` pour régénérer `data/exercises.js`.

## Actif / inactif

- Le pilotage de disponibilité se fait dans `data/availability-overrides.js`.
- Le mode d'emploi complet est dans [docs/GESTION_ACTIF_INACTIF.md](../../../docs/GESTION_ACTIF_INACTIF.md).
