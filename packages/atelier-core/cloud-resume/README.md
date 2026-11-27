# Reprise du dernier exercice depuis n'importe quel poste

Solution de transition en attendant le serveur réseau : un petit script Google
(Apps Script) mémorise le dernier exercice de chaque personne, repérée par le
**nom de son dossier** (sans tenir compte des majuscules, accents et espaces).

- À chaque sauvegarde de la progression, l'atelier envoie le dernier exercice
  (id, numéro, titre) au script.
- À l'ouverture d'un dossier sur un autre poste, l'atelier interroge le script :
  si l'exercice distant est plus récent, le bouton **« Reprendre mon atelier »**
  de l'accueil y mène directement.
- Aucune donnée personnelle hormis le nom du dossier. Pas de feuille Google :
  les données sont dans les propriétés du script.

Tant que `cloudResume.endpoint` est vide dans `deployment-config.json`,
la fonction est désactivée et l'atelier se comporte comme avant.

## Installation (une seule fois, avec le compte Google de la structure)

1. Aller sur <https://script.google.com> → **Nouveau projet**.
   Le renommer, par exemple « Ateliers - reprise ».
2. Remplacer le contenu de `Code.gs` par celui de [Code.gs](Code.gs). Enregistrer.
3. **Déployer** → **Nouveau déploiement** → type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
4. Autoriser l'accès demandé par Google, puis copier l'**URL de l'application Web**
   (elle se termine par `/exec`).
5. Coller cette URL dans `cloudResume.endpoint` du fichier `deployment-config.json`
   de chaque atelier (`apps/word`, `apps/excel`, `apps/powerpoint`), puis lancer
   `npm run apps:sync` et publier.

Vérification rapide : ouvrir `<URL>?app=Word&dossier=test` dans le navigateur,
la réponse doit être `{"ok":true,"entry":null}`.

## Modifier le script plus tard

**Déployer** → **Gérer les déploiements** → crayon → Version : **Nouvelle version**.
L'URL reste la même (ne pas créer un nouveau déploiement, sinon l'URL change).

## Nettoyage

La fonction `purgerAnciennesEntrees` supprime les entrées de plus d'un an.
On peut l'exécuter à la main ou ajouter un déclencheur mensuel
(**Déclencheurs** → **Ajouter un déclencheur** → déclencheur temporel).

## Limites

- L'URL est publique : quelqu'un qui la connaît pourrait lire ou écrire un
  « dernier exercice ». Aucune donnée sensible n'y figure.
- Il faut nommer son dossier de la même façon sur chaque poste.
- Seul le dernier exercice est partagé, pas la liste des exercices terminés.
