# Backlog technique

Backlog transverse (socle `atelier-core`, outillage). Revu le 2026-11-30 : les 11 issues de juin 2026 ont ete confrontees au code. Le texte d'origine reste dans l'historique Git (`git log -p -- docs/BACKLOG.md`).

Autres backlogs, volontairement separes :

- contenu pedagogique Word (exercices WordArt, ClipArt, captures Word 2024...) : [apps/word/docs/modernisation-2024/BACKLOG.md](../apps/word/docs/modernisation-2024/BACKLOG.md) et [ISSUES_GITHUB.md](../apps/word/docs/modernisation-2024/ISSUES_GITHUB.md)
- chantiers issus des audits structurels : [AUDIT_RESTANT.md](AUDIT_RESTANT.md)

## Ouvert

### 6 - Finir la migration du vocabulaire specifique a Word (P2, partiel)

- Fait : le core utilise `workFileUrl` et `exercise-workfile-btn`.
- Reste : les 3 `exercises.structured.json` utilisent encore `docxUrl` ; le core garde l'alias `docxUrl` (4 occurrences) et une trace de `exercise-docx-btn` (1).
- Critere de fin : donnees migrees vers `workFileUrl`, alias supprimes du core, tests verts. Attention : `AGENTS.md` parle encore de `docxUrl` / `downloadUrl`, a mettre a jour en meme temps.

### 9 - Extraire les modules metier du controleur partage (P2, en cours)

- Fait : `home.js`, `progress.js`, `session.js`, `profile.js`, `user-setup.js`, `workfile.js`, `cloud-resume.js`...
- Reste : `controller.js` fait encore ~1 440 lignes et `view.js` ~1 890 (voir audit du 2026-11-27, §4).
- Critere de fin : chaque sous-domaine (utilisateur, reprise/navigation, progression, fichier de travail) dans son module, comportement inchange.

### 11 - Documenter l'ajout d'un nouvel atelier (P3, reprend la fin de l'issue 10)

- Le mecanisme existe : `js/app-config.js` + `deployment-config.json` + wrappers `scripts/*.mjs` + contrats de test partages.
- Reste : une fiche « Ajouter un atelier » (fichiers a copier, noms globaux, `runtime-contract`, tests, CI, `release-all.sh`), validee en relisant PowerPoint comme dernier atelier ajoute.

## Clos

| # | Sujet | Preuve dans le depot |
|---|-------|----------------------|
| 1 | Comportement au `refresh` identique Word / Excel | runtime unique `packages/atelier-core/browser/` ; test « restores exercise route and session after refresh » |
| 2 | Changement d'utilisateur identique Word / Excel | meme runtime ; tests « switches to the selected saved user », « restores the switched user after refresh » |
| 3 | Tests de non-regression sur la reprise de session | `tests/shared/controller-session.contract.mjs` (16 tests, joues par les 3 ateliers) |
| 4 | Tests de non-regression sur le changement d'utilisateur | idem |
| 5 | Contrat DOM documente et verrouille | `browser/DOM_CONTRACT.md`, `REQUIRED_DOM_IDS` dans `runtime-contract.mjs`, `ui-contract.contract.mjs` |
| 7 | `atelier-core` source unique du runtime | `apps/*/js/core/` sont des copies generees, non versionnees (2026-11-30) |
| 8 | Controle anti-derive core / apps | plus de derive possible : copies regenerees a chaque `npm test` et `sync:app` ; `validate:app-sync` en CI |
| 10 | Configuration standard par atelier | `apps/*/js/app-config.js` + `deployment-config.json` ; la documentation d'ajout d'atelier passe dans l'issue 11 |
