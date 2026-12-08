import assert from "node:assert/strict";
import test from "node:test";
import {
  addFeedbackToCounts,
  computeDifficulty,
  emptyFeedbackCounts,
  proposeLevel,
  summarizeFeedback,
} from "../catalog/difficulty.mjs";
import {
  appFromExerciseId,
  countFeedbackByExercise,
  emptyFeedbackStore,
  mergeProgressFeedback,
} from "../catalog/feedback-store.mjs";
import { LEVELS, applyLevelChanges, levelLabel } from "../catalog/levels.mjs";

function counts(list) {
  const result = emptyFeedbackCounts();
  for (const [difficulty, clarity, autonomy] of list) addFeedbackToCounts(result, { difficulty, clarity, autonomy });
  return result;
}

test("référentiel : 4 niveaux et libellés dérivés", () => {
  assert.equal(LEVELS.length, 4);
  assert.equal(levelLabel(1), "🟢 Débutant ⭐");
  assert.equal(levelLabel(4), "🔴 Expert ⭐⭐⭐⭐");
  assert.equal(levelLabel(5), null);
});

test("applyLevelChanges écrit level + levelLabel et refuse les entrées invalides", () => {
  const catalog = { exercises: [{ id: "ex-001", level: 1, levelLabel: "Debutant" }, { id: "ex-002", level: 2, levelLabel: levelLabel(2) }] };
  const result = applyLevelChanges(catalog, [
    { id: "ex-001", level: 3 },
    { id: "ex-002", level: 2 }, // inchangé
    { id: "ex-999", level: 2 },
    { id: "ex-002", level: 7 },
  ]);
  assert.deepEqual(result.applied, [{ id: "ex-001", from: 1, to: 3 }]);
  assert.equal(result.errors.length, 2);
  assert.equal(catalog.exercises[0].level, 3);
  assert.equal(catalog.exercises[0].levelLabel, "🟠 Avancé ⭐⭐⭐");
});

test("applyLevelChanges normalise un libellé hétérogène même si le chiffre ne change pas", () => {
  const catalog = { exercises: [{ id: "excel-ex-001", level: 1, levelLabel: "Debutant" }] };
  const result = applyLevelChanges(catalog, [{ id: "excel-ex-001", level: 1 }]);
  assert.equal(result.applied.length, 1);
  assert.equal(catalog.exercises[0].levelLabel, levelLabel(1));
});

test("score calculé : basé sur les notions, pas sur la longueur", () => {
  const long = { title: "Saisie", instructions: Array.from({ length: 20 }, () => "Tapez le texte puis mettez en forme le titre en gras.") };
  assert.equal(computeDifficulty(long, "word").level, 1, "« mise en forme » ne doit pas être pris pour une forme");

  const publipostage = { title: "Courrier", instructions: ["Réalisez le publipostage avec la liste fournie."] };
  const result = computeDifficulty(publipostage, "word");
  assert.equal(result.level, 4);
  assert.deepEqual(result.notions.map((n) => n.id), ["publipostage"]);

  const excel = { title: "Tarifs", instructions: ["Utilisez la fonction SI(B2>10;\"oui\";\"non\")"] };
  assert.equal(computeDifficulty(excel, "excel").level, 3);
  assert.equal(computeDifficulty({ title: "Valeur équivalente" }, "excel").level, 1, "« équivalent » n'est pas EQUIV");
});

test("synthèse des avis : indice et seuil de fiabilité", () => {
  assert.equal(summarizeFeedback(null).reliable, false);
  const hard = summarizeFeedback(counts(Array(5).fill(["hard", "clear", "assisted"])));
  assert.equal(hard.votes, 5);
  assert.equal(hard.reliable, true);
  assert.equal(hard.index, 1);
  const easy = summarizeFeedback(counts(Array(6).fill(["easy", "clear", "independent"])));
  assert.equal(easy.index, -1);
});

test("proposition : un cran au plus, énoncé peu clair signalé sans reclassement", () => {
  const hard = summarizeFeedback(counts(Array(6).fill(["hard", "clear", "assisted"])));
  assert.equal(proposeLevel({ current: 2, computed: 2, feedback: hard }).level, 3);
  assert.equal(proposeLevel({ current: 4, computed: 4, feedback: hard }).level, 4);

  const unclear = summarizeFeedback(counts(Array(6).fill(["hard", "unclear", "assisted"])));
  const blocked = proposeLevel({ current: 2, computed: 2, feedback: unclear });
  assert.equal(blocked.level, 2);
  assert.ok(blocked.alerts.some((a) => a.code === "enonce"));

  const few = summarizeFeedback(counts(Array(3).fill(["hard", "clear", "assisted"])));
  assert.equal(proposeLevel({ current: 2, computed: 2, feedback: few }).level, 2, "moins de 5 avis : ignorés");

  const gap = proposeLevel({ current: 1, computed: 4, feedback: null });
  assert.equal(gap.level, 1, "le score calculé seul ne change pas le niveau");
  assert.ok(gap.alerts.some((a) => a.code === "ecart-calcul"));

  const missing = proposeLevel({ current: 0, computed: 3, feedback: null });
  assert.equal(missing.level, 3);
  assert.ok(missing.alerts.some((a) => a.code === "manquant"));
});

test("recueil d'avis : atelier déduit de l'id, dédoublonnage, aucune donnée personnelle", () => {
  assert.equal(appFromExerciseId("ex-012"), "word");
  assert.equal(appFromExerciseId("excel-ex-012"), "excel");
  assert.equal(appFromExerciseId("powerpoint-ex-001"), "powerpoint");
  assert.equal(appFromExerciseId("autre"), null);

  const progress = {
    feedback: [
      { exerciseId: "ex-001", submittedAt: "2026-11-02T10:00:00Z", difficulty: "hard", clarity: "clear", autonomy: "assisted", comment: "Fatima, très dur" },
      { exerciseId: "excel-ex-004", submittedAt: "2026-11-02T11:00:00Z", difficulty: "easy", clarity: "medium", autonomy: "independent", comment: "" },
      { exerciseId: "ex-002", submittedAt: "2026-11-02T12:00:00Z", difficulty: "???", clarity: "clear", autonomy: "partial" },
    ],
  };
  const store = emptyFeedbackStore();
  assert.deepEqual(mergeProgressFeedback(store, progress), { added: 2, duplicates: 0, ignored: 1, remote: 0 });
  assert.deepEqual(mergeProgressFeedback(store, progress), { added: 0, duplicates: 2, ignored: 1, remote: 0 }, "deuxième collecte de la même clé");

  const sent = { feedback: [{ exerciseId: "ex-009", submittedAt: "2026-12-08T10:00:00Z", difficulty: "hard", clarity: "clear", autonomy: "assisted", remote: true }] };
  assert.deepEqual(mergeProgressFeedback(store, sent), { added: 0, duplicates: 0, ignored: 0, remote: 1 }, "avis déjà envoyé en ligne : ignoré");

  const serialized = JSON.stringify(store);
  assert.ok(!serialized.includes("Fatima"), "le commentaire libre n'est pas conservé");
  assert.ok(!serialized.includes("2026-11-02"), "la date n'est pas conservée");

  const word = countFeedbackByExercise(store, "word");
  assert.equal(word.get("ex-001").votes, 1);
  assert.equal(word.get("ex-001").difficulty.hard, 1);
  assert.equal(countFeedbackByExercise(store, "excel").get("excel-ex-004").votes, 1);
});
