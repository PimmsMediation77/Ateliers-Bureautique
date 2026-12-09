(() => {
// Fonctions utilitaires partagées par la vue et ses sous-vues (échappement, typographie,
// dates, couleurs des thèmes, petits rendus HTML de la progression).
const SVG_NS = "http://www.w3.org/2000/svg";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Typographie française : espace insécable avant « : » et à l'intérieur des
// guillemets « ». Seuls les « : » suivis d'un espace (ou en fin de texte) sont
// concernés, pour ne pas toucher aux URL, heures (15:30) ni plages Excel (A1:B5).
function frenchTypography(value) {
  return String(value || "")
    .replace(/[ \u00a0\u202f]*:(?=\s|$)/g, "\u00a0:")
    .replace(/«[ \u00a0]*/g, "«\u00a0")
    .replace(/[ \u00a0]*»/g, "\u00a0»");
}

function shortDate(isoDay) {
  const parts = String(isoDay || "").split("-");
  if (parts.length !== 3) return "";
  return `${parts[2]}/${parts[1]}`;
}

// Repart directement sur la constante des couleurs sans la ligne fantôme
const THEME_COLORS = [
  { accent: "#2e6f76", soft: "#e8f3f5", track: "#d2e6ea" },
  { accent: "#8b6b4a", soft: "#f4eee6", track: "#e7d9c6" },
  { accent: "#3f7a52", soft: "#eaf4ed", track: "#d4e6db" },
  { accent: "#5f6f97", soft: "#eceff8", track: "#d7deee" },
  { accent: "#9a5f63", soft: "#f7ecec", track: "#ebd5d7" },
  { accent: "#5b7b45", soft: "#eef5e9", track: "#dce9d1" },
];

function hashText(value) {
  const text = String(value || "");
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function getThemeColors(themeKey) {
  const index = hashText(themeKey) % THEME_COLORS.length;
  return THEME_COLORS[index];
}

// Pour les thèmes longs, n'affiche qu'une fenêtre autour de l'exercice en cours,
// avec un « … » de chaque côté quand des exercices sont masqués.
function pickTrailWindow(steps, maxVisible = 10) {
  if (steps.length <= maxVisible) return steps;
  let anchor = steps.findIndex((step) => step.current);
  if (anchor < 0) anchor = steps.length - 1;
  const span = maxVisible - 2;
  const end = Math.min(steps.length, Math.max(0, anchor - Math.floor(span / 2)) + span);
  const start = Math.max(0, end - span);
  const visible = steps.slice(start, end);
  if (start > 0) visible.unshift({ gap: true });
  if (end < steps.length) visible.push({ gap: true });
  return visible;
}

// « 18 exercices terminés sur 42 · 🔥 3 jours d'affilée » (série masquée si nulle).
function formatProgressLine(vm) {
  const doneLabel = vm.completed > 1 ? "exercices terminés" : "exercice terminé";
  const parts = [`${vm.completed} ${doneLabel} sur ${vm.total}`];
  if (vm.streak > 0) parts.push(`🔥 ${vm.streak} ${vm.streak > 1 ? "jours" : "jour"} d'affilée`);
  return parts.join(" · ");
}

// Anneau de progression : le cercle « pathLength=100 » permet d'exprimer
// directement le pourcentage dans stroke-dasharray.
function renderProgressRing(percent) {
  const value = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
  const arc = value > 0
    ? `<circle class="progress-ring-value" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${value} 100"></circle>`
    : "";
  return `
    <svg class="progress-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="progress-ring-track" cx="60" cy="60" r="52" pathLength="100"></circle>
      ${arc}
    </svg>
    <span class="progress-ring-label" role="img" aria-label="${value} % des exercices terminés">
      <strong>${value} %</strong><small>terminé</small>
    </span>`;
}

// Échelle des paliers : paliers atteints pleins, palier actuel mis en avant.
function renderLevelScale(levels, currentLabel) {
  const list = Array.isArray(levels) ? levels : [];
  const currentIndex = list.findIndex((level) => level.label === currentLabel);
  return list
    .map((level, index) => {
      const classes = ["level-step"];
      if (index <= currentIndex) classes.push("is-reached");
      if (index === currentIndex) classes.push("is-current");
      const current = index === currentIndex ? ' aria-current="step"' : "";
      return `<li class="${classes.join(" ")}"${current}>${escapeHtml(level.label)}</li>`;
    })
    .join("");
}

// Niveau de difficulté d'un exercice (référentiel commun : packages/atelier-core/catalog/levels.mjs).
// Pastille « ●●○○ Intermédiaire » : points + mot, jamais la couleur seule.
const EXERCISE_LEVEL_NAMES = ["Débutant", "Intermédiaire", "Avancé", "Expert"];

function getExerciseLevelName(level) {
  const n = Number(level);
  return Number.isInteger(n) && n >= 1 && n <= EXERCISE_LEVEL_NAMES.length ? EXERCISE_LEVEL_NAMES[n - 1] : "";
}

function renderLevelBadge(level) {
  const name = getExerciseLevelName(level);
  if (!name) return "";
  const n = Number(level);
  const max = EXERCISE_LEVEL_NAMES.length;
  const dots = Array.from({ length: max }, (_, index) => (
    `<span class="level-badge-dot${index < n ? " is-on" : ""}"></span>`
  )).join("");
  const label = `Niveau ${n} sur ${max} : ${name}`;
  return `<span class="level-badge" data-level="${n}" role="img" aria-label="${escapeHtml(frenchTypography(label))}" title="${escapeHtml(frenchTypography(label))}">`
    + `<span class="level-badge-dots">${dots}</span><span class="level-badge-text">${escapeHtml(name)}</span></span>`;
}

// Niveau de l'apprenant (model.getLearnerLevel) : ce qu'il reste à faire pour valider un niveau.
function plural(count, word) {
  return `${count} ${word}${count > 1 ? "s" : ""}`;
}

function getLearnerLevelMissing(row) {
  if (!row) return "";
  const name = getExerciseLevelName(row.level);
  const missingDone = Math.max(0, row.goal - row.done);
  const missingAutonomy = Math.max(0, row.autonomyNeeded - row.autonomous);
  // Un avis déjà donné ne change plus : il manque assez d'exercices en autonomie, ceux-ci suffisent.
  if (missingAutonomy && missingAutonomy >= missingDone) {
    return `encore ${plural(missingAutonomy, "exercice")} de niveau ${name} à faire en autonomie`;
  }
  if (!missingDone) return "";
  const autonomyPart = missingAutonomy ? `, dont ${missingAutonomy} en autonomie` : "";
  return `encore ${plural(missingDone, "exercice")} de niveau ${name} à terminer${autonomyPart}`;
}

// Ligne courte : « Intermédiaire : 7 / 10 pour valider le niveau ».
function formatLearnerLevelProgress(row) {
  if (!row) return "";
  const name = getExerciseLevelName(row.level);
  if (row.done < row.goal) return `${name} : ${row.done} / ${row.goal} pour valider le niveau`;
  return `${name} : ${getLearnerLevelMissing(row)} pour valider le niveau`;
}

function getThemeStateLabel(percent) {
  if (percent >= 100) return "Terminé";
  if (percent > 0) return "En cours";
  return "À démarrer";
}

window.AtelierViewHelpers = {
  SVG_NS,
  escapeHtml,
  frenchTypography,
  shortDate,
  getThemeColors,
  pickTrailWindow,
  formatProgressLine,
  renderProgressRing,
  renderLevelScale,
  getThemeStateLabel,
  getExerciseLevelName,
  renderLevelBadge,
  getLearnerLevelMissing,
  formatLearnerLevelProgress,
};
})();
