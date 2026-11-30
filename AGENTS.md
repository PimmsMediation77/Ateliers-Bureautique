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

- Lire le sens de l'énoncé source (page clic-formation ou équivalent) avant d'ajouter un fichier à télécharger.
- Un exercice n'a **pas toujours** besoin de `workFileUrl` / `downloadUrl`.
- **Sans fichier** quand l'énoncé demande de créer depuis zéro (document vierge, dossiers, formes, saisie, personnalisation UI, etc.).
  Exemple : https://www.clic-formation.net/gerer-les-documents-dans-word/exercice-1.html
  (créer `Europe` / `france`, puis enregistrer un document en `.docx`, `.doc` et `.pdf`).
- **Avec fichier** seulement si l'énoncé fournit explicitement un document, une image, un zip ou des données de départ.
- Ne pas inventer de consignes du type "ouvrez le fichier téléchargé" / "Documents ou Téléchargements" si aucun asset n'est requis.
- Si seuls des images / zip d'images sont fournis (pas de `.docx` / `.xlsx` / `.pptx`), la 1re étape doit faire créer un document vierge :
  `Nouveau document : ouvrez Word et créez un document vierge.` (Excel : `Nouveau classeur : ...`, PowerPoint : présentation vierge).
  Le message "Activer la modification (bandeau jaune)" n'est affiché que si un fichier Office est proposé (`packages/atelier-core/browser/view.js`).
- Distinguer téléchargement **obligatoire** (asset lié) et mention **optionnelle** ("vous pouvez télécharger le texte") : dans ce second cas, laisser l'asset vide et orienter vers la saisie ou le modèle image.
