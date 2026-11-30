# Synchronisation du dépôt

Généré le : 2026-07-15

## État synchronisé

- Branche locale synchronisée sur `origin/main`
- Commit courant : `be4b8f9`
- Tag global courant : `bureautique-v1.21.0`

## Versions publiées

- Word : `word-v1.14.0`
- Excel : `excel-v1.7.0`
- PowerPoint : `powerpoint-v0.1.43`
- Monorepo : `bureautique-v1.21.0`

## Vérifications exécutées

- `npm run runtime:validate`
- `npm run assets:verify-links`

Résultat :

- `2047` contrôles de liens d'assets
- `0` échec
- `0` désynchronisation entre `data/` et `app/data/`

Rapports associés :

- `reports/exercise-asset-links-report.json`
- `reports/exercise-asset-links-report.md`

## Sauvegarde de l'ancien état local

Avant la synchronisation, l'état local précédent a été sauvegardé dans le stash :

- `stash@{0}` : `pre-sync-20260715-120133`

Commandes utiles :

- Voir le contenu : `git stash show -p stash@{0}`
- Restaurer sur une branche dédiée :
  - `git switch -c reprise-pre-sync`
  - `git stash apply stash@{0}`

## Notes

- La synchronisation locale a été faite par `git stash --include-untracked` puis `git merge --ff-only origin/main`.
- Cette méthode permet d'aligner le dépôt sur l'état publié sans perdre l'ancien contenu local.
