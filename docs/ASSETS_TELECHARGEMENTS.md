# Assets de téléchargement

## Objectif

Éviter les doublons dans le dossier utilisateur en imposant une nomenclature stable pour tous les fichiers téléchargés depuis les ateliers.

## Convention de nommage

- Fichier principal d'exercice :
  - `word-ex-003.docx`
  - `excel-ex-005.xlsx`
  - `powerpoint-ex-002.pptx`
- Fichier annexe :
  - `word-ex-003-annexe-1.zip`
  - `word-ex-003-annexe-2.jpg`
  - `excel-ex-005-annexe-1.png`

Règles :

- Préfixe app obligatoire : `word`, `excel`, `powerpoint`
- Numéro d'exercice toujours sur 3 chiffres : `ex-001`
- Pas de sous-dossier par type (`workfiles`, `images`, etc.)
- Le dossier de module est numéroté : `<section>-<ordre sur 2 chiffres>-<slug>`, par exemple `bases-03-saisir-du-texte` (convention définie dans `scripts/lib/module-folder.mjs`)
- Le fichier principal ne porte pas le suffixe `annexe-*`
- Tous les fichiers supplémentaires d'un même exercice utilisent `annexe-1`, `annexe-2`, etc.

## Arborescence cible

Les assets vivent dans chaque atelier, sous `apps/<app>/data/assets/<app>/` :

```text
apps/word/data/assets/word/
  bases-03-saisir-du-texte/
    word-ex-003.docx
    word-ex-003-annexe-1.zip
apps/excel/data/assets/excel/
  avance-02-format-de-cellule/
    excel-ex-001.xlsx
    excel-ex-001-annexe-1.png
apps/powerpoint/data/assets/powerpoint/
  bases-01-diaporamas/
    powerpoint-ex-001.pptx
```

## Inventaire

Le fichier maître est :

- `reports/download-assets-inventory.json`

Une version tableur est générée pour travail manuel :

- `reports/download-assets-inventory.xlsx`
- `reports/sources-a-telecharger-par-exercice-v2.xlsx` pour le suivi manuel historique quand il est encore utile

Les téléchargements source sont centralisés dans un dossier mère dédié :

- `downloads-assets-source/`

Le script de récupération y recrée directement l'arborescence finale par app/module, sans le préfixe `assets/`.

Colonnes utiles :

- `app`
- `exerciseId`
- `moduleId`
- `moduleFolder`
- `slot`
- `sourceUrl`
- `suggestedFileName`
- `assetRelativePath`
- `driveModuleFolderId`
- `driveFileId`
- `driveViewUrl`
- `driveDownloadUrl`
- `assetUrl`

## Serving primary (GitHub Pages)

Les fichiers téléchargeables par les usagers sont servis depuis GitHub Pages via des chemins locaux :

- URL cible : `data/assets/{app}/{module}/{fichier}`
- Fichiers versionnés dans `apps/*/data/assets/` (puis synchronisés vers `apps/*/app/data/assets/`)

Commande de bascule / préparation :

```bash
npm run assets:github-primary
npm run assets:apply
npm run "do sync"
npm run assets:check-links
```

Google Drive reste un canal de préparation / sync optionnel, pas la source servie aux usagers.

## Workflow Drive public (préparation)

Si les fichiers sont rangés dans un Google Drive partagé en lecture, l'inventaire peut être enrichi automatiquement à partir du dossier racine Drive.

Exemple :

```bash
npm run assets:drive -- --root "https://drive.google.com/drive/folders/1jJmz7revwfH4mRXXlSTc4A85Y-i8HJQL"
```

Le script :

- retrouve les dossiers `word`, `excel`, `powerpoint`
- descend dans chaque dossier module attendu par l'inventaire
- cherche les fichiers par `suggestedFileName`
- renseigne `driveFileId`, `driveDownloadUrl` et `assetUrl`

Condition importante :

- le dossier Drive et ses sous-dossiers doivent être accessibles en lecture par lien

## Workflow recommandé

1. Générer ou régénérer l'inventaire.
2. Déposer / récupérer les fichiers source (`downloads-assets-source/` ou Drive).
3. Les nommer avec `suggestedFileName` et les ranger par module.
4. Lancer `npm run assets:github-primary` pour copier vers `apps/*/data/assets/` et poser les URLs `data/...`.
5. Appliquer l'inventaire (`assets:apply`) puis `npm run "do sync"`.
6. Vérifier les liens (`npm run assets:check-links`) avant publication.

## Commandes

Générer l'inventaire :

```bash
npm run assets:inventory
```

Récupérer les fichiers source :

```bash
npm run assets:fetch
```

Bascule GitHub Pages (primary) :

```bash
npm run assets:github-primary
```

Appliquer l'inventaire aux données :

```bash
npm run assets:apply
```

Vérifier les liens de téléchargement :

```bash
npm run assets:check-links
```

Enrichir automatiquement depuis Google Drive public (préparation) :

```bash
npm run assets:drive -- --root "https://drive.google.com/drive/folders/..."
```

Puis régénérer les bundles de données :

```bash
npm run "do sync"
```
