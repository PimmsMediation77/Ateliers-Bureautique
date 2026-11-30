# Feature: QCM de fin d'exercice et rapport d'usabilité

## Objectif

Ajouter un mini-QCM à la fin de l'exercice, au moment de la sauvegarde logique, pour:

- capter un ressenti utilisateur rapide,
- mesurer la progression d'autonomie de l'apprenant,
- produire un premier rapport d'usabilité exploitable par un formateur.

## Périmètre V1

- QCM obligatoire quand un exercice est marqué comme terminé depuis l'écran exercice.
- Stockage du feedback dans le fichier de progression utilisateur déjà existant.
- Rapport d'usabilité visible dans la page `Progression`.
- Export automatique de `rapport-usabilite.json` dans `ProgressionAtelier`.
- Aucune centralisation multi-utilisateurs côté serveur en V1.

## Parcours utilisateur

### Validation d'un exercice

Quand l'utilisateur clique sur `Marquer comme fait` ou `Suivant` depuis un exercice non terminé:

1. la modale de rappel de sauvegarde s'affiche,
2. si l'utilisateur continue, le QCM de fin d'exercice s'affiche,
3. l'utilisateur répond au QCM,
4. l'exercice est marqué terminé,
5. la progression enrichie est enregistrée.

### QCM

Questions V1:

- `Difficulte`
  - `Trop facile`
  - `Adaptee`
  - `Difficile`
- `Clarte des consignes`
  - `Pas claire`
  - `Moyenne`
  - `Tres claire`
- `Autonomie ressentie`
  - `J'ai eu besoin d'aide`
  - `Un peu d'aide`
  - `En autonomie`
- `Commentaire`
  - champ libre optionnel, court

## Données

Le fichier de progression utilisateur passe en `version: 3`.

Nouvelle clé: `feedback`

```json
{
  "version": 3,
  "updatedAt": "2026-07-06T15:00:00.000Z",
  "completedIds": ["ex-001"],
  "lastExerciseId": "ex-001",
  "history": [],
  "feedback": [
    {
      "exerciseId": "ex-001",
      "submittedAt": "2026-07-06T15:00:00.000Z",
      "difficulty": "adapted",
      "clarity": "clear",
      "autonomy": "independent",
      "comment": "Besoin d'aide pour trouver la commande"
    }
  ]
}
```

Règles V1:

- un seul feedback actif par exercice et par utilisateur,
- une nouvelle validation du même exercice remplace l'entrée précédente,
- les valeurs invalides sont ignorées à l'import,
- les feedbacks d'exercices supprimés du catalogue sont filtrés.

## Rapport d'usabilité V1

Le rapport visible dans `Progression` expose:

- nombre total de feedbacks,
- moyenne de difficulté,
- moyenne de clarté,
- moyenne d'autonomie,
- exercices à surveiller:
  - difficulté forte,
  - clarté faible,
  - autonomie faible,
- dernier feedback saisi.

Le même rapport est exporté en JSON dans:

- `Dossier utilisateur/ProgressionAtelier/rapport-usabilite.json`

Une version lisible humainement est aussi exportée dans:

- `Dossier utilisateur/ProgressionAtelier/rapport-usabilite.md`

## Heuristiques de calcul

Scores internes V1:

- difficulté
  - `easy` = 1
  - `adapted` = 2
  - `hard` = 3
- clarté
  - `unclear` = 1
  - `medium` = 2
  - `clear` = 3
- autonomie
  - `assisted` = 1
  - `partial` = 2
  - `independent` = 3

Interprétation:

- difficulté haute + clarté basse = friction probable de l'exercice,
- autonomie haute dans le temps = progression de l'utilisateur,
- clarté haute + difficulté adaptée = exercice pédagogiquement stable.

## Choix techniques

- implémentation dans `packages/atelier-core` pour mutualiser Word, Excel et PowerPoint,
- conservation du flux de sauvegarde existant,
- enrichissement du modèle plutôt que création d'un second fichier,
- rapport calculé côté client à partir du JSON de progression.

## Hors scope V1

- agrégat multi-utilisateurs automatique,
- rôle ou page formateur séparée,
- export consolidé dossier par dossier,
- questionnaire différencié par type d'atelier.

## Suite probable

### V1.1

- filtre par thème dans le rapport.
- rapport reformulé pour l'apprenant (« Mon ressenti ») dans la page `#progres` (voir [FEATURE_ACCUEIL_PROGRES.md](./FEATURE_ACCUEIL_PROGRES.md)).

### V2

- vue `Formateur` via serveur (voir [FEATURE_ESPACE_FORMATEUR.md](./FEATURE_ESPACE_FORMATEUR.md)),
- synthèse croisée par utilisateur, exercice et thème sur API,
- plus de scan de dossiers utilisateurs locaux comme stratégie cible.
