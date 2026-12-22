/**
 * Ateliers bureautique — « Reprendre mon atelier » depuis n'importe quel poste.
 *
 * Mémorise, pour chaque atelier (Word, Excel, PowerPoint) et chaque nom de
 * dossier utilisateur, le dernier exercice ouvert ou terminé.
 * Ces données de reprise sont stockées dans les propriétés du script.
 *
 * GET  ?app=Word&dossier=Fatima      → { ok: true, entry: {...} | null }
 * POST { app, folderName, exerciseId, exerciseNum, exerciseTitle, done, stats, completedNow, poste }
 *
 * Tableau de bord /admin (anonymisé) : `stats` et `completedNow` sont rangés dans une feuille
 * Google sous un code (empreinte salée du nom de dossier), jamais sous le nom. Lecture protégée
 * par mot de passe :
 * POST { type: "dashboard", password } → { ok: true, users: [...], journal: [...] }
 * À l'ouverture d'un dossier, bilan et rattrapage de l'historique (sans toucher à la reprise) :
 * POST { type: "snapshot", app, folderName, stats, history, poste }
 * `poste` : nom du poste de travail (numéro interne ou code « P-4F2A »), affiché en « Dernier poste ».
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

// Nom du poste de travail (voir browser/cloud-resume.js) : court, sans balise.
function cleanWorkstation_(value) {
  return cleanText_(value).replace(/[<>]/g, "").slice(0, 30);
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
  if (body.type === "dashboard") return jsonResponse_(readDashboard_(body));
  if (body.type === "snapshot") return recordSnapshot_(body);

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
    poste: cleanWorkstation_(body.poste),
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
    // Tableau de bord : un échec (feuille absente, quota) ne doit jamais bloquer la reprise.
    try {
      recordDashboard_(entry.app, entry.folderName, body.stats, body.completedNow, [], entry.poste);
    } catch (err) {
      Logger.log("Tableau de bord : " + err);
    }
  } finally {
    lock.releaseLock();
  }
  return jsonResponse_({ ok: true });
}

// --- Tableau de bord /admin (anonymisé) ------------------------------------------------------
// La feuille ne contient jamais de nom : chaque usager y est un code « 7F3A-9C21 », empreinte du nom
// de dossier avec un sel secret (propriété PSEUDO_SALT, créée automatiquement). Sans le sel, on ne
// peut pas retrouver un prénom en essayant des noms. Le même dossier garde le même code partout.

const SHEET_ID_PROP = "TABLEAU_SHEET_ID";
const SALT_PROP = "PSEUDO_SALT";
const PASSWORD_PROP = "ADMIN_PASSWORD";
const SNAPSHOT_SHEET = "Usagers";
const JOURNAL_SHEET = "Journal";
const SNAPSHOT_HEADERS = ["Code", "Atelier", "Mise à jour", "Exercices faits", "Total", "Niveau validé", "Détails"];
const JOURNAL_HEADERS = ["Date", "Code", "Atelier", "Exercice", "Niveau de l'exercice", "Autonomie", "Difficulté"];
const MAX_ADMIN_FAILURES = 10;
const ADMIN_LOCK_SECONDS = 900;
const MAX_COMPLETED_PER_PUSH = 50;
const MAX_HISTORY_PER_PUSH = 1000;

// À appeler sous verrou (le sel est créé au premier usage).
function pseudonym_(folderName) {
  const folderKey = normalizeKeyPart_(folderName);
  if (!folderKey) return "";
  const props = PropertiesService.getScriptProperties();
  let salt = props.getProperty(SALT_PROP);
  if (!salt) {
    salt = Utilities.getUuid();
    props.setProperty(SALT_PROP, salt);
  }
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    salt + ":" + folderKey,
    Utilities.Charset.UTF_8
  );
  const hex = digest.slice(0, 4).map(function (byte) {
    return ("0" + ((byte + 256) % 256).toString(16)).slice(-2);
  }).join("").toUpperCase();
  return hex.slice(0, 4) + "-" + hex.slice(4);
}

function clampInt_(value, max) {
  const number = Math.floor(Number(value) || 0);
  return Math.max(0, Math.min(max, number));
}

function oneOf_(value, allowed) {
  return allowed.indexOf(value) !== -1 ? value : "";
}

function sanitizeStats_(stats) {
  if (!stats || typeof stats !== "object") return null;
  const current = stats.currentLevel && typeof stats.currentLevel === "object" ? stats.currentLevel : null;
  const autonomy = stats.autonomy && typeof stats.autonomy === "object" ? stats.autonomy : {};
  return {
    completed: clampInt_(stats.completed, 5000),
    total: clampInt_(stats.total, 5000),
    validatedLevel: clampInt_(stats.validatedLevel, 4),
    currentLevel: current
      ? {
        level: clampInt_(current.level, 4),
        done: clampInt_(current.done, 5000),
        goal: clampInt_(current.goal, 5000),
        autonomous: clampInt_(current.autonomous, 5000),
        autonomyNeeded: clampInt_(current.autonomyNeeded, 5000),
      }
      : null,
    autonomy: {
      independent: clampInt_(autonomy.independent, 5000),
      partial: clampInt_(autonomy.partial, 5000),
      assisted: clampInt_(autonomy.assisted, 5000),
    },
    firstActivity: /^\d{4}-\d{2}-\d{2}$/.test(String(stats.firstActivity || "")) ? stats.firstActivity : "",
    activeDays: clampInt_(stats.activeDays, 5000),
    themes: (Array.isArray(stats.themes) ? stats.themes.slice(0, 60) : []).map(function (theme) {
      return {
        name: cleanText_(theme && theme.name).slice(0, 80),
        done: clampInt_(theme && theme.done, 5000),
        total: clampInt_(theme && theme.total, 5000),
      };
    }),
  };
}

function sanitizeCompleted_(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, MAX_COMPLETED_PER_PUSH).filter(function (item) {
    return item && EXERCISE_ID_PATTERN.test(String(item.exerciseId || ""));
  }).map(function (item) {
    return {
      exerciseId: String(item.exerciseId),
      level: clampInt_(item.level, 4),
      autonomy: oneOf_(item.autonomy, FEEDBACK_VALUES.autonomy),
      difficulty: oneOf_(item.difficulty, FEEDBACK_VALUES.difficulty),
    };
  });
}

function getDashboardSheets_() {
  const id = PropertiesService.getScriptProperties().getProperty(SHEET_ID_PROP);
  if (!id) return null;
  const spreadsheet = SpreadsheetApp.openById(id);
  const snapshot = spreadsheet.getSheetByName(SNAPSHOT_SHEET);
  const journal = spreadsheet.getSheetByName(JOURNAL_SHEET);
  return snapshot && journal ? { snapshot: snapshot, journal: journal } : null;
}

// Les cellules sont au format texte (voir installerTableauDeBord) ; une date convertie par
// Sheets est remise au format ISO.
function cellText_(value) {
  if (value instanceof Date) return value.toISOString();
  return String(value == null ? "" : value);
}

// Historique envoyé à l'ouverture d'un dossier : exercices terminés avec leur jour.
function sanitizeHistory_(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, MAX_HISTORY_PER_PUSH).filter(function (item) {
    return item
      && EXERCISE_ID_PATTERN.test(String(item.exerciseId || ""))
      && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date || ""));
  }).map(function (item) {
    return {
      exerciseId: String(item.exerciseId),
      date: String(item.date),
      level: clampInt_(item.level, 4),
      autonomy: oneOf_(item.autonomy, FEEDBACK_VALUES.autonomy),
      difficulty: oneOf_(item.difficulty, FEEDBACK_VALUES.difficulty),
    };
  });
}

// Exercices déjà présents dans le journal pour ce code et cet atelier.
function journalExerciseIds_(journal, code, appKey) {
  const known = {};
  const lastRow = journal.getLastRow();
  if (lastRow < 2) return known;
  journal.getRange(2, 2, lastRow - 1, 3).getValues().forEach(function (row) {
    if (cellText_(row[0]) === code && cellText_(row[1]) === appKey) known[cellText_(row[2])] = true;
  });
  return known;
}

// POST { type: "snapshot", app, folderName, stats, history } : envoyé à l'ouverture d'un dossier.
// Ne modifie pas la reprise du dernier exercice.
function recordSnapshot_(body) {
  if (!buildKey_(body.app, body.folderName)) return jsonResponse_({ ok: false, error: "parametres-manquants" });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    recordDashboard_(body.app, body.folderName, body.stats, [], body.history, cleanWorkstation_(body.poste));
  } catch (err) {
    Logger.log("Tableau de bord : " + err);
  } finally {
    lock.releaseLock();
  }
  return jsonResponse_({ ok: true });
}

// À appeler sous verrou.
// `rawHistory` : rattrapage du journal. N'est relu que si le dossier compte plus d'exercices terminés
// que lors du dernier rattrapage (`backfilledCount`), et seuls les exercices absents du journal sont
// ajoutés : pas de doublon quand l'usager rouvre son dossier ou change de poste.
// `poste` : poste de travail de l'envoi, rangé dans « Détails » (poste, posteAt). Vide pour un
// atelier d'avant cette version : le poste déjà connu est gardé.
function recordDashboard_(app, folderName, rawStats, rawCompleted, rawHistory, poste) {
  const appKey = normalizeKeyPart_(app);
  const stats = sanitizeStats_(rawStats);
  const completed = sanitizeCompleted_(rawCompleted);
  const history = stats ? sanitizeHistory_(rawHistory) : [];
  if (!stats && !completed.length) return;
  const sheets = getDashboardSheets_();
  if (!sheets) return;
  const code = pseudonym_(folderName);
  if (!code || ALLOWED_APPS.indexOf(appKey) === -1) return;
  const now = new Date().toISOString();

  if (completed.length) {
    const rows = completed.map(function (item) {
      return [now, code, appKey, item.exerciseId, item.level || "", item.autonomy, item.difficulty];
    });
    sheets.journal.getRange(sheets.journal.getLastRow() + 1, 1, rows.length, JOURNAL_HEADERS.length).setValues(rows);
  }

  if (!stats) return;
  const sheet = sheets.snapshot;
  const lastRow = sheet.getLastRow();
  const keys = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, SNAPSHOT_HEADERS.length).getValues() : [];
  let rowIndex = -1;
  for (let i = 0; i < keys.length; i += 1) {
    if (cellText_(keys[i][0]) === code && cellText_(keys[i][1]) === appKey) {
      rowIndex = i + 2;
      break;
    }
  }
  let previous = null;
  if (rowIndex > 0) {
    try {
      previous = JSON.parse(cellText_(keys[rowIndex - 2][6]));
    } catch (err) {
      previous = null;
    }
  }
  let backfilledCount = previous && Number(previous.backfilledCount) > 0 ? Number(previous.backfilledCount) : 0;

  if (history.length > backfilledCount) {
    const known = journalExerciseIds_(sheets.journal, code, appKey);
    const rows = history.filter(function (item) {
      return !known[item.exerciseId];
    }).map(function (item) {
      return [item.date + "T12:00:00.000Z", code, appKey, item.exerciseId, item.level || "", item.autonomy, item.difficulty];
    });
    if (rows.length) {
      sheets.journal.getRange(sheets.journal.getLastRow() + 1, 1, rows.length, JOURNAL_HEADERS.length).setValues(rows);
    }
    backfilledCount = history.length;
  }

  // Un poste avec moins d'exercices (nouveau poste, dossier vide) ne fait pas reculer le bilan :
  // seules la date d'activité et la marque de rattrapage sont mises à jour.
  if (rowIndex > 0 && previous && stats.completed < (Number(keys[rowIndex - 2][3]) || 0)) {
    previous.backfilledCount = backfilledCount;
    if (poste) {
      previous.poste = poste;
      previous.posteAt = now;
    }
    sheet.getRange(rowIndex, 3).setValue(now);
    sheet.getRange(rowIndex, 7).setValue(JSON.stringify(previous));
    return;
  }
  stats.backfilledCount = backfilledCount;
  if (poste) {
    stats.poste = poste;
    stats.posteAt = now;
  } else if (previous && previous.poste) {
    stats.poste = cleanWorkstation_(previous.poste);
    stats.posteAt = cleanText_(previous.posteAt);
  }
  const row = [code, appKey, now, stats.completed, stats.total, stats.validatedLevel, JSON.stringify(stats)];
  if (rowIndex > 0) {
    sheet.getRange(rowIndex, 1, 1, row.length).setValues([row]);
  } else {
    sheet.getRange(lastRow + 1, 1, 1, row.length).setValues([row]);
  }
}

/**
 * Réglage du mot de passe de /admin (la liste des propriétés de l'éditeur est en lecture seule
 * au-delà de 50 propriétés) :
 * 1. écrire le mot de passe entre les guillemets de NOUVEAU_MOT_DE_PASSE, enregistrer ;
 * 2. choisir la fonction `reglerMotDePasseAdmin`, Exécuter ;
 * 3. remettre "" entre les guillemets et enregistrer AVANT de déployer.
 */
const NOUVEAU_MOT_DE_PASSE = "";

function reglerMotDePasseAdmin() {
  const password = String(NOUVEAU_MOT_DE_PASSE || "");
  if (password.length < 8) {
    Logger.log("Mot de passe absent ou trop court (8 caractères minimum) : rien n'a changé.");
    return;
  }
  PropertiesService.getScriptProperties().setProperty(PASSWORD_PROP, password);
  CacheService.getScriptCache().remove("admin-fails");
  Logger.log("Mot de passe enregistré. Remettez maintenant NOUVEAU_MOT_DE_PASSE = \"\" et enregistrez.");
}

function checkAdminPassword_(password) {
  const cache = CacheService.getScriptCache();
  const failures = Number(cache.get("admin-fails")) || 0;
  if (failures >= MAX_ADMIN_FAILURES) return "trop-d-essais";
  const expected = PropertiesService.getScriptProperties().getProperty(PASSWORD_PROP);
  if (!expected) return "mot-de-passe-non-configure";
  if (String(password || "") !== expected) {
    cache.put("admin-fails", String(failures + 1), ADMIN_LOCK_SECONDS);
    return "mot-de-passe-incorrect";
  }
  return "";
}

// POST { type: "dashboard", password } → usagers (codes) par atelier + journal des exercices terminés.
function readDashboard_(body) {
  const error = checkAdminPassword_(body.password);
  if (error) return { ok: false, error: error };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const users = {};
    const ensureApp = function (code, app) {
      const user = users[code] || (users[code] = { code: code, apps: {} });
      return user.apps[app] || (user.apps[app] = {
        lastActivity: "", lastExercise: null, stats: null, lastWorkstation: "", lastWorkstationAt: "",
      });
    };
    // Dernier poste : le plus récent entre la reprise (exercice) et le bilan (ouverture du dossier).
    const touchWorkstation = function (target, poste, date) {
      const name = cleanWorkstation_(poste);
      if (!name || !date || date < target.lastWorkstationAt) return;
      target.lastWorkstation = name;
      target.lastWorkstationAt = date;
    };
    const touch = function (target, date) {
      if (date && date > target.lastActivity) target.lastActivity = date;
    };

    // Reprise : dernier exercice de chaque dossier (le nom est remplacé par son code).
    const all = PropertiesService.getScriptProperties().getProperties();
    Object.keys(all).forEach(function (key) {
      if (key.indexOf(KEY_PREFIX) !== 0) return;
      const parts = key.slice(KEY_PREFIX.length).split(":");
      if (parts.length !== 2 || ALLOWED_APPS.indexOf(parts[0]) === -1) return;
      let entry = null;
      try {
        entry = JSON.parse(all[key]);
      } catch (err) {
        return;
      }
      const target = ensureApp(pseudonym_(parts[1]), parts[0]);
      target.lastExercise = {
        id: cleanText_(entry.exerciseId),
        num: cleanText_(entry.exerciseNum),
        title: cleanText_(entry.exerciseTitle),
        done: entry.done === true,
      };
      touch(target, cleanText_(entry.updatedAt));
      touchWorkstation(target, entry.poste, cleanText_(entry.updatedAt));
    });

    const journal = [];
    const sheets = getDashboardSheets_();
    if (sheets) {
      const snapshotRows = sheets.snapshot.getLastRow() > 1
        ? sheets.snapshot.getRange(2, 1, sheets.snapshot.getLastRow() - 1, SNAPSHOT_HEADERS.length).getValues()
        : [];
      snapshotRows.forEach(function (row) {
        const app = cellText_(row[1]);
        if (!row[0] || ALLOWED_APPS.indexOf(app) === -1) return;
        const target = ensureApp(cellText_(row[0]), app);
        try {
          target.stats = JSON.parse(cellText_(row[6]));
        } catch (err) {
          target.stats = null;
        }
        touch(target, cellText_(row[2]));
        if (target.stats) touchWorkstation(target, target.stats.poste, cleanText_(target.stats.posteAt));
      });
      const journalRows = sheets.journal.getLastRow() > 1
        ? sheets.journal.getRange(2, 1, sheets.journal.getLastRow() - 1, JOURNAL_HEADERS.length).getValues()
        : [];
      journalRows.forEach(function (row) {
        journal.push({
          date: cellText_(row[0]),
          code: cellText_(row[1]),
          app: cellText_(row[2]),
          exerciseId: cellText_(row[3]),
          level: Number(row[4]) || 0,
          autonomy: cellText_(row[5]),
          difficulty: cellText_(row[6]),
        });
      });
    }

    return {
      ok: true,
      generatedAt: new Date().toISOString(),
      sheetConfigured: Boolean(sheets),
      users: Object.keys(users).map(function (code) { return users[code]; }),
      journal: journal,
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * À lancer UNE fois à la main depuis l'éditeur Apps Script : crée la feuille Google du tableau de
 * bord (dans le Drive du compte qui exécute) et mémorise son identifiant. Relancer ne crée pas de
 * doublon. Le mot de passe se règle à part : propriété ADMIN_PASSWORD (voir README.md).
 */
function installerTableauDeBord() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty(SHEET_ID_PROP);
  if (existingId) {
    try {
      Logger.log("Feuille déjà installée : " + SpreadsheetApp.openById(existingId).getUrl());
      return;
    } catch (err) {
      Logger.log("Feuille introuvable, création d'une nouvelle.");
    }
  }
  const spreadsheet = SpreadsheetApp.create("Ateliers - tableau de bord (anonyme)");
  const snapshot = spreadsheet.getSheets()[0].setName(SNAPSHOT_SHEET);
  snapshot.getRange("A:C").setNumberFormat("@");
  snapshot.getRange(1, 1, 1, SNAPSHOT_HEADERS.length).setValues([SNAPSHOT_HEADERS]);
  snapshot.setFrozenRows(1);
  const journal = spreadsheet.insertSheet(JOURNAL_SHEET);
  journal.getRange("A:D").setNumberFormat("@");
  journal.getRange(1, 1, 1, JOURNAL_HEADERS.length).setValues([JOURNAL_HEADERS]);
  journal.setFrozenRows(1);
  props.setProperty(SHEET_ID_PROP, spreadsheet.getId());
  if (!props.getProperty(PASSWORD_PROP)) {
    Logger.log("À faire : régler le mot de passe avec la fonction reglerMotDePasseAdmin (voir son commentaire).");
  }
  Logger.log("Feuille créée : " + spreadsheet.getUrl());
}

// Supprime du tableau de bord les lignes plus anciennes que la limite (journal trié par date).
function purgeDashboard_(limitIso) {
  const sheets = getDashboardSheets_();
  if (!sheets) return 0;
  let removed = 0;
  [sheets.snapshot, sheets.journal].forEach(function (sheet) {
    const dateColumn = sheet === sheets.snapshot ? 3 : 1;
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return;
    const dates = sheet.getRange(2, dateColumn, lastRow - 1, 1).getValues();
    for (let i = dates.length - 1; i >= 0; i -= 1) {
      if (cellText_(dates[i][0]) < limitIso) {
        sheet.deleteRow(i + 2);
        removed += 1;
      }
    }
  });
  return removed;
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
  try {
    removed += purgeDashboard_(new Date(limit).toISOString());
  } catch (err) {
    Logger.log("Purge du tableau de bord impossible : " + err);
  }
  Logger.log(removed + " entree(s) supprimee(s).");
}
