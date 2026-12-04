// Référentiel unique des niveaux de difficulté, partagé par les trois ateliers.
// Le chiffre `level` fait foi ; `levelLabel` en est dérivé (voir FEATURE_ADMIN_CATALOGUE.md).

export const LEVELS = Object.freeze([
  Object.freeze({ level: 1, name: "Débutant", label: "🟢 Débutant ⭐" }),
  Object.freeze({ level: 2, name: "Intermédiaire", label: "🟡 Intermédiaire ⭐⭐" }),
  Object.freeze({ level: 3, name: "Avancé", label: "🟠 Avancé ⭐⭐⭐" }),
  Object.freeze({ level: 4, name: "Expert", label: "🔴 Expert ⭐⭐⭐⭐" }),
]);

export const MIN_LEVEL = 1;
export const MAX_LEVEL = LEVELS.length;

export function isValidLevel(value) {
  return Number.isInteger(value) && value >= MIN_LEVEL && value <= MAX_LEVEL;
}

export function clampLevel(value) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return MIN_LEVEL;
  return Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, n));
}

export function getLevel(level) {
  return LEVELS.find((entry) => entry.level === level) || null;
}

export function levelLabel(level) {
  const entry = getLevel(level);
  return entry ? entry.label : null;
}

/**
 * Applique des changements de niveau au catalogue (objet issu de exercises.structured.json).
 * Modifie `catalog` en place et renvoie la liste des changements réellement appliqués.
 * @param {object} catalog
 * @param {Array<{ id: string, level: number }>} changes
 */
export function applyLevelChanges(catalog, changes) {
  const exercises = Array.isArray(catalog && catalog.exercises) ? catalog.exercises : [];
  const byId = new Map(exercises.map((ex) => [ex.id, ex]));
  const applied = [];
  const errors = [];

  for (const change of Array.isArray(changes) ? changes : []) {
    const id = change && String(change.id || "");
    const level = change && Number(change.level);
    const exercise = byId.get(id);
    if (!exercise) {
      errors.push(`Exercice inconnu : ${id || "(vide)"}`);
      continue;
    }
    if (!isValidLevel(level)) {
      errors.push(`Niveau invalide pour ${id} : ${change.level}`);
      continue;
    }
    const label = levelLabel(level);
    if (exercise.level === level && exercise.levelLabel === label) continue;
    applied.push({ id, from: exercise.level, to: level });
    exercise.level = level;
    exercise.levelLabel = label;
  }

  return { applied, errors };
}
