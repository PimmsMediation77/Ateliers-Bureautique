# Révision cohérence - Atelier PowerPoint

Date: 2026-10-09

## Règles appliquées

- Interprétation des énoncés (`AGENTS.md` / `.cursor/rules/interpretation-enonces.mdc`) :
  - asset seulement si la source fournit explicitement un fichier de démarrage / zip / médias ;
  - pas de consignes qui inventent un téléchargement sans asset ;
  - création depuis zéro => pas de `docxUrl` (ne pas servir une "Solution" comme fichier de travail).
- Non-régression runtime : contrat d'intégrité
  (`packages/atelier-core/tests/shared/exercise-integrity.contract.mjs`)
  + `npm --prefix apps/powerpoint test`.

## Passage module (sources clic-formation)

| Exercice | Source | Fichiers attendus | Statut |
| --- | --- | --- | --- |
| `powerpoint-ex-001` | exercice-ppt-1 | PPT vierge (pas de fichier de travail) ; modèle PDF/aperçus en résultat ; `visuels.zip` | OK (corrigé 2026-10-09) |
| `powerpoint-ex-002` | exercice-ppt-2 | modèle PPTX + `visuels.zip` | OK |
| `powerpoint-ex-003` | exercice-ppt-3 | version de départ PPTX sans liens ni boutons | OK (révisé 2026-12-16) |
| `powerpoint-ex-005` | exercice-ppt-5 | présentation vierge + `medias.zip` | OK (révisé 2026-12-16) |
| `powerpoint-ex-006` | exercice-ppt-6 | création depuis zéro (lien source = Solution) | OK (`docxUrl` retiré) |
| `powerpoint-ex-007` | exercice-ppt-7 | version de départ PPTX sans animations, icônes, roue ni SmartArt + `medias.zip` | OK (révisé 2026-12-16) |
| `powerpoint-ex-008` | exercice-ppt-1 (diapositive 4) | création depuis zéro, valeurs fournies dans les étapes | OK (ajouté 2026-12-16) |

## Corrections 2026-10-09

- Ajout des ZIP manquants : visuels/médias pour 001, 002, 005, 007.
- Alignement des consignes sur les assets réels (décompresser avant usage).
- `powerpoint-ex-006` : retrait du fichier de travail (solution source, pas démarrage).
- `powerpoint-ex-001` : retrait du fichier de travail PPT (`docxUrl`) ; modèle = PDF/aperçus non modifiables tous dans **Résultat attendu** ; point de départ vide ; démarrage sur présentation vierge.

## Évolution 2026-12-16

- `powerpoint-ex-001` : le graphique (diapositive 4 de la source), trop difficile pour un débutant, est retiré ; le tableau devient la diapositive 4.
- `powerpoint-ex-008` : nouvel exercice 3 du module Diaporamas, consacré à ce graphique en secteurs (niveau 2).
- `powerpoint-ex-002` : les graphiques facultatifs (diapositives 6 à 8) renvoient vers l'exercice 3.
- `powerpoint-ex-003`, `005` et `007` : les fichiers de travail contenaient le travail terminé. Les versions de départ de 003 et 007 sont préparées à partir des fichiers de l'app ; le fichier de 005 est retiré. Les anciens fichiers restent dans l'historique Git.
- Étapes détaillées (menus, textes à saisir) pour `001`, `003`, `005`, `006` et `007`.
