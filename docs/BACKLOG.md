# Backlog technique

Backlog transverse (socle `atelier-core`, outillage). Revu le 2026-11-30 : les 11 issues de juin 2026 ont été confrontées au code. Le texte d'origine reste dans l'historique Git (`git log -p -- docs/BACKLOG.md`).

Autres backlogs, volontairement séparés :

- contenu pédagogique Word (exercices WordArt, ClipArt, captures Word 2024...) : [apps/word/docs/modernisation-2024/BACKLOG.md](../apps/word/docs/modernisation-2024/BACKLOG.md) et [ISSUES_GITHUB.md](../apps/word/docs/modernisation-2024/ISSUES_GITHUB.md)
- chantiers issus des audits structurels : [AUDIT_RESTANT.md](AUDIT_RESTANT.md)

## Ouvert

### 6 - Finir la migration du vocabulaire spécifique à Word (P2, partiel)

- Fait : le core utilise `workFileUrl` et `exercise-workfile-btn`.
- Reste : les 3 `exercises.structured.json` utilisent encore `docxUrl` ; le core garde l'alias `docxUrl` (4 occurrences) et une trace de `exercise-docx-btn` (1).
- Critère de fin : données migrées vers `workFileUrl`, alias supprimés du core, tests verts. Attention : `AGENTS.md` parle encore de `docxUrl` / `downloadUrl`, à mettre à jour en même temps.

### 9 - Extraire les modules métier du contrôleur partagé (P2, en cours)

- Fait : `home.js`, `progress.js`, `session.js`, `profile.js`, `user-setup.js`, `workfile.js`, `cloud-resume.js`...
- Reste : `controller.js` fait encore ~1 440 lignes et `view.js` ~1 890 (voir audit du 2026-11-27, §4).
- Critère de fin : chaque sous-domaine (utilisateur, reprise/navigation, progression, fichier de travail) dans son module, comportement inchangé.

### 11 - Documenter l'ajout d'un nouvel atelier (P3, reprend la fin de l'issue 10)

- Le mécanisme existe : `js/app-config.js` + `deployment-config.json` + wrappers `scripts/*.mjs` + contrats de test partagés.
- Reste : une fiche « Ajouter un atelier » (fichiers à copier, noms globaux, `runtime-contract`, tests, CI, `release-all.sh`), validée en relisant PowerPoint comme dernier atelier ajouté.

## Clos

| # | Sujet | Preuve dans le dépôt |
|---|-------|----------------------|
| 1 | Comportement au `refresh` identique Word / Excel | runtime unique `packages/atelier-core/browser/` ; test « restores exercise route and session after refresh » |
| 2 | Changement d'utilisateur identique Word / Excel | même runtime ; tests « switches to the selected saved user », « restores the switched user after refresh » |
| 3 | Tests de non-régression sur la reprise de session | `tests/shared/controller-session.contract.mjs` (16 tests, joués par les 3 ateliers) |
| 4 | Tests de non-régression sur le changement d'utilisateur | idem |
| 5 | Contrat DOM documenté et verrouillé | `browser/DOM_CONTRACT.md`, `REQUIRED_DOM_IDS` dans `runtime-contract.mjs`, `ui-contract.contract.mjs` |
| 7 | `atelier-core` source unique du runtime | `apps/*/js/core/` sont des copies générées, non versionnées (2026-11-30) |
| 8 | Contrôle anti-dérive core / apps | plus de dérive possible : copies régénérées à chaque `npm test` et `sync:app` ; `validate:app-sync` en CI |
| 10 | Configuration standard par atelier | `apps/*/js/app-config.js` + `deployment-config.json` ; la documentation d'ajout d'atelier passe dans l'issue 11 |
