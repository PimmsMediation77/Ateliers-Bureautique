# Niveau de l'apprenant

Règle validée le 9 décembre 2026. Maquette : https://claude.ai/artifact/L6zuddSUFN3zJnsgvfHDhw

## Objectif

Le palier (Démarrage → Maîtrise) ne mesure que la part de l'atelier terminée : 10 exercices débutants et 10 exercices avancés donnent le même palier. Le niveau de l'apprenant tient compte de la difficulté des exercices réussis, avec les 4 niveaux du référentiel (`catalog/levels.mjs`, voir [FEATURE_NIVEAUX_DIFFICULTE.md](FEATURE_NIVEAUX_DIFFICULTE.md)).

Le palier reste affiché, à côté du niveau.

## Règle

| Niveau | Exercices terminés requis | Dont « En autonomie » |
|---|---|---|
| Débutant | 10 | 10 % (1) |
| Intermédiaire | 10 | 30 % (3) |
| Avancé | 8 | 50 % (4) |
| Expert | 3 | 50 % (2) |

- « En autonomie » = la réponse « 💪 En autonomie » de la fenêtre « Avant de terminer » (`autonomy: "independent"`). Un exercice terminé sans avis ne compte pas en autonomie.
- La part en autonomie se calcule sur le seuil, arrondie au-dessus, et non sur le nombre d'exercices terminés : sinon, un exercice de plus fait avec de l'aide ferait perdre un niveau validé.
- Les niveaux se valident dans l'ordre : un niveau rempli avant le précédent reste « À venir ».
- Mêmes seuils pour Word, Excel et PowerPoint. Le seuil est plafonné au nombre d'exercices du niveau dans l'atelier, et un niveau sans exercice n'est pas affiché. PowerPoint (2 Débutant, 4 Intermédiaire) se valide donc avec 2 puis 4 exercices.

Seuils et parts : `getLearnerLevelRules()` dans `browser/model.js`.

## Affichage

- **Mes progrès** (`#progress`) : carte « Mon niveau » sous la carte du palier. Niveau validé, ce qu'il reste pour le suivant, une ligne par niveau (barre, terminés, en autonomie, état Validé / En cours / À venir) et l'explication de la règle, générée à partir des seuils.
- **Accueil** : ligne « Mon niveau : ●○○○ Débutant » puis « Intermédiaire : 6 / 10 pour valider le niveau ».
- **Notification de fin d'exercice** : progression du niveau en cours ; quand un niveau vient d'être validé, « Bravo, niveau X validé ! » sur fond doré.

## Code

| Fichier | Rôle |
|---|---|
| `browser/model.js` | `getLearnerLevelRules()`, `getLearnerLevel()` → `{ rows, validated, current }` |
| `browser/view-helpers.js` | `getLearnerLevelMissing()`, `formatLearnerLevelProgress()` |
| `browser/view-progress.js` | carte « Mon niveau » et notification |
| `browser/view.js` | ligne de l'accueil |
| `browser/controller.js` | compare le niveau avant / après l'exercice (`levelUp`) |
| `scripts/sync-app-html.mjs` | HTML partagé (`home-learner-level`, `learner-level-*`) |
| `browser/styles/progress.css` | styles `.learner-level-*`, `.completion-toast.is-level-up` |
