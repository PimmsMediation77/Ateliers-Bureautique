import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

// Tableau de bord /admin : Code.gs exécuté dans Node avec des doublures de Sheets, Cache et Utilities.
const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "cloud-resume", "Code.gs"), "utf8");

function createSheet(name) {
  const rows = [];
  const sheet = {
    name,
    rows,
    getLastRow: () => rows.length,
    getRange(row, col, numRows = 1, numCols = 1) {
      if (typeof row === "string") return { setNumberFormat() { return this; } };
      return {
        getValues: () => Array.from({ length: numRows }, (_, r) =>
          Array.from({ length: numCols }, (__, c) => (rows[row - 1 + r] || [])[col - 1 + c] ?? "")),
        setValues(values) {
          values.forEach((line, r) => {
            const target = rows[row - 1 + r] || (rows[row - 1 + r] = []);
            line.forEach((value, c) => { target[col - 1 + c] = value; });
          });
          return this;
        },
        setValue(value) {
          (rows[row - 1] || (rows[row - 1] = []))[col - 1] = value;
          return this;
        },
      };
    },
    deleteRow(index) { rows.splice(index - 1, 1); },
    setFrozenRows() {},
    setName(newName) { sheet.name = newName; return sheet; },
  };
  return sheet;
}

function loadScript({ withSheet = true, password = "secret", code = source } = {}) {
  const store = new Map();
  const props = {
    getProperty: (key) => (store.has(key) ? store.get(key) : null),
    setProperty: (key, value) => store.set(key, String(value)),
    deleteProperty: (key) => store.delete(key),
    getProperties: () => Object.fromEntries(store),
  };
  const cache = new Map();
  const sheets = [createSheet("Feuille 1")];
  const spreadsheet = {
    getId: () => "sheet-1",
    getUrl: () => "https://docs.google.com/sheet-1",
    getSheets: () => sheets,
    getSheetByName: (name) => sheets.find((sheet) => sheet.name === name) || null,
    insertSheet(name) { const sheet = createSheet(name); sheets.push(sheet); return sheet; },
  };
  const context = {
    PropertiesService: { getScriptProperties: () => props },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: {
      getScriptCache: () => ({
        get: (key) => cache.get(key) ?? null,
        put: (key, value) => cache.set(key, value),
        remove: (key) => cache.delete(key),
      }),
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text) => ({ text, setMimeType() { return this; } }),
    },
    SpreadsheetApp: { create: () => spreadsheet, openById: () => spreadsheet },
    Utilities: {
      getUuid: () => "sel-de-test",
      DigestAlgorithm: { SHA_256: "sha256" },
      Charset: { UTF_8: "utf8" },
      computeDigest: (_algo, text) => [...crypto.createHash("sha256").update(text, "utf8").digest()]
        .map((byte) => (byte > 127 ? byte - 256 : byte)),
    },
    Logger: { log() {} },
    ScriptApp: { getProjectTriggers: () => [] },
  };
  vm.createContext(context);
  vm.runInContext(code, context);
  if (withSheet) context.installerTableauDeBord();
  if (password) store.set("ADMIN_PASSWORD", password);
  const post = (body) => JSON.parse(context.doPost({ postData: { contents: JSON.stringify(body) } }).text);
  const get = (parameter) => JSON.parse(context.doGet({ parameter }).text);
  const sheet = (name) => spreadsheet.getSheetByName(name);
  return { store, post, get, sheet, context };
}

const stats = (completed, extra = {}) => ({
  completed,
  total: 120,
  validatedLevel: 1,
  currentLevel: { level: 2, done: 3, goal: 10, autonomous: 1, autonomyNeeded: 3 },
  autonomy: { independent: 4, partial: 2, assisted: 1 },
  firstActivity: "2026-12-01",
  activeDays: 5,
  themes: [{ name: "Mise en forme", done: 2, total: 8 }],
  ...extra,
});

test("installation : feuilles Usagers et Journal créées une seule fois", () => {
  const { store, sheet, context } = loadScript();
  assert.equal(store.get("TABLEAU_SHEET_ID"), "sheet-1");
  assert.equal(sheet("Usagers").rows[0][0], "Code");
  assert.equal(sheet("Journal").rows[0][3], "Exercice");
  context.installerTableauDeBord();
  assert.equal(sheet("Usagers").rows.length, 1, "pas de doublon d'en-tête");
});

test("envoi : la feuille ne contient qu'un code, jamais le nom du dossier", () => {
  const { post, sheet } = loadScript();
  const result = post({
    app: "Word",
    folderName: "Fatima Benali",
    exerciseId: "ex-012",
    exerciseNum: "12",
    exerciseTitle: "Mettre en gras",
    done: true,
    stats: stats(7),
    completedNow: [
      { exerciseId: "ex-012", level: 1, autonomy: "independent", difficulty: "adapted", comment: "Fatima" },
      { exerciseId: "../pirate", level: 1 },
    ],
  });
  assert.deepEqual(result, { ok: true });

  const usagers = sheet("Usagers").rows;
  const journal = sheet("Journal").rows;
  assert.equal(usagers.length, 2);
  assert.match(usagers[1][0], /^[0-9A-F]{4}-[0-9A-F]{4}$/);
  assert.deepEqual(usagers[1].slice(1, 2).concat(usagers[1].slice(3, 6)), ["word", 7, 120, 1]);
  assert.equal(journal.length, 2, "exercice invalide ignoré");
  assert.deepEqual(journal[1].slice(1), [usagers[1][0], "word", "ex-012", 1, "independent", "adapted"]);
  const everything = JSON.stringify([usagers, journal]).toLowerCase();
  assert.ok(!everything.includes("fatima") && !everything.includes("benali"), "aucun nom ni commentaire");
});

test("même dossier = même code dans chaque atelier ; un poste vide ne fait pas reculer le bilan", () => {
  const { post, sheet } = loadScript();
  post({ app: "Word", folderName: "Camille", exerciseId: "ex-001", stats: stats(9) });
  post({ app: "Excel", folderName: "  camille ", exerciseId: "excel-ex-001", stats: stats(2) });
  post({ app: "Word", folderName: "CAMILLE", exerciseId: "ex-002", stats: stats(1) });

  const rows = sheet("Usagers").rows.slice(1);
  assert.equal(rows.length, 2);
  assert.equal(rows[0][0], rows[1][0], "même code Word / Excel");
  assert.equal(rows[0][3], 9, "bilan Word conservé malgré un poste avec 1 exercice");
});

test("lecture : mot de passe exigé, blocage après 10 essais", () => {
  const { post } = loadScript();
  assert.deepEqual(post({ type: "dashboard", password: "faux" }), { ok: false, error: "mot-de-passe-incorrect" });
  for (let i = 0; i < 9; i += 1) post({ type: "dashboard", password: "faux" });
  assert.equal(post({ type: "dashboard", password: "secret" }).error, "trop-d-essais");

  const sansMotDePasse = loadScript({ password: "" });
  assert.equal(sansMotDePasse.post({ type: "dashboard", password: "" }).error, "mot-de-passe-non-configure");
});

test("lecture : usagers par code, avec reprise, bilan et journal, sans aucun nom", () => {
  const { post, store } = loadScript();
  // Entrée de reprise antérieure au tableau de bord (pas de stats).
  store.set("last:excel:yasmine", JSON.stringify({
    app: "Excel", folderName: "Yasmine", exerciseId: "excel-ex-004", exerciseNum: "4",
    exerciseTitle: "Somme", done: false, updatedAt: "2026-12-02T09:00:00.000Z",
  }));
  post({
    app: "Word", folderName: "Camille", exerciseId: "ex-003", exerciseNum: "3", exerciseTitle: "Couleurs",
    done: true, stats: stats(3), completedNow: [{ exerciseId: "ex-003", level: 1, autonomy: "partial", difficulty: "hard" }],
  });

  const data = post({ type: "dashboard", password: "secret" });
  assert.equal(data.ok, true);
  assert.equal(data.sheetConfigured, true);
  assert.equal(data.users.length, 2);
  const word = data.users.find((user) => user.apps.word).apps.word;
  assert.equal(word.stats.completed, 3);
  assert.deepEqual(word.lastExercise, { id: "ex-003", num: "3", title: "Couleurs", done: true });
  const excel = data.users.find((user) => user.apps.excel).apps.excel;
  assert.equal(excel.stats, null);
  assert.equal(excel.lastActivity, "2026-12-02T09:00:00.000Z");
  assert.equal(data.journal.length, 1);
  assert.equal(data.journal[0].difficulty, "hard");
  const text = JSON.stringify(data).toLowerCase();
  assert.ok(!text.includes("camille") && !text.includes("yasmine"), "aucun nom renvoyé");
});

test("sans feuille installée : la reprise fonctionne, le tableau de bord ne renvoie que la reprise", () => {
  const { post, get } = loadScript({ withSheet: false });
  assert.deepEqual(post({ app: "Word", folderName: "Camille", exerciseId: "ex-001", stats: stats(1) }), { ok: true });
  assert.equal(get({ app: "Word", dossier: "Camille" }).entry.exerciseId, "ex-001");
  const data = post({ type: "dashboard", password: "secret" });
  assert.equal(data.sheetConfigured, false);
  assert.equal(data.users.length, 1);
});

test("purge annuelle : lignes anciennes du tableau de bord supprimées", () => {
  const { sheet, context } = loadScript();
  sheet("Usagers").rows.push(["AAAA-0000", "word", "2020-01-01T00:00:00.000Z", 1, 10, 0, "{}"]);
  sheet("Journal").rows.push(["2020-01-01T00:00:00.000Z", "AAAA-0000", "word", "ex-001", 1, "", ""]);
  sheet("Journal").rows.push([new Date().toISOString(), "AAAA-0000", "word", "ex-002", 1, "", ""]);
  context.purgerAnciennesEntrees();
  assert.equal(sheet("Usagers").rows.length, 1);
  assert.equal(sheet("Journal").rows.length, 2);
  assert.equal(sheet("Journal").rows[1][3], "ex-002");
});

test("reglerMotDePasseAdmin : enregistre le mot de passe et lève le blocage", () => {
  const vide = loadScript({ password: "" });
  vide.context.reglerMotDePasseAdmin();
  assert.equal(vide.store.has("ADMIN_PASSWORD"), false, "constante vide : rien ne change");

  const code = source.replace('const NOUVEAU_MOT_DE_PASSE = "";', 'const NOUVEAU_MOT_DE_PASSE = "Pimms-2026!";');
  const { store, post, context } = loadScript({ password: "", code });
  for (let i = 0; i < 10; i += 1) post({ type: "dashboard", password: "faux" });
  context.reglerMotDePasseAdmin();
  assert.equal(store.get("ADMIN_PASSWORD"), "Pimms-2026!");
  assert.equal(post({ type: "dashboard", password: "Pimms-2026!" }).ok, true);
});

test("ouverture d'un dossier : bilan et historique rattrapé une seule fois, sans toucher à la reprise", () => {
  const { post, get, sheet } = loadScript();
  post({ app: "Word", folderName: "Camille", exerciseId: "ex-009", done: false });
  // Exercice terminé après la mise en ligne : déjà dans le journal.
  post({ app: "Word", folderName: "Camille", exerciseId: "ex-003", done: true, stats: stats(3),
    completedNow: [{ exerciseId: "ex-003", level: 1, autonomy: "partial", difficulty: "adapted" }] });

  const history = [
    { exerciseId: "ex-001", date: "2026-11-02", level: 1, autonomy: "independent", difficulty: "easy", comment: "Camille" },
    { exerciseId: "ex-002", date: "2026-11-09", level: 1, autonomy: "assisted", difficulty: "hard" },
    { exerciseId: "ex-003", date: "2026-12-21", level: 1, autonomy: "partial", difficulty: "adapted" },
    { exerciseId: "ex-004", date: "", level: 1 },
  ];
  assert.deepEqual(post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(4), history }), { ok: true });
  const journal = sheet("Journal").rows.slice(1);
  assert.deepEqual(journal.map((row) => row[3]), ["ex-003", "ex-001", "ex-002"], "ex-003 déjà connu, ex-004 sans date ignoré");
  assert.equal(journal[1][0], "2026-11-02T12:00:00.000Z");
  assert.ok(!JSON.stringify(journal).includes("Camille"));
  assert.equal(get({ app: "Word", dossier: "Camille" }).entry.exerciseId, "ex-003", "reprise inchangée");
  assert.equal(sheet("Usagers").rows[1][3], 4);

  // Réouverture : rien de plus. Poste avec moins d'exercices : bilan conservé, pas de doublon.
  post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(4), history });
  post({ type: "snapshot", app: "Word", folderName: "camille", stats: stats(1), history: history.slice(0, 1) });
  assert.equal(sheet("Journal").rows.length, 4);
  assert.equal(sheet("Usagers").rows[1][3], 4);

  // Autre poste avec un exercice de plus : seul le nouveau est ajouté.
  const more = [...history, { exerciseId: "ex-010", date: "2026-12-01", level: 2, autonomy: "", difficulty: "" }];
  post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(5), history: more });
  assert.deepEqual(sheet("Journal").rows.slice(1).map((row) => row[3]), ["ex-003", "ex-001", "ex-002", "ex-010"]);
  assert.equal(JSON.parse(sheet("Usagers").rows[1][6]).backfilledCount, 4);
});

test("dernier poste : le plus récent entre reprise et bilan, gardé par un atelier sans poste", async () => {
  const { post, store, sheet } = loadScript();
  post({ app: "Word", folderName: "Camille", exerciseId: "ex-001", stats: stats(2), poste: "  Poste <12> " });
  const entry = JSON.parse(store.get("last:word:camille"));
  assert.equal(entry.poste, "Poste 12", "nettoyé, sans balise");
  assert.equal(JSON.parse(sheet("Usagers").rows[1][6]).poste, "Poste 12");

  // Ouverture du dossier sur un autre poste, plus tard : le bilan porte le nouveau poste.
  await new Promise((resolve) => setTimeout(resolve, 5));
  post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(2), history: [], poste: "7" });
  let word = post({ type: "dashboard", password: "secret" }).users[0].apps.word;
  assert.equal(word.lastWorkstation, "7");

  // Atelier d'une version précédente (sans poste) : le poste connu est gardé.
  await new Promise((resolve) => setTimeout(resolve, 5));
  post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(3), history: [] });
  assert.equal(JSON.parse(sheet("Usagers").rows[1][6]).poste, "7");
  word = post({ type: "dashboard", password: "secret" }).users[0].apps.word;
  assert.equal(word.lastWorkstation, "7");

  // Poste avec moins d'exercices : bilan conservé, mais le poste est bien mis à jour.
  await new Promise((resolve) => setTimeout(resolve, 5));
  post({ type: "snapshot", app: "Word", folderName: "Camille", stats: stats(1), history: [], poste: "P-4F2A" });
  word = post({ type: "dashboard", password: "secret" }).users[0].apps.word;
  assert.equal(word.stats.completed, 3);
  assert.equal(word.lastWorkstation, "P-4F2A");
});
