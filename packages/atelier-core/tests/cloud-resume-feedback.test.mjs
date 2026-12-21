import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "cloud-resume.js"), "utf8");

function createRuntime({ endpoint = "https://script.example/exec", fetchImpl, model = {} } = {}) {
  const calls = [];
  const window = {
    fetch: fetchImpl || (async (url, options) => {
      calls.push({ url, options });
      return { type: "opaque" };
    }),
  };
  const context = { window, URL, AbortController, setTimeout, clearTimeout };
  vm.createContext(context);
  vm.runInContext(source, context);
  const runtime = window.createAtelierCloudResumeRuntime({
    model,
    appName: "Word",
    getDeploymentConfig: () => ({ cloudResume: { endpoint } }),
  });
  return { runtime, calls };
}

const entry = {
  exerciseId: "ex-012",
  submittedAt: "2026-12-08T10:00:00.000Z",
  difficulty: "hard",
  clarity: "clear",
  autonomy: "assisted",
  comment: "Camille : trop dur",
};

test("pushFeedback n'envoie que l'atelier, l'exercice et les 3 réponses", async () => {
  const { runtime, calls } = createRuntime();
  assert.equal(await runtime.pushFeedback(entry, null), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].options.mode, "no-cors");
  const body = JSON.parse(calls[0].options.body);
  assert.deepEqual(body, {
    type: "feedback",
    app: "Word",
    exerciseId: "ex-012",
    difficulty: "hard",
    clarity: "clear",
    autonomy: "assisted",
    previous: null,
  });
});

test("pushFeedback transmet l'ancien avis seulement s'il avait été envoyé", async () => {
  const { runtime, calls } = createRuntime();
  const old = { ...entry, difficulty: "easy", clarity: "medium", autonomy: "independent" };
  await runtime.pushFeedback(entry, old);
  await runtime.pushFeedback(entry, { ...old, remote: true });
  assert.equal(JSON.parse(calls[0].options.body).previous, null);
  assert.deepEqual(JSON.parse(calls[1].options.body).previous, { difficulty: "easy", clarity: "medium", autonomy: "independent" });
});

test("pushFeedback : rien sans script configuré, false en cas d'erreur réseau", async () => {
  const none = createRuntime({ endpoint: "" });
  assert.equal(await none.runtime.pushFeedback(entry, null), false);
  assert.equal(none.calls.length, 0);

  const offline = createRuntime({ fetchImpl: async () => { throw new Error("hors ligne"); } });
  assert.equal(await offline.runtime.pushFeedback(entry, null), false);
});

test("push : bilan et exercices terminés depuis le dernier envoi, sans commentaire", async () => {
  const exercises = { "ex-001": { id: "ex-001", num: 1, title: "Un", level: 1 }, "ex-002": { id: "ex-002", num: 2, title: "Deux", level: 2 } };
  const progress = { completedIds: ["ex-001"] };
  let last = exercises["ex-001"];
  const model = {
    progress,
    getLastExercise: () => last,
    getIsDone: (id) => progress.completedIds.includes(id),
    getExerciseById: (id) => exercises[id],
    getExerciseFeedback: (id) => ({ exerciseId: id, autonomy: "partial", difficulty: "hard", comment: "Camille" }),
    getDashboardStats: () => ({ completed: progress.completedIds.length, total: 2 }),
  };
  const { runtime, calls } = createRuntime({ model });
  const session = { rootHandle: { name: "Camille" } };
  runtime.markSynced(session);

  progress.completedIds.push("ex-002");
  last = exercises["ex-002"];
  runtime.push(session);
  await Promise.resolve();
  const body = JSON.parse(calls[0].options.body);
  assert.deepEqual(body.stats, { completed: 2, total: 2 });
  assert.deepEqual(body.completedNow, [{ exerciseId: "ex-002", level: 2, autonomy: "partial", difficulty: "hard" }]);
  assert.ok(!JSON.stringify(body.completedNow).includes("Camille"));

  last = exercises["ex-001"];
  runtime.push(session);
  assert.deepEqual(JSON.parse(calls[1].options.body).completedNow, [], "exercice déjà signalé non renvoyé");
});

test("pushSnapshot : bilan et historique, sans requête si le script n'est pas configuré", async () => {
  const model = {
    getDashboardStats: () => ({ completed: 1, total: 2 }),
    getCompletionHistory: () => [{ exerciseId: "ex-001", date: "2026-11-02", level: 1, autonomy: "", difficulty: "" }],
  };
  const { runtime, calls } = createRuntime({ model });
  assert.equal(await runtime.pushSnapshot({ rootHandle: { name: "Camille" } }), true);
  const body = JSON.parse(calls[0].options.body);
  assert.equal(body.type, "snapshot");
  assert.equal(body.folderName, "Camille");
  assert.equal(body.history.length, 1);
  assert.equal(body.exerciseId, undefined, "la reprise n'est pas modifiée");

  const none = createRuntime({ endpoint: "", model });
  assert.equal(await none.runtime.pushSnapshot({ rootHandle: { name: "Camille" } }), false);
  assert.equal(none.calls.length, 0);
});
