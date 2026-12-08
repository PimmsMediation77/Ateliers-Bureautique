/**
 * Ateliers bureautique — « Reprendre mon atelier » depuis n'importe quel poste.
 *
 * Mémorise, pour chaque atelier (Word, Excel, PowerPoint) et chaque nom de
 * dossier utilisateur, le dernier exercice ouvert ou terminé.
 * Les données sont stockées dans les propriétés du script (aucune feuille).
 *
 * GET  ?app=Word&dossier=Fatima      → { ok: true, entry: {...} | null }
 * POST { app, folderName, exerciseId, exerciseNum, exerciseTitle, done, updatedAt }
 *
 * Recueille aussi, sans aucune donnée personnelle, les avis de fin d'exercice
 * (compteurs par exercice, lus par le tableau de contrôle des niveaux) :
 * GET  ?stats=word                    → { ok: true, app, exercises: { id: compteurs } }
 * POST { type: "feedback", app, exerciseId, difficulty, clarity, autonomy, previous }
 *
 * Mode d'emploi : voir README.md dans ce dossier.
 */

const MAX_TEXT_LENGTH = 160;
const KEY_PREFIX = "last:";
const RETENTION_DAYS = 365;
// Seuls les ateliers connus peuvent écrire (limite les écritures parasites).
const ALLOWED_APPS = ["word", "excel", "powerpoint"];

function normalizeKeyPart_(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 60);
}

function buildKey_(app, folderName) {
  const appKey = normalizeKeyPart_(app);
  const folderKey = normalizeKeyPart_(folderName);
  if (ALLOWED_APPS.indexOf(appKey) === -1 || !folderKey) return "";
  return KEY_PREFIX + appKey + ":" + folderKey;
}

function cleanText_(value) {
  return String(value == null ? "" : value).trim().slice(0, MAX_TEXT_LENGTH);
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// --- Avis de fin d'exercice (anonymes) -------------------------------------------------------
// Un compteur par exercice : « fb:<atelier>:<id exercice> » → { votes, difficulty, clarity, autonomy }.
// Aucun nom, dossier, date ni commentaire n'est reçu ni conservé.

const FEEDBACK_PREFIX = "fb:";
const FEEDBACK_VALUES = {
  difficulty: ["easy", "adapted", "hard"],
  clarity: ["unclear", "medium", "clear"],
  autonomy: ["assisted", "partial", "independent"],
};
const EXERCISE_ID_PATTERN = /^(ex|excel-ex|powerpoint-ex)-\d{1,4}$/;

function isValidAnswer_(answer) {
  if (!answer || typeof answer !== "object") return false;
  return Object.keys(FEEDBACK_VALUES).every(function (question) {
    return FEEDBACK_VALUES[question].indexOf(answer[question]) !== -1;
  });
}

function emptyFeedbackCounts_() {
  const counts = { votes: 0 };
  Object.keys(FEEDBACK_VALUES).forEach(function (question) {
    counts[question] = {};
    FEEDBACK_VALUES[question].forEach(function (value) {
      counts[question][value] = 0;
    });
  });
  return counts;
}

function applyAnswer_(counts, answer, delta) {
  counts.votes = Math.max(0, (counts.votes || 0) + delta);
  Object.keys(FEEDBACK_VALUES).forEach(function (question) {
    const bucket = counts[question] || (counts[question] = {});
    bucket[answer[question]] = Math.max(0, (bucket[answer[question]] || 0) + delta);
  });
}

// POST { type: "feedback", app, exerciseId, difficulty, clarity, autonomy, previous: {…} | null }
// `previous` : avis déjà envoyé pour cet exercice depuis ce poste, retiré avant d'ajouter le nouveau.
function recordFeedback_(body) {
  const app = normalizeKeyPart_(body.app);
  const exerciseId = String(body.exerciseId || "").trim();
  if (ALLOWED_APPS.indexOf(app) === -1 || !EXERCISE_ID_PATTERN.test(exerciseId) || !isValidAnswer_(body)) {
    return jsonResponse_({ ok: false, error: "avis-invalide" });
  }
  const key = FEEDBACK_PREFIX + app + ":" + exerciseId;

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    let counts = emptyFeedbackCounts_();
    try {
      counts = JSON.parse(props.getProperty(key) || "null") || counts;
    } catch (err) {
      counts = emptyFeedbackCounts_();
    }
    if (isValidAnswer_(body.previous)) applyAnswer_(counts, body.previous, -1);
    applyAnswer_(counts, body, 1);
    try {
      props.setProperty(key, JSON.stringify(counts));
    } catch (err) {
      purgerAnciennesEntrees();
      try {
        props.setProperty(key, JSON.stringify(counts));
      } catch (retryErr) {
        return jsonResponse_({ ok: false, error: "stockage-plein" });
      }
    }
  } finally {
    lock.releaseLock();
  }
  return jsonResponse_({ ok: true });
}

// GET ?stats=word → { ok, app, exercises: { "<id>": { votes, difficulty, clarity, autonomy } } }
function readFeedbackStats_(appParam) {
  const app = normalizeKeyPart_(appParam);
  if (ALLOWED_APPS.indexOf(app) === -1) return jsonResponse_({ ok: false, error: "parametres-manquants" });
  const prefix = FEEDBACK_PREFIX + app + ":";
  const all = PropertiesService.getScriptProperties().getProperties();
  const exercises = {};
  Object.keys(all).forEach(function (key) {
    if (key.indexOf(prefix) !== 0) return;
    try {
      exercises[key.slice(prefix.length)] = JSON.parse(all[key]);
    } catch (err) {
      // entrée illisible : ignorée
    }
  });
  return jsonResponse_({ ok: true, app: app, exercises: exercises });
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.stats) return readFeedbackStats_(params.stats);
  const key = buildKey_(params.app, params.dossier);
  if (!key) return jsonResponse_({ ok: false, error: "parametres-manquants" });

  const raw = PropertiesService.getScriptProperties().getProperty(key);
  let entry = null;
  if (raw) {
    try {
      entry = JSON.parse(raw);
    } catch (err) {
      entry = null;
    }
  }
  return jsonResponse_({ ok: true, entry: entry });
}

function doPost(e) {
  let body = null;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || "");
  } catch (err) {
    return jsonResponse_({ ok: false, error: "json-invalide" });
  }
  if (!body || typeof body !== "object") return jsonResponse_({ ok: false, error: "json-invalide" });
  if (body.type === "feedback") return recordFeedback_(body);

  const key = buildKey_(body.app, body.folderName);
  const exerciseId = cleanText_(body.exerciseId);
  if (!key || !exerciseId) return jsonResponse_({ ok: false, error: "parametres-manquants" });

  const entry = {
    app: cleanText_(body.app),
    folderName: cleanText_(body.folderName),
    exerciseId: exerciseId,
    exerciseNum: cleanText_(body.exerciseNum),
    exerciseTitle: cleanText_(body.exerciseTitle),
    done: body.done === true,
    updatedAt: new Date().toISOString(),
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    try {
      props.setProperty(key, JSON.stringify(entry));
    } catch (err) {
      // Stockage plein (~500 Ko au total) : on purge les entrées anciennes et on réessaie une fois.
      purgerAnciennesEntrees();
      try {
        props.setProperty(key, JSON.stringify(entry));
      } catch (retryErr) {
        return jsonResponse_({ ok: false, error: "stockage-plein" });
      }
    }
  } finally {
    lock.releaseLock();
  }
  return jsonResponse_({ ok: true });
}

/**
 * À lancer UNE fois à la main depuis l'éditeur Apps Script :
 * programme `purgerAnciennesEntrees` le 1er de chaque mois (sans doublon).
 */
function installerPurgeMensuelle() {
  const existing = ScriptApp.getProjectTriggers().filter(function (trigger) {
    return trigger.getHandlerFunction() === "purgerAnciennesEntrees";
  });
  if (existing.length) {
    Logger.log("Déclencheur déjà présent.");
    return;
  }
  ScriptApp.newTrigger("purgerAnciennesEntrees").timeBased().onMonthDay(1).atHour(3).create();
  Logger.log("Déclencheur mensuel créé.");
}

/**
 * À lancer à la main ou via un déclencheur mensuel :
 * supprime les entrées plus anciennes que RETENTION_DAYS jours.
 */
function purgerAnciennesEntrees() {
  const props = PropertiesService.getScriptProperties();
  const all = props.getProperties();
  const limit = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
  let removed = 0;
  Object.keys(all).forEach(function (key) {
    if (key.indexOf(KEY_PREFIX) !== 0) return;
    let updatedAt = 0;
    try {
      updatedAt = Date.parse(JSON.parse(all[key]).updatedAt) || 0;
    } catch (err) {
      updatedAt = 0;
    }
    if (updatedAt < limit) {
      props.deleteProperty(key);
      removed += 1;
    }
  });
  Logger.log(removed + " entree(s) supprimee(s).");
}
