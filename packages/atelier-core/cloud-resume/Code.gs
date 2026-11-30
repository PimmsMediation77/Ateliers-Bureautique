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

function doGet(e) {
  const params = (e && e.parameter) || {};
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
