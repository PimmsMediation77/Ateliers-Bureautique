import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const browserDir = path.join(here, "..", "browser");

async function loadProgressView() {
  const elements = new Map();
  const documentRef = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, { id, innerHTML: "", textContent: "", hidden: false });
      return elements.get(id);
    },
  };
  const context = { window: {} };
  vm.createContext(context);
  for (const file of ["view-helpers.js", "view-progress.js"]) {
    vm.runInContext(await fs.readFile(path.join(browserDir, file), "utf8"), context);
  }
  const view = context.window.createAtelierProgressView({ documentRef, windowRef: {} });
  return { view, el: (id) => documentRef.getElementById(id) };
}

test("la liste des thèmes affiche la barre, le compte et le lien vers le thème", async () => {
  const { view, el } = await loadProgressView();
  view.renderThemeProgress([
    { id: "m1", affinityId: "bases", name: "Saisir <du> texte", done: 3, total: 3, percent: 100 },
    { id: "m2", affinityId: "bases", name: "Tableaux", done: 1, total: 4, percent: 25 },
  ]);
  const html = el("progress-theme-list").innerHTML;
  assert.match(html, /href="#affinity\/bases\/m1"/);
  assert.match(html, /progress-theme-row is-complete/);
  assert.match(html, /Saisir &lt;du&gt; texte/);
  assert.match(html, /3\/3 ✓/);
  assert.match(html, /width:25%/);

  view.renderThemeProgress([]);
  assert.match(el("progress-theme-list").innerHTML, /Aucun thème disponible/);
});

test("« Mon ressenti » résume les réponses et liste les exercices à revoir", async () => {
  const { view, el } = await loadProgressView();
  view.renderUsabilityReport(null);
  assert.equal(el("progress-usability-summary").hidden, true);
  assert.match(el("progress-usability-list").innerHTML, /après votre premier exercice terminé/);

  view.renderUsabilityReport({
    totalFeedback: 3,
    counts: { autonomy: { independent: 2, partial: 1, assisted: 0 }, difficulty: { hard: 1 } },
    flaggedExercises: [{ exerciseId: "ex-003", exerciseLabel: "Exercice 3", flags: ["clarte faible"], comment: "<flou>" }],
  });
  assert.equal(el("progress-usability-summary").hidden, false);
  assert.match(el("progress-usability-summary").innerHTML, /En autonomie<\/p>\s*<strong>2<\/strong>/);
  const list = el("progress-usability-list").innerHTML;
  assert.match(list, /href="#exercise\/ex-003"/);
  assert.match(list, /consignes peu claires/);
  assert.match(list, /&lt;flou&gt;/);
});
