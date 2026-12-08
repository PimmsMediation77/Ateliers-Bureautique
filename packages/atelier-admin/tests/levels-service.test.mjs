import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { buildLevelsView, saveLevels } from "../lib/levels-service.mjs";

// Faux dépôt minimal : un catalogue Word, des overrides et un recueil d'avis.
async function makeRepo() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "atelier-admin-"));
  const dataDir = path.join(root, "apps", "word", "data");
  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(path.join(root, "reports"), { recursive: true });
  const catalog = {
    generatedAt: "2026-10-08T09:17:21.164Z",
    modules: [
      { id: "m2", cleanName: "Publipostage", section: "avance", sectionOrder: 2, orderInSection: 1 },
      { id: "m1", cleanName: "Saisir du texte", section: "bases", sectionOrder: 1, orderInSection: 1 },
    ],
    exercises: [
      { id: "ex-003", moduleId: "m2", num: 1, title: "Courrier", level: 2, levelLabel: "🟡 Intermédiaire ⭐⭐", instructions: ["Réalisez le publipostage."] },
      { id: "ex-001", moduleId: "m1", num: 1, title: "Saisie", level: 1, levelLabel: "Débutant", instructions: ["Tapez le texte."] },
      { id: "ex-002", moduleId: "m1", num: 2, title: "Sans niveau", level: 0, levelLabel: null, instructions: [] },
    ],
  };
  await fs.writeFile(path.join(dataDir, "exercises.structured.json"), `${JSON.stringify(catalog, null, 2)}\n`);
  await fs.writeFile(
    path.join(dataDir, "availability-overrides.js"),
    'window.WORD_ATELIER_AVAILABILITY_OVERRIDES = {\n  modules: {},\n  exercises: {\n    // "ex-001": { active: false },\n    "ex-002": { active: false },\n  },\n};\n',
  );
  const entries = {};
  for (let i = 0; i < 5; i += 1) {
    entries[`k${i}`] = { app: "word", exerciseId: "ex-001", difficulty: "hard", clarity: "clear", autonomy: "assisted" };
  }
  await fs.writeFile(path.join(root, "reports", "avis-apprenants.json"), JSON.stringify({ version: 1, updatedAt: "2026-12-01T00:00:00Z", entries }));
  return root;
}

test("buildLevelsView : ordre des modules, inactifs, score, avis et proposition", async () => {
  const root = await makeRepo();
  const view = await buildLevelsView(root, "word");

  assert.deepEqual(view.modules.map((m) => m.id), ["m1", "m2"]);
  assert.deepEqual(view.rows.map((r) => r.id), ["ex-001", "ex-002", "ex-003"]);

  const [saisie, sansNiveau, courrier] = view.rows;
  assert.equal(sansNiveau.active, false);
  assert.equal(sansNiveau.level, null);
  assert.ok(sansNiveau.proposal.alerts.some((a) => a.code === "manquant"));

  assert.equal(saisie.feedback.votes, 5);
  assert.equal(saisie.proposal.level, 2, "5 avis « difficile » : un cran au-dessus");

  assert.equal(courrier.computed.level, 4);
  assert.ok(courrier.proposal.alerts.some((a) => a.code === "ecart-calcul"));
  assert.equal(view.feedbackTotal, 5);
});

test("saveLevels : écrit le catalogue au même format et régénère exercises.js", async () => {
  const root = await makeRepo();
  const file = path.join(root, "apps", "word", "data", "exercises.structured.json");

  const result = await saveLevels(root, "word", [{ id: "ex-001", level: 2 }, { id: "ex-002", level: 1 }]);
  assert.equal(result.ok, true);
  assert.equal(result.applied.length, 2);

  const raw = await fs.readFile(file, "utf8");
  const saved = JSON.parse(raw);
  assert.equal(raw, `${JSON.stringify(saved, null, 2)}\n`, "indentation 2 espaces + saut de ligne final");
  assert.equal(saved.generatedAt, "2026-10-08T09:17:21.164Z", "champs non liés intacts");
  assert.equal(saved.exercises[1].level, 2);
  assert.equal(saved.exercises[1].levelLabel, "🟡 Intermédiaire ⭐⭐");
  assert.equal(saved.exercises[2].levelLabel, "🟢 Débutant ⭐");

  const js = await fs.readFile(path.join(root, "apps", "word", "data", "exercises.js"), "utf8");
  assert.match(js, /^window\.WORD_ATELIER_DATA = /);
});

test("saveLevels : rien n'est écrit si une modification est invalide", async () => {
  const root = await makeRepo();
  const file = path.join(root, "apps", "word", "data", "exercises.structured.json");
  const before = await fs.readFile(file, "utf8");

  const result = await saveLevels(root, "word", [{ id: "ex-001", level: 2 }, { id: "ex-001", level: 9 }]);
  assert.equal(result.ok, false);
  assert.equal(await fs.readFile(file, "utf8"), before);
});

test("buildLevelsView : additionne les avis en ligne au recueil local", async () => {
  const root = await makeRepo();
  await fs.writeFile(
    path.join(root, "apps", "word", "deployment-config.json"),
    JSON.stringify({ cloudResume: { endpoint: "https://script.example/exec" } }),
  );
  let calledUrl = "";
  const fetchImpl = async (url) => {
    calledUrl = url;
    return {
      ok: true,
      json: async () => ({
        ok: true,
        exercises: {
          "ex-001": { votes: 2, difficulty: { easy: 0, adapted: 0, hard: 2 }, clarity: { unclear: 0, medium: 0, clear: 2 }, autonomy: { assisted: 2, partial: 0, independent: 0 } },
          "ex-003": { votes: 1, difficulty: { easy: 1, adapted: 0, hard: 0 }, clarity: { unclear: 0, medium: 1, clear: 0 }, autonomy: { assisted: 0, partial: 0, independent: 1 } },
          "ex-999": { votes: -4 },
        },
      }),
    };
  };
  const view = await buildLevelsView(root, "word", { fetchImpl });
  assert.equal(calledUrl, "https://script.example/exec?stats=word");
  assert.deepEqual(view.feedbackRemote, { status: "ok", message: "", votes: 3 });
  assert.equal(view.rows.find((r) => r.id === "ex-001").feedback.votes, 7, "5 locaux + 2 en ligne");
  assert.equal(view.rows.find((r) => r.id === "ex-003").feedback.votes, 1);
  assert.equal(view.feedbackTotal, 8);
});

test("buildLevelsView : script distant en panne ou pas redéployé → message, avis locaux conservés", async () => {
  const root = await makeRepo();
  await fs.writeFile(
    path.join(root, "apps", "word", "deployment-config.json"),
    JSON.stringify({ cloudResume: { endpoint: "https://script.example/exec" } }),
  );
  const oldScript = async () => ({ ok: true, json: async () => ({ ok: false, error: "parametres-manquants" }) });
  const view = await buildLevelsView(root, "word", { fetchImpl: oldScript });
  assert.equal(view.feedbackRemote.status, "erreur");
  assert.match(view.feedbackRemote.message, /parametres-manquants/);
  assert.equal(view.feedbackTotal, 5);

  const offline = async () => { throw new Error("réseau coupé"); };
  assert.match((await buildLevelsView(root, "word", { fetchImpl: offline })).feedbackRemote.message, /réseau coupé/);
});
