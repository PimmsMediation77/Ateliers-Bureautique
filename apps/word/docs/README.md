# Documentation installation et exploitation

## Structure

- `word-atelier/`
  - `index.html`
  - `js/`
  - `data/`
  - `styles.css`
  - `scripts/`
  - `tests/`
  - `docs/`
- `Documents/[UTILISATEUR]/`
  - `ProgressionAtelier/progression-word.json`
  - `ProgressionAtelier/profil-utilisateur.json`

## Installation

1. Copier le dossier `word-atelier/` complet sur le poste.
2. Ouvrir `index.html` dans un navigateur récent (Edge/Chrome).
3. Au premier lancement:
   - choisir le dossier utilisateur,
   - saisir le prénom,
   - valider.

## Gestion utilisateur

- `Changer d'utilisateur`: recharge un autre dossier utilisateur.
- `Réinitialiser progression`: remet à zéro uniquement l'avancement.
- `Réinitialiser profil local`: oublie le prénom et le dossier mémorisé sur ce poste.

## Commandes de maintenance

- `npm run build:data` -> régénère `data/exercises.js` à partir de `data/exercises.structured.json`.
- `npm run generate` -> génère `data/exercises.js`, `js/core/` et `css/core/` (non versionnés) ; à lancer après un clone ou une modification de `packages/atelier-core`.
- `npm test` -> exécute les tests unitaires.
- `npm run release` / `npm run release:first` -> versioning `standard-version` (dépôt git requis).
- `npm run release:all` -> flux publication complet en Bash (tests + commit auto si worktree dirty + release + push tags).
- `npm run "do rel"` -> alias de `npm run release:all`.
  - `release:all` réduit le blocage "worktree non propre" en committant les changements avant `standard-version`.
  - met à jour aussi le numéro de version dans le header (`index.html`).
  - alimente la page `/releases` (`releases/release*.{json,js}`, recopié dans `app/releases/` par `sync:app`).
  - bloque la release si des commits non explicites sont détectés.
  - bloque aussi la release si le worktree git contient des changements en cours.

## Commits explicites (release)

- Format imposé: `type(scope): description` (ou `type: description`).
- Exemples valides: `feat(auth): ...`, `fix(ui): ...`, `docs: ...`, `refactor(data): ...`.
- Marquage rupture: `feat(api)!: ...` ou footer `BREAKING CHANGE: ...`.

## Source de contenu

- La source éditable des exercices Word est `data/exercises.structured.json`.
- Après modification, lancer `npm run build:data` pour régénérer `data/exercises.js`.
- Le pipeline Word ne génère plus de fichiers de scraping, révision ou audit.

## Actif / inactif

- Le pilotage de disponibilité se fait dans `data/availability-overrides.js`.
- Le mode d'emploi complet est dans [docs/GESTION_ACTIF_INACTIF.md](../../../docs/GESTION_ACTIF_INACTIF.md).
