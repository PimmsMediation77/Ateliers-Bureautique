// Estimation de la difficulté d'un exercice et proposition de niveau.
//
// Constat (analyse du 04/12/2026) : la longueur de l'énoncé et le nombre d'étapes ne sont pas
// corrélés au niveau clic-formation (les exercices débutants sont les plus guidés, donc les plus
// longs). Le score repose donc sur les **notions** mobilisées, avec des règles propres à chaque
// atelier. Il sert d'aide à la revue : le niveau enregistré dans le catalogue reste la décision.

import { MAX_LEVEL, MIN_LEVEL, clampLevel, isValidLevel } from "./levels.mjs";

/** Minuscules sans accents, pour comparer des textes Word (accentués) et Excel (souvent non accentués). */
export function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// Chaque règle : `level` = niveau minimal que la notion suggère (2 à 4).
// Les motifs s'appliquent au texte normalisé (minuscules, sans accents).
const RULES = {
  word: [
    { id: "puces", label: "Puces / numérotation", level: 2, pattern: /\bpuces?\b|numerotation/ },
    { id: "tabulations", label: "Tabulations", level: 2, pattern: /tabulation/ },
    { id: "bordures", label: "Bordures / trame", level: 2, pattern: /bordure|\btrame\b/ },
    { id: "retraits", label: "Retraits / interlignes", level: 2, pattern: /\bretraits?\b|interligne/ },
    { id: "colonnes", label: "Colonnes", level: 2, pattern: /mise en colonnes?|en (deux|trois|2|3) colonnes|colonnes de texte/ },
    { id: "objets", label: "Formes / zones de texte / WordArt", level: 2, pattern: /zone de texte|word ?art|lettrine|insere[rz]? (une|des|la) formes?|formes? automatiques?/ },
    { id: "images", label: "Images / habillage", level: 2, pattern: /habillage|rogn/ },
    { id: "entete", label: "En-tête / pied de page", level: 2, pattern: /en-tete|pied de page/ },
    { id: "tableau", label: "Tableau", level: 2, pattern: /\btableaux?\b/ },
    { id: "mise-en-page", label: "Marges / orientation", level: 2, pattern: /\bmarges?\b|orientation|paysage/ },
    { id: "smartart", label: "SmartArt", level: 2, pattern: /smart ?art/ },
    { id: "styles", label: "Styles", level: 3, pattern: /\bstyles? (titre|normal|predefini|rapide)|nouveau style|volet (des )?styles|modifie[rz]? (le|les) styles?|jeu de styles|appliquez (le|les) styles?/ },
    { id: "sections", label: "Sections", level: 3, pattern: /saut de section|\bsections?\b/ },
    { id: "multiniveau", label: "Liste à plusieurs niveaux", level: 3, pattern: /multi ?niveau|plusieurs niveaux/ },
    { id: "notes", label: "Notes de bas de page", level: 3, pattern: /note de bas|notes de bas|note de fin/ },
    { id: "liens", label: "Liens / signets / renvois", level: 3, pattern: /lien hypertexte|\bsignets?\b|\brenvois?\b/ },
    { id: "modeles", label: "Modèles", level: 3, pattern: /modele de document|\.dotx|nouveau modele|enregistre[rz]?[^.]{0,40}(comme|en tant que) modele/ },
    { id: "filigrane", label: "Filigrane", level: 3, pattern: /filigrane/ },
    { id: "publipostage", label: "Publipostage", level: 4, pattern: /publipostage|fusion et publipostage/ },
    { id: "tdm", label: "Table des matières / index", level: 4, pattern: /table des matieres|table des illustrations|\bindex\b/ },
    { id: "champs", label: "Champs / formulaires", level: 4, pattern: /insere[rz]? (un|des) champs?|champs? de formulaire|formulaire/ },
    { id: "revision", label: "Suivi des modifications", level: 4, pattern: /suivi des modifications|revision/ },
    { id: "macro", label: "Macros", level: 4, pattern: /\bmacros?\b|\bvba\b/ },
  ],
  excel: [
    { id: "formule", label: "Formules simples", level: 1, pattern: /formule|\bsomme\b|moyenne|\bmax\b|\bmin\b/ },
    { id: "pourcentage", label: "Pourcentages", level: 2, pattern: /pourcentage/ },
    { id: "graphique", label: "Graphiques", level: 2, pattern: /graphique/ },
    { id: "tri-filtre", label: "Tri / filtre", level: 2, pattern: /\btri(er|ez)?\b|filtre/ },
    { id: "mfc", label: "Mise en forme conditionnelle", level: 2, pattern: /mise en forme conditionnelle/ },
    { id: "si", label: "Fonction SI", level: 3, pattern: /\bsi\s*\(|fonction si\b/ },
    { id: "absolue", label: "Références absolues", level: 3, pattern: /\$[a-z]+\$?\d|reference absolue|references absolues/ },
    { id: "nb-si", label: "NB.SI / SOMME.SI", level: 3, pattern: /nb\.si|somme\.si|moyenne\.si/ },
    { id: "recherche", label: "RECHERCHEV / X", level: 3, pattern: /recherche[vhx]?\s*\(|recherchev|recherchex/ },
    { id: "feuilles", label: "Plusieurs feuilles", level: 3, pattern: /lier (des|les) feuilles|autre feuille|plusieurs feuilles/ },
    { id: "noms", label: "Cellules nommées", level: 3, pattern: /nommer (une|la|les) cellule|cellules? nommee|plage nommee/ },
    { id: "validation", label: "Validation des données", level: 3, pattern: /validation des donnees|liste deroulante/ },
    { id: "sous-totaux", label: "Sous-totaux / consolidation", level: 3, pattern: /sous-totau|consolidation/ },
    { id: "tcd", label: "Tableaux croisés dynamiques", level: 3, pattern: /tableaux? croises? dynamiques?|\btcd\b/ },
    { id: "dates", label: "Calculs de dates / heures", level: 3, pattern: /datedif|\bheures?\b.*calcul|calcul.*\bheures?\b/ },
    { id: "si-imbriques", label: "SI imbriqués / ET / OU", level: 4, pattern: /imbrique|\bet\s*\(|\bou\s*\(/ },
    { id: "index-equiv", label: "INDEX / EQUIV / DECALER", level: 4, pattern: /\bindex\s*\(|\bequiv\s*\(|fonction (equiv|decaler|indirect)|\bdecaler\s*\(|\bindirect\s*\(/ },
    { id: "macro", label: "Macros / VBA", level: 4, pattern: /\bmacros?\b|\bvba\b/ },
    { id: "controles", label: "Contrôles de formulaire / ActiveX", level: 4, pattern: /controles? de formulaire|activex/ },
    { id: "matriciel", label: "Calcul matriciel", level: 4, pattern: /matriciel/ },
    { id: "simulation", label: "Valeur cible / solveur", level: 4, pattern: /valeur cible|solveur/ },
  ],
  powerpoint: [
    { id: "images", label: "Images / WordArt", level: 2, pattern: /image|wordart/ },
    { id: "tableau", label: "Tableau / graphique", level: 2, pattern: /tableau|graphique/ },
    { id: "transition", label: "Transitions", level: 2, pattern: /transition/ },
    { id: "animation", label: "Animations", level: 3, pattern: /animation/ },
    { id: "masque", label: "Masque des diapositives", level: 3, pattern: /masque/ },
    { id: "media", label: "Vidéo / son", level: 3, pattern: /video|\bson\b|audio/ },
    { id: "navigation", label: "Liens / boutons d'action", level: 3, pattern: /lien hypertexte|bouton d'action|navigation/ },
    { id: "declencheur", label: "Déclencheurs / quiz", level: 4, pattern: /declencheur|\bquiz\b/ },
  ],
};

/** Au-delà de ce nombre de notions de niveau ≥ 2, l'exercice combine assez de savoir-faire pour monter d'un cran. */
const COMBINATION_THRESHOLD = 4;

export function getNotionRules(app) {
  return RULES[app] || [];
}

function exerciseText(exercise) {
  const ex = exercise || {};
  const parts = [
    ex.moduleNameClean || ex.moduleName,
    ex.title,
    ex.description,
    ex.preamble,
    ...(Array.isArray(ex.instructions) ? ex.instructions : []),
    ...(Array.isArray(ex.criteria) ? ex.criteria : []),
  ];
  return normalizeText(parts.filter(Boolean).join("\n"));
}

/**
 * Score calculé d'un exercice.
 * @returns {{ level: number, notions: Array<{ id: string, label: string, level: number }>, indicators: object }}
 */
export function computeDifficulty(exercise, app) {
  const text = exerciseText(exercise);
  const notions = getNotionRules(app)
    .filter((rule) => rule.pattern.test(text))
    .map(({ id, label, level }) => ({ id, label, level }));

  const maxNotion = notions.reduce((max, notion) => Math.max(max, notion.level), MIN_LEVEL);
  const combined = notions.filter((notion) => notion.level >= 2).length >= COMBINATION_THRESHOLD;
  const level = clampLevel(maxNotion + (combined ? 1 : 0));

  const instructions = Array.isArray(exercise && exercise.instructions) ? exercise.instructions : [];
  const scrapeImages = exercise && exercise.scrape && Array.isArray(exercise.scrape.resultImages)
    ? exercise.scrape.resultImages.length
    : 0;

  return {
    level,
    notions,
    indicators: {
      steps: instructions.length,
      words: text.split(/\s+/).filter(Boolean).length,
      resultImages: scrapeImages,
      hasWorkFile: Boolean(exercise && (exercise.workFileUrl || exercise.downloadUrl)),
      combined,
    },
  };
}

// --- Avis des apprenants -------------------------------------------------------------------

export const FEEDBACK_VALUES = Object.freeze({
  difficulty: ["easy", "adapted", "hard"],
  clarity: ["unclear", "medium", "clear"],
  autonomy: ["assisted", "partial", "independent"],
});

/** Nombre minimal d'avis avant d'en tenir compte dans la proposition. */
export const MIN_FEEDBACK_VOTES = 5;
/** Seuil de l'indice ressenti (−1 à +1) au-delà duquel on propose de changer d'un cran. */
export const FEEDBACK_SHIFT_THRESHOLD = 0.4;
/** Part d'avis « Pas clair » au-delà de laquelle l'énoncé est signalé. */
export const UNCLEAR_ALERT_RATIO = 0.4;

export function emptyFeedbackCounts() {
  const counts = { votes: 0 };
  for (const [question, values] of Object.entries(FEEDBACK_VALUES)) {
    counts[question] = Object.fromEntries(values.map((value) => [value, 0]));
  }
  return counts;
}

/** Ajoute un avis (entrée de progression.feedback) à des compteurs. Renvoie false si l'avis est invalide. */
export function addFeedbackToCounts(counts, entry) {
  if (!entry) return false;
  for (const [question, values] of Object.entries(FEEDBACK_VALUES)) {
    if (!values.includes(entry[question])) return false;
  }
  counts.votes += 1;
  for (const question of Object.keys(FEEDBACK_VALUES)) {
    counts[question][entry[question]] += 1;
  }
  return true;
}

/** Synthèse lisible des compteurs : parts (0 à 1) et indice ressenti (−1 = trop facile, +1 = difficile). */
export function summarizeFeedback(counts) {
  const votes = counts && counts.votes ? counts.votes : 0;
  if (!votes) {
    return { votes: 0, hardRatio: 0, easyRatio: 0, assistedRatio: 0, unclearRatio: 0, index: 0, reliable: false };
  }
  const ratio = (question, value) => (counts[question][value] || 0) / votes;
  const hardRatio = ratio("difficulty", "hard");
  const easyRatio = ratio("difficulty", "easy");
  const assistedRatio = ratio("autonomy", "assisted");
  const independentRatio = ratio("autonomy", "independent");
  const unclearRatio = ratio("clarity", "unclear");
  // Le ressenti de difficulté compte double ; l'autonomie le nuance.
  const raw = (2 * (hardRatio - easyRatio) + (assistedRatio - independentRatio)) / 3;
  const index = Math.round(Math.max(-1, Math.min(1, raw)) * 100) / 100;
  return {
    votes,
    hardRatio,
    easyRatio,
    assistedRatio,
    unclearRatio,
    index,
    reliable: votes >= MIN_FEEDBACK_VOTES,
  };
}

/**
 * Propose un niveau à partir du niveau enregistré, du score calculé et des avis.
 * La proposition ne change jamais le niveau de plus d'un cran à la fois.
 * @returns {{ level: number, reasons: string[], alerts: Array<{ code: string, label: string }> }}
 */
export function proposeLevel({ current, computed, feedback }) {
  const reasons = [];
  const alerts = [];
  const hasCurrent = isValidLevel(current);
  let level = hasCurrent ? current : computed;

  if (!hasCurrent) {
    alerts.push({ code: "manquant", label: "Niveau manquant" });
    reasons.push("Aucun niveau enregistré : le score calculé est proposé.");
  }

  const summary = feedback || summarizeFeedback(null);
  const unclear = summary.reliable && summary.unclearRatio >= UNCLEAR_ALERT_RATIO;
  if (unclear) {
    alerts.push({ code: "enonce", label: "Énoncé jugé peu clair" });
    reasons.push("Beaucoup d'apprenants trouvent l'énoncé peu clair : revoir l'énoncé avant de changer le niveau.");
  }

  if (summary.reliable && hasCurrent) {
    if (summary.index >= FEEDBACK_SHIFT_THRESHOLD && !unclear && current < MAX_LEVEL) {
      level = current + 1;
      alerts.push({ code: "ressenti-difficile", label: "Ressenti plus difficile" });
      reasons.push(`Avis apprenants nettement « difficile » (indice ${summary.index}).`);
    } else if (summary.index <= -FEEDBACK_SHIFT_THRESHOLD && current > MIN_LEVEL) {
      level = current - 1;
      alerts.push({ code: "ressenti-facile", label: "Ressenti plus facile" });
      reasons.push(`Avis apprenants nettement « trop facile » (indice ${summary.index}).`);
    }
  }

  if (hasCurrent && Math.abs(computed - current) >= 2) {
    alerts.push({ code: "ecart-calcul", label: "Écart avec le score calculé" });
    reasons.push(`Le score calculé (${computed}) s'écarte de 2 niveaux ou plus : à vérifier.`);
  }

  return { level, reasons, alerts };
}
