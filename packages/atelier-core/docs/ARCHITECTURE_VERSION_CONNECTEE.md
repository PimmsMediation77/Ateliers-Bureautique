# Architecture cible - version connectée

Cette note décrit une évolution de l'application vers un mode hybride :

- mode local sans inscription, disponible même sans serveur
- mode connecté, activé quand un serveur local est joignable
- bascule progressive sans casser l'architecture actuelle

L'objectif est de conserver la simplicité actuelle pour un usage autonome, tout en ajoutant une source de vérité partagée quand l'environnement réseau le permet.

## Objectifs

- centraliser la gestion des utilisateurs et des modules actifs
- partager la progression entre plusieurs postes
- conserver un mode local complet pour les usages sans compte
- détecter si le mode connecté est disponible avant de le proposer
- permettre une migration progressive depuis le stockage local actuel

## Constat actuel

Aujourd'hui, l'application fonctionne en `local-first` par poste :

- chaque machine choisit un dossier utilisateur
- les profils sont stockés dans `ProgressionAtelier/profil-utilisateur.json`
- la progression est stockée dans `ProgressionAtelier/progression-atelier.json`
- les rapports d'usabilité sont stockés localement

Avantages :

- aucun prérequis serveur
- fonctionnement simple et robuste en autonomie

Limites :

- pas de référentiel global des utilisateurs
- pas de gestion formateur centralisée
- risque de doublons ou d'incohérences entre postes
- difficile de suivre les modules actifs ou la progression à l'échelle d'un site

## Principe cible

La cible recommandée est une architecture `offline-capable, online-when-available`.

Le poste client doit pouvoir démarrer dans deux modes :

1. `Mode local`
   - aucun compte requis
   - stockage local uniquement
   - aucune synchronisation serveur

2. `Mode connecte`
   - serveur local détecté et joignable
   - utilisateur reconnu ou sélectionné
   - progression, droits et modules actifs fournis par le serveur
   - cache local pour résister aux coupures temporaires

Le choix du mode ne doit pas être imposé au chargement. L'application doit d'abord vérifier si le mode connecté est possible, puis seulement l'afficher comme option.

## Proposition d'architecture

### 1. Front navigateur

Le runtime navigateur actuel reste la base fonctionnelle :

- `model`
- `storage`
- `session`
- `controller`
- `profile`
- `progress`

Il évolue vers une couche d'abstraction de persistance avec deux fournisseurs :

- `localStorageProvider`
- `remoteSyncProvider`

Le controller ne doit pas connaître les détails réseau. Il interagit avec une façade de session et de données.

### 2. Serveur local

Le serveur local devient la source de vérité du mode connecté.

Responsabilités recommandées :

- référentiel utilisateurs
- affectation des modules actifs
- suivi des progressions
- publication de métadonnées de version
- administration formateur
- émission de jetons de session légers si nécessaire

Le serveur peut être hébergé sur le réseau local de la structure, sans exposition internet.

### 3. Stockage local côté client

Le stockage local reste utile, même en mode connecté :

- cache de session
- cache des progressions récentes
- conservation du dernier mode choisi
- mode dégradé si le serveur devient indisponible

Le local ne doit plus être la source de vérité en mode connecté, seulement un cache de travail.

## Détection du mode connecté

La détection doit être explicite, rapide et non bloquante.

Séquence recommandée au démarrage :

1. charger l'application en mode local
2. lancer un `healthcheck` vers le serveur local en arrière-plan
3. si le serveur répond dans un délai court, afficher l'option `Utiliser le mode connecte`
4. sinon conserver uniquement le mode local

Contraintes :

- ne pas bloquer l'interface en attendant le réseau
- ne pas afficher une promesse de connexion si le serveur n'est pas joignable
- mémoriser temporairement le résultat pour éviter des checks trop fréquents

Exemple de signaux stockés localement :

- `serverAvailable`
- `lastServerCheckAt`
- `lastConnectedWorkspace`
- `preferredMode`

## Cas réseau à couvrir explicitement

La version connectée doit distinguer la disponibilité du `serveur local` de la disponibilité `internet`.

Principe :

- le mode connecté dépend du serveur local
- internet n'est pas un prérequis fonctionnel du mode connecté
- sans serveur local joignable, l'application doit rester en mode local

### Cas 1 - connecté au réseau local avec internet

Situation :

- le poste voit le serveur local
- le poste a aussi accès à internet

Comportement attendu :

- proposer le mode connecté
- autoriser aussi le mode local
- utiliser le serveur local comme source de vérité si le mode connecté est choisi

Notes :

- l'accès internet peut servir à d'autres usages annexes
- il ne doit pas changer la logique métier principale

### Cas 2 - connecté au réseau local sans internet

Situation :

- le poste voit le serveur local
- le poste n'a pas accès à internet

Comportement attendu :

- proposer le mode connecté
- autoriser aussi le mode local
- fonctionner normalement en mode connecté tant que le serveur local est joignable

Notes :

- ce cas doit être considéré comme nominal
- l'architecture ne doit pas dépendre d'un service externe internet pour démarrer ou synchroniser

### Cas 3 - connecté à internet seulement

Situation :

- le poste a internet
- le poste ne voit pas le serveur local

Comportement attendu :

- ne pas proposer le mode connecté basé sur le serveur local
- démarrer en mode local uniquement
- afficher éventuellement un message du type `Serveur local indisponible`

Notes :

- internet seul ne suffit pas dans l'architecture cible actuelle
- si un jour un serveur distant ou cloud est introduit, ce cas pourra évoluer
- dans la cible de cette note, `internet sans serveur local` reste un cas `mode local`

### Règle de décision

La règle fonctionnelle recommandée est donc :

- `serveur local joignable` => mode connecté possible
- `serveur local non joignable` => mode connecté non proposé
- `internet joignable ou non` => information secondaire, sans impact sur l'éligibilité du mode connecté local

### Tableau de décision technique

| Réseau local | Serveur local joignable | Internet | Mode proposé à l'utilisateur | Provider actif par défaut | Synchronisation distante |
| --- | --- | --- | --- | --- | --- |
| oui | oui | oui | `Local` et `Connecte` | `localStorageProvider` au chargement, puis `remoteSyncProvider` si choisi | oui |
| oui | oui | non | `Local` et `Connecte` | `localStorageProvider` au chargement, puis `remoteSyncProvider` si choisi | oui |
| oui | non | oui | `Local` uniquement | `localStorageProvider` | non |
| oui | non | non | `Local` uniquement | `localStorageProvider` | non |
| non | non | oui | `Local` uniquement | `localStorageProvider` | non |
| non | non | non | `Local` uniquement | `localStorageProvider` | non |

Règles UX associées :

- l'application démarre toujours en capacité locale
- le mode connecté n'apparaît que si le `healthcheck` du serveur local réussit
- internet seul n'active jamais le mode connecté dans cette architecture
- si le serveur local devient indisponible pendant une session connectée, l'interface doit signaler un mode dégradé et mettre la synchronisation en attente

## Modes utilisateur

### Mode local invité

Usage cible :

- démarrage rapide
- utilisateur ponctuel
- atelier autonome

Caractéristiques :

- aucun enregistrement obligatoire
- dossier local choisi manuellement si nécessaire
- progression conservée seulement sur le poste ou le dossier choisi

### Mode connecté utilisateur

Usage cible :

- poste relié au serveur local
- besoin de retrouver un usager sur plusieurs machines
- besoin de pilotage formateur

Caractéristiques :

- liste d'utilisateurs centralisée
- modules actifs décidés par le serveur
- progression synchronisée
- rapports consolidables

### Mode connecté formateur

Usage cible :

- administration locale du dispositif

Caractéristiques :

- gestion des utilisateurs
- activation ou désactivation des modules
- consultation des progressions
- export ou lecture des rapports

## Domaine de données cible

Le modèle métier serveur peut être structuré autour des entités suivantes :

- `User`
  - `id`
  - `firstName`
  - `lastName` ou `displayName`
  - `initials`
  - `status`
  - `createdAt`
  - `updatedAt`

- `ModuleAssignment`
  - `userId`
  - `appId` (`word`, `excel`, `powerpoint`)
  - `enabled`
  - `allowedThemes` optionnel
  - `updatedAt`

- `ProgressSnapshot`
  - `userId`
  - `appId`
  - `completedExerciseIds`
  - `history`
  - `lastExerciseId`
  - `updatedAt`
  - `source` (`local`, `server`, `merged`)

- `UsabilityReport`
  - `userId`
  - `appId`
  - `exerciseId`
  - `responses`
  - `createdAt`

- `DeviceRegistration` optionnel
  - `deviceId`
  - `label`
  - `lastSeenAt`
  - `modeCapability`

## API cible

Le protocole peut rester simple en HTTP JSON sur le réseau local.

Endpoints minimaux :

- `GET /health`
- `GET /config/client`
- `GET /users`
- `GET /users/:id`
- `GET /users/:id/modules`
- `GET /users/:id/progress?appId=word`
- `PUT /users/:id/progress?appId=word`
- `POST /users/:id/usability-reports?appId=word`
- `GET /admin/users`
- `POST /admin/users`
- `PATCH /admin/users/:id`
- `PUT /admin/users/:id/modules`

Le serveur peut retourner une configuration de capacités :

- mode connecté autorisé ou non
- login requis ou non
- apps disponibles
- nom de la structure

## Stratégie de session

Deux stratégies sont possibles.

### Option A - sans authentification forte au début

L'utilisateur choisit simplement son profil depuis une liste serveur.

Avantages :

- mise en place rapide
- faible friction

Limites :

- pas adapté si des contraintes fortes de confidentialité apparaissent

### Option B - authentification légère

Le serveur demande un code, un badge ou un identifiant simple.

Avantages :

- meilleur contrôle des sessions

Limites :

- plus de complexité UX

Recommandation :

commencer par l'option A si l'objectif premier est la gestion centralisée plutôt que la sécurisation forte.

## Synchronisation

Le comportement recommandé est différent selon le mode.

### En mode local

- lecture et écriture locales uniquement

### En mode connecté

- chargement initial depuis le serveur
- écriture locale immédiate pour fluidifier l'UX
- synchronisation serveur ensuite
- marquage des écritures en attente si le serveur est temporairement indisponible

La synchronisation doit idéalement être :

- idempotente
- horodatée
- tolérante aux doublons

Une stratégie simple de première version :

- le client envoie l'état complet de progression par application
- le serveur remplace si `updatedAt` client est plus récent
- un journal fin pourra venir plus tard si nécessaire

## Décision V1 retenue pour les dossiers utilisateur

La V1 connectée ne doit pas essayer de maintenir deux sources de vérité actives en parallèle.

Décision retenue :

- sans serveur local disponible, l'application travaille sur le dossier local machine
- avec serveur local disponible, l'application travaille sur le dossier utilisateur serveur
- une session n'utilise qu'un seul dossier actif à la fois
- la synchronisation automatique bidirectionnelle complète n'est pas un objectif de V1

Cette règle permet de garder un comportement prévisible et de limiter fortement les risques d'écrasement de progression.

## Structure cible des dossiers utilisateur

Le format de dossier actuel est conservé.

Pour chaque utilisateur :

- un dossier par utilisateur
- un sous-dossier `ProgressionAtelier`
- les fichiers de progression, profil et rapports dedans

Exemples :

- local machine : `C:\Users\...\Alice\ProgressionAtelier`
- serveur local : `\\serveur\Ateliers\Users\Alice\ProgressionAtelier`

En V1, si le serveur local est accessible, le dossier utilisateur serveur devient la base de travail prioritaire.

## Workflow V1 de sélection du dossier actif

### Au démarrage

Au lancement de l'application :

1. l'application se charge avec ses capacités locales
2. elle lance un `healthcheck` vers le serveur local
3. elle détermine si le dossier utilisateur serveur est accessible
4. elle choisit un `dossier actif` pour la session

Règle de priorité :

- `serveur joignable` + `dossier utilisateur serveur accessible` => dossier actif `serveur`
- sinon => dossier actif `local`

### Pendant la session

Pendant une session :

- le dossier actif ne change pas brutalement
- l'application lit et écrit uniquement dans la source active
- si le serveur redevient disponible en cours d'usage, l'application signale seulement qu'une reprise est possible plus tard

Exemple de message :

- `Serveur local de nouveau disponible. Synchronisation possible a la prochaine ouverture.`

### Au retour du réseau local

Quand le serveur local redevient disponible, la comparaison entre dossier local et dossier serveur se fait préférentiellement :

- au redémarrage
- ou sur action explicite de l'utilisateur

La V1 ne doit pas tenter une bascule silencieuse en plein milieu d'une session.

## UI actuellement en place dans la V1

La V1 déployée ne se limite plus à une simple priorité implicite local/serveur.

L'interface actuelle met déjà en place :

- un statut runtime visible (`Mode local`, `Serveur local disponible`, `Serveur local indisponible, mode local`)
- un choix explicite dans la modale utilisateur entre `Dossier local` et `Dossier serveur`
- une aide contextuelle différente selon le mode choisi
- une réutilisation prioritaire des dossiers déjà enregistrés pour le mode courant
- une page profil qui affiche le mode actif, le dossier actif et les chemins réseau configurés

## Parcours utilisateur V1 actuellement implémenté

### Parcours local

Quand l'utilisateur choisit `Dossier local` :

- l'interface parle de `choisir ou creer un dossier local`
- les dossiers déjà mémorisés en local sont proposés en priorité
- la session reste totalement utilisable même sans serveur local

### Parcours serveur

Quand l'utilisateur choisit `Dossier serveur` :

- l'interface parle d'`ouvrir un dossier serveur existant`
- si `networkShares.userFoldersRoot` est renseigné, ce chemin est affiché comme repère
- les dossiers déjà mémorisés côté serveur sont proposés en priorité

Important :

- en V1, le parcours serveur vise d'abord l'ouverture d'un dossier déjà existant sur le partage
- la création automatisée d'une arborescence serveur administrée n'est pas encore un objectif

## Rôle concret de `deployment-config.json` en V1

Le fichier `deployment-config.json` ne sert plus seulement à préparer une architecture future.

En V1 actuelle, il pilote déjà :

- l'activation ou non de la détection serveur
- l'URL et le `healthcheck` du serveur local
- le libellé de l'environnement poste
- les chemins réseau affichés dans le profil
- le chemin repère du partage utilisateurs via `networkShares.userFoldersRoot`

Conséquence pratique :

- une fois le réseau local prêt, il suffit souvent de renseigner ce fichier pour que le poste sache quoi privilégier et quoi afficher
- l'accès au dossier reste toutefois soumis à la permission navigateur lors de la première ouverture

## États fonctionnels de V1

### État 1 - session locale

Conditions :

- serveur local indisponible
- ou dossier utilisateur serveur inaccessible

Comportement :

- lecture et écriture sur le dossier local
- interface en `Mode local`

### État 2 - session serveur

Conditions :

- serveur local joignable
- dossier utilisateur serveur accessible

Comportement :

- lecture et écriture sur le dossier serveur
- interface en `Mode connecte`

### État 3 - serveur revenu pendant une session locale

Conditions :

- session locale déjà ouverte
- serveur local de nouveau joignable

Comportement :

- on garde la session locale en cours
- on affiche une information de reprise
- aucune bascule automatique immédiate

### État 4 - divergence détectée au prochain chargement

Conditions :

- un état local existe
- un état serveur existe
- les deux ne sont pas identiques

Comportement :

- on applique les règles de résolution de conflit V1

## Métadonnées minimales à ajouter aux progrès

Pour rendre les décisions fiables, chaque fichier de progression doit embarquer au minimum :

- `updatedAt`
- `deviceId`
- `storageMode`
- `lastSyncAt` optionnel en V1 mais recommandé

Exemple :

```json
{
  "meta": {
    "updatedAt": "2026-07-07T14:30:00Z",
    "deviceId": "poste-mediatheque-01",
    "storageMode": "local",
    "lastSyncAt": "2026-07-07T09:00:00Z"
  }
}
```

## Règles de comparaison au redémarrage

Quand le serveur local est accessible, la V1 compare l'état local et l'état serveur.

### Cas 1 - seul le serveur existe

Action :

- charger le serveur

### Cas 2 - seul le local existe

Action :

- proposer de copier la version locale vers le serveur
- puis continuer sur le serveur si l'utilisateur confirme

### Cas 3 - local et serveur existent, serveur plus récent

Action :

- charger le serveur
- optionnellement archiver ou ignorer la copie locale

### Cas 4 - local et serveur existent, local plus récent

Action :

- proposer de remplacer le serveur par le local
- ou de rester local pour cette session

### Cas 5 - local et serveur ont divergé

Exemple :

- travail hors réseau sur un poste
- progression modifiée aussi depuis un autre poste sur le serveur

Action V1 :

- ne pas faire de fusion automatique fine
- demander une décision explicite

## Résolution de conflit V1

La résolution de conflit V1 doit rester simple.

Choix proposés :

- `Garder la version serveur`
- `Garder la version locale`
- `Exporter la version locale avant de charger le serveur`

Objectif :

- éviter tout écrasement silencieux
- reporter les fusions complexes à une version ultérieure

État implémenté actuellement :

- si une version plus récente est détectée de l'autre côté (`local` ou `serveur`), l'application ouvre une modale dédiée
- cette modale remplace le `confirm()` navigateur
- elle présente la version actuelle, la version proposée et leurs dates connues
- l'utilisateur choisit explicitement quelle version utiliser pour la session en cours

## Messages UI recommandés

Messages de statut utiles :

- `Mode actuel : dossier local`
- `Mode actuel : dossier serveur`
- `Serveur local indisponible, poursuite en local`
- `Serveur local disponible`
- `Une version plus recente existe sur le serveur`
- `Conflit detecte entre la version locale et la version serveur`
- `Synchronisation en attente`

## Ce que la V1 fait et ne fait pas

### V1 fait

- priorité au dossier serveur quand il est disponible
- repli sur dossier local sinon
- un seul dossier actif par session
- comparaison des états au redémarrage
- reprise assistée en cas de divergence

### V1 ne fait pas

- fusion automatique fine de deux progressions
- synchronisation temps réel multi-postes
- double écriture simultanée local + serveur comme source de vérité

## Évolution du code actuel

Pour rester compatible avec l'existant, la migration devrait se faire en couches.

### Étape 1 - abstraire le stockage

Introduire une interface logique du type :

- `loadUserContext()`
- `saveUserContext()`
- `loadProgress(appId, userRef)`
- `saveProgress(appId, userRef, progress)`
- `loadModuleAssignments(userRef)`
- `saveUsabilityReport(appId, userRef, report)`

L'implémentation actuelle fichier/local devient un provider.

### Étape 2 - ajouter un provider serveur

Créer un provider réseau qui consomme l'API locale.

### Étape 3 - ajouter un orchestrateur de mode

Créer un composant de décision qui :

- détecte le serveur
- choisit le provider actif
- expose l'état de connectivité au controller

### Étape 4 - ajouter l'UI de choix de mode

Ajouter un écran ou bandeau de type :

- `Continuer en local`
- `Utiliser le mode connecte`

Cette UI n'apparaît que si le serveur est disponible.

### Étape 5 - ajouter l'administration formateur

Construire une page admin se basant uniquement sur l'API serveur, sans dépendre du stockage local.

Spécification détaillée : [FEATURE_ESPACE_FORMATEUR.md](./FEATURE_ESPACE_FORMATEUR.md).

## Préparation du terrain dès maintenant

Oui, il est possible de préparer le terrain pour qu'une future mise en service sur réseau local repose surtout sur de la configuration.

Le repo a déjà un point d'entrée de configuration par application dans :

- `apps/word/js/app-config.js`
- `apps/excel/js/app-config.js`
- `apps/powerpoint/js/app-config.js`

Ces fichiers portent déjà les noms globaux, les identifiants de stockage et certaines conventions de fichiers. C'est le bon endroit pour brancher ensuite une configuration de connectivité.

### Objectif de cette préparation

Permettre le scénario suivant :

1. le code du mode hybride est déjà en place
2. le serveur local devient accessible plus tard
3. on renseigne quelques valeurs de configuration
4. le mode connecté devient disponible sans refonte de logique

### Stratégie recommandée

Introduire une configuration applicative étendue, séparée entre :

- configuration stable versionnée dans le repo
- configuration éditable de déploiement

### Fichier éditable recommandé

Recommandation simple :

- conserver `app-config.js` pour la configuration technique versionnée
- ajouter un fichier éditable de déploiement, par exemple `deployment-config.json`

Exemples de chemin possibles :

- `apps/word/app/deployment-config.json`
- `apps/excel/app/deployment-config.json`
- `apps/powerpoint/app/deployment-config.json`

ou, si le même environnement doit piloter toutes les apps :

- `pages/config/deployment-config.json`

La seconde option est préférable si le serveur local, les chemins réseau et les politiques de mode doivent être mutualisés entre Word, Excel et PowerPoint.

### Contenu type du fichier éditable

Exemple :

```json
{
  "environment": {
    "label": "pimms-site-01",
    "defaultMode": "local",
    "allowGuestLocalMode": true,
    "offerConnectedModeWhenServerReachable": true
  },
  "server": {
    "enabled": true,
    "baseUrl": "http://atelier-local:8787",
    "healthcheckPath": "/health",
    "clientConfigPath": "/config/client",
    "timeoutMs": 1500
  },
  "networkShares": {
    "documentsRoot": "",
    "exportsRoot": "",
    "reportsRoot": ""
  },
  "features": {
    "trainerAdmin": false,
    "centralUserDirectory": false,
    "remoteProgressSync": false
  }
}
```

### Ce que ce fichier doit piloter

- URL du serveur local
- endpoint de `healthcheck`
- délai maximal avant de considérer le serveur indisponible
- mode par défaut
- autorisation du mode local invité
- activation ou non des fonctions connectées
- chemins réseau optionnels si vous voulez plus tard stocker certains exports dans des dossiers partagés

### Attention sur les dossiers

Un fichier de configuration peut très bien contenir des `chemins cibles`, mais il ne pourra pas, à lui seul, donner l'accès au navigateur à des dossiers réseau.

Avec l'architecture actuelle basée sur la File System Access API :

- le navigateur doit obtenir une autorisation utilisateur pour accéder à un dossier
- un chemin type `Z:\\Dossiers\\Ateliers` ne suffit pas à ouvrir automatiquement ce dossier

Conclusion :

- oui pour configurer `quel dossier on souhaite utiliser`
- non pour garantir un accès automatique complet uniquement par chemin

Le plus réaliste est donc :

- configurer des `dossiers recommandes` ou `libelles de partage`
- laisser le navigateur demander l'autorisation la première fois
- mémoriser ensuite le handle localement quand c'est possible

### Ce qu'on peut rendre opérationnel par simple configuration plus tard

Si le code est préparé à l'avance, les éléments suivants pourront être activés surtout par configuration :

- URL du serveur local
- activation du mode connecté
- affichage du bouton `Utiliser le mode connecte`
- timeout et politique de bascule
- activation de la page formateur
- choix des features connectées

### Ce qui demandera quand même du code en amont

Pour que cette promesse tienne, il faudra préparer maintenant :

- l'abstraction `provider local` / `provider distant`
- le chargeur de configuration éditable
- le `healthcheck` serveur
- l'orchestrateur de mode
- les drapeaux de fonctionnalités

Une fois ces briques en place, l'ouverture du réseau local pourra effectivement se faire avec peu de changements, souvent limités à :

- modifier une URL
- activer quelques booléens
- renseigner quelques chemins ou libellés d'environnement

## Recommandation concrète

La meilleure préparation est :

1. ajouter un chargeur de configuration de déploiement
2. définir des clés stables pour `server`, `features` et `environment`
3. brancher la détection du serveur sur cette config
4. garder le mode local totalement fonctionnel en absence de config ou de serveur

Ainsi, quand le réseau local sera prêt, tu pourras surtout renseigner un fichier éditable plutôt que réouvrir l'architecture de fond.

## Contraintes UX recommandées

- l'utilisateur ne doit jamais être bloqué si le serveur est absent
- le mode local doit rester un premier chemin valide
- le mode connecté ne doit être proposé qu'en cas de disponibilité confirmée
- les messages de statut doivent être simples : `Mode local`, `Serveur disponible`, `Synchronisation en attente`

## Risques à anticiper

- confusion entre profil local et profil serveur si les libellés sont flous
- divergence de progression si on autorise des usages mixtes sans règle de fusion
- dépendance excessive au réseau si le cache local est insuffisant
- dette technique si le mode connecté est ajouté directement dans le controller sans abstraction

## Recommandations

- garder le mode local comme mode de secours officiel
- introduire des providers de données avant toute UI admin
- commencer par une synchro simple par snapshot
- séparer clairement `identite locale invite` et `identite serveur`
- afficher le mode courant en permanence dans l'interface

## Feuille de route suggérée

1. définir le contrat de données commun client/serveur
2. abstraire le stockage actuel dans `atelier-core`
3. ajouter le `server availability check`
4. implémenter un provider HTTP local
5. afficher le choix `local` ou `connecte` seulement si le serveur est détecté
6. ajouter la liste centralisée des utilisateurs
7. ajouter la gestion des modules actifs
8. ajouter la vue formateur (détail : [FEATURE_ESPACE_FORMATEUR.md](./FEATURE_ESPACE_FORMATEUR.md))

## Décision cible

La meilleure cible pour ce projet est une architecture hybride :

- `mode local par defaut`
- `mode connecte optionnel quand disponible`
- `serveur local comme source de verite pour la gestion globale`

Cette approche respecte le besoin terrain actuel tout en ouvrant une trajectoire propre vers une vraie gestion multi-postes.
