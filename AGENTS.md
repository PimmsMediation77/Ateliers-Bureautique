## Commandes shell

- Utiliser `bash` par défaut pour les commandes shell.
- Ne pas utiliser PowerShell sauf s'il n'existe pas d'alternative raisonnable.
- Si PowerShell est nécessaire, expliquer brièvement pourquoi.

## Environnement local

- Les commandes shell doivent fonctionner avec Git Bash disponible dans le `PATH`.

## Git

- Quand l'utilisateur demande `do commit`, faire un commit ciblé sur les fichiers de la correction en cours.
- Utiliser `npm run do:commit -- "type(scope): description" [fichier...]` quand c'est pertinent.
- Ne pas inclure des changements non liés à la correction demandée.

## Interprétation des énoncés / consignes

- Lire l'énoncé de l'exercice **dans l'app** avant d'ajouter un fichier à télécharger (voir « Révision des exercices »).
- Un exercice n'a **pas toujours** besoin de `workFileUrl` / `downloadUrl`.
- **Sans fichier** quand l'énoncé demande de créer depuis zéro (document vierge, dossiers, formes, saisie, personnalisation UI, etc.).
  Exemple : le premier exercice Word sur la gestion des documents
  (créer `Europe` / `france`, puis enregistrer un document en `.docx`, `.doc` et `.pdf`).
- **Avec fichier** seulement si l'énoncé fournit explicitement un document, une image, un zip ou des données de départ.
- Ne pas inventer de consignes du type "ouvrez le fichier téléchargé" / "Documents ou Téléchargements" si aucun asset n'est requis.
- Si seuls des images / zip d'images sont fournis (pas de `.docx` / `.xlsx` / `.pptx`), la 1re étape doit faire créer un document vierge :
  `Nouveau document : ouvrez Word et créez un document vierge.` (Excel : `Nouveau classeur : ...`, PowerPoint : présentation vierge).
  Le message "Activer la modification (bandeau jaune)" n'est affiché que si un fichier Office est proposé (`packages/atelier-core/browser/view.js`).
- Distinguer téléchargement **obligatoire** (asset lié) et mention **optionnelle** ("vous pouvez télécharger le texte") : dans ce second cas, laisser l'asset vide et orienter vers la saisie ou le modèle image.

## Révision des exercices

**La référence est l'app, pas clic-formation.** Les exercices ont été modifiés depuis leur import.

- Partir des données `apps/<app>/data/exercises.structured.json` et des fichiers et images de `apps/<app>/data/assets/`.
- Ne pas consulter clic-formation ni en télécharger des fichiers pour modifier un exercice, sauf demande explicite.
- Les champs `pageUrl`, `originalConsignes` et `originalInstructions` gardent la trace de l'origine : ils ne priment jamais sur le contenu actuel. Attention, `scrape.enonceImages` et `scrape.resultImages` sont les images affichées : les tenir à jour.
- Si l'app ne permet pas de trancher, demander à l'utilisateur.

Étapes d'une révision :

1. **Lire l'exercice** : description, contexte, étapes, images d'énoncé et de résultat.
2. **Ouvrir les fichiers fournis** (Office, ZIP) : vérifier que les étapes correspondent à leur contenu et que le fichier de départ n'est pas déjà la solution. Sinon, proposer une version de départ préparée à partir du fichier de l'app, et attendre l'accord de l'utilisateur.
3. **Réécrire les étapes** : une action par étape, avec le chemin exact dans le logiciel (`« Insertion » > « Formes »`), les textes et valeurs à saisir, et un titre court suivi de « : » qui tient sur une ligne.
4. **PowerPoint** : si la présentation est vierge, ou si un masque est à créer, ajouter l'étape « Zones de texte existantes » (bord de la zone, flèche à quatre pointes, « Suppr »). Garder les zones utiles à la suite et les textes fournis.
5. **Difficulté** : si une étape dépasse le niveau de l'exercice, proposer de la retirer ou d'en faire un exercice dédié, plutôt que d'écrire « sinon, passez ».
6. **Cohérence** : reporter les étapes dans `consignes` (copie de `instructions`). Si un exercice est ajouté, lui donner un nouvel `id`, sans modifier les `id` ni les `num` existants (progression et noms de fichiers des apprenants), puis mettre à jour `globalIndex`, `exerciseCount` et `totals`.
7. **Vérifier** : `npm run <app>:sync:app`, `npm run <app>:test`, puis contrôler l'affichage. Signaler ce qui n'a pas été essayé dans le logiciel Office.
8. **Élargir** : chercher le même défaut dans les exercices similaires, y compris dans les autres ateliers.
