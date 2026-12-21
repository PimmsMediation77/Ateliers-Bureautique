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

- Le code (par exemple `7F3A-9C21`) est l'empreinte SHA-256 du nom de dossier normalisé, avec un
  sel secret propre au script (`PSEUDO_SALT`). Même dossier = même code dans les trois ateliers.
- La page `/admin` ne reçoit que des codes : le script remplace aussi par leur code les noms de la
  reprise.
- Aucun commentaire libre n'est envoyé.
- Conservation : 1 an (purge mensuelle existante).

### Changement de poste

- La reprise utilise toujours le nom du dossier : rien ne change pour l'usager.
- Si le dossier du nouveau poste compte moins d'exercices, le bilan ne recule pas : le script garde
  le plus grand nombre d'exercices faits et met seulement à jour la date d'activité.
- Les exercices déjà terminés ailleurs ne sont pas renvoyés dans le journal : la référence est
  l'état du dossier à son ouverture (`markSynced`).

## Écran

- Filtres : atelier, période (30 jours, 3 mois, 12 mois).
- Chiffres clés : usagers actifs, nouveaux usagers, exercices terminés, part en autonomie, inactifs
  depuis plus de 30 jours.
- Exercices terminés par semaine (barres, info-bulle, tableau des données).
- Répartition par niveau validé et par nombre d'exercices faits.
- Tableau des usagers (une ligne par usager et par atelier) : tri, recherche par code, filtre
  « inactifs », détail par thème au clic.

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

- Les usagers n'ont un bilan complet qu'à partir de leur prochain exercice après la mise en ligne.
  Avant, seul leur dernier exercice apparaît.
- Deux dossiers de même nom partagent le même code (comme pour la reprise).
- Pseudonymisation, pas anonymat : le script, qui détient le sel, pourrait refaire le lien avec un
  nom de dossier connu. Les personnes qui ouvrent `/admin` n'y ont pas accès.
- Le blocage après 10 essais vaut pour tout le monde (Apps Script ne connaît pas l'adresse de
  l'appelant).
- Le temps passé, les séances et les fiches d'aide ouvertes ne sont pas mesurés.
