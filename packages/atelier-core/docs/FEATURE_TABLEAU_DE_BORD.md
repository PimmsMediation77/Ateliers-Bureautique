# Feature : tableau de bord `/admin` (anonyme)

## Objectif

Donner aux conseillers numériques une vue d'ensemble de l'activité des ateliers, depuis
n'importe quel appareil, **sans serveur** et **sans nom d'usager** :

- combien d'usagers sont actifs, nouveaux ou inactifs ;
- combien d'exercices sont terminés par semaine, et quelle part en autonomie ;
- où en sont les usagers (niveau validé, niveau en cours, progression par thème) ;
- à quel moment ils décrochent.

C'est une étape intermédiaire avant l'[espace formateur](./FEATURE_ESPACE_FORMATEUR.md), qui
reste prévu avec le serveur local.

## Accès

- Adresse : `https://pimmsmediation77.github.io/Ateliers-Bureautique/admin/`
  (aperçu local : `npm run pages:preview`, puis `/Ateliers-Bureautique/admin/`).
- La page est publique, mais **vide sans mot de passe** : les données ne sont envoyées que par le
  script Google, qui vérifie le mot de passe (propriété `ADMIN_PASSWORD`, réglée par la fonction
  `reglerMotDePasseAdmin`).
- Le mot de passe est gardé le temps de l'onglet (`sessionStorage`), jamais dans le dépôt.
- Après 10 essais faux, la lecture est bloquée 15 minutes.
- Page non indexée par les moteurs de recherche (`noindex`).

## Données

| Donnée | Origine | Rangée où |
|--------|---------|-----------|
| Dernier exercice et date | reprise multi-postes (existant) | propriétés du script, sous le **nom** du dossier |
| Bilan : exercices faits / total, niveau validé, niveau en cours, avis d'autonomie, jours de pratique, première activité, progression par thème | `model.getDashboardStats()` | feuille Google, onglet « Usagers », sous un **code** |
| Exercices terminés (date, exercice, niveau, autonomie, difficulté ressentie) | `cloud-resume.js`, exercices terminés depuis le dernier envoi | feuille Google, onglet « Journal », sous un **code** |
| Historique (rattrapage) : exercices terminés avant la mise en ligne, avec leur jour | `model.getCompletionHistory()`, envoyé à l'ouverture du dossier | onglet « Journal », midi UTC du jour |
| Poste de travail (numéro interne ou code `P-4F2A`) | `cloud-resume.js`, avec la reprise et à l'ouverture du dossier | reprise (`poste`) et « Détails » (`poste`, `posteAt`) |

- Le code (par exemple `7F3A-9C21`) est l'empreinte SHA-256 du nom de dossier normalisé, avec un
  sel secret propre au script (`PSEUDO_SALT`). Même dossier = même code dans les trois ateliers.
- La page `/admin` ne reçoit que des codes : le script remplace aussi par leur code les noms de la
  reprise.
- Aucun commentaire libre n'est envoyé.
- Conservation : 1 an (purge mensuelle existante).

### Ouverture d'un dossier

Après la reprise, l'atelier envoie `{ type: "snapshot", stats, history }` :

- le bilan est mis à jour sans attendre un exercice terminé ;
- l'historique local rattrape le journal. Le script ne le relit que si le dossier compte plus
  d'exercices terminés que lors du dernier rattrapage (`backfilledCount` dans « Détails »), et
  n'ajoute que les exercices absents du journal pour ce code et cet atelier ;
- la reprise du dernier exercice n'est pas modifiée (un poste en retard n'écrase pas l'état venu
  d'un autre poste).

### Changement de poste

- La reprise utilise toujours le nom du dossier : rien ne change pour l'usager.
- Si le dossier du nouveau poste compte moins d'exercices, le bilan ne recule pas : le script garde
  le plus grand nombre d'exercices faits et met seulement à jour la date d'activité.
- Les exercices déjà terminés ailleurs ne sont pas renvoyés dans le journal : la référence est
  l'état du dossier à son ouverture (`markSynced`).

## Écran

Identité de la page d'accueil : titre « Ateliers Bureautique » avec la pastille de version du site
(lue dans `releases/releases.json`, lien vers l'historique, rubrique `admin`), Arial, fond crème,
cartes à coins de 8 px, logos Office.

- Filtres : atelier, période (30 jours, 3 mois, 12 mois).
- Chiffres clés : usagers actifs, nouveaux usagers et exercices terminés (comparés à la période
  précédente), part en autonomie, inactifs (cliquable : ouvre l'onglet « Inactifs »).
- Une carte par atelier : chiffres, exercices terminés par semaine, répartition des niveaux validés.
- Exercices terminés par semaine (barres, info-bulle, tableau des données), répartition par niveau
  validé et par nombre d'exercices faits.
- Colonne « Dernière connexion » : date et « il y a N j » de la dernière ouverture de l'atelier ou
  du dernier exercice (avant la 1.62, seul le dernier exercice ouvert était connu).
- Colonne « Dernier poste » : poste de la dernière activité connue, le plus récent entre la
  reprise et le bilan. Numéro donné par `?poste=` ou code automatique (voir
  [Numéroter les postes](../cloud-resume/README.md#numéroter-les-postes)). Triable ; la recherche
  porte sur le code de l'usager ou le poste. Un atelier d'avant cette version n'envoie pas de
  poste : le dernier connu est gardé.
- Colonne « Jours de pratique » : nombre de jours différents où au moins un exercice a été terminé,
  depuis le début (info-bulle sur l’en-tête).
- Tableau des usagers (une ligne par usager et par atelier), onglets **Actifs** (par défaut),
  **Inactifs** et **Tous**. Un usager est inactif s'il ne s'est connecté à **aucun** atelier depuis
  3 semaines (21 jours) ; le badge « Inactif » d'une ligne vaut pour cet atelier seulement. La recherche par code
  porte sur tous les usagers. Tri, détail par thème au clic.

## Fichiers

| Fichier | Rôle |
|---------|------|
| `packages/atelier-core/browser/model.js` | `getDashboardStats()` |
| `packages/atelier-core/browser/cloud-resume.js` | ajoute `stats` et `completedNow` à l'envoi de reprise |
| `packages/atelier-core/cloud-resume/Code.gs` | code, feuille, lecture protégée, purge |
| `pages/admin/` | page (calculs dans `dashboard-data.js`, affichage dans `admin.js`) |
| `packages/atelier-core/tests/cloud-resume-dashboard.test.mjs`, `admin-dashboard-data.test.mjs` | tests |

Mise en service : [cloud-resume/README.md](../cloud-resume/README.md#tableau-de-bord-admin-anonyme).

## Limites

- Les usagers n'ont un bilan et un historique qu'à partir de leur prochaine ouverture d'atelier après
  la mise en ligne. Avant, seul leur dernier exercice apparaît.
- L'historique local ne garde que le jour d'un exercice terminé (dernière validation s'il a été
  décoché puis recoché).
- Deux dossiers de même nom partagent le même code (comme pour la reprise).
- Pseudonymisation, pas anonymat : le script, qui détient le sel, pourrait refaire le lien avec un
  nom de dossier connu. Les personnes qui ouvrent `/admin` n'y ont pas accès.
- Le blocage après 10 essais vaut pour tout le monde (Apps Script ne connaît pas l'adresse de
  l'appelant).
- Le temps passé, les séances et les fiches d'aide ouvertes ne sont pas mesurés.
