# Reprise du dernier exercice depuis n'importe quel poste

Solution de transition en attendant le serveur réseau : un petit script Google
(Apps Script) mémorise le dernier exercice de chaque personne, repérée par le
**nom de son dossier** (sans tenir compte des majuscules, accents et espaces).

- À chaque sauvegarde de la progression, l'atelier envoie le dernier exercice
  (id, numéro, titre) au script.
- À l'ouverture d'un dossier sur un autre poste, l'atelier interroge le script :
  si l'exercice distant est plus récent, le bouton **« Reprendre mon atelier »**
  de l'accueil y mène directement.
- Aucune donnée personnelle hormis le nom du dossier (voir « Données
  personnelles » ci-dessous). Pas de feuille Google : les données sont dans les
  propriétés du script.
- Code côté atelier : `packages/atelier-core/browser/cloud-resume.js`
  (appelé par `controller.js`).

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

À faire **une fois** après l'installation : dans l'éditeur Apps Script, choisir
la fonction `installerPurgeMensuelle` puis **Exécuter**. Elle programme la purge
le 1er de chaque mois (relancer ne crée pas de doublon ; vérifiable dans
**Déclencheurs**).

Le stockage du script est limité (~500 Ko au total, soit ~1 500 entrées).
S'il est plein, le script purge les entrées anciennes puis réessaie ; en dernier
recours il répond `stockage-plein` et l'atelier continue sans reprise distante.

## Sécurité

- L'URL est publique : elle figure dans `deployment-config.json`, publié sur
  GitHub Pages. Quiconque la connaît peut lire ou écrire le « dernier exercice »
  d'un nom de dossier. Le pire cas : quelqu'un se voit proposer un mauvais
  exercice à reprendre ; aucune progression locale n'est perdue.
- Pas de jeton : il serait lui aussi lisible dans la page publiée, donc
  n'apporterait rien. Une vraie protection demande une authentification,
  prévue avec le serveur réseau (`docs/ARCHITECTURE_VERSION_CONNECTEE.md`).
- Le script n'accepte que les ateliers `Word`, `Excel` et `PowerPoint`
  et tronque les textes reçus (160 caractères).

## Données personnelles (RGPD)

- Donnée transmise : le **nom du dossier** (souvent un prénom), l'atelier et le
  dernier exercice (numéro, titre, terminé ou non). Rien d'autre.
- Lieu de stockage : propriétés du script Google, sur le compte de la structure.
- Durée de conservation : 1 an après la dernière activité (purge mensuelle).
- Informer les usagers : par exemple à l'oral en atelier, ou par une mention
  dans le parcours (« Votre dernier exercice est mémorisé pour le reprendre sur
  un autre poste »). Pour supprimer une entrée à la demande : éditeur Apps Script
  → **Paramètres du projet** → **Propriétés du script** → supprimer la ligne
  `last:<atelier>:<dossier>`.

## Limites

- Il faut nommer son dossier de la même façon sur chaque poste.
- Deux personnes dont le dossier porte le même nom (ex. « Fatima ») partagent
  la même reprise : conseiller prénom + initiale du nom.
- Seul le dernier exercice est partagé, pas la liste des exercices terminés.
