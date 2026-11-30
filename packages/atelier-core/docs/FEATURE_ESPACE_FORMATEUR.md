# Feature: Espace formateur (mode connecté)

## Objectif

Donner au formateur une vue centralisée pour piloter le dispositif multi-postes :

- consulter la liste des usagers ;
- suivre les progressions Word / Excel / PowerPoint ;
- lire les synthèses QCM / usabilité ;
- activer ou désactiver des modules par usager.

La source de vérité est le **serveur local**. L'espace formateur ne lit pas les dossiers locaux des postes et ne fait pas de récupération de fichiers à l'arrache.

## Contexte et dépendances

Cette feature s'appuie sur la [version connectée](./ARCHITECTURE_VERSION_CONNECTEE.md).

Elle n'a de sens que si :

1. un serveur local existe sur le réseau du site ;
2. les ateliers fonctionnent en **mode connecté** pour les usagers concernés ;
3. les progressions et feedbacks QCM sont déjà poussés vers le serveur via le provider distant.

Documents liés :

- [Architecture version connectée](./ARCHITECTURE_VERSION_CONNECTEE.md) — providers, mode local/connecté, sync snapshots, flags ;
- [QCM et rapport d'usabilité](./FEATURE_QCM_USABILITE.md) — modèle `feedback` et heuristiques de rapport ;
- [Gestion actif / inactif](../../../docs/GESTION_ACTIF_INACTIF.md) — masquage global fichier (complémentaire, pas remplacé en mode local).

### État actuel du produit

| Élément | État |
|---------|------|
| Ateliers apprenant local-first | Livré |
| QCM + rapport par usager (dossier local) | Livré |
| `deployment-config.json` + flags `trainerAdmin`, `centralUserDirectory`, `remoteProgressSync` | Présent, désactivés |
| Serveur local + API | Non livré |
| Providers local / remote | À finaliser |
| UI espace formateur | Absente |

## Périmètre V1

### Inclus

- page / application formateur distincte du parcours apprenant ;
- lecture exclusive via API serveur (aucun File System Access côté formateur) ;
- annuaire usagers : liste, création, désactivation ;
- fiche usager : progression par atelier (`word`, `excel`, `powerpoint`) ;
- synthèse usabilité par usager (reprise des heuristiques QCM) ;
- affectation de modules actifs par usager et par atelier ;
- activation uniquement si serveur joignable et `features.trainerAdmin: true` ;
- auth légère optionnelle (code formateur / réseau de confiance) — option A sans auth forte acceptable en V1 site interne.

### Exclus (hors scope V1)

- CMS d'édition du catalogue d'exercices (traité à part : [Admin catalogue](./FEATURE_ADMIN_CATALOGUE.md)) ;
- planning / réservation d'ateliers ;
- scan ou agrégation de dossiers `ProgressionAtelier` locaux ;
- fusion automatique fine local ↔ serveur ;
- synchronisation temps réel multi-postes ;
- authentification forte (SSO, comptes nominatifs complexes) ;
- exposition internet du serveur ;
- remplacement du mode local invité (il reste le chemin par défaut hors serveur).

## Principes produits

1. **Serveur = source de vérité** en mode connecté ; le local n'est qu'un cache / secours pour l'apprenant.
2. **Une session apprenant = une source** (local ou serveur), jamais les deux en écriture parallèle en V1.
3. **Espace formateur = API only** ; pas de dépendance au stockage navigateur du poste formateur.
4. **Mode local intact** : sans serveur, l'atelier apprenant continue comme aujourd'hui ; l'espace formateur n'est pas proposé.
5. **Pas de récupération magique** : seules les progressions synchronisées en mode connecté sont visibles.

## Parcours

### Apprenant (prérequis d'alimentation)

1. Le poste détecte le serveur (`healthcheck`).
2. L'usager choisit **mode connecté** et un profil serveur.
3. À chaque validation d'exercice + QCM, le client envoie le snapshot de progression.
4. Les modules actifs éventuels viennent du serveur (`ModuleAssignment`).

Sans cette étape, la fiche formateur reste vide ou incomplète pour cet usager.

### Formateur

1. Ouvre l'espace formateur (URL dédiée ou entrée protégée).
2. Vérifie que le serveur est joignable ; sinon message bloquant clair.
3. Consulte la liste des usagers.
4. Ouvre une fiche : progression, historique récent, synthèse QCM.
5. Ajuste si besoin les modules actifs pour un usager / atelier.
6. (Optionnel V1.1) exporte une synthèse multi-usagers.

## Architecture

```text
Postes apprenants (mode connecte)
  ├─ GET  /users, /users/:id/modules, /users/:id/progress
  ├─ PUT  /users/:id/progress?appId=...
  └─ POST /users/:id/usability-reports?appId=...
              │
              ▼
        Serveur local (LAN)
          User, ProgressSnapshot, UsabilityReport, ModuleAssignment
              │
              ▼
Poste formateur
  └─ UI formateur → /admin/* (+ lectures progress / reports)
```

### Couches client

| Couche | Rôle |
|--------|------|
| `localStorageProvider` (existant évolué) | Dossier utilisateur File System Access |
| `remoteSyncProvider` | HTTP vers serveur local |
| Orchestrateur de mode | Healthcheck, choix provider, exposition du statut |
| Runtime ateliers | Inchangé fonctionnellement ; persistance via façade |
| UI formateur | Nouveau front ; consomme uniquement l'API admin / lecture |

L'espace formateur ne réutilise pas `createAtelierFileStorage` pour ses données métier.

### Emplacement recommandé dans le monorepo

| Pièce | Emplacement |
|-------|-------------|
| Providers / orchestrateur | `packages/atelier-core/browser/` |
| Contrat API / types partagés (si besoin) | `packages/atelier-core/` ou package serveur |
| Serveur local | nouveau package (ex. `packages/atelier-server`) — à créer |
| UI formateur | `pages/formateur/` (portail) ou HTML partagé sync vers les apps |
| Activation | `apps/*/deployment-config.json` (et copies `app/`) |

## Modèle de données

Alignement avec la version connectée.

### User

```json
{
  "id": "usr_alice",
  "firstName": "Alice",
  "displayName": "Alice",
  "initials": "ALI",
  "status": "active",
  "createdAt": "2026-09-10T10:00:00.000Z",
  "updatedAt": "2026-09-10T10:00:00.000Z"
}
```

`status` : `active` | `disabled`.

### ProgressSnapshot

Reprend le contrat progression v3 déjà utilisé côté client :

```json
{
  "userId": "usr_alice",
  "appId": "word",
  "version": 3,
  "updatedAt": "2026-09-10T11:00:00.000Z",
  "completedIds": ["ex-001"],
  "lastExerciseId": "ex-001",
  "history": [],
  "feedback": [
    {
      "exerciseId": "ex-001",
      "submittedAt": "2026-09-10T11:00:00.000Z",
      "difficulty": "adapted",
      "clarity": "clear",
      "autonomy": "independent",
      "comment": ""
    }
  ],
  "source": "server"
}
```

Règles de sync V1 (snapshots) :

- le client envoie l'état complet par `appId` ;
- le serveur remplace si `updatedAt` client est plus récent ;
- pas de fusion fine champ à champ en V1.

### ModuleAssignment

```json
{
  "userId": "usr_alice",
  "appId": "word",
  "enabled": true,
  "allowedThemes": ["m01", "m02"],
  "updatedAt": "2026-09-10T10:30:00.000Z"
}
```

- si aucune assignment : politique par défaut documentée côté serveur (ex. tous les modules actifs du catalogue, hors overrides globaux déploiement) ;
- `allowedThemes` optionnel ; absence = tous les thèmes autorisés pour cet `appId` si `enabled: true`.

### UsabilityReport (vue serveur)

Peut être :

- dérivé à la volée depuis `ProgressSnapshot.feedback`, ou
- matérialisé via `POST .../usability-reports`.

La vue formateur V1 peut se contenter du dérivé depuis `feedback` pour éviter un double stockage.

## API

Protocole : HTTP JSON sur le LAN.

### Commun (apprenant + formateur)

| Méthode | Chemin | Rôle |
|---------|--------|------|
| `GET` | `/health` | Disponibilité serveur |
| `GET` | `/config/client` | Capacités (mode connecté, apps, label structure) |
| `GET` | `/users` | Liste usagers actifs (sélection profil) |
| `GET` | `/users/:id` | Détail usager |
| `GET` | `/users/:id/modules` | Modules autorisés |
| `GET` | `/users/:id/progress?appId=` | Snapshot progression |
| `PUT` | `/users/:id/progress?appId=` | Remplacement snapshot si plus récent |
| `POST` | `/users/:id/usability-reports?appId=` | Optionnel si matérialisation séparée |

### Admin formateur

| Méthode | Chemin | Rôle |
|---------|--------|------|
| `GET` | `/admin/users` | Liste complète (y compris disabled) |
| `POST` | `/admin/users` | Création |
| `PATCH` | `/admin/users/:id` | Mise à jour (nom, status, …) |
| `PUT` | `/admin/users/:id/modules` | Remplacement des assignments |
| `GET` | `/admin/users/:id/progress?appId=` | Alias lecture (ou réutiliser `GET /users/...`) |
| `GET` | `/admin/progress-summary` | Optionnel V1.1 — agrégat multi-usagers |

Réponse type `/config/client` :

```json
{
  "connectedModeAllowed": true,
  "loginRequired": false,
  "trainerAdminAllowed": true,
  "availableApps": ["word", "excel", "powerpoint"],
  "structureLabel": "pimms-site-01"
}
```

## UI formateur V1

### Entrée

- URL dédiée recommandée : `pages/formateur/` (ou équivalent déployé) ;
- alternative : route protégée dans le portail ;
- visible seulement si `trainerAdmin` + serveur OK ;
- sinon message : serveur indisponible / feature désactivée.

### Écrans

#### 1. Accueil / statut

- label structure ;
- état serveur ;
- nombre d'usagers actifs ;
- liens vers liste usagers.

#### 2. Liste des usagers

Colonnes minimales :

- nom / initiales ;
- statut ;
- dernière activité (`updatedAt` max des snapshots) ;
- actions : ouvrir fiche, désactiver.

Actions : créer un usager.

#### 3. Fiche usager

Onglets ou sections par `appId` :

- exercices complétés / total visible ;
- dernier exercice ;
- courbe ou compteurs simples (réutiliser les notions de la page Progression) ;
- bloc usabilité :
  - total feedbacks ;
  - moyennes difficulté / clarté / autonomie ;
  - exercices à surveiller ;
  - dernier feedback.

#### 4. Modules

- liste des thèmes/modules du catalogue de l'atelier sélectionné ;
- cases à cocher / toggles par usager ;
- sauvegarde via `PUT /admin/users/:id/modules`.

Note : le masquage global `availability-overrides.js` reste un levier déploiement contenu ; l'assignment serveur est le levier **par usager** en mode connecté.

## Configuration

Fichier éditable existant : `deployment-config.json`.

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
  "features": {
    "trainerAdmin": true,
    "centralUserDirectory": true,
    "remoteProgressSync": true
  }
}
```

| Flag | Rôle pour cette feature |
|------|-------------------------|
| `server.enabled` | Autorise la détection / usage serveur |
| `remoteProgressSync` | Les ateliers poussent/lisent la progression distante |
| `centralUserDirectory` | Sélection profil depuis l'annuaire serveur |
| `trainerAdmin` | Affiche / autorise l'espace formateur |

Activer `trainerAdmin` sans `remoteProgressSync` ni serveur est un état invalide : l'UI doit refuser de promettre des données.

## Stratégie d'authentification V1

Recommandation alignée version connectée : **option A**.

- Apprenant : choisit son profil dans la liste serveur (friction minimale).
- Formateur : accès admin sur le LAN ; code PIN simple optionnel si besoin.
- Pas de SSO en V1.
- Confidentialité : adapter si le site exige un cloisonnement plus fort (alors option B avant mise en prod).

## Feuille de route d'implémentation

Ordre imposé (l'UI formateur en dernier).

### Phase 0 — Contrats

- figer les schémas `User`, `ProgressSnapshot`, `ModuleAssignment` ;
- documenter les codes erreur HTTP et la règle `updatedAt` ;
- étendre le contrat DOM / routes si l'UI est dans le runtime partagé.

### Phase 1 — Serveur minimal

- `GET /health`, `GET /config/client` ;
- CRUD usagers basique ;
- `GET/PUT` progress par `userId` + `appId` ;
- stockage serveur simple (SQLite ou fichiers JSON versionnés côté serveur).

### Phase 2 — Provider remote + mode connecté apprenant

- abstraire `loadProgress` / `saveProgress` / modules dans `atelier-core` ;
- brancher healthcheck + choix local / connecté ;
- valider qu'un exercice terminé en mode connecté apparaît bien côté serveur.

### Phase 3 — Espace formateur lecture seule

- liste + fiche usager + synthèse QCM ;
- flag `trainerAdmin` ;
- aucun write admin encore (sauf éventuellement création usager si absente du flux apprenant).

### Phase 4 — Pilotage

- `PUT` modules par usager ;
- création / désactivation usagers depuis l'UI ;
- export CSV / JSON multi-usagers (V1.1 acceptable).

### Critère de done V1

- un usager termine un exercice en mode connecté sur le poste A ;
- le formateur voit la progression et le QCM sur le poste B sans ouvrir de dossier fichier ;
- un module désactivé pour cet usager n'apparaît plus dans son atelier connecté ;
- sans serveur, les ateliers restent utilisables en local et l'espace formateur affiche un état indisponible.

## Choix techniques

- mutualiser la logique de rapport QCM (heuristiques déjà dans le modèle client) : calcul côté serveur **ou** réutilisation d'une fonction partagée alimentée par le snapshot ;
- ne pas coupler l'UI formateur au `controller` apprenant ;
- snapshots complets plutôt que patchs granulaires en V1 ;
- serveur LAN uniquement ; internet non requis ;
- conserver les fichiers locaux en mode non connecté pour ne pas casser l'existant.

## Risques et mitigations

| Risque | Mitigation |
|--------|------------|
| UI formateur vide car usagers restent en local | UX claire : mode connecté requis ; doc exploitation site |
| Confusion profil local vs serveur | Libellés explicites + statut de mode permanent |
| Écrasement de progression | Règle `updatedAt` ; une source active par session |
| Feature flag partiel | Guard : `trainerAdmin` implique serveur + sync |
| Périmètre qui dérive vers un CMS | Hors scope explicite ; contenu reste Git / overrides |
| Sécurité LAN trop ouverte | PIN formateur ; pas d'exposition WAN |

## Exploitation site (cible)

1. Déployer le serveur local sur une machine du site.
2. Renseigner `server.baseUrl` dans les `deployment-config.json` des ateliers.
3. Activer `remoteProgressSync`, `centralUserDirectory`, `trainerAdmin`.
4. Former les médiateurs : usagers en mode connecté pendant les ateliers suivis.
5. Ouvrir l'espace formateur sur le poste d'animation.

## Hors scope rappelé et suites

### V1.1

- `GET /admin/progress-summary` (agrégat multi-usagers, par exercice / thème) ;
- export consolidé ;
- filtre usabilité par thème (lien QCM V1.1).

### V2

- auth formateur plus stricte ;
- tableaux de bord comparatifs entre usagers ;
- historique d'assignments ;
- éventuellement matérialisation avancée des rapports.

### Explicitement non retenu

- récupération à l'arrache des dossiers locaux ;
- dépendance à un partage SMB comme source de vérité de l'UI formateur (un partage peut exister pour d'autres usages fichier, mais ce n'est pas le backend de cette feature).

## Résumé

L'espace formateur est le **dernier maillon** de la chaîne connectée : serveur + sync apprenant d'abord, puis UI admin en lecture/pilotage sur API. Il transforme des progressions et QCM déjà centralisés en outil de suivi de site, sans casser le mode local autonome.
