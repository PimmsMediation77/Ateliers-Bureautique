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

Vérification des avis (après la version du 08/12/2026) : ouvrir `<URL>?stats=word`,
la réponse doit être `{"ok":true,"app":"word","exercises":{...}}`. Avec l'ancienne
version du script, la réponse est `{"ok":false,"error":"parametres-manquants"}`.

## Avis de fin d'exercice (anonymes)

Le même script recueille les avis « Trop facile / Adaptée / Difficile », clarté et
autonomie, pour le [tableau de contrôle des niveaux](../docs/FEATURE_NIVEAUX_DIFFICULTE.md).

- À la validation de l'avis, l'atelier envoie `{ type: "feedback", app, exerciseId,
  difficulty, clarity, autonomy, previous }`. **Ni nom de dossier, ni commentaire,
  ni date.**
- Le script ne garde qu'un compteur par exercice (`fb:<atelier>:<id>`). Si
  l'apprenant change d'avis, l'ancien (`previous`) est retiré avant d'ajouter le
  nouveau.
- L'avis est marqué `remote: true` dans la progression de l'apprenant :
  `npm run feedback:collect` (collecte par clé USB) l'ignore pour ne pas le compter
  deux fois.
- Lecture : `GET <URL>?stats=word`, utilisé par l'admin (`npm run admin`).
- Taille : environ 150 octets par exercice ayant reçu un avis, soit moins de 70 Ko
  pour les 454 exercices. La purge annuelle ne touche pas ces compteurs.
- Limite : l'URL étant publique, quelqu'un de mal intentionné pourrait fausser les
  compteurs. Le pire cas est une proposition de niveau erronée dans l'admin, que
  le formateur valide de toute façon.

## Tableau de bord `/admin` (anonyme)

Page `…/Ateliers-Bureautique/admin/`, protégée par mot de passe. Détail :
[FEATURE_TABLEAU_DE_BORD.md](../docs/FEATURE_TABLEAU_DE_BORD.md).

- À chaque sauvegarde, l'atelier ajoute au message de reprise un **bilan** (exercices faits,
  niveau validé et en cours, avis d'autonomie, jours de pratique, progression par thème) et la
  liste des **exercices terminés depuis le dernier envoi** (avec leur niveau et l'avis, sans
  commentaire).
- Le script range ces données dans une **feuille Google** sous un **code** (par exemple
  `7F3A-9C21`) : une empreinte du nom de dossier calculée avec un sel secret (propriété
  `PSEUDO_SALT`, créée automatiquement). La feuille et la page `/admin` ne contiennent
  jamais de nom.
- À l'ouverture d'un dossier, l'atelier envoie aussi son bilan et l'historique de ses exercices
  terminés (rattrapage, sans doublon) ; cet envoi ne modifie pas la reprise.
- La reprise sur un autre poste continue d'utiliser le nom du dossier, comme avant.
- Chaque envoi indique aussi le **poste de travail** (colonne « Dernier poste » de `/admin`).

### Numéroter les postes

Une page web ne peut pas lire le nom du PC. Chaque navigateur reçoit donc un code automatique
(`P-4F2A`), gardé dans son stockage local. Le compte Google de l'atelier ne le partage pas
entre les PC : chaque poste garde le sien.

Pour lui donner son numéro interne, ouvrir **une fois sur ce PC**, dans le navigateur des
ateliers :

```text
<adresse de la page d'accueil des ateliers>?poste=12      (par exemple …/Ateliers-Bureautique/?poste=12)
```

- La page d'accueil confirme « Poste enregistré : 12 » puis affiche « Poste : 12 » en bas.
  `?poste=` est retiré de l'adresse, pour qu'un favori synchronisé ne renomme pas les autres PC.
- **Renommer** : rouvrir l'adresse avec le nouveau numéro. `?poste=` vide revient au code
  automatique.
- Le nom est perdu si l'on efface les données de navigation du profil. La navigation privée et
  un autre navigateur (Edge au lieu de Chrome) donnent un autre code.
- `/admin` affiche le poste de la dernière activité connue. Un renommage s'y voit à la prochaine
  ouverture d'atelier ou au prochain exercice de l'usager sur ce poste.

### Mise en service (une fois)

1. Remplacer `Code.gs` par la nouvelle version, enregistrer.
2. Choisir la fonction `installerTableauDeBord` puis **Exécuter**. Google demande
   l'autorisation d'accéder à Google Sheets : l'accepter. Le journal d'exécution donne
   l'adresse de la feuille « Ateliers - tableau de bord (anonyme) », créée dans le Drive.
3. Régler le mot de passe (au-delà de 50 propriétés, la liste de l'éditeur est en lecture
   seule) : en haut de la fonction `reglerMotDePasseAdmin`, écrire le mot de passe dans
   `const NOUVEAU_MOT_DE_PASSE = "…";` (8 caractères minimum), enregistrer, choisir
   `reglerMotDePasseAdmin` puis **Exécuter**. Remettre ensuite `""` et enregistrer **avant**
   de déployer. Même méthode pour changer de mot de passe.
4. **Déployer** → **Gérer les déploiements** → crayon → Version : **Nouvelle version**.
   L'adresse reste la même.
5. Publier les ateliers (le nouvel envoi part de `cloud-resume.js`).

Vérification : ouvrir `/admin/`, saisir le mot de passe. « Mot de passe incorrect » ou le
tableau s'affiche : le script est à jour. « Le script Google n'est pas à jour » : l'étape 4
manque.

- Après **10 mots de passe faux**, la lecture est bloquée 15 minutes (pour tout le monde).
- Ne jamais modifier ni supprimer `PSEUDO_SALT` : tous les codes changeraient.
- Un poste où le dossier a moins d'exercices (nouveau poste) ne fait pas reculer le bilan :
  le script garde le plus grand nombre d'exercices faits.

## Nettoyage

La fonction `purgerAnciennesEntrees` supprime les entrées de plus d'un an, y compris les
lignes de la feuille du tableau de bord.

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

- Donnée transmise : le **nom du dossier** (souvent un prénom), l'atelier, le
  dernier exercice (numéro, titre, terminé ou non) et le bilan de progression du tableau
  de bord (voir plus haut). Aucun commentaire libre.
- Le nom du dossier n'est conservé que pour la reprise (propriétés du script). Le bilan est
  rangé dans la feuille sous un code : c'est une **pseudonymisation** (le script, qui a le
  sel, pourrait refaire le lien), pas un anonymat complet.
- Les avis de fin d'exercice sont envoyés **séparément et sans le nom du dossier** :
  ils ne sont rattachés à personne.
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
