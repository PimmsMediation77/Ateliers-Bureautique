import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

// Exécute cloud-resume/Code.gs dans Node avec des doublures des services Google Apps Script.
const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "cloud-resume", "Code.gs"), "utf8");

function loadScript() {
  const store = new Map();
  const props = {
    getProperty: (key) => (store.has(key) ? store.get(key) : null),
    setProperty: (key, value) => store.set(key, String(value)),
    deleteProperty: (key) => store.delete(key),
    getProperties: () => Object.fromEntries(store),
  };
  const context = {
    store,
    PropertiesService: { getScriptProperties: () => props },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text) => ({ text, setMimeType() { return this; } }),
    },
    Logger: { log() {} },
    ScriptApp: { getProjectTriggers: () => [] },
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const post = (body) => JSON.parse(context.doPost({ postData: { contents: JSON.stringify(body) } }).text);
  const get = (parameter) => JSON.parse(context.doGet({ parameter }).text);
  return { store, post, get, context };
}

const hard = { difficulty: "hard", clarity: "clear", autonomy: "assisted" };
const easy = { difficulty: "easy", clarity: "medium", autonomy: "independent" };

test("avis : compteurs anonymes par exercice, lus par ?stats=", () => {
  const { store, post, get } = loadScript();
  assert.deepEqual(post({ type: "feedback", app: "Word", exerciseId: "ex-012", ...hard }), { ok: true });
  assert.deepEqual(post({ type: "feedback", app: "word", exerciseId: "ex-012", ...easy, comment: "Fatima" }), { ok: true });

  assert.deepEqual([...store.keys()], ["fb:word:ex-012"]);
  assert.ok(!store.get("fb:word:ex-012").includes("Fatima"), "le commentaire n'est jamais stocké");

  const stats = get({ stats: "word" });
  assert.equal(stats.ok, true);
  const counts = stats.exercises["ex-012"];
  assert.equal(counts.votes, 2);
  assert.deepEqual(counts.difficulty, { easy: 1, adapted: 0, hard: 1 });
  assert.deepEqual(counts.autonomy, { assisted: 1, partial: 0, independent: 1 });
  assert.deepEqual(get({ stats: "excel" }).exercises, {});
});

test("avis modifié : l'ancien est retiré avant d'ajouter le nouveau", () => {
  const { post, get } = loadScript();
  post({ type: "feedback", app: "excel", exerciseId: "excel-ex-004", ...hard });
  post({ type: "feedback", app: "excel", exerciseId: "excel-ex-004", ...easy, previous: hard });
  const counts = get({ stats: "excel" }).exercises["excel-ex-004"];
  assert.equal(counts.votes, 1);
  assert.deepEqual(counts.difficulty, { easy: 1, adapted: 0, hard: 0 });
});

test("avis invalides refusés, reprise du dernier exercice inchangée", () => {
  const { store, post, get } = loadScript();
  assert.equal(post({ type: "feedback", app: "autre", exerciseId: "ex-1", ...hard }).ok, false);
  assert.equal(post({ type: "feedback", app: "word", exerciseId: "../x", ...hard }).ok, false);
  assert.equal(post({ type: "feedback", app: "word", exerciseId: "ex-1", difficulty: "??", clarity: "clear", autonomy: "partial" }).ok, false);
  assert.equal(get({ stats: "autre" }).ok, false);
  assert.equal(store.size, 0);

  assert.deepEqual(post({ app: "Word", folderName: "Camille", exerciseId: "ex-003", done: true }), { ok: true });
  const entry = get({ app: "Word", dossier: "Camille" }).entry;
  assert.equal(entry.exerciseId, "ex-003");
  assert.equal(entry.done, true);
});

test("la purge annuelle ne touche pas aux compteurs d'avis", () => {
  const { store, post, context } = loadScript();
  post({ type: "feedback", app: "word", exerciseId: "ex-001", ...hard });
  store.set("last:word:ancien", JSON.stringify({ updatedAt: "2020-01-01T00:00:00Z" }));
  context.purgerAnciennesEntrees();
  assert.ok(!store.has("last:word:ancien"), "entrée de reprise ancienne purgée");
  assert.ok(store.has("fb:word:ex-001"), "compteur d'avis conservé");
});
