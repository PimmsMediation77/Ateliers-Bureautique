# Feature : niveaux de difficulté et tableau de contrôle

## Objectif

Classer chaque exercice des trois ateliers sur une échelle de difficulté commune, en croisant trois sources :

1. le **niveau enregistré** dans le catalogue, repris de clic-formation au scraping ; c'est la décision ;
2. un **score calculé** à partir des notions mobilisées par l'énoncé ;
3. les **avis des apprenants** donnés en fin d'exercice (« Trop facile / Adaptée / Difficile », clarté, autonomie).

Le tableau de contrôle, dans l'admin local, met ces trois sources côte à côte, signale les écarts et permet de corriger le niveau.

Le niveau est aussi affiché aux apprenants, sous forme de pastille : voir [Pastilles côté apprenant](#pastilles-côté-apprenant).

## Décisions

| Sujet | Décision |
|-------|----------|
| Échelle | 4 niveaux, référentiel commun de [l'admin catalogue](./FEATURE_ADMIN_CATALOGUE.md#référentiel-des-niveaux) : `🟢 Débutant ⭐` → `🔴 Expert ⭐⭐⭐⭐` |
| Source de vérité | Le champ `level` de `exercises.structured.json` ; `levelLabel` en est dérivé à l'écriture |
| Rôle du score et des avis | Aide à la revue : ils proposent, l'humain décide. Aucun niveau ne change automatiquement |
| Ampleur d'une proposition | Un cran au plus par rapport au niveau enregistré |
| Avis apprenants | Pris en compte à partir de 5 avis par exercice |
| Énoncé jugé peu clair | Signalé (alerte « Énoncé jugé peu clair »), jamais reclassé plus difficile |
| Collecte des avis | Postes séparés et clés USB : envoi anonyme en ligne à la fin de chaque exercice (option B) ; collecte par clé (option A) pour les avis plus anciens ou hors ligne |

## Pourquoi pas la longueur ?

Analyse du 04/12/2026 sur les 454 exercices : la corrélation entre le niveau clic-formation et le nombre d'étapes ou de mots est nulle (Word 0,08 / 0,09 ; Excel 0,01 / −0,06). Les exercices débutants sont les plus guidés, donc les plus longs : en Excel, un exercice de niveau 1 compte en moyenne 122 mots et 7,7 étapes, contre 59 mots et 4,2 étapes au niveau 2.

Le meilleur indicateur est la **nature des notions** (corrélation 0,23 en Word, 0,29 en Excel), d'où un score fondé sur des règles de notions propres à chaque atelier.

Autre constat : le niveau clic-formation est souvent **relatif au thème**. Le premier exercice de « Publipostage » est noté 2 alors que la notion est experte dans l'absolu. Le score calculé fait apparaître ces cas ; c'est au formateur de trancher.

## Score calculé

Module : [`catalog/difficulty.mjs`](../catalog/difficulty.mjs).

- Texte analysé : nom du module, titre, description, préambule, consignes, critères, en minuscules et sans accents (les textes Excel sont souvent non accentués).
- Chaque atelier a sa liste de notions, chacune associée au niveau minimal qu'elle suggère, de 1 à 4. Exemples :
  - Word : puces, tableau, en-tête (2) ; styles, sections, modèles (3) ; publipostage, table des matières, formulaires (4).
  - Excel : formules simples (1) ; graphiques, tri, mise en forme conditionnelle (2) ; `SI`, `$A$1`, `RECHERCHEV`, tableaux croisés dynamiques (3) ; `SI` imbriqués, `INDEX`/`EQUIV`, macros (4).
  - PowerPoint : images, tableaux, transitions (2) ; animations, masque, navigation (3) ; déclencheurs, quiz (4).
- Score = niveau de la notion la plus exigeante, plus un cran si l'exercice combine au moins 4 notions de niveau 2 ou plus.

Accord avec le niveau clic-formation au 04/12/2026 : à un niveau près pour 88 % des exercices Word et 86 % des exercices Excel. Un écart de 2 niveaux ou plus (alerte « Écart avec le score calculé ») concerne 26 exercices Word, 34 Excel et 3 PowerPoint : c'est la liste à revoir.

Les motifs ont été resserrés pour éviter les faux positifs connus : « mise en forme » n'est pas une forme, « reproduisez le modèle » n'est pas un modèle de document, les colonnes d'un tableau ne sont pas une mise en colonnes, « équivalent » n'est pas la fonction `EQUIV`.

## Avis des apprenants

### Ce qui est collecté

À la fin d'un exercice, la fenêtre « Avant de terminer » enregistre dans la progression de l'apprenant (`ProgressionAtelier/progression-<atelier>.json`, champ `feedback`) : difficulté, clarté, autonomie et un commentaire libre.

### Envoi en ligne (option B)

À la validation de l'avis, l'atelier envoie au script Google de la reprise multi-postes l'atelier, l'id d'exercice et les 3 réponses, sans nom de dossier, commentaire ni date. Le script tient un compteur par exercice ; l'admin les lit par `?stats=<atelier>` et les additionne au recueil local. Détails, stockage et limites : [cloud-resume/README.md](../cloud-resume/README.md#avis-de-fin-dexercice-anonymes).

- Si l'apprenant change d'avis, l'ancien est retiré des compteurs avant d'ajouter le nouveau.
- L'avis envoyé est marqué `remote: true` dans la progression : la collecte par clé l'ignore.
- Hors ligne ou sans script configuré : rien n'est envoyé, l'avis reste local et sera recueilli par clé.
- Si le script ne répond pas (ou n'a pas été redéployé), l'admin l'indique dans la synthèse et affiche les avis locaux seuls.

### Collecte par clé USB (option A)

```bash
npm run feedback:collect -- "E:\\"              # une clé USB
npm run feedback:collect -- "D:\\Apprenants" "F:\\"
npm run feedback:collect -- --dry-run "E:\\"    # simulation, rien n'est écrit
```

- Recherche récursive des fichiers `progression-word.json`, `progression-excel.json`, `progression-powerpoint.json` et `progression-atelier.json`.
- Résultat cumulé dans `reports/avis-apprenants.json` : on relance le script pour chaque clé, et un avis déjà recueilli n'est pas compté deux fois (empreinte SHA-256 tronquée).
- **Confidentialité** : seuls l'atelier, l'id d'exercice et les trois réponses sont conservés. Ni nom, ni dossier, ni date, ni commentaire libre (qui peut contenir des données personnelles).
- Limite connue : si un apprenant modifie son avis entre deux collectes, l'ancien et le nouveau sont comptés.

### Indice ressenti

Pour chaque exercice ayant au moins 5 avis :

```text
indice = (2 × (% difficile − % trop facile) + (% aidé − % seul)) / 3      compris entre −1 et +1
```

- indice ≥ 0,4 : proposition d'un niveau au-dessus, sauf si l'énoncé est jugé peu clair par au moins 40 % des apprenants ;
- indice ≤ −0,4 : proposition d'un niveau en dessous.

« Trop facile / Difficile » dépend du niveau de l'apprenant : l'avis sert à ajuster d'un cran, jamais à fixer un niveau absolu.

## Tableau de contrôle (admin)

```bash
npm run admin        # puis http://127.0.0.1:8790/
```

C'est le premier écran de l'admin prévu par [FEATURE_ADMIN_CATALOGUE.md](./FEATURE_ADMIN_CATALOGUE.md) (outil Node local, sans dépendance).

| Zone | Contenu |
|------|---------|
| Onglets | Word / Excel / PowerPoint |
| Synthèse | Nombre d'exercices par niveau (avec les modifications en cours), sans niveau, avec alerte, avis recueillis et date de la dernière collecte |
| Répartition par module | Barre des niveaux de chaque module ; un clic filtre le tableau |
| Filtres | Recherche, module, niveau enregistré, alertes seulement, modifiés seulement, masquer les inactifs |
| Tableau | Niveau enregistré (modifiable), score calculé et notions détectées, avis (répartition, % aidés, % pas clair), niveau proposé avec bouton « Appliquer », alertes et explications |
| Barre d'enregistrement | Nombre de modifications en attente, « Annuler » / « Enregistrer » |

À l'enregistrement, l'admin :

1. applique les niveaux et réécrit `levelLabel` depuis le référentiel (cela normalise au passage les libellés hétérogènes) ;
2. écrit `apps/<atelier>/data/exercises.structured.json` au même format (indentation 2 espaces, LF, saut de ligne final) ;
3. régénère `apps/<atelier>/data/exercises.js`.

Rien n'est écrit si une seule modification est invalide. Pour publier : `npm run do sync`, puis un commit ciblé.

Sécurité : le serveur écoute uniquement sur `127.0.0.1`, vérifie l'en-tête `Host` et exige l'en-tête `X-Atelier-Admin` pour écrire (une page web tierce ne peut pas l'envoyer).

## Fichiers

| Fichier | Rôle |
|---------|------|
| `packages/atelier-core/catalog/levels.mjs` | Référentiel des 4 niveaux, application des changements |
| `packages/atelier-core/catalog/difficulty.mjs` | Règles de notions, score, synthèse des avis, proposition |
| `packages/atelier-core/catalog/feedback-store.mjs` | Recueil anonyme des avis, dédoublonnage |
| `packages/atelier-core/catalog/fs-store.mjs` | Lecture / écriture du catalogue et des overrides |
| `packages/atelier-admin/server.mjs` | Serveur local de l'admin |
| `packages/atelier-admin/lib/levels-service.mjs` | Données du tableau, enregistrement |
| `packages/atelier-admin/ui/` | Interface (HTML, CSS, JS sans dépendance) |
| `scripts/collect-feedback.mjs` | Collecte des avis sur un ou plusieurs dossiers |
| `reports/avis-apprenants.json` | Recueil cumulé (créé à la première collecte) |

Tests : `npm run core:test` (`catalog-difficulty`, `cloud-resume-code-gs`, `cloud-resume-feedback`, `view-helpers`), le contrat du modèle dans les tests de chaque atelier, et `npm run admin:test`.

## Pastilles côté apprenant

Pastille « ●●○○ Intermédiaire » : 4 points dont n remplis, puis le mot. La couleur n'est qu'un appui. Lecteur d'écran : « Niveau 2 sur 4 : Intermédiaire ». Aucune pastille pour un exercice sans niveau.

- Liste des exercices d'un thème : à côté de « Exercice N » ; le niveau est aussi ajouté au libellé accessible de la ligne.
- Page de l'exercice : sous le titre (`#exercise-level-badge` dans les `index.html`).
- Pas de filtre par niveau : les exercices sont déjà rangés par progression ; à reconsidérer si le besoin apparaît.

Code : `renderLevelBadge` dans `browser/view-helpers.js`, styles dans `browser/styles/exercise.css`.

## Suite prévue

1. **Revue des alertes** dans le tableau (filtre « Alertes seulement ») : 29 en Word, 34 en Excel, 3 en PowerPoint au 08/12/2026. Les 3 exercices Word sans niveau ont été traités.
2. Revoir les seuils (5 avis, indice ±0,4, 40 % « Pas clair ») quand assez d'avis auront été reçus.
