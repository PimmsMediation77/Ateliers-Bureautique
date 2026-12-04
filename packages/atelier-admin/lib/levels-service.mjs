// Données du tableau de contrôle des niveaux : niveau enregistré, score calculé, avis apprenants,
// proposition et alertes, pour chaque exercice d'un atelier.

import path from "node:path";
import { buildDataJs } from "../../atelier-core/scripts/build-data-js.mjs";
import { computeDifficulty, proposeLevel, summarizeFeedback } from "../../atelier-core/catalog/difficulty.mjs";
import { countFeedbackByExercise, readFeedbackStore } from "../../atelier-core/catalog/feedback-store.mjs";
import { APP_LABELS, assertApp, readCatalog, readInactiveIds, writeCatalog } from "../../atelier-core/catalog/fs-store.mjs";
import { LEVELS, applyLevelChanges, isValidLevel } from "../../atelier-core/catalog/levels.mjs";

export function feedbackStorePath(root) {
  return path.join(root, "reports", "avis-apprenants.json");
}

export async function buildLevelsView(root, app) {
  assertApp(app);
  const [catalog, inactive, store] = await Promise.all([
    readCatalog(root, app),
    readInactiveIds(root, app),
    readFeedbackStore(feedbackStorePath(root)),
  ]);
  const feedbackByExercise = countFeedbackByExercise(store, app);

  const modules = (catalog.modules || [])
    .slice()
    .sort((a, b) => (a.sectionOrder - b.sectionOrder) || (a.orderInSection - b.orderInSection))
    .map((mod) => ({
      id: mod.id,
      name: mod.cleanName || mod.name || mod.id,
      section: mod.section || "",
      active: !inactive.modules.has(mod.id),
    }));
  const moduleOrder = new Map(modules.map((mod, index) => [mod.id, index]));

  const rows = (catalog.exercises || [])
    .slice()
    .sort((a, b) => ((moduleOrder.get(a.moduleId) ?? 999) - (moduleOrder.get(b.moduleId) ?? 999)) || (a.num - b.num))
    .map((exercise) => {
      const current = Number(exercise.level) || 0;
      const computed = computeDifficulty(exercise, app);
      const feedback = summarizeFeedback(feedbackByExercise.get(exercise.id));
      const proposal = proposeLevel({ current, computed: computed.level, feedback });
      return {
        id: exercise.id,
        moduleId: exercise.moduleId,
        num: exercise.num,
        title: exercise.title || "",
        pageUrl: exercise.pageUrl || "",
        active: !inactive.exercises.has(exercise.id) && !inactive.modules.has(exercise.moduleId),
        level: isValidLevel(current) ? current : null,
        levelLabel: exercise.levelLabel || null,
        computed: { level: computed.level, notions: computed.notions, indicators: computed.indicators },
        feedback,
        proposal,
      };
    });

  return {
    app,
    appLabel: APP_LABELS[app],
    levels: LEVELS,
    modules,
    rows,
    feedbackTotal: rows.reduce((sum, row) => sum + row.feedback.votes, 0),
    feedbackUpdatedAt: store.updatedAt || null,
  };
}

const DATA_GLOBALS = { word: "WORD_ATELIER_DATA", excel: "EXCEL_ATELIER_DATA", powerpoint: "POWERPOINT_ATELIER_DATA" };

/**
 * Enregistre des niveaux dans exercises.structured.json (levelLabel dérivé du référentiel)
 * puis régénère data/exercises.js. Rien n'est écrit si une seule modification est invalide.
 */
export async function saveLevels(root, app, changes) {
  assertApp(app);
  const catalog = await readCatalog(root, app);
  const { applied, errors } = applyLevelChanges(catalog, changes);
  if (errors.length) return { ok: false, applied: [], errors };
  if (applied.length) {
    await writeCatalog(root, app, catalog);
    await buildDataJs({
      root: path.join(root, "apps", app),
      globalName: DATA_GLOBALS[app],
      source: "data/exercises.structured.json",
      logger: { log() {} },
    });
  }
  return { ok: true, applied, errors: [] };
}
