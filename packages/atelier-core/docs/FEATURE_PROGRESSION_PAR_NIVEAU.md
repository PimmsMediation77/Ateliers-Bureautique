# Feature : progression par niveau dans un thème

Décisions du 18 décembre 2026. Statut : **à implémenter**.

## Objectif

Dans un thème, un exercice facile arrive parfois après un exercice plus difficile (20 % des exercices au 17/12/2026). L'apprenant qui suit la liste dans l'ordre tombe alors sur un exercice trop dur trop tôt.

Plutôt que de renuméroter les exercices (les `id` et `num` ne changent pas : progression et noms de fichiers des apprenants), l'atelier **guide** l'apprenant : dans un thème, il propose d'abord les exercices Débutant, puis Intermédiaire, puis Avancé, puis Expert.

Le verrou est **souple** : il signale, il n'interdit pas.

## Décisions

| Sujet | Décision |
|---|---|
| Portée du verrou | Par thème. Les thèmes restent libres entre eux |
| Type de verrou | Souple : cadenas et avertissement, mais l'exercice peut toujours être ouvert |
| Avertissement | Une seule fois par thème : après « Continuer quand même », tout le thème est ouvert |
| Exercice passé (« Passer, j'y reviendrai ») | Compte pour ouvrir le niveau suivant, reste marqué « À reprendre », ne compte ni dans le palier ni dans « Mon niveau » |
| Interrupteur formateur | Non retenu : le verrou souple le rend inutile. À reconsidérer avec l'espace formateur |
| Ordre affiché de la liste | Inchangé (ordre des numéros). Pas de champ d'ordre d'affichage |
| Réordonnancement des thèmes | Abandonné : le verrou le rend inutile |

## Règle

Un exercice est **verrouillé** quand, dans le même thème, il reste un exercice actif de niveau inférieur ni terminé ni passé.

Exceptions, dans cet ordre :

1. Un exercice terminé ou passé n'est jamais verrouillé.
2. Un exercice sans niveau (`level` absent ou 0) n'est jamais verrouillé et ne bloque rien.
3. Les exercices inactifs (`availability-overrides.js`) sont ignorés.
4. Un thème ouvert par l'apprenant (« Continuer quand même ») n'a plus d'exercice verrouillé.
5. **Apprenants qui ont déjà commencé :** un niveau est ouvert dès qu'un exercice de ce niveau, ou d'un niveau supérieur, est terminé dans le thème. Un apprenant qui a déjà fait un exercice Intermédiaire ne se retrouve donc pas bloqué sur les autres.

Un thème dont tous les exercices ont le même niveau n'a aucun verrou.

Au 18/12/2026, au départ, cela verrouille 97 exercices Word, 108 Excel et 4 PowerPoint. Il faut en général terminer 2 ou 3 exercices pour ouvrir le niveau Intermédiaire d'un thème, et environ 6 pour le niveau Avancé (au pire 9 : Poignée de recopie, Addition, Outils de données).

## Ordre de parcours

L'ordre de parcours d'un thème est calculé, jamais enregistré : niveau croissant, puis numéro. Les exercices sans niveau gardent leur place relative en fin de thème.

Il sert à « Suivant », « Précédent » et à la reprise. La liste du thème, elle, reste dans l'ordre des numéros, avec les cadenas.

Exemple, Word « Tableau avancé » (niveaux `2 3 2 2 2 2 2 1` après la révision du 18/12) :

- liste : Exercice 1 à 8, les exercices 1 à 7 sous cadenas ;
- parcours : 8 (Débutant), puis 1, 3, 4, 5, 6, 7 (Intermédiaire), puis 2 (Avancé).

## Parcours de l'apprenant

### Liste d'un thème

- Exercice ouvert : inchangé.
- Exercice verrouillé : cadenas 🔒 avant le titre et sous-titre « Après les exercices Débutant de ce thème (encore 2) ». La ligne reste cliquable, en ton atténué. Le bouton « à faire » est masqué.
- Exercice passé : bouton « À reprendre » (orange) à la place de « à faire ».
- Libellé accessible de la ligne : « Ouvrir l'exercice 4 Création de tableau, niveau Intermédiaire, verrouillé : terminez d'abord 2 exercices Débutant de ce thème ». Le cadenas n'est pas le seul indice : le texte le dit.

### Ouverture d'un exercice verrouillé

Fenêtre « Un exercice plus facile vous attend » :

> Cet exercice est de niveau **Intermédiaire**. Dans ce thème, il vous reste **2 exercices Débutant** : Exercice 2, Exercice 5.
>
> Ils préparent celui-ci. Nous vous conseillons de commencer par eux.

- Bouton principal : « Faire l'exercice 2 » (premier exercice ouvert du parcours).
- Bouton secondaire : « Continuer quand même » : ouvre l'exercice et ouvre tout le thème (`openedThemeIds`). La fenêtre ne s'affiche plus pour ce thème.
- Échap ou fermeture : retour à la liste, rien n'est enregistré.

### Bouton « Passer, j'y reviendrai »

- Page de l'exercice, barre du bas, entre « Précédent » et « Suivant ». Affiché seulement si l'exercice n'est ni terminé ni passé.
- Effet : l'exercice rejoint `skippedIds`, puis l'atelier ouvre l'exercice suivant du parcours.
- Un exercice passé puis terminé quitte `skippedIds`.
- « Mes progrès » : ligne « À reprendre : 3 exercices », avec la liste.

### « Suivant », « Précédent » et reprise

- « Suivant » : exercice suivant dans l'ordre de parcours du thème, en sautant les exercices verrouillés ; en fin de thème, premier exercice du thème suivant.
- « Précédent » : symétrique.
- Reprise (`getResumeExercise`) : priorité au premier exercice ni terminé ni passé ni verrouillé du parcours du thème en cours ; sinon le premier de l'atelier ; puis les exercices passés ; puis le dernier exercice connu.

## Données

Progression (`ProgressionAtelier/progression-<atelier>.json`), deux champs ajoutés, vides par défaut :

```json
{
  "skippedIds": ["ex-022"],
  "openedThemeIds": ["m16"]
}
```

- Pas de changement de `version` : un fichier sans ces champs est lu comme vide, un ancien atelier les ignore.
- `#sanitizeProgress` retire les `id` inconnus, comme pour `completedIds`.
- **À vérifier à l'implémentation :** que la reprise multi-postes (`cloud-resume.js`, Apps Script) transporte ces deux champs, ou les fusionne par union.

Catalogue : aucun changement. Le verrou se calcule à partir de `level`, `moduleId` et `num`.

## Code prévu

| Fichier | Rôle |
|---|---|
| `browser/model.js` | `getThemeRoute(themeId)`, `getExerciseLock(exerciseId)` → `{ locked, level, missing: [ids] }`, `markExerciseSkipped()`, `openTheme()`, `getNeighbors()` et `getResumeExercise()` sur l'ordre de parcours |
| `browser/view.js` | Ligne verrouillée et « À reprendre » dans la liste, bouton « Passer » |
| `browser/view-progress.js` | Ligne « À reprendre » dans « Mes progrès » |
| `browser/controller.js` | Fenêtre d'avertissement avant d'ouvrir un exercice verrouillé |
| `scripts/sync-app-html.mjs` | HTML partagé : fenêtre, bouton « Passer » |
| `browser/styles/exercise.css` | `.exercise-row.is-locked`, bouton « À reprendre » |
| `tests/shared/model.contract.mjs` | Règle, exceptions, ordre de parcours, migration des apprenants existants |

## Hors périmètre

- Verrou entre thèmes ou entre sections.
- Verrou fondé sur « Mon niveau » de l'apprenant : il exigerait des niveaux absolus, alors que certains sont relatifs au thème (macros Excel notées Débutant).
- Interrupteur formateur.

## Documents liés

- [Niveaux de difficulté](FEATURE_NIVEAUX_DIFFICULTE.md) : le champ `level`, l'admin et les pastilles.
- [Niveau de l'apprenant](FEATURE_NIVEAU_APPRENANT.md) : « Mon niveau », qui ignore les exercices passés.
