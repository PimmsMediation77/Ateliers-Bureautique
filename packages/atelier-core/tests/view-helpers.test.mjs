import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "view-helpers.js"), "utf8");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const helpers = context.window.AtelierViewHelpers;

test("escapeHtml neutralise les caractères HTML", () => {
  assert.equal(helpers.escapeHtml(`<a href="x">l'été & co</a>`), "&lt;a href=&quot;x&quot;&gt;l&#039;été &amp; co&lt;/a&gt;");
  assert.equal(helpers.escapeHtml(null), "");
});

test("frenchTypography ajoute les espaces insécables sans toucher aux heures ni aux plages", () => {
  assert.equal(helpers.frenchTypography("Police : Calibri"), "Police : Calibri");
  assert.equal(helpers.frenchTypography("cliquez sur «Enregistrer»"), "cliquez sur « Enregistrer »");
  assert.equal(helpers.frenchTypography("15:30 et A1:B5"), "15:30 et A1:B5");
});

test("shortDate et formatProgressLine produisent les libellés affichés", () => {
  assert.equal(helpers.shortDate("2026-12-01"), "01/12");
  assert.equal(helpers.shortDate("n/a"), "");
  assert.equal(helpers.formatProgressLine({ completed: 1, total: 42, streak: 0 }), "1 exercice terminé sur 42");
  assert.equal(helpers.formatProgressLine({ completed: 18, total: 42, streak: 3 }), "18 exercices terminés sur 42 · 🔥 3 jours d'affilée");
});

test("pickTrailWindow garde une fenêtre autour de l'exercice en cours", () => {
  const steps = Array.from({ length: 20 }, (_, i) => ({ id: i, current: i === 10 }));
  const visible = helpers.pickTrailWindow(steps, 10);
  assert.equal(visible.length, 10);
  assert.equal(visible[0].gap, true);
  assert.equal(visible[visible.length - 1].gap, true);
  assert.ok(visible.some((step) => step.current));
  assert.equal(helpers.pickTrailWindow(steps.slice(0, 5)).length, 5);
});

test("getThemeColors est stable pour un même thème et getThemeStateLabel suit le pourcentage", () => {
  assert.deepEqual({ ...helpers.getThemeColors("Tableaux") }, { ...helpers.getThemeColors("Tableaux") });
  assert.equal(helpers.getThemeStateLabel(100), "Terminé");
  assert.equal(helpers.getThemeStateLabel(30), "En cours");
  assert.equal(helpers.getThemeStateLabel(0), "À démarrer");
});

test("renderLevelBadge : points + mot + libellé accessible, rien hors référentiel", () => {
  const html = helpers.renderLevelBadge(2);
  assert.match(html, /data-level="2"/);
  assert.equal((html.match(/level-badge-dot is-on/g) || []).length, 2);
  assert.equal((html.match(/class="level-badge-dot[ "]/g) || []).length, 4);
  assert.match(html, />Intermédiaire</);
  assert.match(html, /aria-label="Niveau 2 sur 4 : Intermédiaire"/);
  assert.equal(helpers.renderLevelBadge(0), "");
  assert.equal(helpers.renderLevelBadge(5), "");
  assert.equal(helpers.renderLevelBadge(undefined), "");
  assert.equal(helpers.getExerciseLevelName(4), "Expert");
});

test("niveau de l'apprenant : ce qu'il reste à faire pour valider le niveau", () => {
  const row = (done, autonomous, autonomyNeeded) => ({ level: 2, goal: 10, done, autonomous, autonomyNeeded });
  assert.equal(helpers.getLearnerLevelMissing(row(6, 3, 3)), "encore 4 exercices de niveau Intermédiaire à terminer");
  assert.equal(helpers.getLearnerLevelMissing(row(6, 1, 3)), "encore 4 exercices de niveau Intermédiaire à terminer, dont 2 en autonomie");
  assert.equal(helpers.getLearnerLevelMissing(row(9, 0, 3)), "encore 3 exercices de niveau Intermédiaire à faire en autonomie");
  assert.equal(helpers.getLearnerLevelMissing(row(10, 2, 3)), "encore 1 exercice de niveau Intermédiaire à faire en autonomie");
  assert.equal(helpers.formatLearnerLevelProgress(row(7, 3, 3)), "Intermédiaire : 7 / 10 pour valider le niveau");
  assert.equal(helpers.formatLearnerLevelProgress(row(10, 2, 3)), "Intermédiaire : encore 1 exercice de niveau Intermédiaire à faire en autonomie pour valider le niveau");
  assert.equal(helpers.formatLearnerLevelProgress(null), "");
});
