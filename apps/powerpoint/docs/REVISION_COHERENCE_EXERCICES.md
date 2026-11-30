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
| `powerpoint-ex-003` | exercice-ppt-3 | modèle PPTX seul | OK |
| `powerpoint-ex-005` | exercice-ppt-5 | modèle PPTX + `medias.zip` | OK |
| `powerpoint-ex-006` | exercice-ppt-6 | création depuis zéro (lien source = Solution) | OK (`docxUrl` retiré) |
| `powerpoint-ex-007` | exercice-ppt-7 | modèle PPTX + `medias.zip` | OK |

## Corrections 2026-10-09

- Ajout des ZIP manquants : visuels/médias pour 001, 002, 005, 007.
- Alignement des consignes sur les assets réels (décompresser avant usage).
- `powerpoint-ex-006` : retrait du fichier de travail (solution source, pas démarrage).
- `powerpoint-ex-001` : retrait du fichier de travail PPT (`docxUrl`) ; modèle = PDF/aperçus non modifiables tous dans **Résultat attendu** ; point de départ vide ; démarrage sur présentation vierge.
