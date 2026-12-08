// Données du tableau de contrôle des niveaux : niveau enregistré, score calculé, avis apprenants,
// proposition et alertes, pour chaque exercice d'un atelier.

import fs from "node:fs/promises";
import path from "node:path";
import { buildDataJs } from "../../atelier-core/scripts/build-data-js.mjs";
import {
  FEEDBACK_VALUES,
  computeDifficulty,
  emptyFeedbackCounts,
  proposeLevel,
  summarizeFeedback,
} from "../../atelier-core/catalog/difficulty.mjs";
import { countFeedbackByExercise, readFeedbackStore } from "../../atelier-core/catalog/feedback-store.mjs";
import { APP_LABELS, assertApp, readCatalog, readInactiveIds, writeCatalog } from "../../atelier-core/catalog/fs-store.mjs";
import { LEVELS, applyLevelChanges, isValidLevel } from "../../atelier-core/catalog/levels.mjs";

export function feedbackStorePath(root) {
  return path.join(root, "reports", "avis-apprenants.json");
}

// --- Avis envoyés en ligne (script Google de cloud-resume) ------------------------------------

async function readStatsEndpoint(root, app) {
  try {
    const raw = await fs.readFile(path.join(root, "apps", app, "deployment-config.json"), "utf8");
    const endpoint = String((JSON.parse(raw).cloudResume || {}).endpoint || "").trim();
    return /^https:\/\//i.test(endpoint) ? endpoint : "";
  } catch {
    return "";
  }
}

/** Lit les compteurs distants : { status: "ok" | "absent" | "erreur", exercises, message }. */
export async function fetchRemoteFeedback(root, app, { fetchImpl = globalThis.fetch, timeoutMs = 8000 } = {}) {
  const endpoint = await readStatsEndpoint(root, app);
  if (!endpoint || typeof fetchImpl !== "function") {
    return { status: "absent", exercises: {}, message: "Pas de script distant configuré (cloudResume.endpoint)." };
  }
  const url = new URL(endpoint);
  url.searchParams.set("stats", app);
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), timeoutMs);
  try {
    const response = await fetchImpl(url.toString(), { signal: abort.signal, redirect: "follow" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || data.ok !== true || typeof data.exercises !== "object") {
      throw new Error(data && data.error ? data.error : "réponse inattendue (script pas encore redéployé ?)");
    }
    return { status: "ok", exercises: data.exercises, message: "" };
  } catch (error) {
    const reason = error && error.name === "AbortError" ? "délai dépassé" : (error && error.message) || "erreur inconnue";
    return { status: "erreur", exercises: {}, message: `Avis en ligne indisponibles : ${reason}.` };
  } finally {
    clearTimeout(timer);
  }
}

/** Ajoute à `target` des compteurs reçus du script (valeurs inconnues ou négatives ignorées). */
function addRemoteCounts(target, remote) {
  if (!remote || typeof remote !== "object") return 0;
  const votes = Math.max(0, Math.trunc(Number(remote.votes) || 0));
  if (!votes) return 0;
  target.votes += votes;
  for (const [question, values] of Object.entries(FEEDBACK_VALUES)) {
    for (const value of values) {
      target[question][value] += Math.max(0, Math.trunc(Number(remote[question] && remote[question][value]) || 0));
    }
  }
  return votes;
}

export async function buildLevelsView(root, app, options = {}) {
  assertApp(app);
  const [catalog, inactive, store, remote] = await Promise.all([
    readCatalog(root, app),
    readInactiveIds(root, app),
    readFeedbackStore(feedbackStorePath(root)),
    fetchRemoteFeedback(root, app, options),
  ]);
  const feedbackByExercise = countFeedbackByExercise(store, app);
  let remoteVotes = 0;
  for (const [exerciseId, counts] of Object.entries(remote.exercises)) {
    if (!feedbackByExercise.has(exerciseId)) feedbackByExercise.set(exerciseId, emptyFeedbackCounts());
    remoteVotes += addRemoteCounts(feedbackByExercise.get(exerciseId), counts);
  }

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
    feedbackRemote: { status: remote.status, message: remote.message, votes: remoteVotes },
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
