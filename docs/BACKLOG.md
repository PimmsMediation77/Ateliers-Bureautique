# Backlog technique

Backlog transverse (socle `atelier-core`, outillage). Revu le 2026-11-30 : les 11 issues de juin 2026 ont été confrontées au code. Le texte d'origine reste dans l'historique Git (`git log -p -- docs/BACKLOG.md`).

Autres backlogs, volontairement séparés :

- contenu pédagogique Word (exercices WordArt, ClipArt, captures Word 2024...) : [apps/word/docs/modernisation-2024/BACKLOG.md](../apps/word/docs/modernisation-2024/BACKLOG.md) et [ISSUES_GITHUB.md](../apps/word/docs/modernisation-2024/ISSUES_GITHUB.md)
- chantiers issus des audits structurels : [AUDIT_RESTANT.md](AUDIT_RESTANT.md)

## Ouvert

### 9 - Extraire les modules métier du contrôleur partagé (P2, en cours)

- Fait : `home.js`, `progress.js`, `session.js`, `profile.js`, `user-setup.js`, `workfile.js`, `cloud-resume.js`... ; le 2026-11-30 : `alternate-progress.js`, `identity-check.js`, `exercise-feedback.js`, rappels regroupés dans `reminder-modal.js` (contrôleur 1 590 → 1 037 lignes, tests unitaires ajoutés pour chaque module)
- Fait aussi le 2026-12-01 pour la vue : `view-helpers.js`, `view-progress.js`, `view-help-modal.js`, `view-image-viewer.js` (vue 1 930 → 1 062 lignes ; HTML rendu comparé avant/après dans Chrome sur les 3 ateliers, identique).
- Reste (facultatif) : la page exercice (`renderExercise`, étapes, onglets, images, téléchargements) forme encore l'essentiel de `view.js` ; dans `controller.js`, le démarrage et la résolution de session restent volontairement groupés.
- Critère de fin : chaque sous-domaine (utilisateur, reprise/navigation, progression, fichier de travail) dans son module, comportement inchangé.

## Clos

| # | Sujet | Preuve dans le dépôt |
|---|-------|----------------------|
| 1 | Comportement au `refresh` identique Word / Excel | runtime unique `packages/atelier-core/browser/` ; test « restores exercise route and session after refresh » |
| 2 | Changement d'utilisateur identique Word / Excel | même runtime ; tests « switches to the selected saved user », « restores the switched user after refresh » |
| 3 | Tests de non-régression sur la reprise de session | `tests/shared/controller-session.contract.mjs` (16 tests, joués par les 3 ateliers) |
| 4 | Tests de non-régression sur le changement d'utilisateur | idem |
| 5 | Contrat DOM documenté et verrouillé | `browser/DOM_CONTRACT.md`, `REQUIRED_DOM_IDS` dans `runtime-contract.mjs`, `ui-contract.contract.mjs` |
| 6 | Vocabulaire spécifique à Word retiré | données des 3 ateliers en `workFileUrl` (2026-11-30) ; alias `docxUrl` et repli `exercise-docx-btn` retirés du core ; scripts d'assets et de maintenance renommés ; `AGENTS.md` à jour |
| 7 | `atelier-core` source unique du runtime | `apps/*/js/core/` sont des copies générées, non versionnées (2026-11-30) |
| 8 | Contrôle anti-dérive core / apps | plus de dérive possible : copies régénérées à chaque `npm test` et `sync:app` ; `validate:app-sync` en CI |
| 10 | Configuration standard par atelier | `apps/*/js/app-config.js` + `deployment-config.json` ; la documentation d'ajout d'atelier passe dans l'issue 11 |
| 11 | Documenter l'ajout d'un nouvel atelier | [AJOUTER_UN_ATELIER.md](AJOUTER_UN_ATELIER.md) (2026-11-30), établi en relisant l'ajout de PowerPoint |
