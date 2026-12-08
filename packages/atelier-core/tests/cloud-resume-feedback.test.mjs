import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "cloud-resume.js"), "utf8");

function createRuntime({ endpoint = "https://script.example/exec", fetchImpl } = {}) {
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
    model: {},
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
